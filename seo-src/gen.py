#!/usr/bin/env python3
"""Generates the Studio Typo landing pages (EN + NL) on qbraem.be/StudioTypo/."""
import json, html, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'links')
BASE = 'https://www.qbraem.be/StudioTypo/'
APP = 'https://apps.apple.com/app/id6835602280'
PRIV = 'https://studio-typo.onrender.com/privacy.html'
TERMS = 'https://studio-typo.onrender.com/terms.html'

STORIES = [
    ('sunday-club', 'Sunday Club', 'Weekend'),
    ('slow-mornings', 'Slow Mornings', 'Coffee'),
    ('bon-voyage', 'Bon Voyage', 'Travel'),
    ('golden-hour', 'Golden Hour', 'Camera'),
    ('sweater-weather', 'Sweater Weather', 'Cosy'),
    ('coffee-break', 'Coffee Break', 'Coffee'),
    ('merry-christmas', 'Merry Christmas', 'Holidays'),
    ('hello-2027', 'Hello 2027', 'New Year'),
]

TPLS = [
    ('gmood', 'Cosy mood', 'Everyday'),
    ('ssip', 'Après mood', 'Wintersport'),
    ('gcoffee', 'Coffee & stories', 'Everyday'),
    ('fwod', "Today's workout", 'Workout'),
    ('gpost', 'Postcard', 'Travel'),
    ('smast', 'Après-ski masthead', 'Wintersport'),
    ('gtrust', 'Trust your vision', 'Everyday'),
    ('frun', 'Run recap', 'Workout'),
]

T = {
 'en': dict(
  path='', lang='en', other='nl', other_label='Nederlands',
  title='Studio Typo · Story Maker: Story Templates & Typography for Instagram',
  desc='Make your whole Instagram Story in a few taps: 40+ Story templates for your photos, Build your own, and 250+ editable typography stickers. Free on iPhone, iPad and iPhone Duo.',
  h1='Beautiful <em>Stories</em>, ready in seconds',
  lead='New in Studio Typo 2.0: the Story Builder. Pick a template, add your photos and post a complete Story. Or build your own from scratch.',
  meta='Free · iPhone, iPad, iPhone Duo &amp; Mac',
  badge_small='Download on the', badge_big='App Store',
  how_h='How the Story Builder works',
  steps=[('Pick a template','Everyday moments, coffee, travel, workouts, snow days and the holidays. Or start empty and build your own.'),
         ('Add your photos','Tap + in any frame. Drag to position, pinch to zoom, and add film looks, grain or light leaks.'),
         ('Save and share','Save the full 1080 × 1920 Story to your photos or share it straight to your Story.')],
  tpl_h='40+ Story templates',
  tpl_p='Polaroids, film strips, postcards, scrapbooks and magazine covers, with stickers like tape, tickets, badges and gondolas. Two templates in every collection are free.',
  tpl_alt='{name}: {cat} Story template in Studio Typo',
  own_h='Build your own',
  own_p='Start from an empty Story and add photos, text, typography and stickers. With Pro, save any Story as your own template and reuse your layout.',
  today_h="Today's sticker",
  today_p="In December a free Story template shows the advent sticker of the day. Add your photo behind it and share it.",
  duo_alt='Studio Typo Story Builder on the unfolded iPhone Duo',
  inside_h='Inside the Story Builder',
  inside=[('duo-templates','Templates for every season','Christmas Story templates in the Story Builder on iPhone Duo'),('duo-text','Typography on your Story','Typography stickers added to a Story in Studio Typo'),('duo-effects','Film looks and effects','Film looks, grain and light leaks in the Story Builder')],
  gal_h='250+ typography stickers',
  gal_p='Prefer a single title on your own photo? Typo Templates has 250+ editable designs for coffee, weekends, travel, golden hour, cosy evenings, workouts and every holiday, saved as transparent stickers.',
  gal_alt='{name}: {cat} typography sticker on an Instagram Story made with Studio Typo',
  live_h='Live designs',
  live_p='Some designs fill themselves in: today\'s day and date, the time, your city and the weather. Open the app and your story is up to date.',
  adv_h='Free Christmas advent calendar',
  adv_p='From 1 to 24 December a new Christmas sticker unlocks every morning, free for everyone. All 24 stay available until 6 January.',
  adv_link='Press release and images',
  adv_alt='The first eight Christmas stickers from the Studio Typo advent calendar',
  dev_h='Made for iPhone Duo, iPad and Mac',
  dev_p='Unfold your iPhone Duo and your Story sits on one screen while the templates, photos and effects sit on the other. Studio Typo also runs on iPhone, iPad and Macs with Apple silicon.',
  dev_alt='Studio Typo on the unfolded iPhone Duo with the library and canvas side by side',
  faq_h='Questions',
  faq=[('Is Studio Typo free?','Yes. Studio Typo is free to download, with Build your own, two Story templates in every collection and a large selection of typography designs. Studio Typo Pro unlocks every template and design, your own templates and early access to new templates, for €12.99 per year or €24.99 once.'),
       ('What is the Story Builder?','The Story Builder makes your whole Story, not just the title. Pick a template, add your own photos and edit the text, then save the full Story or share it.'),
       ('How do I add a sticker to my Instagram Story?','Save your design in Studio Typo. It is stored as a transparent PNG in your photos. In Instagram, open your Story, tap the sticker button and choose the photo sticker to add it on top of your own photo.'),
       ('Do I need an account?','No. There is no sign-up. Open the app and start designing.'),
       ('Does it work offline?','Yes. Designs are drawn by the app itself and the fonts are built in, so you can design without a connection.'),
       ('Which devices are supported?','iPhone and iPad with iOS 15 or later, the iPhone Duo and Macs with Apple silicon.'),
       ('Who makes Studio Typo?','Studio Typo is made by Quinten Braem, an independent developer from Belgium.')],
  foot_press='Press', foot_priv='Privacy', foot_terms='Terms', foot_contact='Contact',
  credits='Photos: @myx100vi and @max.on.the.moveee',
 ),
 'nl': dict(
  path='nl/', lang='nl', other='en', other_label='English',
  title='Studio Typo · Story maker: Story-templates en typografie voor Instagram',
  desc='Maak je volledige Instagram Story in een paar tikken: 40+ Story-templates voor je foto\'s, zelf bouwen, en 250+ typografie-stickers. Gratis voor iPhone, iPad en iPhone Duo.',
  h1='Prachtige <em>Stories</em>, klaar in een paar tellen',
  lead='Nieuw in Studio Typo 2.0: de Story Builder. Kies een template, voeg je foto\'s toe en post een volledige Story. Of bouw er zelf een vanaf nul.',
  meta='Gratis · iPhone, iPad, iPhone Duo en Mac',
  badge_small='Download in de', badge_big='App Store',
  how_h='Zo werkt de Story Builder',
  steps=[('Kies een template','Alledaagse momenten, koffie, reizen, workouts, sneeuwdagen en de feestdagen. Of begin leeg en bouw zelf.'),
         ('Voeg je foto\'s toe','Tik op + in een kader. Sleep om te verschuiven, knijp om te zoomen, en voeg filmlooks, korrel of light leaks toe.'),
         ('Bewaar en deel','Bewaar de volledige Story van 1080 × 1920 in je foto\'s of deel hem meteen naar je Story.')],
  tpl_h='40+ Story-templates',
  tpl_p='Polaroids, filmstroken, postkaarten, scrapbooks en magazinecovers, met stickers als tape, tickets, badges en gondels. Twee templates in elke collectie zijn gratis.',
  tpl_alt='{name}: Story-template ({cat}) in Studio Typo',
  own_h='Bouw je eigen Story',
  own_p='Begin met een lege Story en voeg foto\'s, tekst, typografie en stickers toe. Met Pro bewaar je elke Story als eigen template en gebruik je je opmaak opnieuw.',
  today_h='Sticker van de dag',
  today_p='In december toont een gratis Story-template de adventssticker van de dag. Zet je foto erachter en deel hem.',
  duo_alt='De Story Builder van Studio Typo op de opengevouwen iPhone Duo',
  inside_h='Een kijkje in de Story Builder',
  inside=[('duo-templates','Templates voor elk seizoen','Kerst-templates in de Story Builder op de iPhone Duo'),('duo-text','Typografie op je Story','Typografie-stickers in een Story in Studio Typo'),('duo-effects','Filmlooks en effecten','Filmlooks, korrel en light leaks in de Story Builder')],
  gal_h='250+ typografie-stickers',
  gal_p='Liever één titel op je eigen foto? Typo Templates heeft 250+ aanpasbare designs voor koffie, weekends, reizen, golden hour, gezellige avonden, workouts en elke feestdag, bewaard als transparante stickers.',
  gal_alt='{name}: typografie-sticker ({cat}) op een Instagram Story, gemaakt met Studio Typo',
  live_h='Live designs',
  live_p='Sommige designs vullen zichzelf in: de dag en datum van vandaag, het uur, je stad en het weer. Open de app en je Story is up-to-date.',
  adv_h='Gratis adventskalender voor Kerstmis',
  adv_p='Van 1 tot 24 december komt er elke ochtend een nieuwe kerststicker bij, gratis voor iedereen. Alle 24 blijven beschikbaar tot 6 januari.',
  adv_link='Persbericht en beelden',
  adv_alt='De eerste acht kerststickers uit de adventskalender van Studio Typo',
  dev_h='Gemaakt voor iPhone Duo, iPad en Mac',
  dev_p='Vouw je iPhone Duo open: je Story staat op het ene scherm, de templates, foto\'s en effecten op het andere. Studio Typo werkt ook op iPhone, iPad en Macs met Apple-chip.',
  dev_alt='Studio Typo op de opengevouwen iPhone Duo met de bibliotheek en het canvas naast elkaar',
  faq_h='Vragen',
  faq=[('Is Studio Typo gratis?','Ja. Studio Typo is gratis te downloaden, met zelf bouwen, twee Story-templates in elke collectie en een grote selectie typografie-designs. Studio Typo Pro geeft je alle templates en designs, je eigen templates en nieuwe templates als eerste, voor €12,99 per jaar of €24,99 eenmalig.'),
       ('Wat is de Story Builder?','De Story Builder maakt je volledige Story, niet alleen de titel. Kies een template, voeg je eigen foto\'s toe en pas de tekst aan, en bewaar of deel de volledige Story.'),
       ('Hoe zet ik een sticker in mijn Instagram Story?','Bewaar je design in Studio Typo. Het komt als transparante PNG in je foto\'s. Open in Instagram je Story, tik op de stickerknop en kies de fotosticker om hem op je eigen foto te zetten.'),
       ('Heb ik een account nodig?','Nee. Je hoeft je niet te registreren. Open de app en begin.'),
       ('Werkt het offline?','Ja. De designs worden in de app zelf getekend en de lettertypes zitten in de app, dus je kunt ook zonder verbinding ontwerpen.'),
       ('Op welke toestellen werkt het?','iPhone en iPad met iOS 15 of nieuwer, de iPhone Duo en Macs met Apple-chip.'),
       ('Wie maakt Studio Typo?','Studio Typo is gemaakt door Quinten Braem, een onafhankelijke ontwikkelaar uit België.')],
  foot_press='Pers', foot_priv='Privacy', foot_terms='Voorwaarden', foot_contact='Contact',
  credits='Foto\'s: @myx100vi en @max.on.the.moveee',
 ),
}

CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'style.css')).read()

def page(k):
    t = T[k]; url = BASE + t['path']; o = T[t['other']]
    ld = [
      {"@context":"https://schema.org","@type":"MobileApplication","name":"Studio Typo",
       "description":t['desc'],"operatingSystem":"iOS 15.0 or later, iPadOS, macOS (Apple silicon)",
       "applicationCategory":"DesignApplication","url":url,"installUrl":APP,"downloadUrl":APP,
       "image":BASE+"img/icon.png",
       "screenshot":[BASE+f"img/tpl-{s}.jpg" for s,_,_ in TPLS[:4]]+[BASE+f"img/story-{s}.jpg" for s,_,_ in STORIES[:2]],
       "offers":{"@type":"Offer","price":"0","priceCurrency":"EUR"},
       "author":{"@type":"Person","name":"Quinten Braem","url":"https://www.qbraem.be/"},
       "inLanguage":"en"},
      {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
        {"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in t['faq']]}
    ]
    esc = html.escape
    steps = ''.join(f'<li><b>{i+1}</b><div><h3>{esc(h)}</h3><p>{esc(p)}</p></div></li>' for i,(h,p) in enumerate(t['steps']))
    gal = ''.join(f'<figure><img src="/StudioTypo/img/story-{s}.jpg" width="720" height="1280" loading="lazy" alt="{esc(t["gal_alt"].format(name=n,cat=c))}"><figcaption>{esc(n)}</figcaption></figure>' for s,n,c in STORIES)
    faq = ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q,a in t['faq'])
    hero = ''.join(f'<img src="/StudioTypo/img/tpl-{s}.jpg" width="720" height="1280" alt="" fetchpriority="{"high" if i==1 else "auto"}">' for i,s in enumerate(['gcoffee','gmood','ssip']))
    inside = ''.join(f'<figure><img src="/StudioTypo/img/{f}.jpg" width="900" height="645" loading="lazy" alt="{esc(a)}"><figcaption>{esc(c)}</figcaption></figure>' for f,c,a in t['inside'])
    tpls = ''.join(f'<figure><img src="/StudioTypo/img/tpl-{s}.jpg" width="720" height="1280" loading="lazy" alt="{esc(t["tpl_alt"].format(name=n,cat=c))}"><figcaption>{esc(n)}</figcaption></figure>' for s,n,c in TPLS)
    badge = f'''<a class="badge" href="{APP}"><svg viewBox="0 0 384 512" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg><span><small>{t['badge_small']}</small><strong>{t['badge_big']}</strong></span></a>'''
    pers = '/StudioTypo/pers/' + ('' if k=='nl' else '#en')
    return f'''<!DOCTYPE html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t['title']}</title>
<meta name="description" content="{esc(t['desc'])}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="en" href="{BASE}">
<link rel="alternate" hreflang="nl" href="{BASE}nl/">
<link rel="alternate" hreflang="x-default" href="{BASE}">
<meta name="apple-itunes-app" content="app-id=6835602280">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Studio Typo">
<meta property="og:title" content="{esc(t['title'])}">
<meta property="og:description" content="{esc(t['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{BASE}img/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="{'nl_BE' if k=='nl' else 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1a120d">
<link rel="icon" href="/StudioTypo/img/icon.png">
<link rel="apple-touch-icon" href="/StudioTypo/img/icon.png">
<link rel="preload" href="/StudioTypo/pers/fonts/InstrumentSerif-400.woff" as="font" type="font/woff" crossorigin>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<div class="wrap">
  <header>
    <a class="logo" href="/StudioTypo/{t['path']}">Studio<span>Typo</span></a>
    <nav><a href="/StudioTypo/{o['path']}" hreflang="{o['lang']}" lang="{o['lang']}">{t['other_label']}</a></nav>
  </header>
  <section class="hero">
    <div class="copy">
      <h1>{t['h1']}</h1>
      <p class="lead">{esc(t['lead'])}</p>
      <div class="cta">{badge}<span class="meta">{t['meta']}</span></div>
    </div>
    <div class="fan" aria-hidden="true">{hero}</div>
  </section>

  <section><h2>{t['how_h']}</h2><ol class="steps">{steps}</ol></section>

  <section><h2>{t['tpl_h']}</h2><p class="sub">{esc(t['tpl_p'])}</p><div class="gal">{tpls}</div></section>

  <section><h2>{t['inside_h']}</h2><div class="inside">{inside}</div></section>

  <section class="two"><div><h2>{t['own_h']}</h2><p>{esc(t['own_p'])}</p></div>
    <div><h2>{t['today_h']}</h2><p>{esc(t['today_p'])}</p></div></section>

  <section class="duo"><img src="/StudioTypo/img/story-builder-duo.jpg" width="1200" height="675" loading="lazy" alt="{esc(t['duo_alt'])}"><div><h2>{t['dev_h']}</h2><p>{esc(t['dev_p'])}</p></div></section>

  <section><h2>{t['gal_h']}</h2><p class="sub">{esc(t['gal_p'])}</p><div class="gal">{gal}</div></section>

  <section class="two"><div><h2>{t['live_h']}</h2><p>{esc(t['live_p'])}</p></div>
    <div><h2>{t['adv_h']}</h2><p>{esc(t['adv_p'])} <a href="{pers}">{t['adv_link']}</a></p></div></section>

  <section class="split">
    <img src="/StudioTypo/img/advent-stickers.jpg" width="720" height="720" loading="lazy" alt="{esc(t['adv_alt'])}">
    <img src="/StudioTypo/img/iphone-duo.jpg" width="1200" height="860" loading="lazy" alt="{esc(t['dev_alt'])}">
  </section>

  <section class="faq"><h2>{t['faq_h']}</h2>{faq}</section>

  <section class="end">{badge}</section>

  <footer>
    <span>© 2026 Studio Typo · {t['credits']}</span>
    <span><a href="{pers}">{t['foot_press']}</a> · <a href="{PRIV}">{t['foot_priv']}</a> · <a href="{TERMS}">{t['foot_terms']}</a> · <a href="mailto:qbraem@gmail.com">{t['foot_contact']}</a> · <a href="https://www.instagram.com/studiotypoapp/">Instagram</a> · <a href="https://www.qbraem.be/">qbraem.be</a></span>
  </footer>
</div>
</body>
</html>
'''

for k in ('en','nl'):
    d = os.path.join(ROOT, 'StudioTypo', T[k]['path'])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d,'index.html'),'w').write(page(k))

open(os.path.join(ROOT,'robots.txt'),'w').write('User-agent: *\nAllow: /\n\nSitemap: https://www.qbraem.be/sitemap.xml\n')
urls = [('https://www.qbraem.be/','monthly','0.8'),(BASE,'weekly','1.0'),(BASE+'nl/','weekly','0.9'),(BASE+'pers/','monthly','0.6')]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc><lastmod>2026-12-15</lastmod><changefreq>{c}</changefreq><priority>{p}</priority></url>\n' for u,c,p in urls) + '</urlset>\n'
open(os.path.join(ROOT,'sitemap.xml'),'w').write(sm)
print('ok')
