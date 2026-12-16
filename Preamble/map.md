# Guide map

Start with **Chapter 1** to interpret survival labels and **Chapter 2** to budget a survey. Run the three-planet simulation in **Chapter 3** to measure your own timing. Explore the effect of spacing and orbital phase in **Chapter 4**. Measure eccentricity exchange in **Chapter 5**. Test for 3:2 libration in **Chapter 6**. Connect the mode calculation in **Chapter 5** to Lyapunov exponents and MEGNO in **Chapter 7**. Design matched populations in **Chapter 8** and reconstruct the starting orbits. Save and audit encounter labels in **Chapter 9**. Build ten predictors from short integrations in **Chapter 10**. Fit a decision tree and test its sensitivity to individual systems in **Chapter 11**. Compare a boosted classifier with a spacing rule in **Chapter 12**. Test ranking and calibration on new families in **Chapter 13**. Chapters 14–16 are short topic outlines. Use them to identify the next question relevant to your system.

## I · The planetary stability problem

1. [Predicting the future of planetary systems](../book/Chapter_1/predicting-stability.ipynb) — define the survival question.
2. [The cost of long integrations](../book/Chapter_2/computational-cost.ipynb) — estimate the expense of an orbital survey.
3. [Numerical experiments with REBOUND](../book/Chapter_3/rebound.ipynb) — construct and check a three-planet integration.

## II · Dynamical foundations

4. [Planet packing and Hill stability](../book/Chapter_4/planet-packing.ipynb) — compare mutual Hill spacing with survival times.
5. [Secular dynamics and eccentricity exchange](../book/Chapter_5/secular-dynamics.ipynb) — interpret eccentricity vectors and exchange.
6. [Mean-motion resonances](../book/Chapter_6/mean-motion-resonances.ipynb) — distinguish libration from circulation.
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

14. [Inside the SPOCK package](../book/Chapter_14/spock-source.ipynb) — trace a prediction through the official package.
15. [Constraining Kepler-431](../book/Chapter_15/kepler-431.ipynb) — investigate eccentricity constraints.
16. [Kepler-307 and the limits of prediction](../book/Chapter_16/limitations.ipynb) — examine Kepler-307 and identify follow-up integrations.

When you shorten an integration, record the new horizon alongside each label. A classifier trained on those labels predicts survival through that shorter horizon.
