# Orbital configurations throughout the guide · v0.5.6

Run `python scripts/orbit_bundles.py` from the repository root to recreate the 12 static illustrations. They use archived rows, initial Kepler ellipses or the explicitly specified geometric examples. No new integrations are needed. The 16 chapter decisions below preserve interactive views when those already show the relevant relationships.

| Chapter | Physical comparison | Evidence |
|---|---|---|
| 1 | One triple versus six starts | Initial longitudes from demo-18 through demo-23 |
| 2 | Work budget versus measured duration | First detected overlap at 50 steps per orbit |
| 3 | Which starts survive at each resolution | Same six starts, 50 and 100 steps per orbit |
| 4 | Equal spacing can hide a change of outcome | Reuse phase controls and link to the Chapter 3 survivor sets |
| 5 | A narrow range of periapses can allow crossing | Geometric example at fixed eccentricity, separate from the vector control |
| 6 | Do conjunctions avoid the crossing? | Reuse the phase histories at fixed period ratio |
| 7 | Why ranking by MEGNO can mislead | Link the existing diagnostic to demo-19 and demo-20 |
| 8 | Period sampling mapped onto ellipses | 100 broad and 100 focused triples before selection |
| 9 | Which starting positions survive to each deadline | Reconstruct membership at 100, 350 and 500 inner periods |
| 10 | Two time series yield similar spreads | Compute a running population standard deviation from saved near-pair samples |
| 11 | Which initial conditions go down each branch | Apply the first split from all nine rows to the six common starts |
| 12 | One confident error within a family | Initial phases for five development configurations in family 73 |
| 13 | Which longitudes remain after a cut | Project reserved configurations onto their starting angles and distinguish actual outcomes |
| 14 | Which complete systems clear two cutoffs | Reuse the four-planet explorer and seven saved scores |
| 15 | How the selected paths of planet c change | All 1,500 starts and 796 model-selected systems, with no direct long-run labels |
| 16 | How timing constraints narrow a bundle before scoring | Illustrative relative vectors, not draws from the published posterior |

Data live in data/library-s2020, data/features, data/training, data/validation, data/package and data/kepler431. The two geometry-only illustrations in Chapters 5 and 16 prescribe their inputs in the generator. The other new panels use the corresponding saved data. Angle plots show the starting epoch. The compact runs cover 500 inner periods and do not imply survival over stellar ages.

### Chapter 16 · Selection experiments

The timing diagram shows physical paths. Its linked companion maps the same synthetic starts into two coordinate systems and counts outcomes on each side of a split. The follow-up budget compares sample means with known population fractions. Run `python scripts/validation/check_selection.py` to reproduce the narrow-band counts and the expected survival fractions independently.
