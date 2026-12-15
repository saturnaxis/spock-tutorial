# Planetary Stability with Machine Learning
### From Celestial Mechanics to SPOCK · v0.2.7

A practical starting guide for first-year graduate students exploring [Tamayo et al. (2020)](https://arxiv.org/abs/2007.06521v2). How can ten measurements from a short integration help predict survival over a billion orbits?

[Overview](home.md) · [Orbital clocks notebook](Preamble/flight-check.ipynb) · [Guide map](Preamble/map.md) · [Development roadmap](ROADMAP.md) · [Changelog](changelog.md) · [Chapter style guide](Style_guide.md) · [Unit 2 development map](Unit_2_development_map.md)

[Chapter 1](book/Chapter_1/predicting-stability.ipynb), [Chapter 2](book/Chapter_2/computational-cost.ipynb), [Chapter 3](book/Chapter_3/rebound.ipynb), [Chapter 4](book/Chapter_4/planet-packing.ipynb), [Chapter 5](book/Chapter_5/secular-dynamics.ipynb), [Chapter 6](book/Chapter_6/mean-motion-resonances.ipynb), [Chapter 7](book/Chapter_7/chaos.ipynb) and the Orbital clocks preamble are ready to run. Chapters 8–16 remain outlines. The original [SPOCK software](https://github.com/dtamayo/spock) remains a separate project.

## Publish the preview

1. Create an empty public GitHub repository. Extract the ZIP and open the folder containing README.md and _config.yml. Keep the hidden .github directory.
2. In that directory run the commands below, replacing OWNER and REPO.
3. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**. If the first deployment ran before Pages was enabled, rerun **Check and publish book** under Actions.
4. Open the deployment URL. Select **Orbital clocks → rocket icon → Colab** and run all cells. Expect approximately 274 years, 27.4 million years and a ratio of 100,000.

```bash
git init -b main
git add .
git commit -m "Set up Jupyter Book preview v0.2.7"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

GitHub Actions configures launch links for your repository on main. Pull requests build without publishing. This edition uses the classic Sphinx Book Theme and requires no Node.js or Jupyter Book 2.

## Preview with an existing Jupyter Book 1.0.4 installation

Activate your usual book environment. From this directory run

```bash
jupyter-book --version
jupyter-book build . --all
```

Open [the generated homepage](_build/html/index.html) locally. To change the default saturnaxis/spock-tutorial URL, run `python scripts/configure.py OWNER/REPO` with your actual public repository name, then rebuild. The notebook must exist on main for Colab to load it.

## Optional isolated environment

From this folder, run

```bash
conda env create -f environment.yml
conda activate spock-classic
jupyter-book build . --all
conda deactivate
```

This creates a separate Python 3.12 environment with seven pinned book components. The build displays saved notebook outputs. To update them, run all cells in JupyterLab, save, and rebuild. GitHub refreshes notebook outputs in its temporary checkout and checks the HTML build with warnings treated as errors. The archived notebook remains runnable independently in Colab.

## Before release

Confirm the provisional author in CITATION.cff and _config.yml. Choose licenses for the text and code. The preview has no DOI. See [citation guidance](Preamble/cite.md).

## Automatic GitHub releases

Each push to main checks the first level-two heading in changelog.md after the notebook and HTML checks pass. Upload all files for one version together. For example, begin the next entry above the current one with

```markdown
## v0.2.7 — Short descriptive title

*2026-12-15*

Summarize the main change and its impact on readers.

### Changed

- Describe the change here.
```

Use the actual version and date. The workflow creates the tag at the checked commit and publishes a GitHub release with the text up to the next level-two heading. GitHub supplies source archives. Existing releases stay unchanged. A tag without a release stops the job for review. No earlier versions are backfilled.

Use a top heading of `## Unreleased` while uploading work in stages. Replace it with the numbered heading on the final push. Pull requests never publish. To retry, run **Check and publish book** on main from Actions. Only the release job requests contents write access through GitHub's built-in token. Pages and releases run independently after checks pass.

## Interactive scaling experiments

Run the normal root build. The local Sphinx extension writes five standalone pages under `_build/html/_static/scaling/` and embeds them in Chapter 2. The activities work without a kernel, including in a locally extracted HTML preview. No Node.js build step is needed. Use a clean build after changing activity placement.

For Python controls, install the requirements in your notebook environment and run Chapter 2 in Jupyter or Colab with widgets enabled. The sliders call Python functions and require a running kernel. The automated notebook check sets `SPOCK_STATIC_BUILD=1` to leave widget displays out of the static outputs. The HTML generator runs separately from notebook execution.

## Chapter 3 trajectory data

Install the requirements for REBOUND 4.4.10. From the repository root run `python scripts/rebound_data/regenerate.py` after editing the example's initial conditions or numerical methods. It executes the trusted notebook cells with `trajectory_source` metadata and writes the two JSON records used in the static build. Commit those records with the notebook. The browser selects saved samples. Colab computes new samples from the code cells.

## Reproduce the Chapter 4 survey

Run `python scripts/packing/regenerate.py` from the repository root with NumPy and REBOUND 4.4.10 installed. It executes the notebook cells marked `packing_source` and writes the 36 survey runs and 12 timestep checks to `scripts/packing/records.json`. It also verifies the four encounter times and pairs at Δ = 3 and saves star-relative trajectories in `scripts/packing/replay.json`. If you change the experiment, rerun and save the notebook with `SPOCK_STATIC_BUILD=1` for static figures, then rebuild the book. The HTML activities use the saved records without a kernel.

## Reproduce Chapter 5

Run `python scripts/secular/regenerate.py` at the repository root to refresh both browser activities from the notebook calculations. Run the notebook to refresh its static plots before rebuilding.

## Reproduce Chapter 6

Run `python scripts/resonance/regenerate.py` at the repository root. The script executes the notebook's marked science cells, including the two finer runs, and embeds the 24 baseline records in the browser activity. The scan uses full-record minimum distances. Angle histories use the selected window at four samples per inner orbit. Run the notebook separately to refresh its static figures.

## Reproduce Chapter 7

Run `python scripts/chaos/regenerate.py` in the repository root to rebuild the five baseline histories, independent outcomes, nine-shadow comparison and classifier activity from the notebook. Re-execute the notebook for the timestep, seed, shadow and IAS15 comparisons. Rebuild the book afterward. Expect chaotic encounter times to depend on floating-point arithmetic. Record the platform and REBOUND version when comparing results.

The [video index](Video_audit.md) lists the seven inline players. Install the updated requirements before building. The classic Sphinx build uses `sphinxcontrib.youtube` in standard mode. The notebook links open directly on YouTube. Test sign-in and playback on the deployed HTTPS site.
