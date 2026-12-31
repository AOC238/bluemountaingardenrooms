#!/usr/bin/env python3
"""Builds every page except the home page and the designers, and keeps the menu, footer,
search details, sitemap and redirects the same everywhere.   Run:  python3 _tools/build.py

ONLINE is where the site is now. When it moves to its own domain, set ONLINE = DOMAIN and run this once."""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from pages import *

DOMAIN = 'https://bluemountaingardenrooms.ie/'
GITHUB = 'https://aoc238.github.io/bluemountaingardenrooms/'
ONLINE = DOMAIN
VER = '6'
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
read = lambda p: open(p, encoding='utf-8').read()
def write(p, s):
    os.makedirs(os.path.dirname(p) or '.', exist_ok=True)
    open(p, 'w', encoding='utf-8').write(s)
slugs = dict(G=G, O=O, M=M, P=P, T=T, C=C, S=S, PR=PR, GA=GA, TE=TE, F=F, A=A, CO=CO, R=R, PV=PV, PL=PL, LC=LC, PJ=PJ, AR=AR, PA=PA, PB=PB, PC=PC, PD=PD, PE=PE, PF=PF, RULES=RULES, RULES_ROOM=RULES_ROOM)
def fill(s): return re.sub(r'\{(' + '|'.join(sorted(slugs, key=len, reverse=True)) + r')\}', lambda m: slugs[m.group(1)], s)
plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s))
home = read('index.html')

# ---- menu and footer, shared by every page
def menu(b):
    top = [G, O, M, PJ, PR, PL, AR, GA, TE, A, F, CO]
    return f'<details class="menu"><summary aria-label="Menu"><svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 2h22M0 8h22M0 14h22"/></svg></summary><nav aria-label="All pages"><a href="{b}designer/">Design a garden room</a><a href="{b}homes/">Design a modular home</a>' + ''.join(f'<a href="{b}{s}/">{PAGES[s]["short"]}</a>' for s in top) + '</nav></details>'
def foot(b, cls=''):
    li = lambda *k: ''.join(f'<a href="{b}{s}/">{PAGES[s]["short"]}</a>' for s in k)
    logo = f'<a href="{b or "#top"}"><img src="{b}img/logo-sky.svg" width="132" height="82" alt="Blue Mountain{" home page" if b else ", back to top"}"></a>'
    inner = f'''
 <div>{logo}</div>
 <div><strong>Talk to us</strong><a href="tel:0863644077">086 364 4077</a><a href="mailto:bluemountaingardenrooms123@gmail.com">bluemountaingardenrooms123<wbr>@gmail.com</a></div>
 <div><strong>Find us</strong>Marina Commercial Park<br>Centre Park Road, Cork<br>T12 X4YW</div>
 <div><strong>What we build</strong>{li(G, O, M, P, T, C)}</div>
 <div><strong>More</strong>{li(PJ, AR, PR, PL, LC, GA, TE, F, S, A, CO, PV)}</div>
</div></footer>'''
    return (f'<footer class="{cls}"><div>' if cls else '<footer><div class="wrap">') + inner

# Google Ads. Leave id empty and the site has no tracking and no cookie question. Fill it in from Google Ads, then build.
# id looks like AW-123456789. The others are the conversion labels: quote request, contact message, tap on the phone number.
ADS = dict(id='', quote='', message='', call='')
ADS_DATE = '30 December 2026'
# Google Tag Manager, exactly as Google gives it, straight after <head> on every page. It loads for every visitor,
# but the lines before it say no to cookies until the visitor says yes in the box from _tools/choice.js.
# Set GTM = '' and build to take it off. Don't use it together with ADS above, or enquiries could be counted twice.
GTM = 'GTM-5GKJ4S89'
assert not (GTM and ADS['id']), 'Use either GTM or ADS, not both'
def tagged(s, up=''):
    s = re.sub(r'<!-- Google tag -->.*?<!-- end Google tag -->\n?', '', s, flags=re.S)
    code = f'''<!-- Google tag -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('consent', 'default', {{ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied'}});
  try {{ const c = JSON.parse(localStorage.getItem('bm-stats-choice')); if (c && c.ok && Date.now() - c.at < 182*864e5) gtag('consent', 'update', {{analytics_storage: 'granted'}}); }} catch {{}}
  gtag('set', {{allow_google_signals: false, allow_ad_personalization_signals: false}});
</script>
<script async src="https://www.googletagmanager.com/gtm.js?id={GTM}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){{dataLayer.push(arguments);}}
  gtag('js', new Date());
</script>
<script defer src="{up}choice.js?v={VER}"></script>
<!-- end Google tag -->
'''
    return re.sub(r'<head>\n?(?:<meta charset="utf-8">\n?)?', lambda m: '<head>\n<meta charset="utf-8">\n' + code, s, count=1) if GTM else s
if GTM: write('choice.js', read('_tools/choice.js'))
elif os.path.exists('choice.js'): os.remove('choice.js')
BUSINESS = {'@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': DOMAIN + '#business', 'name': 'Blue Mountain Garden Rooms', 'url': DOMAIN,
  'logo': ONLINE + 'img/icon-180.png', 'image': ONLINE + 'img/share.jpg', 'telephone': '+353863644077', 'email': 'bluemountaingardenrooms123@gmail.com',
  'address': {'@type': 'PostalAddress', 'streetAddress': 'Marina Commercial Park, Centre Park Road', 'addressLocality': 'Cork', 'postalCode': 'T12 X4YW', 'addressCountry': 'IE'},
  'areaServed': [{'@type': 'AdministrativeArea', 'name': n} for n in ('County Cork', 'Munster')] + [{'@type': 'Place', 'name': n + ', Co. Cork'} for n in ('Douglas', 'Blackrock', 'Wilton', 'Ballincollig', 'Carrigaline', 'Ringaskiddy', 'Kinsale', 'Clonakilty', 'Bantry', 'Midleton', 'Mallow')]}
ld = lambda o: '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False).replace('</', '<\\/') + '</script>\n'
def og(title, desc, path, img, w=1200, h=630):
    e = html.escape
    return f'''<link rel="canonical" href="{DOMAIN}{path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Blue Mountain Garden Rooms">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{ONLINE}{path}">
<meta property="og:image" content="{ONLINE}{img}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="{w}">
<meta property="og:image:height" content="{h}">
<meta name="twitter:card" content="summary_large_image">
'''

# ---- home page and designers: menu, footer and search details only
MCSS = '''.menu{position:relative}.menu summary{list-style:none;display:grid;place-items:center;width:48px;height:48px;cursor:pointer;border-radius:8px}.menu summary::-webkit-details-marker{display:none}.menu nav{position:absolute;right:0;top:54px;z-index:20;width:min(300px,calc(100vw - 40px));background:#fff;color:#14242F;border-radius:12px;padding:10px;box-shadow:0 20px 50px -12px rgba(8,20,28,.55);display:block!important;margin:0}.menu nav a{display:block!important;padding:11px 14px!important;text-decoration:none;border-radius:8px;font-weight:500}.menu nav a:hover{background:#E4EDF3}@media(max-width:600px){footer>div{grid-template-columns:1fr 1fr!important}footer>div>div:nth-child(-n+3){grid-column:1/-1}}'''
def head(s, path, img):
    t = html.unescape(re.search(r'<title>(.*?)</title>', s).group(1)); d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', s).group(1))
    s = re.sub(r'<link rel="canonical"[^>]*>\n', '', s); s = re.sub(r'<meta (?:property="og:|name="twitter:)[^>]*>\n', '', s); s = re.sub(r'<script type="application/ld\+json">.*?</script>\n', '', s, flags=re.S)
    return re.sub(r'(<meta name="description"[^>]*>\n)', lambda m: m.group(1) + og(t, d, path, img) + (ld(BUSINESS) if not path else ''), s, count=1)
home = head(home, '', 'img/share.jpg')
home = re.sub(r'<footer>.*?</footer>', lambda m: foot(''), home, flags=re.S)
home = re.sub(r'/\*menu\*/.*?/\*menu end\*/\n?', '', home, flags=re.S).replace('</style>', '/*menu*/' + MCSS + '.top .menu{margin-left:-14px}@media(max-width:820px){.top nav a.tel{margin-left:auto}.top .menu{margin:0 -12px 0 -20px}}/*menu end*/\n</style>', 1)
home = re.sub(r'(<a class="btn q" href="#quote" data-quote>Free quote</a></nav>)(?:<details class="menu">.*?</details>)?', lambda m: m.group(1) + menu(''), home, count=1, flags=re.S)
home = re.sub(r'(footer \.wrap\{[^}]*minmax\(min\()\d+px', r'\g<1>150px', home)
def tracked(s, up):
    s = re.sub(r'<script src="[^"]*ads\.js[^"]*"></script>\n', '', s)
    return s.replace('</head>', f'<script src="{up}ads.js?v={VER}"></script>\n</head>', 1) if ADS['id'] else s
if ADS['id']:
    assert re.fullmatch(r'AW-\d+', ADS['id']) and ADS['quote'], 'Google Ads needs an id like AW-123456789 and a quote label'
    write('ads.js', read('_tools/ads.js').replace('/*ADS*/{}', json.dumps(ADS)))
elif os.path.exists('ads.js'): os.remove('ads.js')
home = tracked(home, '')
write('index.html', tagged(home))
for d, img in (('designer', 'designer/s/cedar-left-m/p.jpg'), ('homes', 'homes/s/black-l1-yellow/p.jpg')):
    s = head(read(d + '/index.html'), d + '/', img)
    s = re.sub(r'<footer class="ft">.*?</footer>', lambda m: foot('../', 'ft'), s, flags=re.S)
    s = re.sub(r'(\.ft>div\{[^}]*minmax\(min\()\d+px', r'\g<1>150px', s)
    s = s.replace('@media(max-width:600px){footer>div{grid-template-columns:1fr 1fr!important}footer>div>div:nth-child(-n+3){grid-column:1/-1}}', '').replace('</style>', '@media(max-width:600px){footer>div{grid-template-columns:1fr 1fr!important}footer>div>div:nth-child(-n+3){grid-column:1/-1}}</style>', 1)
    write(d + '/index.html', tagged(tracked(s, '../'), '../'))
    for v in sorted(os.listdir(d + '/s')):
        p = f'{d}/s/{v}/index.html'; q = read(p)
        q = re.sub(r'(og:url" content=")[^"]*', rf'\g<1>{ONLINE}{d}/s/{v}/', q); q = re.sub(r'(og:image" content=")[^"]*', rf'\g<1>{ONLINE}{d}/s/{v}/p.jpg', q)
        write(p, q)

# ---- shared styles and quote form, taken from the home page so there is one copy to look after
styles = re.findall(r'<style>(.*?)</style>', home, flags=re.S)
pick = lambda *keys: '\n'.join(s for s in styles if any(k in s for k in keys))
base = styles[0].replace('url(fonts/', 'url(fonts/')
css = base + pick('.quote{position', '.faq details', '.uses{display', '.nudge{') + '\n.begin{padding-top:0}' + re.search(r'\.bar\{margin-bottom.*?width:42\.6%\}', home).group(0) + '.go{display:flex;flex-wrap:wrap;gap:12px;align-items:center}' + read('_tools/pages.css')
write('site.css', css)
dialog = re.search(r'<dialog id="ask".*?</dialog>', home, flags=re.S).group(0)
js = re.search(r'// quote, in four steps.*?(?=// The sales film is named)', home, flags=re.S).group(0)
dialog = re.sub(r'(href=")(designer/|privacy-policy/)', r'\1../\2', dialog).replace('href="#film" data-play', 'href="../#film"')
# the dialog must exist before film.js runs, so pages load site.js first and it adds film.js itself
write('site.js', "// Made by _tools/build.py from the quote form on the home page.\n{\nconst $=i=>document.getElementById(i);\ndocument.body.insertAdjacentHTML('beforeend'," + json.dumps(dialog, ensure_ascii=False).replace('</script', '<\\/script') + ");\n" + js + read('_tools/pages.js') + "\n}\n")

# ---- the pages
phone = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.7a12 12 0 005.8 5.8L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg>'
from PIL import Image
def dims(p):
    with Image.open(p) as i: return i.size
def photo(n, sizes='100vw', eager=False):
    w, h = dims(f'img/w/{n}-1400.webp'); s, _ = dims(f'img/w/{n}-800.webp')
    return f'<img src="../img/w/{n}-1400.webp" srcset="../img/w/{n}-800.webp {s}w, ../img/w/{n}-1400.webp {w}w" sizes="{sizes}" width="{w}" height="{h}" alt="{PHOTOS[n]}"' + (' fetchpriority="high">' if eager else ' loading="lazy">')
def homeimg(n, eager=False): return f'<img src="../homes/s/{n}/p.jpg" width="1200" height="630" alt="{HOMES[n]}, computer illustration"' + (' fetchpriority="high">' if eager else ' loading="lazy">')
field = lambda i, l, a='', t='input': f'<label>{l}' + (f'<input id="{i}" {a}>' if t == 'input' else f'<textarea id="{i}" {a}></textarea>') + '</label>'
trap = '<div style="position:absolute;left:-9999px" aria-hidden="true"><input id="f-x2" tabindex="-1" autocomplete="off" readonly aria-label="Leave empty"></div>'

def block(b, page):
    k, *v = b; v = [fill(x) if isinstance(x, str) else x for x in v]
    if k == 'split': return f'<section class="wrap sec two2"><h2>{v[0]}</h2><div class="prose">{v[1]}</div></section>'
    if k == 'rows': return f'<section class="wrap sec"><div class="hd2"><h2>{v[0]}</h2>' + (f'<p>{v[1]}</p>' if v[1] else '') + '</div><dl class="rows">' + ''.join(f'<div><dt>{t}</dt><dd>{fill(x)}</dd></div>' for t, x in v[2]) + '</dl></section>'
    if k == 'photo': return f'<div class="wrap sec"><figure class="ph">{photo(v[0], "(max-width:1320px) 100vw, 1200px")}</figure></div>'
    if k == 'home': return f'<div class="wrap sec"><figure class="ph">{homeimg(v[0])}<figcaption>{v[1]}</figcaption></figure></div>'
    if k == 'pair': return '<div class="wrap sec pair">' + ''.join(photo(x, '(max-width:820px) 100vw, 50vw') for x in v) + '</div>'
    if k == 'html': return v[0]
    if k == 'say':
        who, text = REVIEWS[v[0]]; assert v[1].rstrip('.').lower() in ' '.join(text).lower(), v[1]
        return f'<section class="tint"><figure class="wrap sec big"><blockquote>“{v[1][0].upper() + v[1][1:]}”</blockquote><figcaption>{who}. <a href="../{TE}/">Read more reviews</a></figcaption></figure></section>'
    if k == 'faq': return f'<section class="faq wrap sec"><div><h2>{v[0]}</h2></div><div>' + ''.join(f'<details{" open" if i == 0 else ""}><summary>{q}</summary><p>{fill(a)}</p></details>' for i, (q, a) in enumerate(v[1])) + '</div></section>'
    if k == 'projects': return '<section class="wrap sec proj">' + ''.join(f'<a href="../{s}/">{photo(q["img"], "(max-width:820px) 100vw, 50vw", i < 2)}<h2>{q["short"]}</h2><p>{q["card"]}</p></a>' for i, (s, q) in enumerate((s, q) for s, q in PAGES.items() if q.get('parent'))) + '</section>'
    if k == 'gallery':
        return '<section class="wrap sec gal">' + ''.join(f'<button type="button" data-big="../img/w/{n}-1400.webp">{photo(n, "(max-width:820px) 100vw, 50vw", i < 2)}</button>' for i, n in enumerate(('roof', 'games', 'room', 'studio', 'office', 'store', 'trestle', 'bifold', 'stones', 'fields', 'dusk', 'extension'))) + '</section><dialog id="big" aria-label="Photo"><img alt=""><div><span></span><button type="button">Close</button></div><a class="btn q" style="width:100%;margin-top:12px" href="#quote" data-quote>Quote me for one like this</a></dialog>'
    if k == 'reviews': return '<section class="wrap sec revs">' + ''.join('<figure><blockquote>' + ''.join(f'<p>{x}</p>' for x in t) + f'</blockquote><figcaption>{w}</figcaption></figure>' for w, t in REVIEWS) + '</section>'
    if k == 'contact': return f'''<section class="wrap sec cols"><div class="prose det"><h2>Ring or email</h2><p><a class="bigtel" href="tel:0863644077">086 364 4077</a></p><p><a href="mailto:bluemountaingardenrooms123@gmail.com">bluemountaingardenrooms123<wbr>@gmail.com</a></p><h2>Find us</h2><p>Marina Commercial Park<br>Centre Park Road, Cork<br>T12 X4YW</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=Marina+Commercial+Park+Centre+Park+Road+Cork+T12+X4YW" target="_blank" rel="noopener">Open in Google Maps</a></p><p>Please ring before you call in.</p></div>
<div class="box card"><h2>Send a message</h2><p class="hint">Want a price? The <a href="#quote" data-quote>free quote form</a> is quicker.</p><form id="mf" data-kind="Message" novalidate>{field("f-name", "Your name", 'autocomplete="name" required')}{field("f-phone", "Phone", 'type="tel" autocomplete="tel" required')}{field("f-email", "Email", 'type="email" autocomplete="email" required')}{field("f-area", "Eircode", 'autocomplete="postal-code" autocapitalize="characters" maxlength="10"')}{field("f-text", "Your message", 'maxlength="2500" required', "t")}{trap}<button class="btn q">Send message</button><p class="fine">We’ll only use your details to answer you. <a href="../{PV}/">Privacy policy</a></p></form><div id="mfd" hidden tabindex="-1"></div></div></section>'''
    if k == 'review': return f'''<section class="wrap sec cols"><div class="prose"><h2>What to write</h2><p>Say what you had built, what you use it for and what it was like to work with us. A few lines is plenty.</p><p>Have a photo? Email it to <a href="mailto:bluemountaingardenrooms123@gmail.com">bluemountaingardenrooms123<wbr>@gmail.com</a>.</p><p><a href="../{TE}/">Read what others said</a></p></div>
<div class="box card"><h2>Your review</h2><form id="mf" data-kind="Review" novalidate>{field("f-name", "Your name", 'autocomplete="name" required')}{field("f-email", "Email<small>So we can thank you. We won’t publish it.</small>", 'type="email" autocomplete="email" required')}{field("f-area", "Town or area", 'autocomplete="address-level2"')}{field("f-text", "Your review", 'maxlength="2500" required', "t")}<label class="tick"><input type="checkbox" id="f-ok"><span>You can publish this on your website with my first name and area.</span></label>{trap}<button class="btn q">Send review</button><p class="fine"><a href="../{PV}/">Privacy policy</a></p></form><div id="mfd" hidden tabindex="-1"></div></div></section>'''
    raise KeyError(k)

NAV = [G, O, M, PJ, PR, A]
def page(slug, p):
    att = ''.join(f' data-{k}="{html.escape(p[k])}"' for k in ('use', 'size') if k in p)
    quote = f'<a class="btn q" href="#quote" data-quote{att}>Get my free quote</a>'
    c2 = p.get('cta2'); second = f'<a class="btn line" href="../{fill(c2[0])}">{c2[1]}</a>' if c2 else ''
    pic = photo(p['img'], '(max-width:820px) 100vw, 55vw', True) if 'img' in p else homeimg(p['home'], True) if 'home' in p else ''
    cta = '' if p.get('nolead') else f'<div class="go">{quote}{second}</div>'
    img = f'img/{p["img"]}.jpg' if p.get('parent') else 'img/share.jpg' if 'home' not in p else f'homes/s/{p["home"]}/p.jpg'
    crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': DOMAIN}, *([{'@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': f'{DOMAIN}{PJ}/'}] if p.get('parent') else []), {'@type': 'ListItem', 'position': 3 if p.get('parent') else 2, 'name': p['short'], 'item': f'{DOMAIN}{slug}/'}]}
    data = ld(crumbs)
    if p.get('schema') == 'faq': data += ld({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': plain(q), 'acceptedAnswer': {'@type': 'Answer', 'text': plain(fill(a))}} for b in p['blocks'] if b[0] == 'faq' for q, a in b[2]]})
    if slug == CO: data += ld(BUSINESS)
    end = '' if p.get('noquote') else f'''<section class="quote" id="quote"><div class="wrap"><div class="l"><h2>Get your free quote</h2><p>Pick what you’d use it for and we’ll take it from there. Or ring us now:</p><a href="tel:0863644077">086 364 4077</a></div><div><div class="uses" data-uses></div><p style="margin-top:22px;color:#E3EFF8">Not ready yet? Design your <a href="../designer/" style="font-weight:600">garden room</a> or <a href="../homes/" style="font-weight:600">modular home</a> first.</p></div></div></section>'''
    if 'size' in p: end = re.sub(r'<div class="uses" data-uses></div>', f'<a class="btn q" style="width:100%" href="#quote" data-quote{att}>Get my free quote</a>', end).replace('Pick what you’d use it for and we’ll take it from there.', 'Answer four quick questions and we’ll take it from there.')
    if not end: end = '<div id="quote"></div>'
    here = lambda s: ' aria-current="page"' if s == slug else ''
    return f'''<!DOCTYPE html>
<html lang="en-IE">
<head>
<meta charset="utf-8">
<title>{html.escape(p["title"])}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{html.escape(p["desc"])}">
{og(p["title"], p["desc"], slug + "/", img, *(dims(img) if p.get("parent") else ()))}<link rel="icon" href="../img/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="../img/icon.svg" sizes="any" type="image/svg+xml">
<link rel="apple-touch-icon" href="../img/icon-180.png">
<link rel="preload" href="../fonts/albert-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../site.css?v={VER}">
{data}</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="ph1{" plain" if p.get("plain") else ""}" id="top">
 <div class="top wrap"><a href="../"><img src="../img/logo-white.svg" width="98" height="61" alt="Blue Mountain Garden Rooms, home page"></a><nav aria-label="Main">{"".join(f'<a href="../{s}/"{here(s)}>{PAGES[s]["nav"]}</a>' for s in NAV)}</nav><a class="tel" href="tel:0863644077">086 364 4077</a><a class="btn q" href="#quote" data-quote{att}>Free quote</a>{menu("../")}</div>
 <div class="wrap hero2"><div><p class="crumb"><a href="../">Home</a> / {f'<a href="../{PJ}/">Projects</a> / ' if p.get("parent") else ""}{p["short"]}</p><h1>{p["h1"]}</h1><p class="lead">{p["lead"]}</p>{cta}</div>{f"<figure>{pic}</figure>" if pic else ""}</div>
</header>
<main id="main">
{chr(10).join(block(b, p) for b in p["blocks"])}
{end}
</main>
{foot("../")}
{"" if p.get("nolead") else f'''<div class="dock" id="dock"><a class="btn white call" href="tel:0863644077" aria-label="Call 086 364 4077">{phone}</a><a class="btn white" href="../{"homes" if "home" in p else "designer"}/">Design yours</a><a class="btn q" href="#quote" data-quote{att}>Free quote</a></div>'''}
<script src="../site.js?v={VER}"></script>
<script src="../film.js?v=3"></script>
</body>
</html>
'''
for slug, p in PAGES.items():
    out = page(slug, p); left = re.findall(r'\{[A-Z]{1,5}\}', out); assert not left, (slug, left)
    if slug == PV:
        out = out.replace('<!--ads-->', '''<h2 id="ads">Google Ads cookies</h2><p>If you come to this website from one of our Google ads, we ask if we can use a cookie. If you say yes, we use Google Ads cookies to see whether one of our ads led to a quote request, a message or a call. Google receives details such as your IP address, the page you’re on and which ad you clicked. We don’t send Google your name, phone number, email or anything you type, and we’ve turned off personalised ads.</p><p>The cookies last up to 90 days. If you say no, nothing is loaded from Google Ads. We remember your answer in your browser for about six months, then ask again. You can change it any time with “Cookie choice” at the bottom of the page.</p>''' if ADS['id'] else '''<h2 id="analytics">Counting visits with Google Analytics</h2><p>We use Google Analytics, through Google Tag Manager, to see how many people visit, how they found us and which pages they use. We ask before it uses cookies. If you say yes, it sets cookies that last up to two years. It also counts when someone who said yes sends us a quote request or message, or taps our phone number. We don’t send Google your name, phone number, email or anything you type into our forms.</p><p>Google’s code loads on our pages whatever you choose, so Google receives technical details such as your IP address and the page you’re on. If you say no, or don’t answer, it doesn’t use cookies. We don’t use advertising cookies.</p><p>We remember your answer in your browser for about six months, then ask again. You can change it any time with “Cookie choice” at the bottom of the page.</p>''' if GTM else '<p>This website doesn’t use advertising or analytics cookies.</p>')
        if GTM: out = re.sub(r'Last updated [^<]*', 'Last updated 31 December 2026', out)
        if ADS['id']: out = re.sub(r'Last updated [^<]*', 'Last updated ' + ADS_DATE, out)
    write(f'{slug}/index.html', tagged(tracked(out, '../'), '../'))

# ---- redirects, for GitHub (small forwarding pages) and for hosts that read _redirects
for old, new in REDIRECTS.items():
    up = '../' * (old.count('/') + 1)
    write(f'{old}/index.html', f'<!DOCTYPE html>\n<html lang="en-IE"><head><meta charset="utf-8"><title>This page has moved</title><link rel="canonical" href="{DOMAIN}{new}"><meta http-equiv="refresh" content="0; url={up}{new}"></head><body><a href="{up}{new}">This page has moved. Go to the new one.</a></body></html>\n')
write('_redirects', ''.join(f'/{o}/ /{n} 301\n/{o} /{n} 301\n' for o, n in REDIRECTS.items()) + '/sitemap_index.xml /sitemap.xml 301\n/page-sitemap.xml /sitemap.xml 301\n')
urls = ['', 'designer/', 'homes/'] + [s + '/' for s in PAGES if s != R]
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{DOMAIN}{u}</loc></url>\n' for u in urls) + '</urlset>\n')
write('robots.txt', f'User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}sitemap.xml\n')
write('404.html', (f'''<!DOCTYPE html>
<html lang="en-IE"><head><meta charset="utf-8"><title>Page not found | Blue Mountain</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<script>document.write('<base href="'+(location.hostname.endsWith('github.io')?'/bluemountaingardenrooms/':'/')+'">')</script>
<style>body{{margin:0;min-height:100vh;display:grid;place-content:center;background:#0F212D;color:#fff;font:19px/1.5 "Albert Sans",system-ui,sans-serif;padding:24px}}h1{{font-size:clamp(36px,7vw,60px);font-weight:500;letter-spacing:-.03em;line-height:1.05;margin:28px 0 12px}}a{{color:#8AE3FF;display:block;padding:7px 0}}</style></head>
<body><main><img src="img/logo-sky.svg" width="132" height="82" alt="Blue Mountain"><h1>We can’t find that page</h1><p>It may have moved. Try one of these:</p><a href="./">Home page</a><a href="{G}/">Garden rooms</a><a href="{M}/">Modular homes</a><a href="{PR}/">Prices</a><a href="{CO}/">Contact us</a></main></body></html>
'''))
print('Built', len(PAGES), 'pages,', len(REDIRECTS), 'redirects. Links point at', ONLINE)
