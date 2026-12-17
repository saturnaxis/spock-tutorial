# Planetary Stability with Machine Learning

*From celestial mechanics to SPOCK*  
**A practical starting guide · v0.5.6**

Two candidate orbits fit the same transit observations. One configuration survives a billion orbits. In the other, two planets have a close encounter. How much of each trajectory must we compute to tell them apart?

Observations usually allow a bundle of possible orbits. Many planetary systems are billions of years old. Which members of that bundle could plausibly have lasted? [Follow six starting positions](book/Chapter_1/predicting-stability.ipynb#which-orbit-did-we-observe), then [compare the survivors](book/Chapter_9/stability-labels.ipynb#which-starting-phases-remain). These short experiments show how selection works. Their deadlines are much shorter than the ages of the systems.

## What changes in one orbit?

[Open the six encounter records](book/Chapter_1/predicting-stability.ipynb#move-the-horizon). Select **C endpoint**, then **C + 1 orbit**. The record stays fixed. Why does its label change?

At 40 million orbits, C has reached the requested deadline without a detected encounter. Ask for one more orbit and the integration ends too soon to answer. **Unknown** means we ran out of evidence.

This experiment runs in your browser without an account or a Python installation.

## Choose a question

| If you’re curious about… | A place to start |
| --- | --- |
| How many years a billion orbits represent | [Orbital clocks](Preamble/flight-check.ipynb) |
| How two planets can share the same period ratio and behave differently | [Swing or turn?](book/Chapter_6/mean-motion-resonances.ipynb#figure-61--when-does-a-swing-become-a-turn) |
| How much computing time a survey needs | [Budget a survey](book/Chapter_2/computational-cost.ipynb#budget-a-survey) |
| How much confidence to place in a prediction | [Test a classifier](book/Chapter_13/validation.ipynb) |
| How four planets produce one score | [Trace a SPOCK prediction](book/Chapter_14/spock-source.ipynb) |
| Which eccentricities does stability constrain? | [Explore Kepler-431 and change the prior](book/Chapter_15/kepler-431.ipynb) |
| When does a stability cut fail? | [Compare predictions with Kepler-307 integrations](book/Chapter_16/limitations.ipynb) |

[Browse all chapters](Preamble/map.md) · [Look up a symbol](Preamble/glossary.md) · [Run a notebook](Preamble/start.md) · [Find the paper and code](Preamble/cite.md)

## How SPOCK makes a prediction

In [Tamayo et al. (2020)](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf), the authors trained a classifier called SPOCK to answer a finite question. Given a proposed planetary configuration, how likely is it to survive for $10^9$ periods of the innermost planet under their integration criteria? The original model measures ten quantities over just $10^4$ periods. A short trajectory can reveal eccentricity exchange, resonant interactions and chaotic behavior well before an encounter.

```{note}
**Running SPOCK today.** The updated `FeatureClassifier` chooses its measurement window from the planets’ secular evolution. The $10^4$-orbit window above belongs to the 2020 study. Both versions address survival through $10^9$ inner orbits. [Compare the two windows in Chapter 1](book/Chapter_1/predicting-stability.ipynb#which-window-will-your-classifier-use).
```

## Where the long integrations go

| During model development | When studying a new system |
| --- | --- |
| Draw many initial configurations. | Draw configurations consistent with observations. |
| Measure short trajectories and record long-term outcomes separately. | Measure the same short-term quantities. |
| Train on paired measurements and outcomes, then test on unseen systems. | Estimate survival probabilities and check selected cases with longer integrations. |

The simulation library lets many researchers reuse the computational work of assigning outcomes. Its coverage also sets limits on what we can infer. A model tested on compact, low-mass planets needs further validation before we apply it to a different population.

