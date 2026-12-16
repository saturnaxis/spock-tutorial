"""Synchronize the portable Chapter 12 data and LF checksum."""
from pathlib import Path
import base64, hashlib, re, zlib
import nbformat
root = Path(__file__).resolve().parents[2]
p = root/"book/Chapter_12/training.ipynb"
n = nbformat.read(p,4)
raw = (root/"data/training/compact.csv").read_bytes()
digest = hashlib.sha256(raw.replace(b"\r\n",b"\n")).hexdigest()
blob = base64.b64encode(zlib.compress(raw,9)).decode()
for c in n.cells:
    if "snapshot = zlib.decompress" in c.source:
        c.source = 'import base64, zlib\nsnapshot = zlib.decompress(base64.b64decode("'+blob+'"))'
    if "hexdigest() ==" in c.source:
        c.source = re.sub('[0-9a-f]{64}',digest,c.source)
nbformat.write(n,p)
