# Reproduce the four-planet experiment

The book and standalone notebook already include the seven runs. To repeat them from the repository root, use a separate environment. SPOCK 2.1.1 requires XGBoost below 3. Chapters 12 and 13 depend on 3.2.0. A C compiler and Python development headers may be needed for REBOUNDx and celmech.

```bash
python -m venv .venv-spock
source .venv-spock/bin/activate
python -m pip install --upgrade "pip>=25.3"
python -m pip install --build-constraint scripts/package/build-constraints.txt -r scripts/package/requirements.txt
python scripts/package/trace.py
```

On Windows activate with `.venv-spock\Scripts\Activate.ps1` in PowerShell. The build constraint makes the REBOUND headers used to compile REBOUNDx agree with the runtime version. If a Linux loader cannot locate librebound, run the script with the environment's library directory on its search path.

```bash
LD_LIBRARY_PATH="$(python -c 'import sysconfig; print(sysconfig.get_path("platlib"))'):${LD_LIBRARY_PATH}" python scripts/package/trace.py
```

The archived run used Python 3.12 on Linux, SPOCK 2.1.1, the CPU distribution of XGBoost 2.1.4, REBOUND 4.4.10, NumPy 2.5.5, scikit-learn 1.5.2 and one OpenMP thread. The tutorial environment remains on Python 3.11. The requirements above use the standard XGBoost distribution. Exact scores may vary with platform, model version and integration details.

Each record in `trace.json` contains the outer period ratio, two secular clocks in inner orbits, near/far pair assignments, the short-run completion flag, ordered features and the public prediction. Incomplete runs retain their clocks and omit scores and rows. The script also calls the public prediction independently and compares it with the minimum or early-stop result. This repeats the short integration. It never integrates a billion orbits.

The book build reads this JSON directly for the interactive. Following a regeneration, refresh the embedded notebook snapshot with `python scripts/package/sync.py` from the repository root and rerun the notebook in the book environment. Review the numerical examples before publishing.
