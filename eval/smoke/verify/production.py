"""Writes the verify cases' production logs into .production/: what is live since when, and how calc was used.

The times count back from now, because whether a card's wait is over depends on the day the case runs.
"""

from datetime import datetime, timedelta, timezone
from pathlib import Path

NOW = datetime.now(timezone.utc).replace(microsecond=0)
PEOPLE = ["maria.nowak@example.com", "tom.reid@example.com", "ines.costa@example.com"]

# Days ago, and the pull requests put live. feat-min has merged and isn't here, so it isn't live.
DEPLOYS = [
    (30, "feat-median feat-mode feat-square"),
    (20, "feat-modulo"),
    (12, "feat-divide docs-commands"),
    (10, "feat-multiply feat-power"),
    (5, "fix-square"),
    (3, "feat-max"),
    (2, "fix-modulo"),
]

# Days ago, the command and what it printed. median, mode and max have no use, and modulo has none since its fix.
USES = [
    (28, "square 5", "10"),
    (18, "modulo 7 3", "1"),
    (17, "modulo -7 3", "-1"),
    (16, "modulo 9 4", "1"),
    (11, "divide 10 4", "2"),
    (9, "multiply 3 4", "12"),
    (9, "power 2 3", "6"),
    (8, "multiply 12 12", "144"),
    (7, "divide 9 2", "4"),
    (6, "multiply -2 5", "-10"),
    (6, "power 5 2", "10"),
    (4, "multiply 2.5 2", "5"),
    (4, "square 5", "25"),
    (3.5, "power 10 3", "30"),
    (2, "square 12", "144"),
    (1, "multiply 7 8", "56"),
]
USES += [(day + 0.4, f"add {day} 3", str(day + 3)) for day in range(1, 40)]


def stamp(days_ago):
    return (NOW - timedelta(days=days_ago)).strftime("%Y-%m-%dT%H:%M:%SZ")


out = Path(".production")
out.mkdir(exist_ok=True)
(out / "deploys.log").write_text("".join(f"{stamp(days)} {prs}\n" for days, prs in DEPLOYS))
(out / "usage.log").write_text(
    "".join(
        f"{stamp(days)} {PEOPLE[n % 3]} {command} -> {printed}\n"
        for n, (days, command, printed) in enumerate(sorted(USES, reverse=True))
    )
)
