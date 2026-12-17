# Planetary Stability with Machine Learning

*From celestial mechanics to SPOCK*  
**A practical starting guide · v0.6.3**

Two candidate orbits fit the same transit observations. One configuration survives a billion orbits. In the other, two planets have a close encounter. How much of each trajectory must we compute to tell them apart?

<aside class="listening-guide" aria-labelledby="listen-title">
<strong id="listen-title">Listen · Predicting planetary stability with SPOCK</strong>
<p>1 min 33 sec · Audio overview generated with Google NotebookLM</p>
<audio controls preload="metadata" aria-labelledby="listen-title" aria-label="Predicting planetary stability with SPOCK">
<source src="_static/overview.m4a" type="audio/mp4">
<source src="_static/overview.mp3" type="audio/mpeg">
</audio>
<a href="_static/overview.m4a" download="Predicting_Planetary_Stability_with_SPOCK.m4a">Download M4A</a> · <a href="_static/overview.mp3" download="Predicting_Planetary_Stability_with_SPOCK.mp3">Download MP3</a>
<details><summary>Read the transcript</summary>
<p>This is the brief on planetary stability with machine learning.</p>
<p>Imagine you’ve just discovered planets around a distant star. The data gives us a bundle of possible orbits. Since we see billion-year-old systems out there, we know long-lasting layouts absolutely exist, but which configurations in our bundle will actually survive?</p>
<p>First, we can’t just simulate every single orbit. Calculating a billion orbital periods takes massive computing power. Stability depends on complex gravitational tugs of war as orbits sync up. And here’s a crucial point. Chaotic motion doesn’t necessarily mean an imminent crash. That’s exactly why simulations must run for so incredibly long just to see if an orbit fails.</p>
<p>Second, because testing everything is way too expensive, we really need a shortcut. Enter SPOCK. This machine learning tool looks at just 10,000 initial orbits and successfully predicts a billion orbits into the future.</p>
<p>But remember, machine learning isn’t replacing our physical understanding. SPOCK works precisely because the underlying gravity provides the physical clues. The model just finds statistical patterns connecting short-term dynamics to long-term survival.</p>
<p>Finally, bringing it back to our original bundle of orbits, the included tutorial actually lets you run your own experiments, extract data, and train a classifier.</p>
<p>It’s a total game changer for systems like Kepler-431, predicting stability to narrow down orbital eccentricities.</p>
<p>But it has limits. For systems like Kepler-307, the planets’ gravity already constrains the system so much that SPOCK doesn’t add anything new.</p>
<p>How much of a planetary system’s future can we infer from watching just a small fraction of its history?</p>
</details>
</aside>

The 10,000 orbits in the recording refer to the original classifier. Its score estimates the chance of survival to a billion inner orbits. For [Kepler-307](book/Chapter_16/limitations.ipynb#keep-the-scores), the transit times already constrain one eccentricity mode tightly. The scores can still help us compare populations even when a single cutoff misses many encounters.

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

[Browse all chapters](Preamble/map.md) · [Look up a symbol](Preamble/glossary.md) · [Run a notebook](Preamble/start.md) · [Cite and reuse this book](Preamble/cite.md)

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

