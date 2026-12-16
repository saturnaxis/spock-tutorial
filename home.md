# Planetary Stability with Machine Learning

*From celestial mechanics to SPOCK*  
**A practical starting guide · v0.4.7**

Two candidate orbits fit the same transit observations. One configuration survives a billion orbits. In the other, two planets have a close encounter. How much of each trajectory must we compute to tell them apart?

In {cite:t}`tamayo2020`, the authors trained a classifier called SPOCK to answer a finite question. Given a proposed planetary configuration, how likely is it to survive for $10^9$ periods of the innermost planet under their integration criteria? The original model measures ten quantities over just $10^4$ periods. A short trajectory can reveal eccentricity exchange, resonant interactions and chaotic behavior well before an encounter.

```{note}
**Running SPOCK today.** The updated `FeatureClassifier` chooses its measurement window from the planets’ secular evolution. The $10^4$-orbit window above belongs to the 2020 study. Both versions address survival through $10^9$ inner orbits. [Compare the two windows in Chapter 1](book/Chapter_1/predicting-stability.ipynb).
```

## Where the long integrations go

| During model development | When studying a new system |
| --- | --- |
| Draw many initial configurations. | Draw configurations consistent with observations. |
| Measure short trajectories and record long-term outcomes separately. | Measure the same short-term quantities. |
| Train on paired measurements and outcomes, then test on unseen systems. | Estimate survival probabilities and check selected cases with longer integrations. |

The simulation library lets many researchers reuse the computational work of assigning outcomes. Its coverage also sets limits on what we can infer. A model tested on compact, low-mass planets needs further validation before we apply it to a different population.

## Start with a system you can explore

1. [Set up your notebook](Preamble/start.md) and run [Orbital clocks](Preamble/flight-check.ipynb) to convert the prediction horizon into years.
2. [Follow the worked example](book/Chapter_1/predicting-stability.ipynb) to compare orbital geometries, change the measurement window and interpret six encounter records.
3. [Budget a survey](book/Chapter_2/computational-cost.ipynb) to see how early encounters and timestep choices change the cost of testing 1,000 systems.
4. [Run REBOUND](book/Chapter_3/rebound.ipynb) to follow three planets, check the numerical error and replace the example timing with a measurement.
5. [Compare planetary spacings](book/Chapter_4/planet-packing.ipynb) and see how the starting orbital phases affect the time to a close encounter.
6. [Predict eccentricity exchange](book/Chapter_5/secular-dynamics.ipynb) and compare the predicted period with direct integrations.
7. [Test for resonance](book/Chapter_6/mean-motion-resonances.ipynb) by comparing two orbits with the same period ratio and different initial phases.
8. [Measure the growth of nearby orbits](book/Chapter_7/chaos.ipynb) and check which encounter forecasts survive a change in numerical method.
9. [Design a training population](book/Chapter_8/training-population.ipynb) and measure how often a survey misses the 3:2 commensurability.
10. [Build a labeled library](book/Chapter_9/stability-labels.ipynb) and compare individual encounter outcomes after halving the timestep.
11. [Measure ten features](book/Chapter_10/feature-engineering.ipynb) and identify the samples behind each measurement.
12. [Trace a decision tree](book/Chapter_11/decision-trees.ipynb) and compare its predictions before and after holding out each system.
13. [Train a boosted classifier](book/Chapter_12/training.ipynb) and compare its predictions with a rule based on spacing.
14. [Validate the predictions](book/Chapter_13/validation.ipynb) on reserved families and repeat the experiment with twice the planet mass.
15. Use the [guide map](Preamble/map.md) to find a topic or [open the source code](Preamble/cite.md) to trace the calculation.
