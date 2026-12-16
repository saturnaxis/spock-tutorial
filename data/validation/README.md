# Validation experiment

The inputs are the Chapter 12 compact.csv and compact-model files. Scores in scores.csv use the archived trees without further training. Join on system and mass_factor. Each row includes the original family, outcome y and predicted survival score for an eligible start. The 73 original and 39 doubled-mass predictions share starting configurations. Do not pool them as independent observations.

The double.csv table repeats all 90 starts from families 78–95 with three planets of 0.00002 solar masses each. It uses the Chapter 12 column definitions and numerical settings. The short and long integrations run separately. Only eligible rows supply the ordered predictors. The elapsed column and y belong to the outcome record.

Run these commands from the repository root in the Python 3.11 environment with REBOUND 4.4.10 and XGBoost 3.2.0. They execute code from the trusted notebooks.

1. Run `python scripts/validation/regenerate.py` to repeat the doubled-mass simulations. Compare the CSV to the archive before accepting any numerical differences.
2. Only after intentional changes to reference inputs, run `python scripts/validation/snapshot.py` to refresh the standalone data cell. Recheck the narrative and run the notebook to refresh outputs.
3. Run `python scripts/validation/export.py` to check the reference files against the snapshot, score the two populations and refresh scores.csv and the browser arrays.

Keep the Chapter 12 model fixed. Any new rule chosen after inspection needs a new test sample.
