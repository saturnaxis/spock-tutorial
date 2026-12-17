# Notation and glossary

The same letter can describe an orbit in one calculation and a probability in another. Units usually settle the question. An orbital period has units of time. Precision is a fraction between zero and one.

## Clocks and scales

| Symbol or term | Meaning | Example |
| --- | --- | --- |
| $P_i$, $P_1$ | Initial orbital period of planet $i$ and of the innermost planet. Indices increase outward. | [Orbital clocks](flight-check.ipynb) |
| $t$, $N=t/P_1$ | Elapsed time and number of inner orbits. The reference clock stays fixed. | [Choose the clock](../book/Chapter_1/predicting-stability.ipynb#choose-the-clock) |
| $H$, $T$ | Requested survival horizon and first detected encounter time in the same units. | [Survival labels](../book/Chapter_9/stability-labels.ipynb) |
| $\Delta t$, $f=\Delta t/P_1$ | Integration step and fraction of an inner orbit advanced per step. At 50 steps per orbit, $f=0.02$. | [Integration cost](../book/Chapter_2/computational-cost.ipynb) |
| Core-hour | One processor core working for an hour. Wall time is how long you wait. | [Survey budget](../book/Chapter_2/computational-cost.ipynb#budget-a-survey) |
| $Z_{ij}$ | In the close-pair approximation, $Z_{ij}\simeq E_-/\sqrt{2}$. Chapters [5](../book/Chapter_5/secular-dynamics.ipynb#subtract-the-arrows) and [10](../book/Chapter_10/feature-engineering.ipynb#start-with-the-geometry) write the relative amplitude as $E_-=\lvert z_j-z_i\rvert$. [Chapter 16](../book/Chapter_16/limitations.ipynb#how-transit-times-narrow-the-search) uses the paper’s $e_-$ for this same amplitude. | [Kepler-431](../book/Chapter_15/kepler-431.ipynb) |
| $M_\star$, $m_i$, $q_i$ | Stellar mass, planet mass and their ratio $m_i/M_\star$. | [Normalized units](../book/Chapter_4/planet-packing.ipynb) |
| $a_i$, $e_i$ | Semimajor axis and eccentricity. The first measures size, the second describes shape. | [Initial conditions](../book/Chapter_3/rebound.ipynb) |
| $a_1$, $P_1$, $M_\star$ as units | [Chapter 4](../book/Chapter_4/planet-packing.ipynb#let-the-system-supply-the-units) divides lengths, times and masses by these initial values. Here $G_{\rm code}=4\pi^2/(1+q_1)$. | [Planet packing](../book/Chapter_4/planet-packing.ipynb) |
| $R_{\rm H}$, $\Delta$ | A Hill radius is a length. Mutual Hill spacing is the adjacent gap divided by the pair’s mutual Hill radius. The denominator differs in Equation 1 of [Tamayo et al.](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf) | [Two conventions](../book/Chapter_4/planet-packing.ipynb#two-conventions-for-a-pair) |

## Angles and dynamics

| Symbol or term | Meaning | Example |
| --- | --- | --- |
| $n=2\pi/P$ | Mean motion in radians per unit time. | [Resonances](../book/Chapter_6/mean-motion-resonances.ipynb) |
| $M$, $\varpi$, $\lambda$ | In the planar examples, mean anomaly, longitude of periapse and mean longitude. Here $\lambda=M+\varpi$. | [Which longitude repeats?](../book/Chapter_6/mean-motion-resonances.ipynb#which-longitude-repeats) |
| $z=e\exp(i\varpi)$ | Eccentricity vector written as a complex number. Its magnitude is $e$ and its direction is periapse. Here $i^2=-1$. | [Subtract the arrows](../book/Chapter_5/secular-dynamics.ipynb#subtract-the-arrows) |
| Secular mode | A collective pattern that precesses at a characteristic frequency. Two modes can produce a slow beat. | [Eccentricity exchange](../book/Chapter_5/secular-dynamics.ipynb) |
| Hamiltonian | Function of coordinates and conjugate momenta that generates the equations of motion. In this context $H$ can denote the Hamiltonian. | [Predict an exchange cycle](../book/Chapter_5/secular-dynamics.ipynb#predict-an-exchange-cycle) |
| $\phi$, $\psi$ | A resonant combination of orbital angles and its displacement from a stable center. | [Pendulum model](../book/Chapter_6/mean-motion-resonances.ipynb#figure-61--when-does-a-swing-become-a-turn) |
| Libration, circulation, separatrix | A bounded swing, repeated full turns and the phase-space boundary between them in the pendulum model. | [Compare planetary trajectories](../book/Chapter_6/mean-motion-resonances.ipynb#figure-62--follow-a-point-from-the-scan) |
| $\lambda$ as a Lyapunov exponent | Exponential separation rate of neighboring solutions. It has units of inverse time. An angle named $\lambda$ has different dimensions. | [Predictability](../book/Chapter_7/chaos.ipynb) |
| MEGNO, $Y$, $\overline Y$ | Mean exponential growth factor of nearby orbits and its time average. These diagnose the growth of a perturbation. They do not give the date of a close encounter. | [Growth rate](../book/Chapter_7/chaos.ipynb#derive-megno-from-the-growth-rate) |

## From a trajectory to a prediction

| Term | Meaning | Example |
| --- | --- | --- |
| System, family, run | One initial configuration, a group of related configurations, and one numerical experiment on a system. [Chapter 8](../book/Chapter_8/training-population.ipynb#spend-the-same-budget-two-ways) pairs sampling designs. [Chapter 12](../book/Chapter_12/training.ipynb#build-a-larger-sample) groups five phases at the same period ratios. | [Population design](../book/Chapter_8/training-population.ipynb) |
| Encounter, t_max reached, unknown | An event detected by the integration, the end of the requested run without an event, or insufficient evidence for a chosen horizon. | [Move the horizon](../book/Chapter_1/predicting-stability.ipynb#move-the-horizon) |
| Feature, window | A predictor and the interval used to measure it. The window must finish before the prediction deadline. | [Feature table](../book/Chapter_10/feature-engineering.ipynb) |
| Near and far | For the trio features, the smaller and larger initial fractional gaps. The outer pair can be near. | [Spacing features](../book/Chapter_4/planet-packing.ipynb#find-the-two-spacing-features-in-spock) |
| $y$, $p$ | Observed label and predicted survival score. A positive label means survival through the chosen horizon. In [Chapter 6](../book/Chapter_6/mean-motion-resonances.ipynb#which-longitude-repeats), $p$ is instead a momentum. | [Decision trees](../book/Chapter_11/decision-trees.ipynb) |
| Fit, development, test | Data used to fit parameters, choose settings and independently evaluate the fixed procedure. Related systems stay together. | [Training](../book/Chapter_12/training.ipynb) |
| $\eta$, $\lambda$ in boosting | Learning rate and penalty on large leaf weights. Neither is an orbital angle here. | [Boosted trees](../book/Chapter_12/training.ipynb) |
| Importance weight | Ratio of the desired density to the density that generated the draw. For independent eccentricities, multiply one ratio per planet. | [Kepler-431](../book/Chapter_15/kepler-431.ipynb) |
| Effective sample size | $N_{\rm eff}=(\displaystyle \sum_i w_i)^2/\displaystyle \sum_i w_i^2$ measures concentration of nonnegative weights. | [Weighted limits](../book/Chapter_15/kepler-431.ipynb) |
| Recall, precision | Fraction of survivors selected and fraction of selected systems that survive. The denominators differ. | [The shortlist](../book/Chapter_13/validation.ipynb#decide-which-systems-to-keep) |
| Transit timing variation (TTV) | Observed transit time minus the time predicted by a constant period. | [Transit times](../book/Chapter_16/limitations.ipynb#how-transit-times-narrow-the-search) |
| Posterior | Distribution of the model parameters after combining the prior with the information in the data. | [Timing fit](../book/Chapter_16/limitations.ipynb#what-the-observations-have-already-measured) |
| False positive rate (FPR) | Fraction of actual encounters predicted to survive. | [Kepler-307](../book/Chapter_16/limitations.ipynb#count-the-mistakes) |
| Stratified sampling | Draw separately from groups and weight each group by its fraction of the population when estimating the overall mean. | [Integration budget](../book/Chapter_16/limitations.ipynb#where-would-you-spend-60-integrations) |
| ROC area, calibration | How often a survivor outranks an encounter, with half credit for ties, and how well scores agree with observed frequencies. | [Validation](../book/Chapter_13/validation.ipynb) |

## Which experiment am I reading?

The original SPOCK study measures $10^4$ inner orbits to predict survival through $10^9$. The guide’s [compact classifier](../book/Chapter_12/training.ipynb) uses 100 and 500, conditional on reaching orbit 100. The [updated package](cite.md) sets the window using secular evolution. A score only has meaning with its population, event definition and deadline attached.
