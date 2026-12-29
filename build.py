#!/usr/bin/env python3
"""Assemble the Everblu static pages from src/pages templates + src/sections partials.
Run: python3 build.py   (writes index.html, contact.html at the site root)."""
import os, re
ROOT = os.path.dirname(os.path.abspath(__file__))
FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&amp;family=Kalam:wght@400;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;display=swap" media="print" onload="this.media=\'all\'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&amp;family=Kalam:wght@400;700&amp;family=JetBrains+Mono:wght@400;500;600&amp;display=swap"></noscript>'
ICONS = '''<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="assets/favicon-192.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">'''
def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f: return f.read()
def exists(p): return os.path.exists(os.path.join(ROOT, p))
for name in sorted(os.listdir(os.path.join(ROOT, 'src/pages'))):
    if not name.endswith('.html'): continue
    html = read('src/pages/' + name); secs = []
    def sec(m):
        sid = m.group(1); secs.append(sid)
        p = 'src/sections/%s.html' % sid
        return read(p) if exists(p) else '<!-- section %s not built yet -->' % sid
    html = re.sub(r'<!-- @section ([\w-]+) -->', sec, html)
    def nav(m):
        page = m.group(1); n = read('src/partials/nav.html')
        return re.sub(r'\{\{cur:(\w+)\}\}', lambda k: ' aria-current="page"' if k.group(1) == page else '', n)
    html = re.sub(r'<!-- @nav (\w+) -->', nav, html)
    html = html.replace('<!-- @fab -->', read('src/partials/fab.html'))
    # back-to-top button: Home has the round badge, other pages the plain label
    html = html.replace('<!-- @btt -->', read('src/partials/btt-home.html' if name == 'index.html' else 'src/partials/btt.html'))
    css = [ICONS, FONTS, '<link rel="stylesheet" href="css/base.css">'] + ['<link rel="stylesheet" href="css/%s.css">' % s for s in secs if exists('css/%s.css' % s)]
    js = ['<script src="js/scroll.js"></script>', '<script src="js/shell.js"></script>'] + ['<script src="js/%s.js"></script>' % s for s in secs if exists('js/%s.js' % s)]
    html = html.replace('<!-- @head -->', '\n'.join(css)).replace('<!-- @scripts -->', '\n'.join(js))
    with open(os.path.join(ROOT, name), 'w', encoding='utf-8') as f: f.write(html)
    print('built', name, secs)
