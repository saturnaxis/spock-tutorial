# Changelog

Entries appear newest first. Dates use YYYY-MM-DD. The [roadmap](docs/development/ROADMAP.md) lists upcoming milestones.

## v1.0.1 — Correct Zenodo license metadata

*2026-12-17*

The citation file now identifies the book license with a single SPDX string for Zenodo. Original code remains under MIT. A release check guards against list-valued license metadata. All chapters, data and licensing terms are unchanged.

## v1.0.0 — First stable edition

*2026-12-17*

Which of the orbits allowed by observations can survive over long times? This first stable edition follows that question through 16 chapters, from celestial mechanics and numerical integration to training and testing a stability classifier. The Kepler-431 and Kepler-307 examples show what a prediction can tell us and where its limits matter.

The source archive includes runnable notebooks, saved results, interactive figures, an audio introduction and a transcript. Start with the [online book](https://saturnaxis.github.io/spock-tutorial/home.html) or follow the README to run locally. Original book content uses CC BY 4.0 and original code uses MIT, with exceptions documented in LICENSE.md.

This edition preserves the scientific material and reference data from v0.6.3.

## v0.6.3 — Prepare the repository for the stable edition

*2026-12-17*

All 16 chapters retain their scientific content. The preamble now has one source, the README links to issue reporting and release information, and contributor guides and historical audits live under docs. Automated checks compare the release and citation versions before publication.

## v0.6.2 — Citation and reuse

*2026-12-17*

The citation page includes a book reference, BibTeX and a figure credit. Original text and figures use CC BY 4.0 and original code uses MIT. The HTML build bundles both licenses. GitHub citation metadata and Zenodo instructions accompany this edition.

## v0.6.1 — Listen to the NotebookLM introduction

*2026-12-17*

The homepage plays the supplied NotebookLM overview locally, with an MP3 fallback, transcript, playback speed and ten-second skips. The original M4A is available for download.

## v0.6.0 — An optional listening guide and reproducibility checks

*2026-12-17*

The opening page includes an offline audio introduction, a transcript and an MP3 download. The build checks local links, media alternatives, heading links and the numerical assumptions of the Chapter 16 activities.

## v0.5.7 — Plain headings and Kepler-307 follow-up experiments

*2026-12-17*

Review links appear in the prose. Chapter 16 adds linked projections of a synthetic timing sample and a comparison of four ways to allocate a fixed integration budget.

## v0.5.6 — Which orbits survive?

*2026-12-17*

Twelve new figures connect initial configurations to encounter times, features, tree branches and survival scores. Every chapter revisits the orbital interpretation. Section links lead back to derivations and Tamayo et al. (2020) links open the Harvey Mudd College copy. Activity frames follow their contents. Summations use display style and the Chapter 16 comparison uses two aligned rows.

## v0.5.5 — Follow one system from a prediction to an independent test

*2026-12-16*

The walkthrough in Chapters 8–12 now follows development family 60. Chapter 13 opens the reserved systems in a separate explorer. Chapter 16 returns to the ten-day orbit and distinguishes resampling within strata from drawing whole families. Revised prompts, notation, portable links and the guide map connect the five units. Chapter 2 calculations and plots were regenerated in order. The saved classifier, simulations and published comparisons are unchanged.

## v0.5.4 — Kepler-307 and the limits of prediction

*2026-12-16*

Chapter 16 compares the published binary and probability-weighted analyses of Kepler-307. Three interactive figures explore phase drift near 5:4, the minimum false positive rate and errors hidden by an accurate total. A worked sampling example shows how to prioritize follow-up integrations while estimating survival across the posterior.

## v0.5.3 — How much does the prior matter?

*2026-12-16*

Chapter 15 expands the original 192 configurations to 1,500 saved SPOCK predictions. Compare joint and marginal limits, vary the score cutoff alongside continuous weights and inspect the effect of three eccentricity priors. Two optional Watch lessons cover transit timing and importance sampling. The notebook carries its own compact snapshot. New simulations use the separate package environment.

## v0.5.2 — Constraining Kepler-431

*2026-12-16*

Chapter 15 follows 192 orbital configurations for three planets through SPOCK 2.1.1. Translate eccentricity vectors, compare two projections and inspect the effect of a score cutoff on the 84th percentile. The chapter compares marginal and joint constraints and score weighting with the published experiment. The notebook uses saved scores and the book environment. The repository includes separate regeneration instructions.

## v0.5.1 — Follow a SPOCK prediction

*2026-12-16*

Chapter 14 adds three browser activities. Map adjacent trios onto feature rows, compare the secular window with the original fixed window and follow seven saved configurations through predict_stable. The notebook calculates Fréchet bounds and distinguishes the early-stop override from a small positive score. Two optional Watch lessons cover the original classifier and the choice of orbital coordinates. The standard book environment and archived predictions are unchanged.

## v0.5.0 — Inside the SPOCK package

*2026-12-16*

Chapter 14 opens the research applications unit with seven four-planet integrations. Inspect the two trio clocks, eleven features, class scores and early-stop rule in SPOCK 2.1.1. The notebook stores the seven runs in a compact, collapsed setup cell. Use the separate package environment only to regenerate them. The sidebar and search overlay now use intrinsic icon sizes. The wide search overlay expands to 62.5rem. Remove the old root _static/lab-ui.css and _static/lab-ui.js files when updating an existing checkout.

## v0.4.12 — From a planetary system to a validated prediction

*2026-12-16*

Chapters 8–13 trace a reserved start through two integrations, ten features, a fitted tree and validation. A family view shows the three sample partitions. Chapter 13 adds bootstrap, mass and precision experiments and Watch lessons on calibration and resampling. The release includes an updated media audit.

## v0.4.11 — Two views of orbital dynamics

*2026-12-16*

Chapters 5 and 7 add a normal-mode explorer and synchronized views of planet separation and tangent growth. Chapters 5–7 connect the clocks, distances and perturbation norms to Chapter 4. The existing planetary mode plot retains its distinct angular momentum budget.

## v0.4.10 — From orbital clocks to chaos

*2026-12-16*

Chapters 2 and 3 connect a single-core runtime to a survey estimate and distinguish numerical error from orbital spacing. Chapter 5 works through two modes and their beat. Chapter 6 opens with two equal period ratios and follows the pendulum from small oscillations to the separatrix. Chapter 7 links the saved experiments and the derivation, with an example of uncertainty in position and momentum. The integrations and saved data are unchanged.

## v0.4.9 — Exploring the guide without installation

*2026-12-16*

The homepage opens with a browser experiment. Getting started covers personal computing, larger surveys and troubleshooting. A linked glossary collects the notation and the guide map marks planned chapters. The HTML preview includes MathJax, saved plot descriptions and corrected horizon instructions. The two Chapter 5 activities declare their language and document titles.

## v0.4.8 — Normalized orbits and the pendulum model

*2026-12-16*

Chapter 4 uses the stellar mass, inner semimajor axis and inner period as units throughout its calculations and five figures. Regenerated integrations change some chaotic encounter records. Chapter 6 links a pendulum, phase portrait and continuous angle in Figure 6.1. The planetary scan is now Figure 6.2. The style guide emphasizes independent exploration.

## v0.4.7 — Interpreting validation results

*2026-12-16*

Chapter 13 now counts survivor–encounter pairs, checks the evidence near a score of 0.8, follows one family bootstrap draw and separates the effects of prevalence and classifier performance. A paired example traces f78-4 across both mass settings. The interactive and video audit identifies potential additions.

## v0.4.6 — Validating stability predictions

*2026-12-16*

Chapter 13 completes Unit IV. The frozen Chapter 12 classifier predicts outcomes for reserved families and a second set of integrations with twice the planet mass. Three interactive figures explore threshold decisions, ROC and precision–recall curves, and calibration. The release includes a family bootstrap, a StatQuest Watch lesson and reproducible score tables.

## v0.4.5 — Log loss and leaf corrections

*2026-12-15*

Chapter 12 adds three interactive figures for individual log loss, regularized leaf updates and a comparison of four predictions for each development system. A DataCamp Watch lesson accompanies the loss calculation. The learning curves and odds trace are now Figures 12.3 and 12.4. Rebuild the book to refresh the interactive assets.

## v0.4.4 — Chapter 12 setup and Python compatibility

*2026-12-15*

The first two Chapter 12 inputs now open in separate dropdowns. The sample count stays visible. The environment and build workflow use Python 3.11. The notebook and saved classifier use XGBoost 3.2.0.

## v0.4.3 — Training a stability classifier

*2026-12-15*

Chapter 12 trains XGBoost on a new 480-system experiment and compares constant, spacing and boosted predictions. Two interactive figures trace development loss and individual score updates. The release includes the measurements, fitted trees, recipe and StatQuest classification video. Refresh the environment for XGBoost before running the notebook.

## v0.4.2 — Classification with decision trees

*2026-12-15*

Chapter 11 fits a classification tree to nine systems from Chapter 10. Three interactive figures let readers compare Gini gains, trace a decision across a feature plane and refit the tree with each system held out. The notebook includes a standalone data snapshot and a StatQuest video. Rebuild the HTML book to load the new activities.

## v0.4.1 — Statistical summaries and feature engineering

*2026-12-15*

Chapter 10 adds five Watch videos, including Kishan Manani’s PyData talk. Figure 10.2 links the history to a histogram and compares five summary statistics with and without the largest observation. The comparison leaves the feature rows and archived data unchanged. Rebuild the HTML book to see the new controls and players.

## v0.4.0 — Physically motivated features

*2026-12-15*

Chapter 10 opens Unit IV with the ten summaries from Tamayo et al. (2020) and compares their fixed measurement window with the updated secular clock. Three activities explore eccentricity geometry, inspect individual samples and audit row eligibility. The data/features folder contains measurements and separate targets for the short Chapter 9 experiment. Run the notebook independently or rebuild the book to use the saved examples. A shared dropdown font fixes clipped selections on some Chromium installations. No additional dependencies are required.

## v0.3.2 — Sampling and survival experiments

*2026-12-15*

Explore how the sampling coordinate affects a survey, keep family members together, test encounter detectors and compare survival estimates under incomplete observation. Chapter 8 adds resonance layers to the coverage map. The Chapter 2 survey planner now offers the measured stopping times from Chapter 9. Two Watch videos introduce importance sampling and survival analysis. Rebuild the HTML book for the new controls. The archived integrations are unchanged.

## v0.3.1 — Building a library of labeled integrations

*2026-12-15*

Chapter 9 records the outcomes of 200 survey integrations and compares two timesteps for 24 compact examples. Two interactive figures explore horizon changes and paired outcomes. Run the notebook to create a local copy of the library or open the reference files under data/library-s2020. The README now guides readers through the notebooks and data. Publishing instructions moved to MAINTAINERS.md. The green Orbital Vulcan logo appears in the book navigation. The HTML build includes PNG and ICO favicons and an Apple touch icon. Rebuild the book to apply the new branding.

## v0.3.0 — Designing a training population

*2026-12-15*

Chapter 8 opens Unit III with a survey budget calculator and paired maps of broad and 3:2-focused samples. The notebook saves 200 unlabeled configurations, keeps related systems together and checks all 600 periods in REBOUND. The style guide now covers sampling distributions, family partitions and reproducible initial conditions. Rebuild the book and run Chapter 8 to save the input file for Chapter 9. Shared interactive assets now load only within their frames. No new dependencies are required.

## v0.2.9 — Interactive controls and orbital gap comparison

*2026-12-15*

The 19 browser activities in Chapters 1–7 now share a Reset control and responsive styling. Chapter 4 uses labeled choices and checkboxes for discrete settings. Figure 4.1 counts how many radii of each convention fit across the same gap. Chapter 5 shows the selected angle and time window alongside the controls. The calculations and Python widgets are unchanged.

## v0.2.8 — Watch admonitions

*2026-12-15*

All seven videos now appear in violet Watch admonitions with their viewing questions and direct links. Players stay visible. Rebuild the book to apply the styling in light and dark modes. The notebooks and video selections are unchanged.

## v0.2.7 — Inline YouTube players

*2026-12-15*

All seven players appear directly in Chapters 3–7 using sphinxcontrib-youtube and the standard YouTube domain. Chapter 6 keeps both excerpts in a single player. Refresh requirements.txt dependencies before rebuilding. YouTube controls sign-in and ads.

## v0.2.6 — Seven optional videos for Chapters 3–7

*2026-12-15*

Expand Watch here to load a video beside its viewing question. Select either pendulum excerpt in Chapter 6 or open the full lecture. Direct YouTube links work independently of the book extension. Rebuild the book to include the players. Calculations and saved figures are unchanged.

## v0.2.5 — Chapters 1–7 — Voice and reading guide

*2026-12-15*

The seven chapters now use a common voice for opening questions, worked examples, activities and conclusions. References to Murray & Dermott point to the relevant chapter in plain text. The style guide covers mechanics diagrams, numerical evidence, duplicate plots and optional videos. See Video_audit.md for editorial recommendations. Rebuild the book to pick up the text changes. The numerical experiments and saved outputs are unchanged.

## v0.2.4 — Chapter 7 — From chaos indicators to classifier performance

*2026-12-15*

Compute the two Table 1 chaos features on 80 requested epochs. Compare labels across nine shadow trajectories and explore the published classifier rates for resonant and random test sets. Rebuild the book for all three activities. Duplicate static plots are available through output dropdowns.

## v0.2.3 — Hamiltonian mechanics and Chapter 7

*2026-12-15*

Chapters 5 and 6 derive secular modes and resonant libration from Hamiltonian mechanics. Chapter 7 connects eigenvalues, tangent maps and Lyapunov exponents to MEGNO. Compare five diagnostic histories with separate outcomes, then test nine nearby initial conditions at two WHFast resolutions and with IAS15. Rebuild the book to include the new diagrams and interactive record.

## v0.2.2 — Chapter 6 — Mean-motion resonances

*2026-12-14*

Figures 5.1, 5.2 and 6.1 now open with the interactive view. Expand the output beneath each activity to see its saved plots.

Explore 24 REBOUND trajectories near 3:2. Compare critical angles, mean conjunctions and sampled distances at fixed period ratio. Two finer integrations check the phase comparison. The notebook and offline activity share the same cases and windows.

 
## v0.2.1 — Chapter 5 — Secular dynamics and eccentricity exchange

*2026-12-14*

Compare linear secular theory with two REBOUND timesteps, rotate periapses and explore how the measurement window affects both eccentricity combinations in a three-planet system.

## v0.2.0 — Chapter 4 — Planet packing and Hill stability

*2026-12-14*

Unit 2 opens with a worked comparison of two Hill radius conventions. Students vary orbital spacing and initial phase in a three-planet survey, interpret runs that reach the observation limit and calculate the two crossing features used by SPOCK.

- Clarify the individual Hill radii in Figures 4.1–4.3 with amber disks, a magnified outer planet and a shortcut to the encounter.
- Keep Python interactive code in a dropdown and omit its duplicate output from the compiled pages in Chapters 2–4. Static figures remain visible.
- Write the Hill spacing conversion with Δ/2 as the leading factor to separate the 2 from the cube root of 3.
- Use `t_max reached` throughout the guide for integrations that finish the full interval without a detected encounter.
- Add 36 REBOUND integrations and 12 matched timestep checks with a regeneration script.
- Expand Chapter 4 to five interactive figures covering orbital geometry, equal-spacing chains, four REBOUND encounter replays, timestep sensitivity and near/far feature assignment.
- Update navigation and citation metadata. Rebuild the book from the root to include the new activities.

## v0.1.15 — Dynamical foundations development map and release conventions

*2026-12-14*

The next unit has a chapter-by-chapter plan for connecting planetary dynamics to the ten original SPOCK features. Each unit keeps its own minor version, with separate releases for each chapter.

- Added the Unit 2 development map and updated the roadmap and style guide.
- Preserved the student notebooks and reserved v0.2.0 for Chapter 4.

## v0.1.14 — Logarithmic energy histories and timestep convergence

*2026-12-14*

Chapter 3 now separates growth of the sampled energy-error envelope over time from the effect of changing the integrator timestep.

- Both Python and browser views use log–log axes and show the first positive sample.
- Added a slope-two comparison normalized to the 25-step run, with the selected resolution highlighted in both panels.

## v0.1.13 — Chapter 3 — Numerical experiments with REBOUND

*2026-12-14*

Build a three-planet system, compare fixed timesteps and measure the cost per update for the survey estimate in Chapter 2.

- Added orbital snapshots and a convergence comparison using saved REBOUND data in the browser and live calculations in Python.
- Pinned REBOUND 4.4.10 and included a data regeneration script.
- Expanded the style guide with simulation, timing and interactive validation conventions.

## v0.1.12 — Interactive scaling experiments in Chapter 2

*2026-12-14*

Explore timestep resolution, periapse passage, secular windows, parallel workloads and the cost of long-lived systems directly in the browser or through Python widgets in a running notebook.

- The classic book build generates five self-contained HTML activities. GitHub Pages requires no Python server.
- Install the updated requirements for local Python widgets. The new build uses _ext/scaling_labs.py, scripts/scaling/ and _static/lab-size.js. The old _static/budget.js is retired.

## v0.1.11 — Chapter 2 — The cost of long integrations

*2026-12-14*

Estimate the compute time for 1,000 configurations and explore how a small fraction of long runs can dominate the budget.

- Added a standalone Python walkthrough, two cost plots and a browser calculator with a 24-hour allocation.
- Compared the timestep and measurement window in the 2020 analysis with the updated FeatureClassifier. The pilot timings and survey population are illustrative.

## v0.1.10 — A practical introduction to SPOCK’s two integration windows

*2026-12-14*

You can now compare the 2020 measurement window with the updated classifier’s secular timescale using a four-planet example.

- Replaced the end-of-chapter quiz and solutions with practical guidance on recording a prediction.
- Added notes on the default cap, trio-specific feature and unchanged prediction horizon.
- Removed development messages from published pages and updated the writing conventions and template.

## v0.1.9 — Chapter style guide and review checklist

*2026-12-14*

Authors can compare each new lesson with Chapter 1 using the examples and review checklist in [Style_guide.md](docs/development/Style_guide.md).

- Documented notebook structure, scientific notation, coding style, figure defaults, cell visibility, callouts and interactive exercises.
- Linked the guide from the README and roadmap. The student-facing navigation is unchanged.

## v0.1.8 — Expandable plotting code

*2026-12-14*

Students can focus on the figures and expand the plotting code when needed. Imports, functions and calculations remain visible by default.

- Applied `hide-input` only to the two Chapter 1 cells that produce figures. All outputs remain visible.
- Updated the reading guide and the plotting convention for future chapters.

## v0.1.7 — Chapter folders grouped under book/

*2026-12-14*

All 16 chapters now live under `book/`, keeping the repository root easier to navigate while preserving the existing build command.

- Updated the table of contents, course map, homepage and README.
- Retained the root-level Preamble and build configuration. When upgrading, move local chapter edits into the matching new folders and remove the old root-level chapter copies.

## v0.1.6 — Descriptive release titles and summaries

*2026-12-14*

Every changelog entry now opens with a short explanation of what changed. Future GitHub releases will display the same descriptive titles.

- Updated the release workflow to publish the descriptive heading as the GitHub release title while keeping the version tag unchanged.
- Documented the new format in the README and release checklist.

## v0.1.5 — Interactive survival timeline and orbit plots

*2026-12-14*

Students can compare aligned and anti-aligned orbits and move the survival horizon to see when an outcome becomes uncertain.

- Added paired orbital geometry plots and enlarged tick labels, axes and markers with shared font settings.
- Added an offline JavaScript horizon slider and endpoint checks to Chapter 1. The independent Python exercise remains available in Colab.
- Added prediction blockquotes and portable tips, notes and cautions. Include _ext/ and _static/ when updating.

## v0.1.4 — Chapter 1 — Predicting the future of planetary systems

*2026-12-14*

The first full lesson uses six synthetic integrations to show how the observation window affects a planetary survival label.

- Published Chapter 1 with radial overlap calculations, a timeline plot and exercises on incomplete integrations and stability labels. The six example records are synthetic.
- Added Matplotlib 3.10.8 to requirements.txt. Existing local builders can use the saved outputs. Install Matplotlib in the notebook environment to rerun the plot.
- Updated the homepage and course map. Chapters 2–16 remain outlines.

## v0.1.3 — Sixteen chapters across five parts

*2026-12-14*

Students can navigate the full course outline and open each chapter as a separate notebook.

- Organized the book into an unnumbered Preamble and five numbered parts following the Modern Physics directory convention.
- Added 16 chapter outlines with guiding questions and linked exercises in the course map. Full lessons will follow individually.
- Moved the former book/ files to Preamble/. When upgrading, retire the old book/ directory after preserving local edits.
- Updated notebook validation to follow the table of contents. Only notebooks containing code start a kernel.

## v0.1.2 — Automated GitHub releases

*2026-12-14*

A successful build on main can now publish a tagged release directly from the newest changelog entry.

### Added

- GitHub Actions publishes the newest numbered changelog entry after the notebook and book checks pass on main. The release points to the checked commit and uses this entry as its notes.
- Existing releases and Unreleased entries are skipped. A pre-existing tag without a release requires review.

### Maintainer action

Upload the workflow and changelog together. The release job needs permission to write repository contents. Pages deployment runs independently after the same checks.

## v0.1.1 — Release history and review checklist

*2026-12-14*

Maintainers can now track changes between downloads and follow a shared checklist before distributing an update.

### Added

- Added this repository changelog and linked it from the README.
- Added a release checklist to the roadmap so every iteration includes a dated summary.

### Compatibility

The book layout, notebook content, dependencies and build command are unchanged. Keep using `jupyter-book build . --all` from the repository root.

## v0.1.0 — Classic Jupyter Book preview

*2026-12-14*

The first preview lets students run the orbital clocks exercise in Colab and lets instructors build the site with Jupyter Book 1.0.4.

### Initial preview

- Introduced the scientific overview, getting-started guide, course map, bibliography and chapter template.
- Added the Orbital clocks notebook, Colab launch links, notebook checks and a GitHub Pages workflow.

### Revisions during preview testing

- Converted the initial Jupyter Book 2 preview to Jupyter Book 1.0.4 with Sphinx Book Theme 1.1.4 to match the existing teaching environment.
- Moved the configuration, table of contents and homepage to the repository root so the existing build script could find them.
- Restored the chapter files under `book/` and updated navigation, notebook discovery and Colab links. The maintainer confirmed this layout worked.
