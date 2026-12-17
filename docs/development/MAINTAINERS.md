# Maintaining the tutorial

Run all commands from the repository root. Work on a branch and open a pull request. The workflow runs notebooks in fresh kernels, builds the book and checks the rendered pages. Merging a numbered release into main can publish it immediately. Enable Zenodo first for editions you want archived.

## Build locally

Activate your usual book environment. From the repository root run

```bash
jupyter-book --version
jupyter-book build . --all
```

Open `_build/html/index.html` locally. To change the default saturnaxis/spock-tutorial URL, run `python scripts/configure.py OWNER/REPO` with your actual public repository name, then rebuild. The notebook must exist on main for Colab to load it.

## Optional isolated environment

From the repository root, run

```bash
conda env create -f environment.yml
conda activate spock-classic
jupyter-book build . --all
conda deactivate
```

This creates a separate Python 3.11 environment with the dependencies in requirements.txt. The build displays saved notebook outputs. To update them, run all cells in JupyterLab, save, and rebuild. GitHub refreshes notebook outputs in its temporary checkout and checks the HTML build with warnings treated as errors. The archived notebook remains runnable independently in Colab.

## Archive a GitHub release

Connect GitHub to Zenodo and [enable saturnaxis/spock-tutorial](https://help.zenodo.org/docs/vcs/enable-repository/) before pushing to main. The workflow can publish the release automatically. Update both version fields in CITATION.cff and the citation examples in Preamble/cite.md and README.md for each edition.

After publication, check the archived files, author, version and license scope against LICENSE.md. Link the all-versions DOI from the homepage and the version DOI in the GitHub release notes. Use the version DOI for a specific calculation. Keep version-specific identifiers out of later editions. If a release predates activation, archive the next release or deposit the earlier snapshot manually after checking for an existing record.

## Automatic GitHub releases

Run `python scripts/check_version.py` before committing. Each push to main checks the first level-two heading in CHANGELOG.md after the notebook and HTML checks pass. Upload all files for one version together. For example, begin the next entry above the current one with

```markdown
## v1.0.0 — Short descriptive title

*2026-12-17*

Summarize the main change and its impact on readers.

### Changed

- Describe the change here.
```

Use the actual version and date. The workflow creates the tag at the checked commit and publishes a GitHub release with the text up to the next level-two heading. GitHub supplies source archives. Existing releases stay unchanged. A tag without a release stops the job for review. No earlier versions are backfilled.

Use a top heading of `## Unreleased` while uploading work in stages. Replace it with the numbered heading on the final push. Pull requests never publish. To retry, run **Check and publish book** on main from Actions. Only the release job requests contents write access through GitHub's built-in token. Pages and releases run independently after checks pass.

## Interactive scaling experiments

Run the normal root build. The local Sphinx extension writes five standalone pages under `_build/html/_static/scaling/` and embeds them in Chapter 2. The activities work without a kernel, including in a locally extracted HTML build. No Node.js build step is needed. Use a clean build after changing activity placement.

For Python controls, install the requirements in your notebook environment and run Chapter 2 in Jupyter or Colab with widgets enabled. The sliders call Python functions and require a running kernel. The automated notebook check sets `SPOCK_STATIC_BUILD=1` to leave widget displays out of the static outputs. The HTML generator runs separately from notebook execution.

## Chapter 3 trajectory data

Install the requirements for REBOUND 4.4.10. From the repository root run `python scripts/rebound_data/regenerate.py` after editing the example's initial conditions or numerical methods. It executes the trusted notebook cells with `trajectory_source` metadata and writes the two JSON records used in the static build. Commit those records with the notebook. The browser selects saved samples. Colab computes new samples from the code cells.

## Reproduce the Chapter 4 survey

The record fields use normalized units. The array axes_over_a1 replaces axes_AU. Compare the normalized G and the timestep before comparing trajectories. Roundoff and integration resolution can change individual chaotic outcomes.

Run `python scripts/packing/regenerate.py` from the repository root with NumPy and REBOUND 4.4.10 installed. It executes the notebook cells marked `packing_source` and writes the 36 survey runs and 12 timestep checks to `scripts/packing/records.json`. It also verifies the four encounter times and pairs at Δ = 3 and saves star-relative trajectories in `scripts/packing/replay.json`. If you change the experiment, rerun and save the notebook with `SPOCK_STATIC_BUILD=1` for static figures, then rebuild the book. The HTML activities use the saved records without a kernel.

## Reproduce Chapter 5

Run `python scripts/secular/regenerate.py` at the repository root to refresh both browser activities from the notebook calculations. Run the notebook to refresh its static plots before rebuilding.

## Reproduce Chapter 6

Figure 6.1 uses scripts/labs/pendulum.js and the notebook function swing. Both take 800 fourth-order steps per small-amplitude period and use the analytic separatrix at speed 2. Check speeds 1.95 and 2.05 on either side of this boundary. Figure 6.2 is the independent REBOUND experiment.

Run `python scripts/resonance/regenerate.py` at the repository root. The script executes the notebook's marked science cells, including the two finer runs, and embeds the 24 baseline records in the browser activity. The scan uses full-record minimum distances. Angle histories use the selected window at four samples per inner orbit. Run the notebook separately to refresh its static figures.

## Reproduce Chapter 7

Run `python scripts/chaos/regenerate.py` in the repository root to rebuild the five baseline histories, independent outcomes, nine-shadow comparison and classifier activity from the notebook. Re-execute the notebook for the timestep, seed, shadow and IAS15 comparisons. Rebuild the book afterward. Expect chaotic encounter times to depend on floating-point arithmetic. Record the platform and REBOUND version when comparing results.

The [video index](../audits/Video_audit.md) lists the eighteen inline players. Install the updated requirements before building. The classic Sphinx build uses `sphinxcontrib.youtube` in standard mode. The notebook links open directly on YouTube. Test sign-in and playback on the deployed HTTPS site.

## Reproduce Chapter 8

Run [Designing a training population](../../book/Chapter_8/training-population.ipynb) in a writable folder. The notebook writes `initial-conditions-s2020.jsonl` with 100 families and 200 systems and checks their periods in REBOUND. Save that file for Chapter 9. The two designs share family identifiers. No stability outcomes have been assigned.

Run `python scripts/population/regenerate.py` at the repository root to rebuild the browser arrays from the notebook’s setup and sampler. The book ships with the first 1,000 ratio pairs per design. The first 100 per design match the default notebook export. Rebuild the book after changing the sampler. The release used NumPy 2.3.5 and REBOUND 4.4.10.

## Reproduce Chapter 9

Run [Chapter 9](../../book/Chapter_9/stability-labels.ipynb) with REBOUND 4.4.10, Python 3.12 and NumPy 2.3.5. Compare the output folder `library-s2020` with [the four reference files](../../data/library-s2020). The HTML build reads the compact inputs and outcomes from that reference folder. Review event times, family IDs and changed labels before replacing the reference files together. Keep the demo inputs in increasing ID order and the six phases per ratio in ascending order. On different hardware, late chaotic events can shift. Review the chapter text and browser defaults after a change. Keep the Orbital Vulcan assets in `_static`. The book title and additional icon links are set by `_ext/book_icons.py`.

## Unit III browser checks

The classic build uses `_ext/unit3_labs.py` to export the archived durations and embed the activities in `_static/unit3.html`. Browser calculations live in `scripts/labs/unit3.js`. The two access points for the measured planner share one implementation. The new sampling and survival examples use the same deterministic sequence in Python and JavaScript. Keep the stream parameters, horizon boundaries and normalization identical. At the defaults expect 30 split families, 38 unknown synthetic outcomes and 240 budgeted runs. Compare against the live notebook after changing a default.

## Reproduce Chapter 10

Run `python scripts/features/regenerate.py` from the root with the trusted Chapter 10 notebook. Verify the [feature audit and example join](../../data/features/README.md). Refresh the saved notebook outputs in a clean working directory. The classic build copies the histories and audit counts into the offline HTML build. Recheck the reported numbers and both window lengths after any changes. The optional parity check described in the feature script directory uses the reference implementation separately from the book environment.

## Reproduce Chapter 11

Run the Chapter 11 notebook and refresh its saved outputs. Run `python scripts/trees/regenerate.py` from the repository root to execute the trusted tree-core cells and refresh the browser data. Rebuild the book and check that the default depth-two tree fits nine systems and correctly classifies three when each is held out in turn. Treat this comparison as a sensitivity exercise.

## Reproduce Chapter 12

See [the compact experiment](../../data/training/README.md). Run the trusted notebook in a writable folder, then run `python scripts/training/export.py` before building. Check the selected 30 rounds, two development errors and model reload. Keep the reserved families outside fitting and model selection.

## Reproduce Chapter 13

Follow the [validation data notes](../../data/validation/README.md). Check the untouched Chapter 12 model and 73 eligible systems before interpreting scores. Rebuild after exporting the curves. The controls should show undefined precision for an empty shortlist and the calibration table should omit empty bins.

## Offline rendering and accessibility

The Sphinx build copies the MathJax 3.2.2 distribution from `scripts/vendor/mathjax` to `_static/mathjax` via lab_assets. The bundled ES5 tree retains the tex-mml-chtml entry point, support modules, fonts, package metadata and Apache license. A replacement must preserve these relative paths. Do not put these scripts in the globally discovered JavaScript directory.

Each plot cell has an ordered list of descriptions in `metadata.plot_alt`. The plot_descriptions extension transfers them to generated images after notebook execution. Keep the order synchronized with the outputs. Build with warnings treated as errors. Disable network access, open the local build and check the equations, Chapter 1 endpoint controls, internal links and the glossary.

Run `python scripts/chaos/separation.py` with REBOUND 4.4.10 to refresh the Chapter 7 paired curves after changing the system factory. The mode explorer uses the dimensionless two-mode model. The static planetary calculation includes a distinct angular momentum budget.

After refreshing the training and validation archives, run `python scripts/validation/explorers.py` to rebuild the pipeline, split, precision, bootstrap and mass views. Rebuild the book and run `python scripts/check_media.py` from the source root to check the 13 chapters against the video registry and the cross-chapter links. This checks the generated markup only. Check live captions and embedding on the published site.

For Chapter 14 follow [the replay instructions](../../data/package/README.md). Rebuild from a clean checkout or remove the legacy root _static/lab-ui.css and _static/lab-ui.js before building. Copying new files over an old release can leave those global styles active.

Chapter 14 uses scripts/labs/package.js for Figures 14.2–14.4. If the package version changes, compare the equal-mass timing equation with get_min_secT_trio and check both clocks for every archived ratio. The integration window controls never change saved predictions. For Vimeo entries include the platform field in the video registry and use an On Vimeo link in the notebook.

For Chapter 15 follow [the Kepler-431 replay instructions](../../data/kepler431/README.md). Run `python scripts/kepler431/check.py` after refreshing the notebook. Check that the draw selector, both projections and the zero-retained threshold still agree with the saved sample.

For the 1,500-row Kepler-431 release, verify the full uniform and truncated Rayleigh densities against the simplified ratios. The chapter check exercises all 50 joint percentiles, both support endpoints for the scale control and the empty cut. Recheck the text, the comparison table and the glossary after numerical changes.

## Opening narration

The supplied NotebookLM recording is stored as _static/overview.m4a. Generate its fallback with `ffmpeg -i _static/overview.m4a -b:a 128k _static/overview.mp3`. Keep the duration, transcript in home.md and scripts/overview.txt synchronized. Native controls work without JavaScript. The local overview.js adds skip and speed controls. Check playback from the built home.html before publishing.
