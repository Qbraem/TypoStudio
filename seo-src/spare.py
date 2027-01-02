#!/usr/bin/env python3
"""Generates the Spare Camera pages (EN + NL) on qbraem.be/SpareCamera/.  LIVE=False keeps them out of search engines."""
import os, html, json
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', 'links', 'SpareCamera')
BASE = 'https://www.qbraem.be/SpareCamera/'; LIVE = False
CSS = open(os.path.join(HERE, 'spare.css')).read(); JS = open(os.path.join(HERE, 'spare.js')).read()
LOOKS = ['Plain', 'Petal', 'Mint', 'Postcard', 'Courtyard', 'Dusk', 'Candle', 'Crema', 'Motel', 'Afterhours', 'Fever', 'Soot']
T = {
 'en': dict(path='', other='nl/', other_label='Nederlands', other_lang='nl',
  title='Spare Camera · A quiet film look camera for iPhone',
  desc='Twelve film looks, live in the viewfinder. A quiet camera for iPhone, made for iPhone Duo. Coming soon.',
  h1='Your spare camera.', lead='For the days the real one stays home. Twelve film looks, live in the viewfinder, and nothing in the way.',
  soon='Coming soon to iPhone', film='Film: Spare Camera on iPhone Duo, closed, open, turned around and half open', pause='Pause film', play='Play film',
  looks_h='What you see is the photo.', looks_p='Swipe the picture. The look changes while you frame, not afterwards. And if you change your mind, every photo keeps its original.',
  notes=['Nothing added','Peach skin, gentle light','Airy and pale, soft green','Deep red, heavy shade','Clear cyan, brick, real black','Burnt orange, warm black','Amber rooms, soft glow','Espresso dark, milk foam light','Blue night, red halo','Party flash, dark room','Green turns red','Deep black, silver skin'],
  scene='Other photo', vf='Viewfinder. Use the left and right arrow keys to change the look.',
  duo_h='Made for iPhone Duo.', duo_p='One camera, and a different one every time you move the hinge.',
  duo=[('half','Fold it halfway.','Your iPhone Duo becomes the camera. The picture sits in the finder on top, the shutter lies under your thumb, and every photo slides out of the slot and develops in front of you.','Spare Camera on a half open iPhone Duo, with glowing stripes and a photo sliding out'),
       ('closed','Closed','Everything under one thumb. The picture runs to the edge of the outer screen.','Spare Camera on the outer screen of a closed iPhone Duo'),
       ('open','Open','A large picture, with the next four looks live beside it.','Spare Camera on the open iPhone Duo with four live looks beside the picture'),
       ('back','Turned around','They see what you see, on the outer screen. They can press the button too.','The back of an open iPhone Duo with the picture on the outer screen')],
  more_h='Small, but all there.',
  more=[('Full resolution','Up to 48 megapixels, when your iPhone has them.'),('Real buttons','Camera Control and the volume buttons take the photo.'),('Portrait','A soft background from real depth. Change it later.'),('Flash','On, off or automatic. Afterhours is made for it.'),('Tune','Make any look a little more yours. Spare remembers.'),('Photobooth','Four photos, one strip.')],
  faq_h='Questions',
  faq=[('When can I get it?','Soon. Spare Camera is being tested right now.'),('Do I need an iPhone Duo?','No. Spare Camera works on every iPhone with iOS 18 or later. On iPhone Duo it does a few things no other iPhone can.'),('Is it a subscription?','No. You pay once.'),('What happens with my photos?','They stay on your iPhone. Spare Camera has no account, no ads and no tracking.'),('Who makes it?','Quinten Braem, an independent developer from Belgium. He also makes <a href="/StudioTypo/">Studio Typo</a>.')],
  end_h='Spare Camera', end_p='Coming soon to iPhone.', privacy='Privacy', contact='Contact', credit='© 2027 Quinten Braem'),
 'nl': dict(path='nl/', other='', other_label='English', other_lang='en',
  title='Spare Camera · Een rustige camera met filmlooks voor iPhone',
  desc='Twaalf filmlooks, live in de zoeker. Een rustige camera voor iPhone, gemaakt voor iPhone Duo. Binnenkort.',
  h1='Je reservecamera.', lead='Voor de dagen dat de echte thuisblijft. Twaalf filmlooks, live in de zoeker, en niets dat in de weg zit.',
  soon='Binnenkort op iPhone', film='Film: Spare Camera op iPhone Duo, dicht, open, omgedraaid en half open', pause='Pauzeer film', play='Speel film af',
  looks_h='Wat je ziet, is de foto.', looks_p='Veeg over het beeld. De look verandert terwijl je kijkt, niet achteraf. En bedenk je je, dan bewaart elke foto zijn origineel.',
  notes=['Niets toegevoegd','Perzikhuid, zacht licht','Luchtig en bleek, zacht groen','Diep rood, zware schaduw','Helder cyaan, baksteen, echt zwart','Gebrand oranje, warm zwart','Amberen kamers, zachte gloed','Donker als espresso, licht als melkschuim','Blauwe nacht, rode halo','Feestflits, donkere kamer','Groen wordt rood','Diep zwart, zilveren huid'],
  scene='Andere foto', vf='Zoeker. Verander de look met de pijltjes links en rechts.',
  duo_h='Gemaakt voor iPhone Duo.', duo_p='Eén camera, en telkens een andere als je het scharnier beweegt.',
  duo=[('half','Plooi hem half open.','Je iPhone Duo wordt de camera. Het beeld zit in de zoeker bovenaan, de knop ligt onder je duim, en elke foto schuift uit de gleuf en ontwikkelt voor je ogen.','Spare Camera op een half open iPhone Duo, met gloeiende strepen en een foto die eruit schuift'),
       ('closed','Dicht','Alles onder één duim. Het beeld loopt tot aan de rand van het buitenscherm.','Spare Camera op het buitenscherm van een dichte iPhone Duo'),
       ('open','Open','Een groot beeld, met de volgende vier looks live ernaast.','Spare Camera op de open iPhone Duo met vier live looks naast het beeld'),
       ('back','Omgedraaid','Zij zien wat jij ziet, op het buitenscherm. En ze kunnen zelf op de knop duwen.','De achterkant van een open iPhone Duo met het beeld op het buitenscherm')],
  more_h='Klein, maar alles zit erin.',
  more=[('Volle resolutie','Tot 48 megapixel, als je iPhone ze heeft.'),('Echte knoppen','De cameraknop en de volumeknoppen nemen de foto.'),('Portret','Een zachte achtergrond uit echte diepte. Later nog aan te passen.'),('Flits','Aan, uit of automatisch. Afterhours is ervoor gemaakt.'),('Tune','Maak elke look een beetje meer van jou. Spare onthoudt het.'),('Fotohokje','Vier foto’s, één strook.')],
  faq_h='Vragen',
  faq=[('Wanneer komt de app uit?','Binnenkort. Spare Camera wordt nu getest.'),('Heb ik een iPhone Duo nodig?','Nee. Spare Camera werkt op elke iPhone met iOS 18 of later. Op de iPhone Duo doet hij een paar dingen die geen andere iPhone kan.'),('Is het een abonnement?','Nee. Je betaalt één keer.'),('Wat gebeurt er met mijn foto’s?','Die blijven op je iPhone. Spare Camera heeft geen account, geen reclame en geen tracking.'),('Wie maakt de app?','Quinten Braem, een onafhankelijke ontwikkelaar uit België. Hij maakt ook <a href="/StudioTypo/nl/">Studio Typo</a>.')],
  end_h='Spare Camera', end_p='Binnenkort op iPhone.', privacy='Privacy', contact='Contact', credit='© 2027 Quinten Braem'),
}
PRIV = {
 'en': ('Privacy', [('In short','Spare Camera collects no data. There is no account, no advertising, no analytics and no tracking. The app does not connect to a server of ours.'),
   ('Camera','The camera is used to show your looks live and to take photos. Pictures are processed on your iPhone.'),
   ('Photos','Your photos are kept in the app on your iPhone. If you choose so, a copy is saved to your photo library. Photos you import are read only when you pick them.'),
   ('Location','If you allow it, Spare Camera adds the place to your photos, so you can find them on the map. You can turn this off at any time. The place is stored in the photo and nowhere else. Keep in mind that it travels with the photo when you share it.'),
   ('Questions','Write to <a href="mailto:qbraem@gmail.com">qbraem@gmail.com</a>.')], 'Last changed on 2 January 2027.'),
 'nl': ('Privacy', [('Kort','Spare Camera verzamelt geen gegevens. Er is geen account, geen reclame, geen analyse en geen tracking. De app maakt geen verbinding met een server van ons.'),
   ('Camera','De camera toont je looks live en neemt foto’s. Beelden worden op je iPhone zelf verwerkt.'),
   ('Foto’s','Je foto’s staan in de app op je iPhone. Als je dat kiest, komt er een kopie in je fotobibliotheek. Foto’s die je importeert, worden alleen gelezen wanneer jij ze kiest.'),
   ('Locatie','Als je het toestaat, voegt Spare Camera de plaats toe aan je foto’s, zodat je ze terugvindt op de kaart. Je kunt dat altijd uitzetten. De plaats staat in de foto en nergens anders. Ze gaat wel mee wanneer je de foto deelt.'),
   ('Vragen','Schrijf naar <a href="mailto:qbraem@gmail.com">qbraem@gmail.com</a>.')], 'Laatst aangepast op 2 januari 2027.'),
}
e = html.escape
def head(lang, t, title, desc, url, other):
    return f'''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">{'' if LIVE else '<meta name="robots" content="noindex">'}
<link rel="canonical" href="{url}"><link rel="alternate" hreflang="{lang}" href="{url}"><link rel="alternate" hreflang="{t['other_lang']}" href="{other}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:site_name" content="Spare Camera"><meta property="og:image" content="{BASE}img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#060505"><link rel="icon" href="/SpareCamera/img/icon.png"><link rel="apple-touch-icon" href="/SpareCamera/img/icon.png"><link rel="preload" href="/SpareCamera/fonts/LibreCaslonCondensed.woff2" as="font" type="font/woff2" crossorigin>
<style>{CSS}</style></head><body>
'''
def top(t, lang, other): return f'''<header class="wrap"><a class="brand" href="/SpareCamera/{t['path']}"><img src="/SpareCamera/img/icon.png" alt="" width="36" height="36">Spare Camera</a><a class="lang" href="{other}" hreflang="{t['other_lang']}" lang="{t['other_lang']}">{t['other_label']}</a></header>
'''
def foot(t): return f'''<footer><div class="wrap"><span>{t['credit']}</span><a href="/SpareCamera/{t['path']}privacy/">{t['privacy']}</a><a href="mailto:qbraem@gmail.com">{t['contact']}</a><a href="/">qbraem.be</a></div></footer>
'''
def write(p, s):
    p = os.path.join(ROOT, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
from PIL import Image
def size(n): return Image.open(os.path.join(ROOT, 'img', n)).size
for lang, t in T.items():
    figs = ''
    for k, h, p, alt in t['duo']:
        w_, h_ = size(f'duo-{k}.webp')
        figs += f'<figure{" class=big" if k=="half" else ""}><div class="im"><img src="/SpareCamera/img/duo-{k}.webp" alt="{e(alt)}" width="{w_}" height="{h_}" loading="lazy"></div><figcaption><h3>{h}</h3><p>{p}</p></figcaption></figure>\n'
    faq_ld = json.dumps({'@context':'https://schema.org','@type':'FAQPage','mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in t['faq']]}, ensure_ascii=False)
    o = head(lang, t, t['title'], t['desc'], BASE+t['path'], BASE+t['other']) + top(t, lang, '/SpareCamera/'+t['other']) + f'''<main>
<div class="wrap hero"><div><h1>{t['h1']}</h1><p class="lead">{t['lead']}</p><p class="soon">{t['soon']}</p></div>
<div class="film"><video id="film" src="/SpareCamera/img/film.mp4" poster="/SpareCamera/img/film.jpg" width="1080" height="1350" muted loop playsinline autoplay preload="metadata" aria-label="{e(t['film'])}"></video><button id="pp" data-play="{e(t['play'])}" data-pause="{e(t['pause'])}" aria-label="{e(t['pause'])}"></button></div></div>
<section class="wrap looks"><div><h2>{t['looks_h']}</h2><p class="sub">{t['looks_p']}</p></div>
<div class="vf" id="vf" data-looks="{e(json.dumps(LOOKS))}" data-notes="{e(json.dumps(t['notes'], ensure_ascii=False))}"><div class="pic" tabindex="0" role="slider" aria-label="{e(t['vf'])}" aria-valuemin="1" aria-valuemax="12" aria-valuenow="7" aria-valuetext="Candle"><img src="/SpareCamera/img/cof-candle.webp" alt="" width="880" height="1320"></div><div class="names"><div></div></div><div class="under"><span aria-live="polite">{t['notes'][6]}</span><button type="button">{t['scene']}</button></div></div></section>
<section class="wrap"><h2>{t['duo_h']}</h2><p class="sub">{t['duo_p']}</p><div class="duo">
{figs}</div></section>
<section class="wrap"><h2>{t['more_h']}</h2><dl>{''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in t['more'])}</dl></section>
<section class="wrap"><h2>{t['faq_h']}</h2>{''.join(f'<details><summary>{a}</summary><p>{b}</p></details>' for a,b in t['faq'])}</section>
<section class="wrap end"><h2>{t['end_h']}</h2><p class="sub">{t['end_p']}</p></section>
</main>
''' + foot(t) + f'<script type="application/ld+json">{faq_ld}</script><script>{JS}</script></body></html>\n'
    write(t['path']+'index.html', o)
    h, parts, last = PRIV[lang]
    write(t['path']+'privacy/index.html', head(lang, t, f'{h} · Spare Camera', parts[0][1], BASE+t['path']+'privacy/', BASE+t['other']+'privacy/') + top(t, lang, '/SpareCamera/'+t['other']+'privacy/') +
      f'<main class="wrap text"><h1>{h}</h1>' + ''.join(f'<h2>{a}</h2><p>{b}</p>' for a,b in parts) + f'<p style="margin-top:34px;font-size:14px">{last}</p></main>' + foot(t) + '</body></html>\n')
