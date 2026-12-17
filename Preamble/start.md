# Getting started

You can follow a planetary system from its initial orbits to a stability prediction without installing anything. The examples assume introductory mechanics, Kepler’s laws and, for the notebooks, basic Python. The [glossary](glossary.md) collects the symbols and explains where their meanings change.

Chapters [14](../book/Chapter_14/spock-source.ipynb#how-long-does-the-package-watch) and [15](../book/Chapter_15/kepler-431.ipynb#which-eccentricity-does-stability-constrain) include saved package results in their notebooks. If you want to generate new predictions with SPOCK 2.1.1, use a separate environment following the [package instructions](https://github.com/saturnaxis/spock-tutorial/blob/main/data/package/README.md). Installing that release in the book environment can downgrade XGBoost.

## Try one experiment in the browser

Open [Move the horizon](../book/Chapter_1/predicting-stability.ipynb#move-the-horizon). The slider begins at one billion inner orbits. Select **C endpoint**. The open circle at 40 million orbits marks the last observation of C. Now select **C + 1 orbit**. The label changes to *Unknown* because the extra orbit falls outside the record.

You can use Tab to reach the controls, arrow keys on a slider and Enter or Space on a button. **Reset** restores the original deadline. Changing a browser control leaves the Python calculation alone.

## How much computing do I need?

| Where to work | What you can do | Example |
| --- | --- | --- |
| Browser | Explore saved trajectories, change controls and read the calculations. No account required. | [Compare a pendulum with a resonant angle](../book/Chapter_6/mean-motion-resonances.ipynb#figure-61--when-does-a-swing-become-a-turn) |
| Laptop or Colab | Edit the Python, rerun one system, measure your processor speed or fit the small classifier. | [Time an integration](../book/Chapter_3/rebound.ipynb#measure-a-local-rate) |
| Research computing | Expand the population or run longer integrations after estimating cost and storage. | [Budget a survey](../book/Chapter_2/computational-cost.ipynb#budget-a-survey) |

A single worker is enough to measure the cost of a step. For example, a run that needs seven core-hours occupies one core for about seven hours. A thousand such independent runs would require about 7,000 core-hours. The 16 workers in [Chapter 2](../book/Chapter_2/computational-cost.ipynb#put-a-clock-on-the-calculation) are one possible budget. The browser calculator lets you change that assumption without running the survey.

For a larger experiment, try one system first and measure its runtime. Multiply by the planned number of runs before you commit to the full sample. Early encounters can shorten some runs, while the longest surviving system can determine when the last worker finishes.

## Change a calculation

[Orbital clocks](flight-check.ipynb) uses only arithmetic. For a planet with a ten-day period, a billion orbits take about 27.4 million years. If you double the period, the same number of orbits takes about 54.8 million years.

**Colab.** Open the rocket menu on the notebook page, choose **Colab**, then **Runtime → Run all**. If the menu is unavailable, download the notebook and use **File → Upload notebook** in [Colab](https://colab.research.google.com/). An online runtime requires internet access and may require sign-in. Save edits and download any files you want to keep before disconnecting.

**Local JupyterLab.** Download and extract the [source repository](https://github.com/saturnaxis/spock-tutorial). In a terminal with Conda available, change to the folder containing `environment.yml`. Run the first command once and the last two whenever you return.

```bash
conda env create -f environment.yml
conda activate spock-classic
jupyter lab
```

Open `Preamble/flight-check.ipynb`. Choose **Kernel → Restart Kernel and Run All Cells**. The book shows saved results. In a notebook, open any collapsed setup cells and run them along with the rest. Change the period and run the notebook again.

## When a notebook stops

Check which Python environment is running before installing packages. This cell only inspects the current environment.

```python
import sys
from importlib.metadata import version, PackageNotFoundError

print(sys.executable)
print(sys.version.split()[0])
for package in ("rebound", "xgboost", "ipywidgets"):
    try:
        print(package, version(package))
    except PackageNotFoundError:
        print(package, "missing")
```

| Symptom | What to try |
| --- | --- |
| A variable is undefined | Restart the kernel and run from the first cell. An earlier setup cell may have failed or been skipped. |
| REBOUND is missing or incompatible | [Chapter 3](../book/Chapter_3/rebound.ipynb#choose-units-and-initial-conditions) uses REBOUND 4.4.10. In a fresh notebook environment, run `%pip install rebound==4.4.10`. Restart and rerun before importing REBOUND. |
| XGBoost cannot load the saved trees | Chapters [12](../book/Chapter_12/training.ipynb#split-by-family-before-fitting)–[13](../book/Chapter_13/validation.ipynb#open-the-reserved-sample) use XGBoost 3.2.0. In a fresh environment run `%pip install xgboost==3.2.0`, restart and rerun. The reference environment uses Python 3.11. |
| A widget is blank | Use the corresponding browser figure. For an offline calculation, call the plotting function with explicit values. The saved plots are available in the book where provided. |
| A file disappeared in Colab | A new runtime can start with an empty working directory. Re-upload the file or let [Chapter 9](../book/Chapter_9/stability-labels.ipynb#reconstruct-the-chapter-8-sample) regenerate the [Chapter 8](../book/Chapter_8/training-population.ipynb#save-the-family-before-assigning-an-outcome) sample. Keep a copy of the `library-s2020` folder before ending a session. |
| [Chapter 13](../book/Chapter_13/validation.ipynb#open-the-reserved-sample) reports a changed reference file | Keep your experimental files in a separate directory. Run a fresh copy of the notebook with the matching release data or use its embedded snapshot in a clean folder. |

## Read without a connection

Extract the entire HTML preview ZIP and open `index.html`. Keep the `_static` and `_images` directories beside the pages. Equations, saved figures and browser controls use local files. Videos, external articles and Colab still require a connection. Installing Python packages also requires access to the packages. If a page shows raw TeX, check that the whole archive was extracted before opening the page.

[Guide map](map.md) · [Notation and glossary](glossary.md) · [Sources and citation](cite.md)
