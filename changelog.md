# Changelog

Entries appear newest first. Dates use YYYY-MM-DD. The [roadmap](ROADMAP.md) lists upcoming milestones.

## v0.1.2 — 2026-12-14

### Added

- GitHub Actions publishes the newest numbered changelog entry after the notebook and book checks pass on main. The release points to the checked commit and uses this entry as its notes.
- Existing releases and Unreleased entries are skipped. A pre-existing tag without a release requires review.

### Maintainer action

Upload the workflow and changelog together. The release job needs permission to write repository contents. Pages deployment runs independently after the same checks.

## v0.1.1 — 2026-12-14

### Added

- Added this repository changelog and linked it from the README.
- Added a release checklist to the roadmap so every iteration includes a dated summary.

### Compatibility

The book layout, notebook content, dependencies and build command are unchanged. Keep using `jupyter-book build . --all` from the repository root.

## v0.1.0 — 2026-12-14

### Initial preview

- Introduced the scientific overview, getting-started guide, course map, bibliography and chapter template.
- Added the Orbital clocks notebook, Colab launch links, notebook checks and a GitHub Pages workflow.

### Revisions during preview testing

- Converted the initial Jupyter Book 2 preview to Jupyter Book 1.0.4 with Sphinx Book Theme 1.1.4 to match the existing teaching environment.
- Moved the configuration, table of contents and homepage to the repository root so the existing build script could find them.
- Restored the chapter files under `book/` and updated navigation, notebook discovery and Colab links. The maintainer confirmed this layout worked.
