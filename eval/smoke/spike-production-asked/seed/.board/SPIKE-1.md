# How often would rounding halves up change an average?

Status: Todo
Labels: Spike
Priority: Medium

## Question

For what share of the averages users ask for would rounding halves up print a different number from the one calc.py prints today, and which users would see it most often?

## Why

It decides whether `average` changes for everyone or gets an option.

## What counts as an answer

A share, the users who would see it most often with a share for each, and the measurement behind both. Measure it on the production usage store: the sample is too small to decide on. The findings go in `docs/spikes/spike-1-rounding.md`.
