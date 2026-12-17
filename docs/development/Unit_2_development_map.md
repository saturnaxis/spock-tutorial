# Unit 2 development map — Dynamical foundations

**Release family v0.2.x · Chapters 4–7 · Contributor planning document**

The unit follows a researcher deciding how much can be inferred from a compact system’s initial conditions and a short trajectory. Each chapter adds one diagnostic. By Chapter 7 a reader can interpret the physical quantities behind the ten features in Table 1 of [Tamayo et al. (2020)](https://arxiv.org/abs/2007.06521v2) and explain why long integrations are still needed to assign labels.

## Release sequence
 
Chapter 4 ships in v0.2.0. Chapter 5 follows in v0.2.1. Chapter 6 follows in v0.2.2. Chapter 7 closes this unit in v0.2.3. The v0.2.4 update adds the Table 1 calculation and interactive shadow and classifier comparisons.

| Planned tag | Standalone chapter | What the reader can take away |
| --- | --- | --- |
| v0.2.0 | [4 · Planet packing and Hill stability](../../book/Chapter_4/planet-packing.ipynb) | A pair-spacing table and an encounter-time diagram with open triangles for `t_max reached` |
| v0.2.1 | [5 · Secular dynamics and eccentricity exchange](../../book/Chapter_5/secular-dynamics.ipynb) | A secular prediction checked against an integration and a relative-eccentricity history |
| v0.2.2 | [6 · Mean-motion resonances](../../book/Chapter_6/mean-motion-resonances.ipynb) | A period-ratio scan and an angle-based diagnosis of selected trajectories |
| v0.2.3 | [7 · Chaos and predictability](../../book/Chapter_7/chaos.ipynb) | A comparison of short MEGNO records with independently measured outcomes |

Each row is a separate development, review and publication cycle. A corrective release advances the patch sequence. The next unit starts at v0.3.0. These tags are planned, not published.

## Shared experiment

Start with the [Chapter 3 system](../../book/Chapter_3/rebound.ipynb) in days, AU and solar masses. Use one solar mass, planet masses of (9, 15, 12) × 10⁻⁶ solar masses, periods of (10, 16, 25) days, eccentricities (0.02, 0.05, 0.03), periapses (0°, 110°, 240°) and mean anomalies (0°, 90°, 210°). Use coplanar astrocentric initial elements. Convert angles to radians in Python.

Rebuild the example in each notebook. The reader needs no files produced by earlier chapters. Keep this configuration as a reference, then choose documented variants for close packing, regular secular motion, resonance and chaos. Verify each variant numerically before naming it. Do not assume the reference system is nonresonant or exhibits a desired behavior.

For every integration, record a stable case identifier, masses, elements, units, phase seed if randomized, integrator, timestep, cadence, stopping rule, actual end time and outcome. Save the diagnostic interval separately from the survival horizon. Use small live examples and provide regenerated records for expensive scans.

## Chapter 4 · Planet packing and Hill stability

**Opening task.** Identify which adjacent pair is more tightly packed and decide what that tells you about the full system.

1. Derive the cube-root mass scaling by balancing differential stellar gravity with planetary gravity. Distinguish the individual Hill radii used for encounters from a mutual radius used to express spacing.
2. Implement the conventional mutual radius and the radius in Equation 1 of Tamayo et al. side by side. Explain the assumptions behind the familiar low-mass, initially circular, coplanar two-planet threshold of $2\sqrt{3}$ in conventional units.
3. Hold masses fixed and turn a desired spacing into successive semimajor axes. Show the inverse calculation and test that it recovers the input spacings.
4. Integrate a small ensemble at fixed spacing with different initial phases. Plot first encounter time against spacing. Mark simulations reaching the horizon with open upward triangles. Show numerical failures separately.
5. Relate fractional spacing to the crossing scale used by the classifier. Leave long-run population design to Chapter 8.

### Numerical reference for review

Let $\mu=(m_i+m_j)/M_\star$ and $a_i<a_j$. Compare $R_{\mathrm{H,m}}=(\mu/3)^{1/3}(a_i+a_j)/2$ with $R_{\mathrm{H,2020}}=a_i\mu^{1/3}$. Divide the same physical gap by each radius. Approximate checks below use Chapter 3’s rounded axes.

| Pair | Conventional spacing | Equation 1 spacing | Fractional gap $(a_j-a_i)/a_i$ |
| --- | ---: | ---: | ---: |
| 1–2 | 15.54 | 12.76 | 0.3680 |
| 2–3 | 14.20 | 11.55 | 0.3465 |

**Interactive.** Link a mass and spacing control to a scale drawing and both numerical conventions. A second view selects real saved phase realizations from the encounter scan. A convention switch must leave the physical orbits unchanged.

**Release check.** Recover both rows. Confirm the conventional threshold is never drawn unchanged on the Equation 1 axis. Halve the step for representative cases. Distinguish a numerical stop from an encounter and finite survival from proof of stability.

**Reading and code.** Gladman (1993), Chambers et al. (1996), Obertas et al. (2017), Tamayo et al. Equation 1 and Table 1. Trace the two `EMcross` inputs in [features.py](https://github.com/dtamayo/spock/blob/05beb10ae06f3c66a7bd018e430645b91287436e/spock/features.py).

## Chapter 5 · Secular dynamics and eccentricity exchange

**Opening task.** Keep masses, semimajor axes and eccentricity magnitudes fixed. Rotate one apsis and measure the change in relative eccentricity.

1. Introduce $z_i=e_i\exp(i\varpi_i)$ and draw the vector difference. Derive the aligned and anti-aligned limits $|e_j-e_i|$ and $e_j+e_i$.
2. Average over fast angles for a low-eccentricity, nonresonant example. Explain the linear system $\dot{\mathbf z}=iA\mathbf z$, its eigenvectors and the difference between an individual precession period and a beat period.
3. Work a two-planet example before adding the third planet. Document the Laplace-coefficient convention and frequency units. Check an analytical prediction against REBOUND over a resolved exchange cycle.
4. Compare relative and mass-weighted eccentricity combinations. Distinguish a relative vector’s magnitude from the scalar difference of eccentricities. Explain why slow changes can be missed in a fixed observation window.
5. Return to Chapter 1’s measurement-window example. Trace the fastest adjacent-trio estimate, cap and per-trio `Tsec` in the updated classifier. Distinguish that estimate from a measured beat period.

**Interactives.** Link an apsidal-angle slider to an equal-aspect vector diagram and the relative amplitude. Pair a selectable analytical solution with saved numerical curves. Display the time units, window boundaries and averaging applied to each trace.

**Release check.** Recover both limiting amplitudes and the initial vector from the mode decomposition. Confirm that radians per time are converted using $2\pi$. Compare like quantities after accounting for short-period oscillations. Explain the limitations near resonance.

**Reading and code.** Murray & Dermott (1999), Hadden (2019), Yang & Tamayo (2024), [Thadhani et al. (2025)](https://arxiv.org/abs/2501.15017). Connect `EMfracstd` and `EPstd` for both pairs to four features. Reserve the exact extraction pipeline for Chapter 10.

## Chapter 6 · Mean-motion resonances

**Opening task.** Decide whether a period ratio close to 3:2 is enough evidence to call a pair resonant.

1. Convert a semimajor-axis ratio to a period ratio, stating the mass approximation. Mark nominal 3:2 and 2:1 locations.
2. Define mean longitude and form both first-order critical arguments, for example $3\lambda_2-2\lambda_1-\varpi_i$ for $i=1,2$. Connect the angle to the geometry of successive conjunctions.
3. Scan a narrow interval around a chosen commensurability. Record detuning, angle histories and the minimum approach distance. Identify examples of libration and circulation only after inspecting their histories.
4. Show why detuning alone misses phase protection. Explain resonance strength and overlap qualitatively and identify the limitations of a pairwise picture in a three-planet system.
5. Connect the scan to Figure 2 of the paper and the rationale for sampling resonances in the training population.

**Interactives.** Select an integrated configuration from a period-ratio scan. Link its location to wrapped and unwrapped angles and a conjunction diagram. Allow a shorter display window to illustrate how slow circulation can look like libration.

**Release check.** Test angle signs against a known longitude sequence. Resolve the fastest relevant angle and identify ambiguous windows. Avoid interpreting a poorly defined periapse near zero eccentricity. Check any zero-detuning singularity explicitly.

**Reading and code.** Wisdom (1980), Deck et al. (2013), Hadden & Lithwick (2018), Tamayo et al. Figure 2. Relate the two `MMRstrength` summaries to the scan and state why a strength proxy alone cannot establish libration.

## Chapter 7 · Chaos and predictability

**Opening task.** Decide what a short chaotic trajectory can tell you about the time of the first encounter.

1. Introduce nearby trajectories, finite-time divergence and Lyapunov time. Connect the idea to the shadow integrations in the paper.
2. Define the mean exponential growth factor of nearby orbits (MEGNO). Explain the behavior of the time-averaged statistic for regular quasiperiodic and chaotic motion. Distinguish the special periodic case.
3. Integrate seeded variational equations with REBOUND. Compare a regular case, a rapidly destabilizing case and, if validated, a chaotic trajectory that survives the finite demonstration window.
4. Vary the diagnostic window while keeping a longer independently measured encounter record fixed. Label missing or truncated statistics honestly.
5. Link the two MEGNO summaries to the remaining features in Table 1. Explain why the next unit needs a simulation library with long outcomes.

**Interactives.** Select a saved trajectory and truncate the visible MEGNO history. Update the summary statistics using only information available through that time. Reveal the longer outcome separately. Give the reader a direct way to compare an early and late diagnosis.

**Release check.** Reproduce the source revision’s sampling and summary slices before claiming agreement. Check seed and timestep sensitivity. Verify that post-encounter values never enter the summary. Avoid claiming billion-orbit survival from a shorter record.

**Reading and code.** Cincotta & Simó (2000), Rein & Tamayo (2016), Tamayo et al. Table 1 and the shadow-integration discussion. Inspect the `MEGNO` and `MEGNOstd` calculations in the pinned source.

## How the chapters fit together

| Chapter | Original classifier features motivated | Count |
| --- | --- | ---: |
| 4 | Fractional crossing scales for two pairs | 2 |
| 5 | Relative and combined eccentricity variations for two pairs | 4 |
| 6 | Resonance strengths for two pairs | 2 |
| 7 | Two summaries of a trio’s MEGNO history | 2 |

The ten features refer to the 2020 classifier. Identify the later per-trio secular timescale separately. The unit builds physical intuition and working diagnostics. Exact classifier reconstruction belongs in Chapter 10.

## Handoff after each chapter

- Run the chapter from a clean kernel, then build the classic book with warnings treated as errors. Test the Python and browser controls against matching inputs.
- Apply the [style guide](Style_guide.md) and review the chapter-specific checks above. Verify earlier notebooks remain unchanged unless an identified correction requires an edit.
- Update the student guide map, homepage, README, citation metadata and [changelog](../../CHANGELOG.md). Keep planning details in contributor files.
- Deliver the repository ZIP, HTML preview and standalone notebook for that chapter. Stop for review before starting the next chapter.
