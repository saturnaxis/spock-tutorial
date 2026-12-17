# Videos in Chapters 3–15

*Editorial record · 16 December 2026 · v0.5.3*

Each Watch admonition groups the viewing question, presenter, inline player and direct links. Use the inline player in the HTML book or use the YouTube links in the notebook. The Chapter 6 player switches between two excerpts from one video. Full-video links remain available for every selection.

| Chapter | Video | Presenter or channel | Default selection |
| --- | --- | --- | --- |
| 3 | [WHFast and the Wisdom–Holman method](https://www.youtube.com/watch?v=ttLUhtNj1Lc) | REBOUND YouTube Tutorials | Full video |
| 4 | [Deriving the collinear Lagrange points](https://www.youtube.com/watch?v=_cqC6q7OfRk) | Dr. Shane Ross | Hill radius · 5:46–7:57 |
| 5 | [Coupled oscillators and normal modes](https://www.youtube.com/watch?v=BX4QPdP7fT8) | Prof. Yen-Jie Lee · MIT OpenCourseWare | Full video |
| 5 | [Eigenvectors and eigenvalues](https://www.youtube.com/watch?v=PFDu9oVAE-g) | 3Blue1Brown | Full video |
| 6 | [The pendulum phase portrait](https://www.youtube.com/watch?v=U4IM7HFzcuY) | Dr. Shane Ross | Libration and rotation · 5:09–6:32 / Saddle and separatrix · 8:02–9:06 |
| 7 | [Lyapunov exponents and sensitive dependence](https://www.youtube.com/watch?v=22VVVn1zPdM) | Dr. Shane Ross | Stretching and the spectrum · 3:41–5:45 |
| 7 | [Toward a Theory of How Chaos Drives Dynamical Instabilities and Shapes Compact Exoplanet Systems](https://www.youtube.com/watch?v=on-6cF8DHcw) | Daniel Tamayo · University of Arizona TAP | Full video |
| 8 | [Importance sampling and rare events](https://www.youtube.com/watch?v=azjtZpI6TJg) | Charlotte Moser | Full video |
| 9 | [Introduction to survival data and censoring](https://www.youtube.com/watch?v=7_XK7mGMm1E) | Stanford Online | 2:48–13:30 |
| 10 | [From raw data to physical features](https://www.youtube.com/watch?v=ABV2YS9jbzE) | MathWorks · MATLAB | Full video |
| 10 | [Mean, variance and standard deviation](https://www.youtube.com/watch?v=SzZ6GpcfoQY) | Josh Starmer · StatQuest | Full video |
| 10 | [Feature Engineering for Time Series Forecasting](https://www.youtube.com/watch?v=9QtL7m3YS9I) | Kishan Manani · PyData London 2022 | Full video |
| 10 | [How a single extreme value changes the mean and median](https://www.youtube.com/watch?v=7iYXTUbFBFQ) | Sulock Math | 1:00–6:27 |
| 10 | [Choosing a measurement window](https://www.youtube.com/watch?v=CiATem2LwC0) | Soledad Galli · Train in Data | Full video |
| 11 | [Decision and Classification Trees, Clearly Explained](https://www.youtube.com/watch?v=_L39rN6gz7Y) | Josh Starmer · StatQuest | Full video · [Gini impurity at 3:16](https://youtu.be/_L39rN6gz7Y?t=196) |
| 12 | [How Do We Measure Success?](https://www.youtube.com/watch?v=1OBKnGfwIjI) | DataCamp | Full video · log loss |
| 12 | [XGBoost Part 2 (of 4) — Classification](https://www.youtube.com/watch?v=8b1JEDvenQU) | Josh Starmer · StatQuest | Full video |
| 13 | [ROC and AUC, Clearly Explained!](https://www.youtube.com/watch?v=4jRBRDbJemM) | Josh Starmer · StatQuest | Full video · operating points |
| 13 | [Probability Calibration Workshop · Lesson 1](https://www.youtube.com/watch?v=QUXfYgGlwtU) | Brian Lucena | Full lesson · group frequencies |
| 13 | [Bootstrapping Main Ideas!!!](https://www.youtube.com/watch?v=Xz0x-8-cgaQ) | Josh Starmer · StatQuest | Full lesson · resampling with replacement |
| 14 | [Predicting the long-term stability of compact multi-planet systems](https://vimeo.com/441687327) | Daniel Tamayo | Original SPOCK experiment |
| 14 | [Video 2 · Adding particles](https://www.youtube.com/watch?v=FoTwDtAeJyk) | REBOUND YouTube Tutorials | 15:31 · Jacobi coordinates and primary selection |
| 15 | [Transit Timing Variations](https://www.youtube.com/watch?v=rqQ1xKsNIQE) | NASA Video | Transit timing residuals |
| 15 | [Importance Sampling · Reweighting Samples for Integration](https://www.youtube.com/watch?v=kLxzD2yD9_w) | Charlotte Moser | Change of sampling density |

## Chapter 15 selections

The NASA animation supplies context for the information omitted when fitting only periods. Moser's lecture introduces the change of sampling density before Figure 15.4. Both are full presentations with direct links. The NASA demonstration does not show measured timing data for Kepler-431. Player access and captions remain unverified.

## Chapter 14 selections

The opening presentation discusses SPOCK directly and avoids repeating the chaos seminar in Chapter 7. The REBOUND lesson focuses on initial conditions. Figure 14.4 covers the package call itself. Both videos have direct links and the calculation is self-contained. The REBOUND channel listing supplies its runtime. Playback permissions, captions and the Vimeo runtime remain unverified.

## Duration and accessibility review

The build contains 24 optional lessons. Each has an attributed topic, a prompt, a named player inside a visible Watch box and a direct link. The chapter text and saved experiments can be used without playback. The clip lengths below come from the configured start and end seconds. They exclude advertising. For the 19 full lessons, the player supplies the runtime. Full durations, caption accuracy, transcripts and live embedding permissions remain unverified.

| Chapter | Excerpt | Length |
| --- | --- | --- |
| 4 | Hill radius | 2:11 |
| 6 | Libration and rotation | 1:23 |
| 6 | Second pendulum excerpt | 1:04 |
| 7 | Lyapunov exponents | 2:04 |
| 9 | Survival data | 10:42 |
| 10 | Mean and median under an extreme value | 5:27 |

## Chapters 1–13 consistency review

The opening clock now has one visible browser plot and a collapsed Python version. Chapters 2–4 separate compute cost, integration errors and encounter definitions. Chapters 5–7 retain distinct calculations alongside the new controls. Chapters 8–11 distinguish the 200 initial conditions, the small demonstration and the compact sample. Chapters 12–13 use the same 100-orbit feature window, 500-orbit deadline and family split. Scores use survival as the positive class. Early encounters have no score.

## Maintenance

The source reader translates notebook video markers to MyST YouTube or Vimeo directives at build time. The sphinxcontrib-youtube extension renders the responsive frames using www.youtube.com or player.vimeo.com. No dropdown or JavaScript is required to display a player. The browser can request content from YouTube as you scroll. Keep the direct notebook links and _ext/videos.json synchronized.

Use an HTTPS site for playback tests. Local file previews may lack an HTTP referrer. If the player does not recognize a Premium account, open the direct link in the signed-in browser profile. The book cannot control YouTube authentication, captions or ads.

## Chapter 16 · 17 December 2026

The timing overview in Chapter 15 already introduces the observational method. Daniel Yahalomi’s From Wobbles to Worlds covers broader model selection. No verified short segment directly compares the two Kepler-307 analyses. Keep the two interactive comparisons here and avoid duplicating the timing overview.
