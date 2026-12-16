"""Refresh the portable data cell after intentional reference changes."""
from pathlib import Path
import nbformat, base64, json, zlib
root = Path(__file__).resolve().parents[2]
path = root/'book/Chapter_13/validation.ipynb'
n = nbformat.read(path,4)
files = ['training/compact.csv','training/compact-model/recipe.json',
         'training/compact-model/classifier.json','validation/double.csv']
values = {k:(root/'data'/k).read_text() for k in files}
encoded = base64.b64encode(zlib.compress(json.dumps(values).encode(),9)).decode()
n.cells[1].source = f'''import base64, zlib, json
portable = "{encoded}"
bundle = {{k:v.encode() for k,v in json.loads(zlib.decompress(base64.b64decode(portable))).items()}}'''
nbformat.write(n,path)
