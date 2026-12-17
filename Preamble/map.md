# Guide map

All 16 chapters are available.

| I want to… | Start here | What runs where |
| --- | --- | --- |
| Interpret a survival label | [Move the horizon](../book/Chapter_1/predicting-stability.ipynb#move-the-horizon) | Browser |
| Time an integration | [Follow three planets](../book/Chapter_3/rebound.ipynb) | Saved run in the browser, local timing in Python |
| Explore orbital dynamics | [Normalize a system](../book/Chapter_4/planet-packing.ipynb) | Browser or notebook |
| Build a simulation library | [Draw a population](../book/Chapter_8/training-population.ipynb) | Python for new files |
| Inspect the trained classifier | [Validate the saved model](../book/Chapter_13/validation.ipynb) | Browser figures or Python with archived data |
| Check a published prediction | [Trace the package](../book/Chapter_14/spock-source.ipynb), [vary the prior](../book/Chapter_15/kepler-431.ipynb) or [test a cutoff](../book/Chapter_16/limitations.ipynb) | Saved examples and published counts |

[Notation and glossary](glossary.md) · [Setup and troubleshooting](start.md) · [Sources](cite.md)

## I · The planetary stability problem

1. [Predicting the future of planetary systems](../book/Chapter_1/predicting-stability.ipynb) — define the survival question.
2. [The cost of long integrations](../book/Chapter_2/computational-cost.ipynb) — estimate the expense of an orbital survey.
3. [Numerical experiments with REBOUND](../book/Chapter_3/rebound.ipynb) — construct and check a three-planet integration.

## II · Dynamical foundations

4. [Planet packing and Hill stability](../book/Chapter_4/planet-packing.ipynb) — choose a natural scale for mass, distance and time, then compare Hill spacings.
5. [Secular dynamics and eccentricity exchange](../book/Chapter_5/secular-dynamics.ipynb) — interpret eccentricity vectors and exchange.
6. [Mean-motion resonances](../book/Chapter_6/mean-motion-resonances.ipynb) — connect a pendulum swing to the resonant angle of a planet pair.
7. [Chaos and predictability](../book/Chapter_7/chaos.ipynb) — compare MEGNO with encounter times.

## III · Building a simulation library

8. [Designing a training population](../book/Chapter_8/training-population.ipynb) — compare random and resonance-focused sampling.
9. [Building a library of labeled integrations](../book/Chapter_9/stability-labels.ipynb) — record encounters, time limits and numerical failures.

## IV · Constructing SPOCK

10. [Physically motivated features](../book/Chapter_10/feature-engineering.ipynb) — reconstruct Table 1 from short integrations.
11. [Classification with decision trees](../book/Chapter_11/decision-trees.ipynb) — visualize a decision tree.
12. [Training a stability classifier](../book/Chapter_12/training.ipynb) — fit a boosted classifier and compare simpler baselines.
13. [Validating stability predictions](../book/Chapter_13/validation.ipynb) — assess calibration and performance on new populations.

## V · Research applications

14. [Inside the SPOCK package](../book/Chapter_14/spock-source.ipynb) — trace a four-planet prediction through the official package and compare the two trio clocks.
15. [Constraining Kepler-431](../book/Chapter_15/kepler-431.ipynb) — compare joint constraints, score weighting and three eccentricity priors.
16. [Kepler-307 and the limits of prediction](../book/Chapter_16/limitations.ipynb) — examine Kepler-307 and identify follow-up integrations.

When you shorten an integration, record the new horizon alongside each label. A classifier trained on those labels predicts survival through that shorter horizon.
