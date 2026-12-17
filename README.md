<img src="_static/logo.png" alt="Orbital Vulcan" width="104">

# Planetary Stability with Machine Learning

**From Celestial Mechanics to SPOCK · First stable edition · v1.0.1**

[![Book build](https://github.com/saturnaxis/spock-tutorial/actions/workflows/book.yml/badge.svg)](https://github.com/saturnaxis/spock-tutorial/actions/workflows/book.yml)
[![DOI](https://zenodo.org/badge/github/1496735377.svg)](https://doi.org/10.5281/zenodo.25343100)
[![Latest release](https://img.shields.io/github/v/release/saturnaxis/spock-tutorial)](https://github.com/saturnaxis/spock-tutorial/releases/latest)
[![Book content under CC BY 4.0](https://img.shields.io/badge/content-CC_BY_4.0-226665)](LICENSES/CC-BY-4.0.txt)
[![Code under MIT](https://img.shields.io/badge/code-MIT-234661)](LICENSES/MIT.txt)

How can a few thousand orbits tell us whether a planetary system will survive a billion? Work through [Tamayo et al. (2020)](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf) by building three-planet systems, measuring their motion and recording the first close encounter.

This guide assumes introductory mechanics, Kepler’s laws and basic Python. You can explore the figures in the HTML book or run the calculations in a notebook. All 16 chapters are available in the [guide map](Preamble/map.md).

**[Open the tutorial](https://saturnaxis.github.io/spock-tutorial/home.html)** · [Getting started](Preamble/start.md) · [Glossary](Preamble/glossary.md)

[Try the browser experiment](https://saturnaxis.github.io/spock-tutorial/book/Chapter_1/predicting-stability.html#move-the-horizon). Select **C endpoint** and **C + 1 orbit**. The same record gives two different answers when the requested deadline changes. No installation or account is needed.

Chapters [14](book/Chapter_14/spock-source.ipynb#one-integration-two-views) and [15](book/Chapter_15/kepler-431.ipynb#which-eccentricity-does-stability-constrain) run from saved predictions in the standard book environment. To repeat the [Kepler-431 experiment](data/kepler431/README.md) or the seven four-planet integrations with SPOCK 2.1.1, use the [separate package setup](data/package/README.md). This keeps XGBoost 3.2.0 available for Chapters [12](book/Chapter_12/training.ipynb#split-by-family-before-fitting)–[13](book/Chapter_13/validation.ipynb#open-the-reserved-sample).

## Start with one orbit

1. Open [Orbital clocks](Preamble/flight-check.ipynb). Predict how long a billion orbits take for a planet with a ten-day period.
2. In the HTML book, choose the rocket menu and select **Colab**. If you downloaded the notebook, open [Google Colab](https://colab.research.google.com/) and choose **File → Upload notebook**.
3. Choose **Runtime → Run all**. You should find about 27.4 million years. Double the period and rerun the notebook. Which times change by the same factor?

For offline reading, [build the book locally](docs/development/MAINTAINERS.md#build-locally) and open `_build/html/index.html`. Equations and browser figures work offline. Videos, external links and Colab require internet access. A browser slider changes the displayed example. To change a calculation or save new results, edit and rerun the Python cells.

## Choose a question

| What would you like to investigate? | Start here |
| --- | --- |
| What counts as survival? | [1 · Predicting stability](book/Chapter_1/predicting-stability.ipynb) |
| How much computing time will a survey take? | [2 · Computational cost](book/Chapter_2/computational-cost.ipynb) |
| How do I check a numerical orbit? | [3 · REBOUND](book/Chapter_3/rebound.ipynb) |
| How close can neighboring planets get? | [4 · Planet packing](book/Chapter_4/planet-packing.ipynb) |
| Why do eccentricities oscillate? | [5 · Secular dynamics](book/Chapter_5/secular-dynamics.ipynb) |
| Does a 3:2 period ratio imply resonance? | [6 · Mean-motion resonances](book/Chapter_6/mean-motion-resonances.ipynb) |
| Does chaotic motion predict an encounter? | [7 · Chaos and predictability](book/Chapter_7/chaos.ipynb) |
| Which configurations might a survey miss? | [8 · Designing a training population](book/Chapter_8/training-population.ipynb) |
| How do I turn integrations into reliable labels? | [9 · Building a library of labeled integrations](book/Chapter_9/stability-labels.ipynb) |
| How do ten measurements summarize a short orbit history? | [10 · Physically motivated features](book/Chapter_10/feature-engineering.ipynb) |
| How does a decision tree combine two measurements? | [11 · Classification with decision trees](book/Chapter_11/decision-trees.ipynb) |
| Can short integrations improve on a spacing rule? | [12 · Training a stability classifier](book/Chapter_12/training.ipynb) |
| Does a score of 0.8 mean eight systems in ten survive? | [13 · Validating stability predictions](book/Chapter_13/validation.ipynb) |
| Which trio sets the score for a four-planet system? | [14 · Inside the SPOCK package](book/Chapter_14/spock-source.ipynb) |
| What can survival tell us about eccentricity? | [15 · Constraining Kepler-431](book/Chapter_15/kepler-431.ipynb) |
| When does a stability cut fail? | [16 · Kepler-307 and the limits of prediction](book/Chapter_16/limitations.ipynb) |

## Run locally

With Conda installed, open a terminal in the folder containing `environment.yml`. Create the environment once.

```bash
conda env create -f environment.yml
conda activate spock-classic
jupyter lab
```

On subsequent visits, run only the last two commands. In JupyterLab, open a notebook and choose **Kernel → Restart Kernel and Run All Cells**. The environment uses Python 3.11 and REBOUND 4.4.10. You can read the saved outputs before running any integrations.

## Work with the simulation library

Run [Chapter 8](book/Chapter_8/training-population.ipynb#save-the-family-before-assigning-an-outcome) to save `initial-conditions-s2020.jsonl`. [Chapter 9](book/Chapter_9/stability-labels.ipynb#reconstruct-the-chapter-8-sample) reads that file from the working directory or the [Chapter 8](book/Chapter_8/training-population.ipynb#save-the-family-before-assigning-an-outcome) folder. In a fresh session it can regenerate the same population from the seed. The notebook writes four files under `library-s2020`. Download them before ending a Colab session.

You can also inspect the [saved library](data/library-s2020/README.md) directly. Match inputs to outcomes by `system_id`. Keep both members of each `family_id` together when splitting the data.

**The horizon matters.** All 200 survey systems reached 500 inner orbits. Their survival through a billion orbits remains unknown. Use the 24 compact examples to explore timestep sensitivity. Keep those examples separate when evaluating the survey.

## Explore the interactive figures

In [Chapter 4](book/Chapter_4/planet-packing.ipynb#two-conventions-for-a-pair), double every orbital period. The semimajor axes grow, yet the gaps in mutual Hill radii stay fixed. In Figure 6.1, compare launch speeds of 1.95 and 2.05. Follow the purple markers to see where a swing becomes a full turn.

In [Chapter 8](book/Chapter_8/training-population.ipynb#change-the-sampling-coordinate), enable **Nonadjacent** in Figure 8.2 and follow the curved resonance lines. Compare sampling coordinates in Figure 8.3, then try splitting the same families by row in Figure 8.4.

In [Chapter 8](book/Chapter_8/training-population.ipynb#follow-one-system-through-the-guide), follow `f60-1` and `f60-0` through the development explorer. They share period ratios, but only one reaches the measurement deadline. [Chapter 13](book/Chapter_13/validation.ipynb#open-the-reserved-sample) opens a different set of families after the model settings are fixed.

In [Chapter 9](book/Chapter_9/stability-labels.ipynb#detect-a-physical-event), play the encounter in Figure 9.3 and compare the minimum distances reported by the three detectors. In Figure 9.4, set the early limit chance to zero and compare the estimates. Figure 9.5 uses measured stopping times. You can also open it from **Use [Chapter 9](book/Chapter_9/stability-labels.ipynb#detect-a-physical-event) stopping times** in the [Chapter 2](book/Chapter_2/computational-cost.ipynb#budget-a-survey) planner.

In [Chapter 10](book/Chapter_10/feature-engineering.ipynb#assemble-a-table-for-chapter-11), follow the outer pair’s resonance strength in Figure 10.2. Exclude the largest observation and compare the mean with the median in the linked histogram. The ten original feature values remain unchanged. Compare the broad and focused histories, then inspect the [feature tables and audit](data/features/README.md). The notebook runs independently and exports five example rows. The full tables use the 100-orbit measurement window with the 500-orbit target.

In [Chapter 11](book/Chapter_11/decision-trees.ipynb#how-much-does-a-split-help), trace demo-18 through the tree. Increase the minimum number of systems per leaf from one to two. Which predictions change when you hold each system out in turn?

In [Chapter 12](book/Chapter_12/training.ipynb#build-a-larger-sample), vary the penalty in Figure 12.2 and watch the leaf correction shrink. Then compare the learning curves at rates 0.03 and 0.30. Use **Next error** in Figure 12.4 to trace a missed prediction. The notebook saves the model and training settings in `compact-model`.

In [Chapter 13](book/Chapter_13/validation.ipynb#can-we-read-the-score-as-a-probability), raise the threshold from 0.5 to 0.9. Compare the systems kept with the encounters admitted. Then square the scores in Figure 13.3 to see how calibration can change while the ranking stays fixed.

In [Chapter 14](book/Chapter_14/spock-source.ipynb#one-integration-two-views), compare 1.28 and 1.32 in the outer period ratio menu. Track the trio with the shorter clock and the trio with the lower survival score separately. Then try the eight-stage walkthrough in Figure 14.4. At stage 5 switch to 1.07 and see why the final score is zero.

In [Chapter 15](book/Chapter_15/kepler-431.ipynb#how-many-draws-carry-the-result), change the view in Figure 15.2 to **Joint rectangle**. Compare the observed overlap to the product of the marginal fractions. In Figure 15.4 switch to a uniform prior and inspect how many of the 1,500 simulated starts carry most of the weight.

## Read further

[The paper and software](Preamble/cite.md) explain the distinction between the 2020 experiment and the updated [SPOCK package](https://github.com/dtamayo/spock). The tutorial uses shorter integrations so you can repeat the experiments on a laptop.

[Report a problem](https://github.com/saturnaxis/spock-tutorial/issues/new?template=tutorial.md) · [Release notes](CHANGELOG.md) · [Maintainer guide](docs/development/MAINTAINERS.md)

## Follow the same orbits across chapters

[Start with six configurations](book/Chapter_1/predicting-stability.ipynb#which-orbit-did-we-observe), [compare survival at two resolutions](book/Chapter_3/rebound.ipynb#do-the-same-orbits-survive) and [see which initial positions share a branch](book/Chapter_11/decision-trees.ipynb#which-starts-share-a-branch). The [figure guide](docs/audits/Figure_audit.md) identifies the data behind each comparison.

## Listen or read

The [NotebookLM overview](_static/overview.m4a) introduces SPOCK and the Kepler systems in 93 seconds. Listen on the homepage, download the [MP3](_static/overview.mp3) or [read the transcript](scripts/overview.txt). Playback works offline.

## Citation and reuse

Quarles, B. (2026). *Planetary Stability with Machine Learning: From Celestial Mechanics to SPOCK* (v1.0.1). East Texas A&M University. Jupyter Book. https://github.com/saturnaxis/spock-tutorial

See [citation examples and BibTeX](Preamble/cite.md). Original text and figures use [CC BY 4.0](LICENSES/CC-BY-4.0.txt). Original code uses [MIT](LICENSES/MIT.txt). See [LICENSE.md](LICENSE.md) for mixed notebooks and exclusions.  **DOI:** https://doi.org/10.5281/zenodo.25343100
