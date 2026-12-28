.DEFAULT_GOAL := help
PLUGINS ?= $(wildcard plugins/*/)
# The model that judges a smoke case's llm graders. The default small judge fails correct answers on their format.
JUDGE ?= opus

.PHONY: help install telemetry telemetry-facts lint format check typecheck test release smoke install-eval eval eval-grader eval-release

help: ## List targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-15s %s\n", $$1, $$2}'

install: ## Once per clone: the dev tools and the pre-commit hook
	npm ci
	git config core.hooksPath .githooks

telemetry: ## Install or restart the telemetry collector and GCS sync (docs/TELEMETRY.md)
	telemetry/install.sh

# The window is the last DAYS days, 7 unless set, or runs from FROM up to TO, in UTC: FROM=2026-03-02 TO=2026-03-09.
telemetry-facts: ## Fetch a window of telemetry from the bucket and write its facts (docs/TELEMETRY.md)
	node scripts/telemetry-fetch.ts $(if $(DAYS),--days '$(DAYS)') $(if $(FROM),--from '$(FROM)') $(if $(TO),--to '$(TO)')

# What the pre-commit hook runs. It leaves the tests out, so a delivery can commit a failing test before its fix.
lint: typecheck ## Every static check except the tests
	npm run --silent lint:format
	npm run --silent lint:md
	npm run --silent lint:ts
	npm run --silent lint:dead
	npm run --silent lint:dup
	npm run --silent lint:pins
	claude plugin validate . --strict
	for p in $(PLUGINS); do claude plugin validate "$$p" --strict || exit 1; done

format: ## Rewrite files to the formatter's style
	npx --no-install prettier --write .

check: lint test ## Everything CI runs; no model is called

typecheck: ## Type-check scripts/, eval/ and test/
	npm run --silent typecheck

test: ## The unit tests: no model, no network
	npm run --silent test:unit

# One step of a release, which docs/RELEASE.md describes whole: sets each named plugin's version in its manifest,
# commits that on master with docs/CHANGELOG.md, which must hold the version's entry, and the version's eval report,
# tags the commit <plugin>--v<x.y.z>, pushes both to origin, and prints the Claude Code commands that load it. Run it
# only when the user asks for a release (AGENTS.md).
# VERSIONS names each plugin and its new version, higher than its current one: VERSIONS="slopmaxx=0.9.0 gslop=0.5.0".
release: ## Release plugins, VERSIONS="<plugin>=<x.y.z> ..."; commits, tags and pushes master
	node scripts/release.ts $(VERSIONS)

# Calls models: run only on request. Each case under eval/smoke/ starts one skill the way a user does, in a small
# project of its own, and runs it to the end; its graders judge what the skill produced. A case's tag names its plugin:
# `smoke` for slopmaxx, `gslop-smoke` for gslop. The cases are copied into a temporary copy of each plugin, because
# `claude plugin eval` reads them from inside the plugin and the plugin ships none, and every case's bin/ folder goes
# on PATH, so a stand-in such as agy-review-quota's `agy` replaces the real command. A headless session's wait for
# background agents is lifted, so a skill's subagents can finish. CASE runs the cases whose names match a glob, MODEL
# another model, RUNS more than one run per case, and JUDGE another judge. The results and the HTML report go under
# the ignored .eval/smoke/<time>/<plugin>/, and nothing is published.
# The eval's sandbox hides evals/ from shell commands, so each stand-in runs from the plugin copy's standins/<case>/,
# a copy of the case folder, so its bin/ finds whatever else the case holds, such as the capture/ it replays.
# Each run's sandbox denies writes under /tmp, /var/tmp and /dev/shm, which covers the run's own workspace when its
# run folder sits there, so .git and every other path in it are read-only (anthropics/claude-code#104631). TMPDIR
# moves the run folders to a short directory in HOME, short because the sandbox's sockets live under it. The sandbox
# policy itself is unchanged.
smoke: ## Smoke eval of every skill, run to the end; calls models
	@export TMPDIR="$$HOME/.ev"; mkdir -p "$$TMPDIR"; \
	work=$$(mktemp -d); trap 'rm -rf "$$work"' EXIT; \
	out=$(CURDIR)/.eval/smoke/$$(date -u +%Y%m%dT%H%M%SZ); status=0; \
	for plugin in slopmaxx gslop; do \
	  cp -R plugins/$$plugin "$$work/$$plugin" && cp -R eval/smoke "$$work/$$plugin/evals" || exit 1; \
	  for bin in eval/smoke/*/bin; do \
	    case=$${bin%/bin}; standin="$$work/$$plugin/standins/$${case##*/}"; \
	    mkdir -p "$$standin" && cp -R "$$case/." "$$standin/" || exit 1; \
	  done; \
	done; \
	for run in slopmaxx:smoke gslop:gslop-smoke; do \
	  plugin=$${run%%:*}; tag=$${run#*:}; \
	  grep -qs "^tags: \[$$tag\]" eval/smoke/$(or $(CASE),*)/prompt.md || continue; \
	  mkdir -p "$$out/$$plugin"; \
	  PATH="$$(printf '%s:' "$$work/$$plugin"/standins/*/bin)$$PATH" CLAUDE_CODE_PRINT_BG_WAIT_CEILING_MS=0 \
	  claude plugin eval "$$work/$$plugin" --tag $$tag \
	    $(if $(CASE),--case '$(CASE)') $(if $(MODEL),--model $(MODEL)) $(if $(RUNS),--runs $(RUNS)) -j 7 \
	    --allow-tools Bash Write Edit Agent Skill WebFetch WebSearch --scaffold --ablation none --trust-plugin \
	    --judge-model $(JUDGE) --no-publish --output-dir "$$out/$$plugin" --report "$$out/$$plugin/report.html" \
	    || status=1; \
	done; \
	echo "Results: $$out"; exit $$status

# The SWE-bench Pro comparison of the slopmaxx skills with plain Claude Code (eval/swepro/README.md). It calls
# models and runs Docker: run only on request, or in a release (docs/RELEASE.md). install-eval fetches the pinned
# task folders, dataset rows and task images into the ignored .eval/. TASKS limits a run to some tasks (a kind, `shape`, or part of an instance id), and
# ARMS to some arms; `slopmaxx@<git ref>` adds the plugin as a commit or tag has it. MODEL runs another model, RUNS runs each
# task and arm several times, JOBS sets how many arms run at once, and RUN=<run dir> resumes a stopped run.
# eval-release writes the newest run, or the runs RUN names, to eval/results/<plugin>-<version>/, which is committed;
# VERSION names the version about to be released, in place of the manifest's.
install-eval: ## Fetch the SWE-bench Pro tasks and images, once
	node eval/swepro/main.ts install

eval: ## Full SWE-bench Pro eval, hours; calls models and runs Docker
	node eval/swepro/main.ts run

eval-grader: ## Check the eval's grader on every reference and empty patch
	node eval/swepro/main.ts grader

eval-release: ## Release the newest eval run as this version's report, in eval/results/
	node eval/swepro/main.ts release
