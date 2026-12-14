# Getting started

You will need introductory mechanics, basic Python and familiarity with Kepler's laws. The first experiment uses only Python arithmetic.

## Read or run
 
Calculations are visible by default. Select **Show code cell source** above a plot to inspect the plotting code. In Colab, edit the notebook cells directly.

1. Open [Orbital clocks](flight-check.ipynb). Compare your prediction with the printed result.
2. On the deployed book, open the rocket menu and select **Colab** and connect to a runtime. Alternatively, use Colab’s **File → Open notebook → GitHub** and enter the public repository URL.
3. Choose **Runtime → Run all**. Change the orbital period in the first code cell and run all cells again. Save a copy in Drive if you want to keep your edits.

For local work, launch JupyterLab from the repository root using the README instructions. Open the notebook in the Preamble directory and choose **Restart Kernel and Run All Cells**. No data files or previous chapters are required.

## Notation

| Symbol | Meaning |
| --- | --- |
| $P_1$ | Orbital period of the innermost planet |
| $N$ | Number of inner orbits elapsed |
| $t = N P_1$ | Physical time elapsed |
| $a_i, e_i$ | Semimajor axis and eccentricity of planet $i$, ordered outward |

Keep the time unit attached to each quantity. In particular, a billion orbits means a different number of years for each star–planet system.
