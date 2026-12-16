# Compare the reductions

To check the feature formulas on the same physical trajectories, download and extract the [SPOCK 2.1.1 source distribution](https://pypi.org/project/spock/2.1.1/) in a separate directory. Run the following from the tutorial root, replacing the example path with the extracted directory containing the spock package.

```bash
python scripts/features/compare.py /path/to/spock-2.1.1
```

The optional check imports the reference features module directly. It tests ten feature values and the estimated secular clock for seven complete histories. The comparison holds the integrator, seed, coordinate convention, sample times and timestep fixed. It does not load a trained classifier. The reference release is separate from the book and is unnecessary for ordinary builds.
