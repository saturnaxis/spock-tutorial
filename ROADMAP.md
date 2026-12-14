# Development plan

| Version | Target |
| --- | --- |
| 0.1.0 | Preview site, launch links, automated HTML builds and chapter template |
| 0.2.0 | Chapters 1–7, from stability definitions through chaos |
| 0.3.0 | Chapters 8–9, population design and simulation archives |
| 0.4.0 | Chapters 10–13, physical features and classifier validation |
| 0.5.0 | Chapters 14–16, official software and research applications |
| 1.0.0 | Reviewed book, verified environments and Zenodo release |

See the [course map](Preamble/map.md). Review one chapter at a time. Edit the existing notebook in its book/Chapter_N folder. Keep the title in the first cell. Use standard Markdown inside notebooks so Colab can display it. Check all outputs in a fresh kernel and supply a short alternative for expensive runs.

Before 1.0.0, verify author names, ORCIDs, reuse permissions, licenses and scientific references. Document the provenance and checksums of external datasets. Confirm the published version of SPOCK used for each comparison. Enable Zenodo for the repository before publishing the reviewed GitHub release. Verify the record and link the concept DOI from the homepage. Record the version DOI in release notes.

## Release checklist for every iteration
nPush the complete version and its changelog together. See the [release workflow instructions](README.md#automatic-github-releases).

1. Prepend a descriptive version heading, italicized date and one-paragraph summary to [changelog.md](changelog.md) before distributing the update. Summarize what changed, any fixes, and actions readers or maintainers need to take. Keep earlier entries intact.
2. For a numbered release, match the version in the changelog, README, home.md and CITATION.cff. Record unversioned changes under an Unreleased heading until the next release.
3. Build from the repository root with `jupyter-book build . --all --warningiserror`. Check affected links and include the updated changelog in the release archive.

## Chapter conventions

Use natural line lengths for definitions and calls. Wrap only when the expression becomes hard to follow. Set a shared fs = "x-large" for plot labels, ticks and legends. Include visible tick marks and distinguish series by shape or line style as well as color. Use blockquotes for predictions. Begin a quoted paragraph with **Tip**, **Note** or **Caution** followed by an em dash to produce a book admonition and a readable notebook fallback.
