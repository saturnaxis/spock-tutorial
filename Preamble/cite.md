# How to cite and reuse this book

## Suggested citation

Quarles, B. (2026). *Planetary Stability with Machine Learning: From Celestial Mechanics to SPOCK* (v1.0.1). East Texas A&M University. Jupyter Book. <https://github.com/saturnaxis/spock-tutorial>

If you use one chapter, add its title and direct link. For a calculation, include the version you ran or the commit if you worked from the development branch. An access date helps readers identify when you consulted the live book.

## BibTeX

```bibtex
@book{quarles2026stability,
  author    = {Quarles, Billy},
  title     = {Planetary Stability with Machine Learning: From Celestial Mechanics to {SPOCK}},
  publisher = {East Texas A\&M University},
  year      = {2026},
  note      = {Jupyter Book, version 1.0.1},
  url       = {https://github.com/saturnaxis/spock-tutorial}
}
```

## Reusing a figure or notebook

You can share and adapt the original text and figures under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the author, link to the source and license, keep existing notices and describe your changes. For example, if you redraw a diagram with different colors, you could write the following credit.

> Adapted from Billy Quarles (2026), [*Planetary Stability with Machine Learning*](https://saturnaxis.github.io/spock-tutorial/home.html), v1.0.1, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Colors changed for print.

The original code in the notebooks and interactives uses the [MIT License](https://opensource.org/license/mit). Keep its copyright and permission notice with copies or substantial portions of the code. If you share a whole notebook, include both notices.

The [repository license guide](https://github.com/saturnaxis/spock-tutorial/blob/main/LICENSE.md) lists exceptions. Check separate terms for data, models, videos, the audio and transcript, logos, icons and material credited to other sources.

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
