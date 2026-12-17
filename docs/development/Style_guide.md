# Chapter style guide

*Planetary Stability with Machine Learning · From Celestial Mechanics to SPOCK*

Use this guide before drafting a chapter and again when reviewing the rendered book. The reference is [Chapter 1 — Predicting the future of planetary systems](../../book/Chapter_1/predicting-stability.ipynb), with the visibility rules in Section 6. When a style choice changes, update this guide and the changelog in the same iteration.

## 1. Compare a draft with Chapter 1

| Inspect this part of Chapter 1 | Look for the same quality in the draft |
| --- | --- |
| The opening question about a ten-day orbit | A concrete problem the student can answer by the end |
| “Why spacing alone leaves a question open” | Physical motivation, defined symbols, a prediction and a short calculation |
| “Same radial gap, different geometry” | A controlled comparison that changes one physical quantity |
| The function `survival_label` and its assertions | A visible implementation and tests of the boundary cases |
| “Move the horizon” | A browser experiment with a Python equivalent and a specific question |
| “How SPOCK uses the simulation library” | A direct connection to a decision made in the paper |
| “Apply the result to your system” | A practical interpretation and advice on reporting your result |
| “Sources and code” | Direct links to a relevant paper section and a specific implementation |

Write a **detailed starting guide** for someone using SPOCK for the first time. Demonstrate a real task, explain the physics that makes the steps meaningful and show how to interpret the result. Let the task determine the length.

## 2. Write for a first-year graduate student

Assume introductory mechanics, Kepler’s laws and basic Python. Introduce specialized celestial mechanics, numerical analysis and machine learning as they become necessary. Define each acronym on first use in a chapter. A student may enter directly from Colab.

- Address the reader as “you” when asking for a prediction or action. Use “we” when working through a derivation together.
- Lead with a physical question. Explain why a quantity is worth computing before displaying its formula or importing a function that computes it.
- Use sentence case for headings. Use short paragraphs and bold the first definition of a key term. Reserve tables for comparisons and procedures for numbered lists.
- Give an instruction, a variable to change and a result to inspect. For example, “Halve `dt`, keep the integration horizon fixed and predict the change in step count.”
- Distinguish the paper’s conclusions, your own numerical results and the student’s hypotheses. Name the assumptions behind each conclusion.
- Keep author instructions in this guide, the README and roadmap. Never put chapter-development status, release plans, build instructions, editorial prompts or instructor directions on published pages. Describe short topic outlines honestly on the guide map.

### Keep one voice across chapters

Write as a researcher working alongside a student. Use **you** for a choice the reader can make and **we** for a calculation you carry out together. Name the authors when reporting a published result. Give the subject of the sentence a job, for example, “The integration stopped after 63 samples.”

- Start with the system and the decision. Give the reader the numbers needed to make a prediction. Avoid a second introduction listing learning objectives.
- List only the packages used. Follow the order Python, REBOUND with the tested version, NumPy, Matplotlib and ipywidgets. Separate names with middle dots. Keep machine-dependent timings in the experiment.
- Use an action heading for a procedure and a question heading for an interpretation. Preserve existing section IDs used by browser controls, links and tests. Match the vocabulary on the controls.
- Ask for one comparison before giving its answer. Use a short **Try it.** blockquote for the action. Explain the result in ordinary prose after the activity. Put units on the control and name the variable held fixed.
- Answer the opening question with a measured value, state the limit of the inference and name the next measurement. For example, “The two fits have the same period ratio. Only the 90° fit librates during the 2,000 orbits we followed. How rapidly do nearby trajectories separate?”
- Carry one system between chapters when possible. Restate enough inputs for a reader opening a single notebook. Identify the changed parameter when a new example departs from that system.

### Move from mechanics to a numerical test

Begin with the physical question. Where the Hamiltonian clarifies the mechanism, name the canonical variables, state the approximation and show the derivative or change of variables that produces the working equation. Explain when it fails. Label the axes of a scaled model separately from those of a measured trajectory.

Use a diagram to show the geometry that the equation hides. Tell readers which arrow, contour or direction to follow. Pair it with a limit or invariant they can check in code. In Chapter 5, distinguish a mode from a planet. In Chapter 6, distinguish the small-angle frequency from a measured libration period. In Chapter 7, distinguish the eigenvalues of a constant generator from finite-time stretching along a changing trajectory.

### Make the strength of the evidence clear

Use **inner orbits** for elapsed time divided by the initial inner period. Define the output cadence separately from the timestep. Keep these quantities distinct throughout the narrative.

| Question | Evidence to report |
| --- | --- |
| What did the short run show? | Measurement interval, statistic, sampling and missing values |
| Did an encounter occur? | Event definition, first detection, requested horizon and actual stopping time |
| Did the numerical test converge? | Quantity compared, resolution, independent method if available and any disagreement |
| What did the classifier learn? | Feature, prediction horizon, test population, decision threshold and denominator of each rate |

Treat a late change in MEGNO as evidence to investigate. The reference at 2 describes a limiting behavior. A short record alone cannot supply an encounter label. When a result changes with numerical resolution, state which conclusion survives and which remains uncertain. Identify hypothetical sample counts separately from published rates.

## 3. Assemble the notebook

Develop and review one chapter at a time. Edit its existing outline in place. Use [the template](../../templates/chapter.ipynb) as a starting pattern for new material.

### Opening Markdown cell

Use one H1. Jupyter Book supplies the chapter number. Name the packages and open with a concrete task. Tell the reader what they can do with the result. For example:

```markdown
# The cost of long integrations

**Python · NumPy · Matplotlib**

> If two integrations cover the same number of orbits, must they take the same time?

You will estimate a step count, test how it changes with timestep and explain why
early encounters change the cost of a population survey.
```

### Teaching sequence

1. **Motivate.** Describe an observation, physical system or modeling decision. Identify what is known and what remains uncertain.
2. **Derive.** Introduce the quantities, work through the essential algebra and evaluate a limiting case.
3. **Explore.** Point out a useful parameter to vary and what to watch as it changes.
4. **Compute.** Separate setup, function definitions, checks and the experiment. Keep the relevant inputs visible.
5. **Display.** Give a small numerical result with units or produce a figure in its own cell.
6. **Interpret.** State what happened, why it happened and what the result leaves unresolved. Refer to a specific value or feature of the plot.
7. **Connect.** Identify the consequence for simulation design, feature engineering, classifier validation or research use.

Repeat this sequence for distinct concepts. Use H2 for major sections and H3 for individual experiments. Avoid skipping heading levels.

### Closing cells

Resolve the opening problem with a worked result and a practical next step. Put optional experiments alongside the calculation they modify. Omit quizzes, answer keys, homework and graded language. End with the sources and code needed to repeat or extend the example.

## 4. Use blockquotes and admonitions consistently

Use standard Markdown so prompts remain legible in GitHub, JupyterLab and Colab. Put each callout in its own paragraph with a blank line on either side.

```markdown
> **Try it.** Halve the timestep and compare the two step counts.

> **Tip** — Change only the timestep fraction and rerun the next two cells.

> **Note** — The period used to normalize time is the initial period of the innermost planet.

> **Caution** — A failed integration cannot establish survival through the requested horizon.
```

Use a plain blockquote for the opening question or an optional “Try it” prompt. Use **Tip** for an action, **Note** for a distinction and **Caution** for a mistake that could invalidate an inference. Keep the labels exactly as shown. The bold label comes first and the em dash follows the closing asterisks. [The extension](../../_ext/callouts.py) recognizes those three labels and renders them as native book admonitions. Ordinary questions remain blockquotes.

Keep the argument in the main text. Callouts should draw attention to one useful detail without interrupting the derivation.

## 5. Set mathematical and scientific conventions

Use `$...$` for inline mathematics and `$$...$$` on separate lines for displayed equations. Use standard LaTeX supported by the book and Colab. State the assumptions, define symbols at first use and include units in the explanation and output.

| Symbol | Convention |
| --- | --- |
| $M_\star$, $m_i$ | Stellar mass and mass of planet $i$ |
| $a_i$, $e_i$, $\varpi_i$ | Semimajor axis, eccentricity and longitude of periapse |
| $P_1$ | Initial orbital period of the innermost planet |
| $t$, $N=t/P_1$ | Physical elapsed time and elapsed inner orbits |
| $\Delta t$, $N_{\mathrm{steps}}$ | Numerical timestep and number of integration steps |
| $T$, $H$, $y_H$ | First detected encounter time, prediction horizon in the same units and survival label |

Order planets outward at the initial epoch. State the reference frame, angle convention and units for initial conditions. Distinguish radians used by Python from degrees shown to readers. For normalized simulations, specify the chosen gravitational constant and mass, length and time scales. Identify the normalization whenever Hill radii or eccentricity combinations are compared.

### Keep the prediction problem explicit

- Wherever an implementation differs from the paper, insert a student-facing **Note** at the point of use. Name the model, cite a fixed revision, explain the old and new behavior and show its practical consequence. For example, the 2020 window was $10^4 P_1$. The updated FeatureClassifier targets one fastest adjacent-trio secular timescale, capped by default at $10^6$ inner orbits. Each trio retains its own Tsec feature. Keep the $10^9 P_1$ prediction horizon distinct.
- Specify the stopping criterion. Distinguish radial overlap, Hill-sphere overlap and physical collision. State which event the calculation detects.
- Follow Chapter 1’s convention. An encounter at or before $H$ gives 0. A reliable record with no encounter through $H$ gives 1. An earlier end without a known outcome gives an unknown label. Investigate numerical failures separately.
- Identify synthetic examples before displaying them. A reduced classroom horizon changes the target. State what a student-built classifier predicts and which population it was tested on.
- Keep future outcomes out of input features. Separate related configurations when splitting training and evaluation data. Explain the difference between a classification score, a calibrated probability and a measured lifetime.

### Designing a simulation library

Name the target population and the distribution used to draw systems. List the variable that is uniform, its bounds and units, any correlations and any rejection criteria. Derive the effect of changing coordinates. Show the expected coverage alongside a seeded realization and give the denominator. A sampling window around a commensurability has no dynamical meaning until an orbital test establishes one.

Separate the published experiment from the reduced example. State which parts can be reproduced with the saved records. Include stable system and family identifiers, sampling provenance, units, epoch and coordinate convention. Keep related realizations in the same partition. Exclude identifiers, design choices, split flags and outcomes from physical feature columns. Test a round trip from a saved row to the physical inputs. Keep systems without integrations unlabeled.

For activities that compare samples, hold the underlying random numbers fixed when varying one assumption. Give the browser and notebook the same draws, show how to regenerate them, and test both the smallest and largest sample. A coverage map and a survival map answer different questions. Name what the colors measure.

Keep the README focused on the reader’s first experiment, chapter choices, local setup and saved data. Put deployment and release procedures in MAINTAINERS.md. For labeled runs, state the detector, time unit, deadline convention, policy for failures and the number of comparable systems. Compare matched identifiers when testing numerical sensitivity. Keep synthetic boundary tests and compact demonstrations separate from the survey.

For every model input, name the physical quantity, coordinates, reduction, sampling interval and handling of missing measurements. Fix pair identities at the initial epoch. Separate independent target records from short histories. Check the actual last sample against the prediction horizon. Report the reference package version and distinguish a formula comparison on the same trajectory from a full classifier reproduction.

## 6. Write readable, reusable Python

**Do not impose an 80-column limit.** Allow variable definitions, function signatures and calls to use the available width. Keep a coherent expression on one line when it reads naturally. If it becomes difficult to scan, name an intermediate result or break at a logical boundary. Inspect the expanded cell in the book.

- Use four spaces, descriptive `snake_case` names and units in ambiguous names such as `period_days` and `duration_years`. Connect short mathematical names to the preceding equation.
- Keep imports and adjustable parameters near their first use. State default values and tell readers which cells to rerun after changing them.
- Explain the physical meaning of functions, inputs and return values. Use comments for assumptions and numerical choices. Test a simple case and an edge case with assertions.
- Show the first implementation where it is taught. Move validated, reusable functions into shared code when later chapters require them. Keep the implementation traceable.
- Use a documented seed and a local generator such as `rng = np.random.default_rng(42)` for stochastic experiments. Record package versions when results depend on them.
- Run independently from a fresh kernel. Avoid previous notebook state, absolute local paths, private data and manually mounted drives. Supply small, accessible inputs and document expensive alternatives separately.

### Cell visibility is determined by purpose

| Cell content | Default in the book | Metadata |
| --- | --- | --- |
| Imports, style variables and model parameters | Visible | No hiding tag |
| Definitions, calculations, simulations and tests | Visible | No hiding tag |
| Text, tables and numerical summaries | Visible | No hiding tag |
| Python interactive with a browser counterpart | Collapsed code, Python output omitted | `hide-input`, `hide-output`, `remove-output` |
| Static plot duplicating a browser activity | Separate collapsed code and output dropdowns | `hide-input`, `hide-output` |
| Standalone static plot | Collapsed code, figure visible | `hide-input` |
| Markdown, conclusions and examples | Visible | No hiding tag |

If a cell computes a physical result and plots it, **split it**. Keep the computation visible. Put the following tag in the plotting cell’s metadata, preserving other unrelated metadata.

```json
{"tags": ["hide-input"]}
```

A function that only defines a plotting helper stays visible. Tag the cell that actually displays the plot. Keep standalone static figures and numerical results visible. When an activity reproduces a static plot, show the activity by default and keep the saved plot in the output dropdown. Omit `remove-output` from that static cell so readers can expand the figure independently of its source. For a Python interactive paired with a browser activity, use all three tags listed above. In Jupyter Book 1, `remove-output` suppresses the output dropdown that `hide-output` alone would leave. Verify that the browser activity and **Show code cell source** remain available, with no duplicate Python output. Preserve saved outputs in the notebook.

## 7. Make figures readable at book width

Use the following example as a starting point. The first two code blocks are visible cells. Only the third receives `hide-input`.

```python
import numpy as np
import matplotlib.pyplot as plt

plt.rcParams.update({"font.size": 12})
fs = "x-large"
teal, rust, purple = "#006b70", "#bd491b", "#7444b7"
```

```python
n_orbits = 10_000
step_fraction = np.array([0.01, 0.02, 0.04, 0.08])
steps = np.ceil(n_orbits / step_fraction).astype(int)
assert steps[0] == 2 * steps[1]
```

```python
fig, ax = plt.subplots(figsize=(10, 5.6), layout="constrained")
ax.plot(step_fraction, steps / 1000, color=teal, linewidth=2.8, marker="o", markersize=9)
ax.set_xlabel(r"Timestep fraction $\Delta t/P_1$", fontsize=fs, labelpad=8)
ax.set_ylabel("Integration steps (thousands)", fontsize=fs, labelpad=10)
ax.tick_params(axis="both", labelsize=fs, length=7, width=1.5)
ax.set_xticks(step_fraction)
ax.set_axisbelow(True)
ax.grid(color="#d7e1e9", linewidth=0.8)
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

Follow the figure with a Markdown interpretation. For this example, doubling the timestep from 0.02 to 0.04 periods halves the step count from 500,000 to 250,000. The calculation alone cannot tell us whether the larger step preserves the orbital dynamics.

### Figure review

- Share `fs` across axis labels, tick labels, panel headings and legends. Start with the values above and enlarge them if the published image is hard to read. Inspect any scientific-notation offset text as well.
- Use teal solid and rust dashed lines for paired comparisons, and purple dashed lines for thresholds. Use symbols as well as color. In Chapter 1, crosses identify encounters and open circles indicate the last reliable observation.
- Give dimensional axes units and label normalized quantities explicitly. Explain logarithmic scales, shaded areas, uncertainties and unusual symbols.
- Use equal aspect ratios for orbital geometry. Match axes between panels when comparing the same physical scale. Keep the star, crossing points and other salient features visible.
- Put legends in unused space or above the panels. Use `fontsize=fs` and avoid redundant legends. Check for clipping, overlapping labels and undersized markers at normal reading width.
- Include a descriptive caption or nearby prose that conveys the result without relying on color or interaction. Save the default figure output in the notebook.

## 8. Add interactivity when it teaches a relationship

Use the shared `scripts/labs/lab-ui.css` and `scripts/labs/lab-ui.js` for embedded browser activities. Keep iframe-only scripts and styles under `scripts/labs` and copy them to the HTML output at build time so Jupyter Book does not load them on every chapter page. Keep Reset in the heading. Pair numerical sliders with a visible value and units. Use a checkbox for a single switch, labeled radio buttons for a few alternatives and a select menu for a longer list. Preserve visible keyboard focus.

Give related plots equal space and stack them on narrow screens. Use a common scale for direct comparisons and explain partial units. Verify the embedded layout at phone and desktop widths, including after a reset or a change in output height.

Use a JavaScript control when students benefit from changing a parameter repeatedly, inspecting a boundary or comparing configurations. A fixed result can use a static figure.

1. Ask students to predict a response before they move the control.
2. Give controls units, an initial value, a useful range and a way to restore the reference case. Provide exact presets when a slider cannot resolve a critical boundary.
3. Keep book assets in `_static/`. For generated activities, maintain the source template and regeneration script in `scripts/`, use a chapter-specific marker in Markdown and register the embedding extension from `_ext/` in the root `_config.yml`. Scope selectors to the activity. Exit quietly on unrelated pages. Check the rendered section ID after renaming a heading.
4. Support keyboard operation, readable labels and narrow screens. Report numerical results in text. Keep the browser activity usable without a Python kernel.
5. Provide a Python equivalent with matching defaults and a saved result. Tell students whether changing a browser control affects notebook state.
6. Compare both implementations at the default and boundary values. For [the horizon activity](../../_static/horizon.js), run C survives through 40,000,000 orbits and becomes unknown at 40,000,001. A change to the example records must reach both implementations.

For incomplete observations, distinguish observed events, assigned follow-up limits and numerical failures. Label synthetic populations, identify the risk set and mark unsupported estimates explicitly. A planner based on repeated measurements must report the number of independent inputs and identify the cost assumptions.

When an activity lets readers omit observations, identify the omitted sample and show the original and revised statistics together. Keep the reference feature row unchanged. Label the denominator, time slice and any logarithmic axis explicitly.

### Audit the page for duplication

Use one visible representation for each teaching task. Keep a conceptual diagram visible when it explains a different relationship from the interactive. If a static output shows the same data and question as a browser control, retain it in an output dropdown. Keep the Python controls in their own source dropdown and omit the live widget output in the compiled book. Section 6 gives the exact tags. Retain useful outputs in standalone notebooks.

For saved trajectories, recompute summary statistics from the selected prefix. An incomplete window gets a missing result. Never use samples after a detected encounter. Reveal the independent outcome separately and close it when the reader changes the case or interval. For an activity based on published rates, show the chosen operating point, population and denominators. A table works well for comparing exact counts.

### Optional videos

Give each video a **Watch** admonition with a violet play icon and a tinted heading. Keep the title, presenter, viewing question, visible player, excerpt controls and direct links together. Reserve **Tip** for practical advice. The next paragraph of the lesson belongs outside the box.

In notebook Markdown, begin the block with **Optional video · Title**, place the presenter on the next line, then add the question, video marker and a single line beginning “On YouTube · ” with direct links. The Sphinx extension wraps these at build time so notebook readers see ordinary Markdown. Test the longest title on a narrow screen in light and dark modes.
 
Use the Chapter 6 example for a video with multiple excerpts. Use one visible inline player per video with sphinxcontrib-youtube in standard mode, store the clip boundaries in `_ext/videos.json` and add direct notebook links under the marker. Update [the video index](../audits/Video_audit.md) when the selection changes.

Recommend a video only when it adds a useful view of the current calculation. Identify the creator, topic, relevant segment and one specific thing to watch. Follow it with a question about the chapter’s example. Distinguish a demonstration in another physical system from direct evidence for the planetary example.

Keep all calculations and explanations usable without playback. Prefer one optional link at the point of use. For an approved embed, use a responsive player with a descriptive title, no autoplay and a direct link that also works in Colab. Check playback permissions, captions, narrow layouts and the fallback before release. Avoid duplicating an animation or displacing a working activity. Record any unverified timing or playback in the editorial review.

## 9. Cite the science and the software

For *Solar System Dynamics*, use a plain-text reference at the point of use. Write **Murray & Dermott (see Chapter 7)** for secular perturbations, **Murray & Dermott (see Chapter 8)** for resonances and **Murray & Dermott (see Chapter 9)** for chaos. These chapter numbers belong to the book. Do not link publisher or purchase pages. Explain the idea in the tutorial so the reader can follow it without the book. Avoid a second citation in the closing list when it adds no information.

For articles and software, link the source where the idea first appears. Close with a short reading list that identifies what to look for in each source. Use ordinary Markdown links in notebooks so references work in Colab. Maintain [references.bib](../../references.bib) for book citations. Verify titles, authors, dates, DOIs and figure numbers against the version you use.

- Start with [Tamayo et al. (2020)](https://doi.org/10.1073/pnas.2001258117) and the [supplied manuscript version](https://arxiv.org/abs/2007.06521v2). Identify the relevant figure, table, equation or methods subsection.
- Cite the primary dynamics and numerical methods literature where used. Explain which result supports the calculation.
- For a source walkthrough, link the specific file at a fixed commit, such as [the supplied FeatureClassifier revision](https://github.com/dtamayo/spock/blob/05beb10ae06f3c66a7bd018e430645b91287436e/spock/featureclassifier.py). Explain where the tutorial simplifies the implementation.
- Identify original, adapted and independently recomputed figures. Provide provenance, units, sampling choices and access details for data. Check reuse permissions before redistributing material.

## 10. Preserve the repository layout

Build with Jupyter Book 1.0.4 and the classic Sphinx Book Theme. Keep the root configuration and [pinned dependencies](../../requirements.txt) intact unless a change is intentional and tested.

| Location | Purpose |
| --- | --- |
| `_config.yml`, `_toc.yml`, `home.md` | Root-level build entry points |
| `Preamble/` | Unnumbered getting-started pages and orbital clocks notebook |
| `book/Chapter_N/` | One numbered chapter per folder, with lowercase hyphenated notebook names |
| `_static/`, `_ext/` | Browser assets and local Sphinx extensions |
| `Style_guide.md`, `ROADMAP.md`, `Unit_2_development_map.md`, `CHANGELOG.md` | Contributor documentation outside the student table of contents |

Use the existing five numbered parts. Preserve the unnumbered Preamble. In [the table of contents](../../_toc.yml), use repository-relative paths without extensions. For example:

```yaml
- caption: The planetary stability problem
  numbered: true
  chapters:
  - file: book/Chapter_1/predicting-stability
  - file: book/Chapter_2/computational-cost
  - file: book/Chapter_3/rebound
```

Update the [course map](../../Preamble/map.md), [homepage](../../home.md) and [README](../../README.md) when a chapter becomes available. Preserve existing paths when possible. Verify the rendered Colab URL includes the complete path from the root.

## 11. Review and release

Run from the repository root in the project environment. Save current notebook work first. The check script rewrites executed notebooks with fresh outputs.

```bash
python scripts/check.py
jupyter-book build . --all --warningiserror
```

The local book build uses saved outputs. A successful HTML build alone does not test Python execution. The current notebook checker allows 120 seconds per cell. Provide a fast default example and a separate research-scale option for long jobs.

### Chapter review checklist

- [ ] The opening question is answered and each new symbol has a definition.
- [ ] A student can follow the derivation, predict a result and check it numerically.
- [ ] Claims distinguish observed inputs, synthetic examples and published results.
- [ ] The chapter runs from a fresh kernel with no hidden dependencies.
- [ ] Each plot has readable labels and an interpretation. Collapse plotting code, widget setup and bulky portable data loaders. Keep scientific decisions visible. Repeated static output opens separately.
- [ ] Prompts remain blockquotes. Tips, notes and cautions render correctly.
- [ ] The browser activity and Python calculation agree at the tested values.
- [ ] Headings, chapter numbers, references, navigation and Colab links work.
- [ ] Read the opening, activity prompts and closing alongside the adjacent chapters. Check names, units, cross-references and the handoff to the next question.
- [ ] Optional media has a specific purpose. Book references follow Section 9.
- [ ] The local HTML build passes with warnings treated as errors.
- [ ] Record any untested live services or unresolved issues in the handoff.

### Release record

Update [CHANGELOG.md](../../CHANGELOG.md) on every iteration. Use a descriptive title, italicized date, prose summary and specific changes. Retain previous entries. Fold a correction into the current release when explicitly requested. Avoid assigning a new version to an editorial correction within an unreleased draft.

```markdown
## vX.Y.Z — Descriptive release title

*YYYY-MM-DD*

Explain what readers can now do and why the change matters.

- Summarize the implementation and any required migration.
```

Match the version in the README, homepage and CITATION.cff. Push a complete numbered entry with its files. Use `## Unreleased` at the top during staged uploads. The [workflow](../../.github/workflows/book.yml) skips existing releases. Editing the changelog does not rewrite an already published GitHub release. Follow the [roadmap](ROADMAP.md) for the reviewed Zenodo release.

### Build-time HTML and Python controls

Follow Chapter 2 for dual-mode activities. Put a prompt followed by a blank line and an HTML comment such as `<!-- scaling:periapse -->` in a Markdown cell. The marker stays invisible in notebooks. The [local extension](../../_ext/scaling_labs.py) expands it to an iframe in the HTML build. Register new chapter paths in the extension. Keep the [template](../../scripts/scaling/lab.html) and [plot code](../../scripts/scaling/plots.js) self-contained. Include the generated pages through the existing HTML artifact. Do not commit build output.

Provide optional Python widgets in plot cells, separate from the visible scientific calculations. Match units and presets across both modes. Document any visual differences. Keep saved static results available when no kernel is running. Check default values, extremes, reset, keyboard navigation and mobile width. Rebuild from a clean directory and confirm that every marker became a working frame.

## 12. Worked simulations and interactive comparisons

Treat [Chapter 2](../../book/Chapter_2/computational-cost.ipynb) as the reference for interactive chapters alongside Chapter 1 for narrative pacing.

- Begin with a calculation a researcher can reuse. State which values are illustrative, which were measured and which the reader should replace. End with a concrete result the reader can carry into the next chapter.
- Show the scientific algorithm in visible Python. Put optional controls and rendering in separate plotting cells using the tags in the table above. Supply a meaningful saved plot even if widgets cannot load. Label browser-only and live Python behavior explicitly.
- Use an interaction for a specific comparison. Hold other variables fixed, name the default, give a reset and provide a one-sentence interpretation. Use physical units and a consistent color and line style for each planet across views.
- When plots require N-body integrations, use real trajectories. For the static site, precompute a small documented grid, save it with the source and let the browser select records. Identify discrete choices and actual sample times. Never imply that moving a slider reruns the integrator. Include a reproducible way to regenerate the data and compare them against the notebook.
- Report the software version, units, central body, frame, orbital-element convention, integrator, timestep, sample cadence and stopping rule. Start comparisons from a fresh copy of the same configuration. Include a resolution check and distinguish numerical error from dynamical instability.
- Time repeated, equivalent runs. Report what the timer includes, the number of updates and a representative statistic. Keep hardware-dependent values out of pass/fail tests.
- Test both the student notebook and the compiled page. Check preset and endpoint values, small screens, reset behavior, plot visibility and navigation. Keep previous chapters intact when adding a new activity.

Plot energy-error histories on log–log axes starting at the first positive time and error. Use a step plot for running maxima. Compare integration order on a separate log–log plot of error versus timestep at fixed duration and cadence. State the reference slope and normalization.

## 13. Dynamical figures and chapter releases

Use [Chapter 3](../../book/Chapter_3/rebound.ipynb) for reproducible integrations and linked figures. Use [Chapter 2](../../book/Chapter_2/computational-cost.ipynb) for controls that recalculate a formula. Choose the simplest representation that preserves the physics.

### Comparisons across chapters

- Start from the documented three-planet example when useful. Restate the initial conditions in each standalone notebook. If the example cannot illustrate the effect, identify the changed quantities and the reason for each change.
- Name both planets in every pair. Keep labels such as inner/outer distinct from SPOCK’s near/far ordering. State whether axes, angles and eccentricities are initial, osculating or averaged.
- Show the formula for every normalization beside its first application. If the paper and the implementation differ, use a **Note** with both conventions, a numerical example and a source link. Use **Caution** for a limit on inference.
- Separate geometric overlap, encounters, resonance, chaotic evolution and survival. Print the diagnostic interval and the independently measured survival horizon. Mark unfinished records explicitly.
- Carry one example through the interpretation. Show what a student could report about this configuration, which information remains unknown and what the next diagnostic adds.

### Choosing axes and reference lines

| Quantity | Default display | Check before release |
| --- | --- | --- |
| Spacing and encounter time | Linear spacing, logarithmic positive time | Use open triangles at the time limit. Label these runs `t_max reached` in tables and controls and $t_{\max}$ reached in figures. Explain that no encounter was detected during the full interval. Report failed integrations separately. |
| Complex eccentricity | Equal scales for real and imaginary components | Show the origin, scale and direction of the vectors. |
| Resonant angles | Linear time and angle with stated wrap convention | Break traces at wraps and inspect an unwrapped trace before labeling motion. |
| MEGNO | Time series with a labeled reference at 2 | Identify the averaging convention and the finite observation interval. |
| Energy and convergence | Two log–log panels as in Chapter 3 | Separate elapsed time from timestep. State the anchor and compare measured ratios. |

Use reference lines with a physical or numerical justification. A running peak is a step function. A regression and a theoretical guide require different labels. Never silently replace a zero with an arbitrary positive value to plot it on a logarithmic axis.

### Versioning rule

**One minor number per unit. One release per completed chapter.** Within a unit, publish the first chapter as `v0.U.0`, then advance the patch number for each subsequent chapter. A separately published correction uses the next free patch. Shift proposed later tags forward and retain the same unit number. Never reuse a published tag. A correction folded into a pending release stays with that release.

Plan future tags in [ROADMAP.md](ROADMAP.md), outside the changelog. Only the current release belongs at the top of the changelog. Keep the version, descriptive title, date and student-facing summary synchronized with the release workflow. Provide a repository ZIP, rendered preview and standalone notebook per chapter. Check the extracted archive before publishing.

### Linked plots and trajectory playback

- Use the same physical parameter values in the notebook and browser. Document differences in playback, sampling and initial views. Save a static view of the teaching moment.
- For a replay, record the coordinate frame, step interval and stopping rule. Match the final time and pair against the survey. Keep the trajectory and diagnostic cursor on the same sample and show the scale when zooming.
- Give students a direct way to reach the event or boundary. Include reset, keyboard controls and a description of what to watch. Distinguish measured positions from illustrative geometry.

## Classification examples

State the prediction window, outcome horizon and positive class before fitting a model. Show how ties are resolved and identify choices made after inspecting the sample. Distinguish fitted scores, sensitivity to individual rows and performance on independent families. Pair class colors with shapes or text and link each decision path to its region in feature space.

### Linked classifier activities

Use the same system identifiers, outcome convention and full-precision predictions throughout a chapter. Round only for display. For a worked error, give the observed outcome and the probability assigned to that outcome. Label the optimum and applied correction separately with distinct markers. Keep supporting lessons in visible Watch admonitions and include a direct link in the notebook. Check figure references in the text, controls and README after renumbering.

### Validation figures

Name the positive class and report counts alongside rates. State which families were reserved and which choices were fixed before evaluation. Mark undefined ratios explicitly. Plot calibration points at the mean predicted score of each populated bin and include the count. Distinguish comparisons on all eligible systems from comparisons restricted to matched starts.

## Independent exploration

Write for a student investigating a physical question on their own. Let the reader choose whether to examine a derivation, change a parameter, run Python or follow a reference. Open with a puzzle or a concrete system. Omit learning objectives, expected educational outcomes, prescribed routes and completion checklists from student pages. Keep computational assumptions and numerical reference values where they help a reader diagnose their own calculation.

When the physics admits a scale-free description, name the reference mass, length and clock. Derive the value of G in the chosen units. Show how to recover a dimensional example and identify extra physics that would break the scaling. In a mechanical analogy, connect the plotted variable to the orbital quantity and say what the analogy leaves out.

## Access and independent use

Give a direct link to a saved example before any setup instructions. Identify what works in the browser, what needs a Python runtime and what involves a larger survey. Introduce new notation where it first appears and add an entry to the glossary when the same symbol has several roles. Use a specific numerical comparison or a physical trend in each plot description. Store descriptions in the plot cell’s plot_alt metadata in display order. Keep controls keyboard accessible and expose values in physical or normalized units even when the slider uses a logarithm.

## Worked examples in mechanics

When a derivation changes representation, carry a concrete example through the change. Identify what each row or component represents, show one multiplication explicitly and interpret the result in orbital terms. Label any dimensionless example and distinguish its numbers from measured frequencies. Give a numerical indication of where an approximation breaks down. Link directly to existing saved experiments when readers can explore the same question there.

## Shared experiments

Identify the population when a chapter changes samples. Reuse a real identifier within the same population and show where an early stop prevents a prediction. Keep outcomes separate from inputs. Label normalized clocks, empirical rates and hypothetical rates explicitly. Retain distinct plots when they answer different questions. For video excerpts calculate the viewing time from the configured bounds. Only list a full runtime when verified.

## Package examples and search controls

Pin the traced package release and record the measurement window, feature order and any early exit. Use a separate environment for incompatible dependencies. Provide saved results in the notebook and use the same records for interactive figures. Describe what a short calculation actually measured.

Place scripts and styles used only by interactive frames in scripts/labs. The build copies them to _static/labs. A stylesheet in the root _static directory can affect every chapter. Scope SVG rules to the intended figure. Check the search icon, sidebar, keyboard shortcut, mobile field and wide overlay after changing shared styles.

## Dictionary layout in notebooks

Keep short dictionaries on one line. Group related entries on a line when a longer mapping needs a break. Reserve vertical layouts for cases where they make the calculation easier to follow. Keep large data records in readable files under data/. When standalone execution requires a copy, generate a compact, lossless snapshot in a collapsed setup cell. Preserve key order and numeric precision. Check the expanded cell as well as the collapsed preview.

## Package walkthroughs

Separate adjustable analytical estimates from saved numerical predictions. Identify where the code checks for an early stop and where it applies the result. Keep probability bounds conditional on the assumptions needed to interpret a score. For Vimeo presentations use the same visible Watch box and Sphinx video extension with a direct Vimeo link.

## Inference from a stability selection

Distinguish measured quantities, sampled orbital elements, model predictions and independently integrated outcomes. State the eccentricity normalization, population, horizon, selection rule and percentile convention. Give retained counts alongside bounds. For separate marginal limits, count how many original rows satisfy both before making any joint statement.

## Sensitivity to a prior

When displaying a change of prior, show what the new prior alone predicts before applying scores. State the common support and the factors in the joint density ratio. Report the effective sample size and largest normalized weight. Identify any warning threshold as a diagnostic choice. Compare marginal limits and observed joint coverage on the same rows, with their actual marginal fractions.

## Continuity across a worked experiment

Use **you** for a choice, **we** for a shared calculation and the authors’ names for published results. Place a short **Try it.** blockquote before a revealing comparison when the reader can vary a control. Give the measured answer after the activity. Preserve room for readers to choose their own next experiment.

Identify the population, scale, event and horizon whenever they change. Reintroduce the physical meaning of a symbol when the normalization changes. Translate dimensional frequencies back to the inner clock in Chapter 4. Finish a sequence by answering the question that opened it.

Use development examples for model selection. Show individual reserved outcomes only after the model and decision rule are fixed. Keep starts, eligible systems and independent families distinct. Build the two explorer datasets with scripts/validation/explorers.py after exporting the training results. Check an eligible draw and an early encounter in each.

Keep compressed snapshots and their loading code in dropdowns. Put the package list in the opening line and explain the origin of saved predictions separately. Use portable Markdown callouts. For activities hosted in another chapter provide a working destination from a standalone notebook and verify local navigation in the offline build. Retain existing anchors when headings change.

## Show which orbits a statistic selects

Give each proposed system an identifier and preserve it across diagrams, histories, predictions and labels. For a subset plot name the parent sample, selection rule, event, numerical resolution and horizon where relevant. Label starting positions as such. A projected orbit, one physical trajectory and a collection of alternative starts mean different things. Distinguish a modeled shortlist from observed survival. State the age in physical time before comparing it with a horizon in inner orbits.

Use an existing activity when it already answers the physical question. Add a companion figure when a different projection shows which systems contributed to a statistic. Save the data source and generator beside the project. Use scripts/orbit_bundles.py for the fixed comparisons.

Link earlier chapters to a specific section and cite [Tamayo et al. (2020)](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf) through HMC. Preserve external textbook chapter references as plain text. Use display style on sums, including sums inside fractions. Group multiple equation rows in an aligned environment and inspect vertical spacing at both phone and desktop widths.

Local activity pages receive the common content measurement script at build time. Check the body after moving controls and resizing the window. Avoid making body height a function of iframe height. Keep the player aspect ratio for separate Watch embeds.

## Heading links

Keep headings in plain text. Place chapter links and paper links in the surrounding paragraphs. Retain the existing heading text so that saved section links still resolve. The theme may supply a permalink beside each heading.

## Listening option

Keep the opening question first. Offer a short optional introduction with local playback, a descriptive label, duration, transcript and download. Avoid autoplay and external sign-in. The text must support the whole argument without audio.
