# Development plan

All 16 chapters are available. The tables below record development history. The next milestone is the first stable archive on Zenodo.

| Release family | Unit | Chapter scope |
| --- | --- | --- |
| v0.1.x | I · The planetary stability problem | Infrastructure and Chapters 1–3 |
| v0.2.x | II · Dynamical foundations | Chapters 4–7 |
| v0.3.x | III · Building a simulation library | Chapters 8–9 |
| v0.4.x | IV · Constructing SPOCK | Chapters 10–13 |
| v0.5.x | V · Research applications | Chapters 14–16 |
| v0.6.x | Book-wide review | Access, navigation and reproducibility |
| v1.0.0 | Reviewed guide | Verified environments and Zenodo release |

## Unit IV
 
Unit IV begins with measurements from a short orbit history. Chapter 11 combines two measurements in a decision tree and examines how its predictions change after refitting. Chapter 12 compares a boosted classifier with spacing rules on a larger population split by family. Chapter 13 tests those predictions on reserved families and doubles the planet masses to probe transfer.

| Release | Chapter |
| --- | --- |
| v0.4.0 | 10 · [Physically motivated features](../../book/Chapter_10/feature-engineering.ipynb) · complete |
| v0.4.1 | Chapter 10 · Statistical summaries and five Watch videos · complete |
| v0.4.2 | 11 · [Classification with decision trees](../../book/Chapter_11/decision-trees.ipynb) · complete |
| v0.4.3 | 12 · [Training a stability classifier](../../book/Chapter_12/training.ipynb) · complete |
| v0.4.4 | 12 · Collapsible setup and XGBoost 3.2.0 · complete |
| v0.4.5 | 12 · Log loss, leaf corrections and four-model comparison · complete |
| v0.4.6 | 13 · [Validating stability predictions](../../book/Chapter_13/validation.ipynb) · complete |
| v0.4.7 | 13 · Worked validation examples and [media audit](../audits/Chapter_13_audit.md) · complete |
| v0.4.8 | 4 and 6 · Normalized orbits and an interactive pendulum · complete |
| v0.4.9 | Browser-first entry, glossary, offline math and plot descriptions · complete |
| v0.4.10 | Worked examples in computational cost, numerical diagnostics and dynamical foundations · complete |
| v0.4.11 | Mode superposition, tangent growth and normalized units · complete |
| v0.4.12 | Simulation library and statistical interpretation · complete |

## Unit V · Research applications

| Release | Chapter |
| --- | --- |
| v0.5.0 | 14 · [Inside the SPOCK package](../../book/Chapter_14/spock-source.ipynb) · complete |
| v0.5.1 | 14 · Trio membership, integration windows, classifier walkthrough and probability bounds · complete |
| v0.5.2 | 15 · [Constraining Kepler-431](../../book/Chapter_15/kepler-431.ipynb) · complete |
| v0.5.3 | 15 · Prior sensitivity, joint limits and score weighting · complete |
| v0.5.4 | 16 · Kepler-307 and the limits of prediction · complete |
| v0.5.5 | 1–16 · Editorial continuity and independent validation · complete |
| v0.5.6 | 1–16 · Orbit bundles, section links and responsive figures · complete |
| v0.5.7 | Plain headings and Kepler-307 follow-up experiments · complete |
| v0.6.0 | An optional listening guide and reproducibility checks · complete |
| v0.6.3 | Repository cleanup and release checks · complete |
| v0.6.2 | Citation and reuse · complete |
| v0.6.1 | Listen to the NotebookLM introduction · complete |

## Unit III
 
Unit III starts with sample design. Chapter 9 attaches integration outcomes to the saved system identifiers.

| Release | Chapter |
| --- | --- |
| v0.3.0 | 8 · [Designing a training population](../../book/Chapter_8/training-population.ipynb) · complete |
| v0.3.1 | 9 · [Building a library of labeled integrations](../../book/Chapter_9/stability-labels.ipynb) · complete |
| v0.3.2 | Chapters 8–9 · Sampling, family splits, encounter detection, survival estimation and measured survey costs · complete |

## Unit II

See the [Unit 2 development map](Unit_2_development_map.md) for experiments, proposed interactives, scientific references and chapter-level validation.

| Release | Chapter |
| --- | --- |
| v0.2.0 | 4 · [Planet packing and Hill stability](../../book/Chapter_4/planet-packing.ipynb) · complete |
| v0.2.1 | 5 · [Secular dynamics and eccentricity exchange](../../book/Chapter_5/secular-dynamics.ipynb) · complete |
| v0.2.2 | 6 · [Mean-motion resonances](../../book/Chapter_6/mean-motion-resonances.ipynb) · complete |
| v0.2.3 | 7 · [Chaos and predictability](../../book/Chapter_7/chaos.ipynb) · complete |
| v0.2.4 | 7 · Table 1, shadow outcomes and classifier comparisons · complete |
| v0.2.5 | Chapters 1–7 · Editorial review and style guide update |
| v0.2.6 | Chapters 3–7 · Optional video players |
| v0.2.7 | Chapters 3–7 · Inline Sphinx YouTube players |
| v0.2.8 | Chapters 3–7 · Watch admonitions |
| v0.2.9 | Chapters 1–7 · Responsive interactive controls and orbital gap comparison |

See the [course map](../../Preamble/map.md). Review one chapter at a time. Edit the existing notebook in its book/Chapter_N folder. Keep the title in the first cell. Use standard Markdown inside notebooks so Colab can display it. Check all outputs in a fresh kernel and supply a short alternative for expensive runs.

The initial scientific review is complete. Record corrections in the changelog and publish them as updates. Before 1.0.0, check attribution and reuse permissions for external material. Document the provenance and checksums of external datasets. Confirm the published version of SPOCK used for each comparison. Enable Zenodo for the repository before publishing the reviewed GitHub release. Verify the record and link the concept DOI from the homepage. Record the version DOI in release notes.

## Release checklist for every iteration

Push the complete version and its changelog together. See the [release workflow instructions](MAINTAINERS.md#automatic-github-releases).

1. Prepend a descriptive version heading, italicized date and one-paragraph summary to [CHANGELOG.md](../../CHANGELOG.md) before distributing the update. Summarize what changed, any fixes, and actions readers or maintainers need to take. Keep earlier entries intact.
2. For a numbered release, match the version in the changelog, README, home.md and CITATION.cff. Record unversioned changes under an Unreleased heading until the next release.
3. Build from the repository root with `jupyter-book build . --all --warningiserror`. Check affected links and include the updated changelog in the release archive.

## Chapter conventions

Read [Style_guide.md](Style_guide.md) before drafting and use its checklist before release. Use Chapter 1 for pacing, Chapter 2 for interactive controls and Chapter 3 for simulation checks.
