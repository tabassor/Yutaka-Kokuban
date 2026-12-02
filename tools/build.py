"""Assemble index.html (single page, served by GitHub Pages) from src/.
Usage: python3 tools/build.py   (from the repository root)"""
import json, pathlib, base64
R = pathlib.Path(__file__).resolve().parent.parent
S = R / 'src'
css = (S / 'style.css').read_text(encoding='utf-8')
lessons = sorted(S.glob('l*.js'), key=lambda f: int(f.stem[1:]))
js = '\n'.join([(S / 'data.js').read_text(encoding='utf-8')] + [f.read_text(encoding='utf-8') for f in lessons])
app = (S / 'app.js').read_text(encoding='utf-8')
kvg = json.loads((S / 'kvg.json').read_text(encoding='utf-8'))
imgs = {p.stem: 'data:image/jpeg;base64,' + base64.b64encode(p.read_bytes()).decode() for p in sorted((S / 'img').glob('*.jpg'))}
html = f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Yutaka Kokuban 豊か黒板</title>
<meta name="description" content="Yutaka Kokuban — le manuel 豊かな日本語 au tableau interactif">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Zen+Kaku+Gothic+New:wght@400;700;900&family=Zen+Maru+Gothic:wght@500;700&family=Barlow+Condensed:wght@500;600&family=Source+Sans+3:wght@400;600;700&display=swap">
<style>[hidden]{{display:none!important}}body{{margin:0}}
{css}
</style>
</head>
<body>
<div class="app">
  <header class="top" id="top"></header>
  <main class="main" id="main"></main>
</div>
<!-- Tracés des kanji : KanjiVG, (C) Ulrich Apel, CC BY-SA 3.0, http://kanjivg.tagaini.net -->
<script>window.KVG = {json.dumps(kvg, ensure_ascii=False)};
window.IMG = {json.dumps(imgs)};</script>
<script>
{js}
</script>
<script>
{app}
</script>
</body>
</html>
'''
(R / 'index.html').write_text(html, encoding='utf-8')
print('index.html', len(html) // 1024, 'KB')
