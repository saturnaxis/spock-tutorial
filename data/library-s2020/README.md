# Chapter 9 integration records

Each JSON Lines file contains one record per line. The reference calculations use REBOUND 4.4.10, NumPy 2.3.5 and Python 3.12. Time is measured in initial inner periods during the integrations. Input periods are in years, masses in solar masses and angles in radians. The elements are astrocentric at epoch zero. The compact examples use this same convention.

| File | Rows | Purpose |
| --- | ---: | --- |
| [initial-conditions-s2020.jsonl](initial-conditions-s2020.jsonl) | 200 | Chapter 8 inputs with 100 paired families |
| [outcomes.jsonl](outcomes.jsonl) | 200 | One run per survey system at 50 steps per inner orbit |
| [demo-inputs.jsonl](demo-inputs.jsonl) | 24 | Four period ratios and six middle-planet phases |
| [demo-outcomes.jsonl](demo-outcomes.jsonl) | 48 | Each compact system at 50 and 100 steps per inner orbit |

Join by `system_id` within the corresponding sample. The demo join is one-to-many. Use `run_id` for individual runs. The SHA-256 value refers to the input object serialized by the Chapter 9 fingerprint function. The detector uses straight segments and fixed initial individual Hill radii. Planet numbers start at 1. The reporting step gives the event time. A null pair means no identified planet pair.

At the saved horizon of 500 orbits, `survival_label` is 1 for survival and 0 for a detected encounter through the deadline. Use null for unknown outcomes. The saved runs have no numerical failures. The failure in the notebook boundary test is synthetic. Recompute labels with the notebook function before using another horizon. Agreement at a shorter horizon cannot establish survival at a longer one.

To explore the sensitivity of a particular case, look up `demo-19` and `demo-20` in both compact files. Compare how the encounter times change when the step is halved. Late encounters can shift with platform and numerical precision.
