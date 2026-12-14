# Planetary Stability with Machine Learning

*From celestial mechanics to SPOCK*  
**Graduate computational astrophysics · Preview 0.1.7**

Two candidate orbits fit the same transit observations. One configuration survives a billion orbits. In the other, two planets have a close encounter. How much of each trajectory must we compute to tell them apart?

In {cite:t}`tamayo2020`, the authors trained a classifier called SPOCK to answer a finite question. Given a proposed planetary configuration, how likely is it to survive for $10^9$ periods of the innermost planet under their integration criteria? The original model measures ten quantities over just $10^4$ periods. A short trajectory can reveal eccentricity exchange, resonant interactions and chaotic behavior well before an encounter.

## Where the long integrations go

| During model development | When studying a new system |
| --- | --- |
| Draw many initial configurations. | Draw configurations consistent with observations. |
| Measure short trajectories and record long-term outcomes separately. | Measure the same short-term quantities. |
| Train on paired measurements and outcomes, then test on unseen systems. | Estimate survival probabilities and check selected cases with longer integrations. |

The simulation library lets many researchers reuse the computational work of assigning outcomes. Its coverage also sets limits on what we can infer. A model tested on compact, low-mass planets needs further validation before we apply it to a different population.

## Try the preview

[Start here](Preamble/start.md) to run a five-minute experiment on orbital clocks. The [course map](Preamble/map.md) outlines the planned chapters. [Chapter 1](book/Chapter_1/predicting-stability.ipynb) explores the difference between radial overlap and an encounter, then asks you to label six example integrations.
