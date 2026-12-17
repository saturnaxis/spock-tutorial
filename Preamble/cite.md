# Sources and citation

## Scientific credit

Read [Tamayo et al. (2020)](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf). Start with Figure 1 for the prediction procedure and Table 1 for its ten features.

For Kepler-307, compare Figure 7 of [the 2020 paper](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf) with [Tamayo et al. (2021), Figure 4](https://doi.org/10.1093/mnras/staa3887). The first comparison counts classification errors. The second weights configurations by their scores. [Chapter 16](../book/Chapter_16/limitations.ipynb) works through both using the reported totals.

## Match your calculation to the code

Read [Thadhani et al. (2025)](https://arxiv.org/abs/2501.15017) for the change to the short integration. In the [SPOCK repository](https://github.com/dtamayo/spock), follow these two functions in order.

1. In [features.py](https://github.com/dtamayo/spock/blob/05beb10ae06f3c66a7bd018e430645b91287436e/spock/features.py), `get_min_secT_trio` returns a timescale in inner orbits. `get_min_secT` selects the smallest value among adjacent trios.
2. In [featureclassifier.py](https://github.com/dtamayo/spock/blob/05beb10ae06f3c66a7bd018e430645b91287436e/spock/featureclassifier.py), `_generate_features` applies the cap and sets the number of samples.

## Report a prediction

Record the configuration, model name, package version or commit, short integration window, any custom cap and the prediction horizon. Cite [Tamayo et al.](https://uro.hmc.edu/sites/default/files/publications/2026-01/Tamayo20.pdf) for the original method and Thadhani et al. when using the updated classifier. Include the guide version if you adapt a notebook.

## Bibliography

```{bibliography}
:all:
```
