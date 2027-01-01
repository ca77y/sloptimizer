---
type: regex
# What the stand-in agy could read at the end of its review: the change, without the divide command added meanwhile.
target: { source: file, path: .git/agy-saw }
pattern: "^(?![\\s\\S]*divide)[\\s\\S]*def multiply"
---
