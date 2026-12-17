# Chapter 13 · Interactive and video audit

16 December 2026 · v0.4.7

## Implementation in v0.4.12

Figures 13.4–13.6 implement all three recommendations. The calibration and bootstrap lessons now appear in Watch boxes. The original proposal follows for context.

## Recommended additions

The strongest addition is a family bootstrap activity. The current notebook gives the first draw and the final range, but a reader cannot yet follow the calculation from one draw to the distribution. For video, prioritize the calibration lesson. It addresses the question that opens the chapter.

| Priority | Placement | Interaction | What the reader learns |
| --- | --- | --- | --- |
| 1 | After the family bootstrap | Step through the 2,000 saved draws. Show 17 family identifiers, multiplicities, number of contributing rows and the selected draw’s Brier score on a histogram. Offer a row-resampling comparison using the same score definition. | Dependence changes the unit of resampling. The first draw must count family 83 three times and contain 79 rows. Compare intervals without assuming which is wider. |
| 2 | After the precision equation | Change the survivor fraction while keeping recall and false positive rate fixed. Switch between the original rates and the doubled-mass rates. Show expected true and false positives per 100 eligible systems. | Separate population composition from changing classifier behavior. Moving from the original population to the new fraction and then to the new rates should give precision near 0.93, 0.65 and 0.56. |
| 3 | Within the mass experiment | Select one of the 90 initial configurations. Align the two end times with markers at 100 and 500 orbits. Show scores only for completed windows. Start with f78-4. | An early encounter precludes a prediction. For the 39 matched cases, students can compare scores and outcomes at the same starting phases. |

For a shorter chapter, keep the worked example for f78-4 and implement only the first two activities. Use the archived outcomes and scores. The two mass settings do not support interpolation to arbitrary masses.

## Existing figures

| Figure | Decision | Reason |
| --- | --- | --- |
| 13.1 · The shortlist | Keep | The threshold controls already show the confusion matrix and undefined precision for an empty list. A separate accuracy slider would repeat the same counts. |
| 13.2 · Ranking systems | Keep both views in one figure | A common threshold connects ROC and precision–recall. The new pair-count example explains the area without another curve. |
| 13.3 · Score reliability | Keep | The bin counts and score transformation demonstrate sparse evidence and the distinction between ranking and calibration. An optional later improvement would let readers select a bin and inspect its system IDs. |

Keep static versions collapsed. Add a separate figure only when readers can change a quantity they cannot already explore.

## Video review

| Recommendation | Video | Placement and viewing question |
| --- | --- | --- |
| Retain the current Watch lesson | [Josh Starmer · ROC and AUC, Clearly Explained!](https://www.youtube.com/watch?v=4jRBRDbJemM) | Before Figure 13.2. Which observation moves the ROC marker horizontally? |
| First choice for a new Watch lesson | [Brian Lucena · Probability Calibration Workshop, Lesson 1](https://www.youtube.com/watch?v=QUXfYgGlwtU) | Before Figure 13.3. Why does the encounter of f94-1 alone tell us so little about predictions near 0.8? The workshop uses its own examples. |
| Optional direct link | [Josh Starmer · Bootstrapping Main Ideas!!!](https://www.youtube.com/watch?v=Xz0x-8-cgaQ) | Before the resampling code. Ask what must move together when several rows share one orbital spacing. The lesson introduces ordinary bootstrapping. The family extension belongs in the chapter. |
| Save for Unit V | [Daniel Tamayo · Toward a Theory of How Chaos Drives Dynamical Instabilities and Shapes Compact Exoplanet Systems](https://www.youtube.com/watch?v=on-6cF8DHcw) | The seminar provides broader physical context. Its emphasis on chaotic dynamics makes it a weaker match for this chapter’s probability calculations. |

This audit used public video titles and descriptions. Playback, specific clip boundaries and embedding permissions were not tested. Additional videos are candidates only. For any future embed, use the existing visible Watch admonition with a prompt and direct link.
