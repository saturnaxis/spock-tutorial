# Videos in Chapters 3–13

*Editorial record · 16 December 2026 · v0.4.7*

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

## Chapter 13 recommendations

See the [interactive and video audit](Chapter_13_audit.md) for proposed additions. Only the ROC lesson is currently embedded in Chapter 13.

## Maintenance

The source reader translates notebook video markers to MyST YouTube directives at build time. The sphinxcontrib-youtube extension renders the responsive frames using www.youtube.com. No dropdown or JavaScript is required to display a player. The browser can request content from YouTube as you scroll. Keep the direct notebook links and _ext/videos.json synchronized.

Use an HTTPS site for playback tests. Local file previews may lack an HTTP referrer. If the player does not recognize a Premium account, open the direct link in the signed-in browser profile. The book cannot control YouTube authentication, captions or ads.
