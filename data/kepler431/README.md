# Kepler-431 period experiment

The 1,500 rows in sample.json are simulated starts. The three periods in days come from the [NASA Exoplanet Archive](https://exoplanetarchive.ipac.caltech.edu/overview/Kepler-431). The periods and draw index are the only links to the design and row order. These are neither a transit posterior nor the individual trials in [Tamayo et al. (2020)](https://arxiv.org/abs/2007.06521).

Each row stores a zero-based ID, three eccentricities, periapse longitudes and mean anomalies in radians in b, c, d order, and the system score returned by FeatureClassifier.predict_stable. No independent long-integration labels are included. A low score alone supplies no date or cause of an instability. The orbital plane is common, all planet-to-star mass ratios are 0.000005, and REBOUND uses Jacobi elements. The generator uses seed 43115 and NumPy's default PCG64 generator. The calculations used SPOCK 2.1.1 with REBOUND 4.4.10, the CPU build of XGBoost 2.1.4 and one OpenMP thread. The first 192 records are unchanged from v0.5.2 (batches of 24, six workers). An additional 1,308 starts extend the same random sequence (batches up to 96, eight workers).

## Repeating the calculation

The saved book needs no additional packages. For new predictions use the [Chapter 14 environment](../package/README.md), keeping it separate from the book. Run this command from the repository root. It replaces the saved sample. Preserve your original file before experimenting.

```bash
python scripts/kepler431/generate.py --workers 1
```

If interrupted, rerun with `--resume` to continue from the last finished batch in `sample.partial`. The generator checks the draw values and versions before continuing. Without a partial file, this option uses the existing sample as the starting point. With a complete archive it only verifies the saved input sequence. To recompute every score omit this option.

Return to the book environment. The following commands refresh the compact notebook snapshot and verify that the regenerated orbital elements stay paired with their scores.

```bash
python scripts/kepler431/sync.py
python scripts/kepler431/check.py
```

Run the Chapter 15 notebook again to populate its outputs. Review the two example draws, axis limits, counts and percentiles before rebuilding the book. The first figure is a geometric illustration. The next three use the same sample via the local asset extension. The plotted pair coordinates are initial vector differences divided by the square root of two. The empirical 84th percentile uses the first order statistic whose cumulative fraction is at least 0.84.


## Interpretation

The joint rectangle uses only rows with scores of at least 0.5. The two marginal quantiles use the selected percentile independently. Count the rows satisfying both limits to obtain the empirical overlap. Figure 15.3 compares binary selection against unthresholded score weights on the full original sample.

Figure 15.4 changes the prior independently for each planet on the same interval [0.0001, 0.18]. The importance ratio is the product of the three target-to-proposal density ratios. Each scored curve uses this ratio times the saved system score. The warning below 50 effective draws is illustrative. Reweighting the original ensemble cannot replace additional integrations when the weights concentrate on a few rows.
