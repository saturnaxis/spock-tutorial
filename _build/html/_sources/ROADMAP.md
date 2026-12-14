# Development plan

| Version | Target |
| --- | --- |
| 0.1.0 | Preview site, launch links, automated HTML builds and chapter template |
| 0.2.0 | Chapters 1–7, from stability definitions through chaos |
| 0.3.0 | Chapters 8–9, population design and simulation archives |
| 0.4.0 | Chapters 10–13, physical features and classifier validation |
| 0.5.0 | Chapters 14–16, official software and research applications |
| 1.0.0 | Reviewed book, verified environments and Zenodo release |

See the [course map](book/map.md). Review one chapter at a time. Copy the template into book/, give it a unique lowercase filename with hyphens and add it to _toc.yml. Keep the title in the first cell. Use standard Markdown inside notebooks so Colab can display it. Check all outputs in a fresh kernel and supply a short alternative for expensive runs.

Before 1.0.0, verify author names, ORCIDs, reuse permissions, licenses and scientific references. Document the provenance and checksums of external datasets. Confirm the published version of SPOCK used for each comparison. Enable Zenodo for the repository before publishing the reviewed GitHub release. Verify the record and link the concept DOI from the homepage. Record the version DOI in release notes.
