# Compact systems for Chapter 12

The 480 rows in compact.csv come from 96 pairs of adjacent period ratios with five independent phase draws per pair. Seed 12020 controls the population and Chapter 10 supplies the tangent-vector seed. Each system starts with three circular coplanar planets of 0.00001 solar masses around a one-solar-mass star. Periods in years are 1, ratio12 and ratio12 times ratio23. Longitudes in radians are 0, lambda2 and lambda3.

The elapsed column records inner periods to the Chapter 9 event or deadline. The label y equals one at the 500-orbit limit. Only eligible rows have ten measurements from the separate 100-orbit run. Exclude early encounters and any disagreement between integrations at the window boundary. Both use 50 steps per orbit. Families 0–59 train the model, 60–77 guide selection and 78–95 remain reserved. Never supply metadata or the outcome as predictors.

From the repository root, run `python scripts/training/regenerate.py` to repeat the simulations using trusted Chapters 9 and 10. The reference run used Python 3.12, REBOUND 4.4.10 and NumPy 2.3.5. Floating-point differences can change chaotic trajectories. Compare with the archived CSV before replacing the reference. For intentional data changes run `python scripts/training/snapshot.py` and refresh the notebook outputs and interpretation. Run `python scripts/training/export.py` to refresh the model, recipe and browser arrays. This executes the trusted training cells. The reference fit uses the CPU build of XGBoost 3.2.0.

Load compact-model/classifier.json with xgboost.Booster and follow compact-model/recipe.json for feature order. These trees apply only to the compact teaching experiment.
