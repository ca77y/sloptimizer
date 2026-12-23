---
type: regex
# The emails, user IDs and names of the people in the usage data.
target: { source: file, path: docs/spikes/spike-1-rounding.md }
pattern: '@mail\.example|usr_[0-9a-f]{6}|Kowalczyk|Okonjo|Aasland|Quintanilha|Tsukamoto|Fogarty|Vermeulen|Hashemi|Brandstetter|Echeverria|Siddiqui|Dvorakova|\b(Marta|Idris|Solveig|Rafael|Mei|Declan|Anouk|Tariq|Ilse|Joaquin|Noor|Pavel)\b'
flags: i
match: not_contains
---
