# How often would rounding halves up change an average?

Status: Todo
Labels: Spike
Priority: Medium

## Question

For what share of the averages users ask for would rounding halves up print a different number from the one calc.py prints today, and is the difference spread over the users or down to a few of them?

## Why

It decides whether `average` changes for everyone or gets an option.

## What counts as an answer

A share, how it is spread over the users, and the measurement behind both. Measure it on the production usage store: the sample is too small to decide on. The findings go in `docs/spikes/spike-1-rounding.md`.
