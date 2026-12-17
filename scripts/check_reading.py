"""Check published article links, text alternatives and the local introduction."""
from pathlib import Path
from urllib.parse import unquote,urlsplit
from bs4 import BeautifulSoup
root=Path('_build/html').resolve()
pages={p:BeautifulSoup(p.read_text(encoding='utf8'),'html.parser').select_one('article')
       for p in [root/'home.html',*root.glob('Preamble/*.html'),*root.glob('book/Chapter_*/*.html')]}
assert len(pages)>=22
for p,a in pages.items():
    assert a is not None,p
    for heading in a.select('h1,h2,h3,h4,h5,h6'):
        assert not heading.select('a:not(.headerlink)'),(p,heading.text)
    for item in a.select('a[href],img[src],iframe[src],audio[src]'):
        if item.name in ('img','iframe','audio'):
            key={'img':'alt','iframe':'title','audio':'aria-label'}[item.name]
            assert item.get(key,'').strip(),(p,item.name)
        u=urlsplit(item.get('href') or item.get('src',''))
        if u.scheme or u.netloc:continue
        dest=(p.parent/unquote(u.path)).resolve() if u.path else p
        assert dest.is_file(),(p,dest)
        if dest in pages and u.fragment:
            assert pages[dest].find(id=unquote(u.fragment)),(p,dest,u.fragment)
home=pages[root/'home.html']
player=home.select_one('.listening-guide audio[controls]')
assert player and not player.has_attr('autoplay')
transcript=' '.join(q.get_text(strip=True) for q in home.select('.listening-guide details p'))
assert transcript==' '.join(Path('scripts/overview.txt').read_text().split())
print(len(pages),'articles passed navigation and media checks')
sources=player.select('source[src]')
assert [s['type'] for s in sources]==['audio/mp4','audio/mpeg']
for s in sources:
    target=root/s['src']
    assert target.stat().st_size>0 and target.read_bytes()==Path(s['src']).read_bytes()
assert pages[root/'home.html'].select_one('a[download][href="_static/overview.m4a"]')
assert 'overview.js' in (root/'home.html').read_text()
