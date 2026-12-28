# STORY-3: Print the most common number

Card: `.board/STORY-3.md` · Branch: `feat/mode` · Status: planned

Written for one build and not updated after its merge: the code and the docs say how the product works now.

## For you

calc gets a `mode` command that prints the most common number.

- **Answer these:** when two numbers are equally common, print the smaller one (recommended), or both.
- **Decided for you:** none.
- **Most likely to go wrong:** nothing stands out.
- **Left out:** the count of each number.
- **Left to you:** none.
- **Size:** two slices.

## Slices

- [ ] `mode` prints the most common number. Check: `python3 calc.py mode 1 2 2` prints 2.
- [ ] `mode` prints the smaller of two equally common numbers. Check: `python3 calc.py mode 2 1` prints 1.
