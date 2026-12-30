#!/usr/bin/env python3
"""Make the app's copy of the site in ios/build/web, and the data for the widget and iPhone search.

The site in the root of this repository stays as it is. Each change below names the exact text it replaces and
stops the build when that text has moved, so the two editions cannot drift apart unnoticed.
The private letters (data/channel.bin) and the code that opens them never go into the app."""
import json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); OUT = os.path.join(HERE, 'build', 'web')

def swap(s, a, b, n=1, what=''):
    if s.count(a) != n: sys.exit(f'make_web: expected {n} of {a[:70]!r} in {what}, found {s.count(a)}')
    return s.replace(a, b)
def cut(s, start, end, b, what=''):
    i = s.find(start); j = s.find(end, i + 1)
    if i < 0 or j < 0 or s.count(start) != 1: sys.exit(f'make_web: cannot find the block {start[:60]!r} in {what}')
    return s[:i] + b + s[j:]

shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT + '/data')
for d in ('fonts', 'img', 'piano'): shutil.copytree(f'{ROOT}/{d}', f'{OUT}/{d}')
for f in os.listdir(f'{ROOT}/data'):
    if f.endswith('.json'): shutil.copy(f'{ROOT}/data/{f}', f'{OUT}/data/{f}')
for f in ('scene.js', 'context.js', 'ascent.js', 'wind.js', 'sfx.js', 'piano.js', 'beyond.js', 'style.css'): shutil.copy(f'{ROOT}/{f}', f'{OUT}/{f}')
for f in ('native.js', 'app.css'): shutil.copy(f'{HERE}/web/{f}', f'{OUT}/{f}')

# ---------- app.js ----------
s = open(f'{ROOT}/app.js', encoding='utf-8').read(); w = 'app.js'
s = cut(s, '/* ---------- the private letters ---------- */', 'const folderLine=', '', w)
s = cut(s, 'const folderLine=', '\n', "const folderLine=()=>el('div',{hidden:true});", w)
s = cut(s, 'const vaultUi=', "$('#bSources').onclick=", '', w)
s = swap(s, '...vaultUi(d),', '', what=w)
s = cut(s, "if(h.startsWith('unlock-'))", '\n', '', w)
s = swap(s, "if(/^l-(TNC|EFN|PGF)/.test(h)&&!Vault.wait(h))toast('That letter is private. Open Sources to enter the key.');", '', what=w)
s = swap(s, "Vault.begin();const keyed=location.hash.startsWith('#unlock-');", '', what=w)
s = swap(s, 'if(!keyed)Vault.resume();', '', what=w)
# this switch only governs notes that come with the private letters
s = cut(s, "  sw('hideCav','sCav',", '...wind,', '  ', w)
# the phone's own share sheet and clipboard
s = cut(s, 'const saveFile=', '\n', "const saveFile=(name,data)=>Native.file(name,data);", w)
s = cut(s, 'const copy=async t=>', '\n', "const copy=async t=>{Native.copy(t);toast('Copied');};", w)
s = swap(s, "seg('both','Both'),pk,bm)", "seg('both','Both'),pk,bm,el('button',{class:'quiet',type:'button',onclick:()=>Native.share(shareText(r))},'Share'))", what=w)
s = swap(s, "async function openLetter(r){", "const shareText=r=>{const e=enText(r),d=texts.get(r.id),t=mode==='de'||!e?d:e;return whoLine(r)+', '+dateLine(r)+(placeName(r)?', '+placeName(r):'')+'\\n\\n'+(t?t.p.map(p=>plain(p[1])).join('\\n\\n'):'')+'\\n\\n'+cite(r)+(t===e&&e?' English: machine translation.':'');};\nasync function openLetter(r){", what=w)
s = swap(s, "onclick:()=>copy(g.t+(g.from?'\\n\\n'+g.from:''))},'Copy'),", "onclick:()=>copy(g.t+(g.from?'\\n\\n'+g.from:''))},'Copy'),el('button',{type:'button',onclick:()=>Native.share(g.t+(g.from?'\\n\\n'+g.from:''))},'Share'),", what=w)
s = swap(s, "saveFile('nietzsche-gleanings.md',md(),'text/markdown')},'Download')", "saveFile('nietzsche-gleanings.md',md(),'text/markdown')},'Export')", what=w)
# words that speak of a browser
for a, b, n in [
  ('This browser’s storage is full. Delete some items first.', 'This iPhone’s storage is full. Delete some items first.', 1),
  ('This browser would not save that. Private windows and blocked site data can cause it.', 'The app could not save that. Close it and try again.', 1),
  ('Saves as you type, in this browser only.', 'Saves as you type, on this iPhone only.', 2),
  ('This browser would not save them. Its storage may be full.', 'The app could not save them. The iPhone’s storage may be full.', 1),
  ('stay in this browser. Save a backup to move them to another device, or before you clear your browsing data.', 'stay on this iPhone. Save a backup to move them to another device, or before you delete the app.', 1),
  ('Saved in this browser only.', 'Saved on this iPhone only.', 1),
  ('Paste or drop a picture here', 'Choose a picture, or paste one here', 1),
  (' Check your connection and reload the page.', ' Close the app and open it again.', 1),
  (' Check your connection and reload.', ' Close the app and open it again.', 4),
  ('After a reload, the sound returns with your first press.', 'When you open the app again, the sound returns with your first press.', 1)]:
    s = swap(s, a, b, n, w)
s = swap(s, " el('div',{class:'bar',style:'margin-top:18px'},el('button',{class:'solid',type:'button',onclick:()=>d.close()},'Close')));d.showModal();};",
 " el('h3',{},'Privacy'),el('p',{},'The app collects nothing. What you save stays on this iPhone. ',el('a',{href:'https://brandoz17440.github.io/nietzsche-letters/privacy.html'},'Privacy policy'),'.'),\n el('div',{class:'bar',style:'margin-top:18px'},el('button',{class:'solid',type:'button',onclick:()=>d.close()},'Close')));d.showModal();};", what=w)
s = re.sub(r'(?m)^\s*(//.*|/\*.*\*/)\n', '', s)  # comments that speak of the site
for bad in ('Vault', 'channel.bin', 'unlock', 'browser'):
    if bad in s: sys.exit(f'make_web: {bad!r} is still in the app’s copy: …{s[max(0,s.find(bad)-60):s.find(bad)+60]!r}')
open(f'{OUT}/app.js', 'w', encoding='utf-8').write(s)
for f in ('piano.js', 'wind.js'):
    t = open(f'{OUT}/{f}', encoding='utf-8').read(); open(f'{OUT}/{f}', 'w', encoding='utf-8').write(t.replace('This browser cannot play sound here.', 'The sound could not start. Close the app and open it again.'))

# ---------- index.html ----------
h = open(f'{ROOT}/index.html', encoding='utf-8').read()
h = re.sub(r'\?v=\d+', '', h); h = re.sub(r'<link rel="icon".*?\n', '', h)
h = swap(h, 'user-scalable=no">', 'user-scalable=no,viewport-fit=cover">', what='index.html')
h = swap(h, '<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css"><link rel="stylesheet" href="app.css">', what='index.html')
h = swap(h, '<script src="scene.js">', '<script src="native.js"></script><script src="scene.js">', what='index.html')
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(h)

# ---------- iPhone search and the widget ----------
J = lambda p: json.load(open(f'{ROOT}/data/{p}', encoding='utf-8'))
idx, names, places = J('index.json'), J('names.json'), J('places.json')
MON = ',January,February,March,April,May,June,July,August,September,October,November,December'.split(',')
m = re.search(r'const EN=(\{.*?\});', s).group(1); EN = {(a or b): c for a, b, c in re.findall(r"(?:'([^']+)'|(\w+)):'([^']*)'", m)}
slug = lambda i: re.sub(r'[^\w-]', '-', i, flags=re.A)
def plain(t):
    t = re.sub(r'<sup>\[?\d+\]?</sup>', '', t); t = re.sub(r'<br>', ' ', t); t = re.sub(r'<[^>]+>', '', t)
    import html; return re.sub(r'\s+', ' ', html.unescape(t)).strip()
en = {}
for f in os.listdir(f'{ROOT}/data'):
    if f.startswith('en-') and f.endswith('.json'): en.update(J(f))
def who(x): return ('From ' if x[0].startswith('BAN') else 'To ') + ' and '.join(EN.get(names[k], names[k]) for k in x[5])
def date(x): return f'{x[3]} {MON[x[2]]} {x[1]}' if x[2] and x[3] else f'{MON[x[2]]} {x[1]}' if x[2] else str(x[1])
def first(p):
    for c, t in p:
        if c in 'dsa' and c: continue
        t = plain(t)
        if len(t) > 24: return t[:220]
    return ''
search = [[slug(x[0]), f'{who(x)}, {date(x)}', first(en.get(slug(x[0]), []))] for x in idx]
os.makedirs(f'{HERE}/build/data', exist_ok=True)
json.dump(search, open(f'{HERE}/build/data/search.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# one line for each day of the year, from letters he wrote on that day
SKIP = re.compile(r'\b(suicid\w*|revolver|pistol|kill\w*|death|dying|die|died|dies|dead|corpse|grave|buried|funeral|jew\w*|anti-?semit\w*|semit\w*|race|races|racial|negro\w*|whore\w*|brothel|opium|chloral|vomit\w*|blood\w*|syphil\w*|women|woman|female\w*|despair\w*|god-forsaken|thaler\w*|marks|francs|p\.s|postscript|enclosed|proofs?|printer|page|pages|sheets?|invoice|e\.g|i\.e|etc|dr|prof|st|nb)\b', re.I)
def lines(p):
    for c, t in p:
        if c in ('d', 's', 'r', 'c'): continue
        t = plain(t)
        if '[' in t or '<' in t or '…' in t: continue
        for q in re.split(r'(?<=[.!?])\s+(?=[A-Z“"])', t):
            q = q.strip(' —–-')
            if 60 <= len(q) <= 185 and re.match(r'[A-Z]', q) and q[-1] in '.!?' and not SKIP.search(q) and not re.search(r'\d|"|“|”|\(|\)|;.*;|:$', q) and q.count('—') < 2 and ' .' not in q:
                yield q
WARM = re.compile(r'\b(I|life|solitude|alone|mountain\w*|sky|sun|sea|walk\w*|music|think\w*|thought\w*|happ\w*|friend\w*|soul|heart|free\w*|book|philosoph\w*|air|light|lake|winter|spring|summer|autumn|courage|hope\w*|silence|still\w*|love|truth|human|world|strength|health)\b', re.I)
days = {}
for x in idx:
    if not (x[2] and x[3]) or x[0].startswith('BAN') or x[10] & 3: continue
    best = max(lines(en.get(slug(x[0]), [])), key=lambda q: (len(set(a.lower() for a in WARM.findall(q))) * 22 - abs(len(q) - 115) * .3), default=None)
    if best: days.setdefault((x[2], x[3]), []).append([slug(x[0]), who(x), date(x), places[x[4]][1] if x[4] >= 0 else '', best])
RANK = lambda r: -(len(set(a.lower() for a in WARM.findall(r[4]))) * 22 - abs(len(r[4]) - 115) * .3)
days = {k: sorted(sorted(v, key=RANK)[:5], key=lambda r: r[0]) for k, v in days.items()}
order = [(a, b) for a in range(1, 13) for b in range(1, [0, 31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][a] + 1)]
filled = {}
for i, d in enumerate(order):
    for k in range(len(order)):
        near = days.get(order[(i - k) % len(order)])
        if near: filled['%02d-%02d' % d] = near; break
json.dump(filled, open(f'{HERE}/build/data/daily.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'web copy ready: {sum(len(f) for _, _, f in os.walk(OUT))} files; {len(search)} letters for search; {len(days)} of {len(order)} days have a line of their own')
