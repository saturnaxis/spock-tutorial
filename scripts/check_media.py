import json,re
from pathlib import Path
videos=json.loads(Path('_ext/videos.json').read_text())
seen=[]
for i in range(1,17):
 page=next(Path(f'_build/html/book/Chapter_{i}').glob('*.html')).read_text()
 assert '<!-- explore:' not in page
 assert page.count('name="lesson-')==page.count('class="watch-video')
 if 9<=i<=12:
  assert 'training-population.html#compact-journey' in page,i
 if i==8:assert 'id="compact-journey"' in page
 if i==13:assert "explore.html?reservedJourney" in page
 else:assert "explore.html?reservedJourney" not in page
 for key in re.findall('name="lesson-([^"]+)"',page):
  v=videos[key]
  assert re.search('<iframe title="[^"]+" name="lesson-'+key+'"',page)
  assert 'watch?v='+key in page or 'youtu.be/'+key in page or 'https://vimeo.com/'+key in page
  assert v['author'] and v['title']
  for c in v['clips']:assert c['end']>c['start']>=0
  seen.append(key)
 print(i,page.count('name="lesson-'),page.count('explore.html?'),page.count('class="watch-video'))
assert sorted(seen)==sorted(videos)

for page in Path('_build/html').glob('book/Chapter_*/*.html'):
 for heading in re.findall(r'<h[1-6]\b[^>]*>(.*?)</h[1-6]>',page.read_text(),re.S):
  assert not re.search(r'<a\b(?![^>]*class="headerlink")',heading), (page,heading)
