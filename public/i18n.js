/* Studio Typo – UI translations (2.1). The app is written in English; this file shows it in Dutch when the
   device (or the per-app language in iOS Settings) is Dutch. Override for testing: ?lang=nl / ?lang=en, or
   localStorage typoStudio.lang. Only the interface is translated: designs, template names and the text on a
   story stay as they are. How it works: every text node, aria-label, placeholder and title whose exact text is
   a key below is swapped (a MutationObserver keeps doing that for anything the app adds later); toast() and the
   few canvas/native labels call tr() directly. Mark an element data-notr to keep it untouched. */
(function(){
  const q=(location.search.match(/[?&]lang=(nl|en)\b/)||[])[1];
  let pick=null;try{if(q)localStorage.setItem("typoStudio.lang",q);pick=localStorage.getItem("typoStudio.lang")}catch(e){}
  const dev=(navigator.languages&&navigator.languages[0])||navigator.language||"en";
  const LANG=window.LANG=pick||(/^nl\b/i.test(dev)?"nl":"en");
  document.documentElement.lang=LANG;
  const NL={
  /* --- modes, bars, tools --- */
  "Typo":"Typo","Story":"Story","Typo Templates":"Typo-templates","Story Builder":"Story Builder",
  "Templates":"Templates","Backdrop":"Backdrop","Stickers":"Stickers","Text":"Tekst","Effects":"Effecten","Layers":"Lagen","Photos":"Foto's",
  "Library":"Bibliotheek","Edit":"Bewerk","Edit it all":"Alles aanpassen","Save":"Bewaar","Save story":"Story bewaren","Save Image":"Bewaar afbeelding",
  "Undo":"Ongedaan maken","Undone":"Ongedaan gemaakt","Done":"Klaar","Close":"Sluiten","Cancel":"Annuleer","Continue":"Doorgaan","Skip":"Overslaan",
  "Delete":"Verwijder","Deleted":"Verwijderd","Duplicate":"Dupliceer","Copy":"Kopieer","Reset":"Herstel","Create":"Maak","Choose":"Kies",
  "Download":"Download","Share":"Delen","Got it":"Begrepen","Got it, let's create":"Begrepen, aan de slag","Maybe later":"Misschien later","later":"later",
  "Tomorrow":"Morgen","Sure?":"Zeker?","Sure? Tap again":"Zeker? Tik nog eens","Free":"Gratis","Pro":"Pro","PRO":"PRO","NEW":"NIEUW","New":"Nieuw","Video":"Video","VIDEO":"VIDEO",
  "Layer tools":"Laagtools","Story tools":"Storytools","Mode":"Modus","Resize panel":"Paneel vergroten of verkleinen",
  "Play animation":"Animatie afspelen","Save story":"Story bewaren","Your story":"Je story",
  /* --- templates panel --- */
  "Tap one to start your story":"Tik er een aan om je story te beginnen","Your own":"Je eigen","My templates":"Mijn templates","Start empty":"Begin leeg","Build your own":"Maak je eigen",
  "Christmas":"Kerst","New Year":"Nieuwjaar","New Year\u2019s Eve":"Oudejaar","Valentine's":"Valentijn","Wintersport":"Wintersport","Workout":"Workout","Everyday":"Elke dag","Travel tips":"Reistips",
  "Save as template":"Bewaar als template","Save template":"Template bewaren","Saved to My templates":"Bewaard in Mijn templates","Delete template":"Template verwijderen",
  "You have 40 templates · delete one first":"Je hebt 40 templates · verwijder er eerst een",
  "Template added · tap ↶ to get your story back":"Template toegevoegd · tik op ↶ om je story terug te krijgen",
  "Place":"Plaats","Type a place":"Typ een plaats","My location":"Mijn locatie","Finding…":"Zoeken…","Finding you…":"Je locatie zoeken…",
  /* --- backdrop / photos --- */
  "Background":"Achtergrond","Upload your photo":"Upload je foto","Add your photo":"Voeg je foto toe","Your own photo":"Je eigen foto","Tap + for your photo":"Tik op + voor je foto",
  "Blur":"Vervagen","Dim":"Donkerder","Darken":"Donkerder maken","Makes your photo darker so titles stand out.":"Maakt je foto donkerder zodat titels beter opvallen.",
  "Gradient":"Kleurverloop","Colour":"Kleur","Pick a colour":"Kies een kleur","Pick any colour":"Kies eender welke kleur","Transparent":"Transparant",
  "It fills your whole story, just like in Instagram":"Hij vult je hele story, net zoals in Instagram",
  "Photo":"Foto","Photo sticker":"Fotosticker","Photo stickers":"Fotostickers","Photo in frame":"Foto in kader","Stickers and extra photos on your story":"Stickers en extra foto's op je story",
  "Add sticker":"Sticker toevoegen","Frame":"Kader","Frame colour":"Kaderkleur","Paper edge":"Papierrand","Shadow":"Schaduw","Caption":"Onderschrift","Write on the polaroid…":"Schrijf op de polaroid…",
  "Crop":"Bijsnijden","Zoom":"Zoom","Drag to position your photo, pinch or use Zoom to zoom in.":"Sleep om je foto te plaatsen, knijp of gebruik Zoom om in te zoomen.",
  "Drag the photo to move it inside the frame.":"Sleep de foto om hem in het kader te verschuiven.","Drag to move the whole frame.":"Sleep om het hele kader te verplaatsen.",
  "Move frame":"Kader verplaatsen","Replace":"Vervangen","Replace photo":"Foto vervangen","Cut out":"Uitknippen","Cut out the person":"Persoon uitknippen",
  "Cut out · now in front of the text":"Uitgeknipt · nu vóór de tekst","Cut-out added · pinch to resize":"Uitsnede toegevoegd · knijp om de grootte aan te passen",
  "Cut-out: only the person is kept. Pinch to resize, twist to rotate, and move it up or down under Layers.":"Uitsnede: alleen de persoon blijft over. Knijp om de grootte aan te passen, draai om te roteren en verschuif hem onder Lagen.",
  "No person found in this photo":"Geen persoon gevonden op deze foto","Couldn't load that photo":"Die foto kon niet geladen worden","Couldn't open that photo":"Die foto kon niet geopend worden",
  "Blur copy":"Vage kopie","Blurred copy of your photo":"Vage kopie van je foto","Golden hour":"Golden hour","Sunset":"Zonsondergang","Pool":"Zwembad","Agave":"Agave","Breakwater":"Golfbreker",
  /* --- text --- */
  "Font":"Lettertype","Style":"Stijl","Size & position":"Grootte en plaats","Colours & finish":"Kleuren en afwerking","Main":"Hoofdkleur","Accent":"Accent","Main colour":"Hoofdkleur","Accent colour":"Accentkleur",
  "Ink":"Inkt","Paper":"Papier","Edit text":"Tekst bewerken","Edit this text":"Deze tekst bewerken","Delete this text":"Deze tekst verwijderen","Tap again to edit":"Tik nog eens om te bewerken",
  "+ Text":"+ Tekst","+ Paragraph":"+ Alinea","+ Ornament":"+ Ornament","Ornament":"Ornament","Paragraph layout":"Alinea-opmaak","Story titles":"Storytitels","More titles":"Meer titels","Travel titles":"Reistitels","Wintersport titles":"Wintersporttitels","Workout titles":"Workouttitels","Christmas titles":"Kersttitels","New Year titles":"Nieuwjaarstitels","Valentine's titles":"Valentijnstitels","Studio Typo Pro is active":"Studio Typo Pro is actief",
  "No text. Tap “+ Text”.":"Geen tekst. Tik op “+ Tekst”.","Tap a line on your story, then pick a tool":"Tik op een regel in je story en kies dan een tool",
  "Tap a text · drag to move · pinch to resize and rotate":"Tik op een tekst · sleep om te verplaatsen · knijp om de grootte en draaiing aan te passen",
  "Tip: double-tap a title on your story to edit its text.":"Tip: tik twee keer op een titel in je story om de tekst te bewerken.",
  "Or: drag the text on the photo · pinch and twist with two fingers.":"Of: sleep de tekst over de foto · knijp en draai met twee vingers.",
  "Or: drag the ornament on the photo · pinch and twist with two fingers.":"Of: sleep het ornament over de foto · knijp en draai met twee vingers.",
  "Cuts a gap into the text underneath (like ‘More coffee please’). Make sure this text is in front.":"Knipt een opening in de tekst eronder (zoals ‘More coffee please’). Zorg dat deze tekst vooraan staat.",
  "This text uses":"Deze tekst gebruikt","Light":"Licht","Dark":"Donker","Multi":"Meer kleuren","Top to bottom":"Van boven naar onder","editable":"aanpasbaar",
  /* --- effects --- */
  "Amount":"Sterkte","On your photos & background":"Op je foto's en achtergrond","Texture gives a printed, worn retro look.":"Textuur geeft een gedrukte, versleten retrolook.",
  "Original":"Origineel","Warm film":"Warme film","Faded":"Vervaagd","B&W":"Z&W","Golden":"Goudkleurig","Cool":"Koel","Grain":"Korrel","Vignette":"Vignet","Light leak":"Lichtlek",
  /* --- layers --- */
  "Move up":"Naar voren","Move down":"Naar achteren","Delete layer":"Laag verwijderen","Deleted · tap ↶ to undo":"Verwijderd · tik op ↶ om dat ongedaan te maken",
  "You're in front · move it under Layers":"Dit staat vooraan · verschuif het onder Lagen","Added to your story":"Toegevoegd aan je story",
  /* --- save / share --- */
  "Save to Photos":"Bewaar in Foto's","Saved to Photos ✓":"Bewaard in Foto's ✓","Downloaded ✓":"Gedownload ✓","Your story is ready to post.":"Je story is klaar om te posten.",
  "Your video is ready to post.":"Je video is klaar om te posten.","Post to Story":"Post op je story","Open Instagram":"Open Instagram","Post to Instagram Story":"Post op je Instagram-story",
  "Save your story":"Bewaar je story","This template moves. Save it as a video for your Story, or as a photo.":"Deze template beweegt. Bewaar hem als video voor je story, of als foto.",
  "Recording your video…":"Je video wordt opgenomen…","Making your video…":"Je video wordt gemaakt…","Saving to Photos…":"Bewaren in Foto's…","Keep the app open until it's done.":"Laat de app open tot hij klaar is.","Couldn't save your story. Please try again.":"Je story kon niet bewaard worden. Probeer het opnieuw.",
  "Couldn't save your video. Please try again.":"Je video kon niet bewaard worden. Probeer het opnieuw.","Video isn't supported on this device yet.":"Video wordt op dit toestel nog niet ondersteund.",
  "This template moves · tap ▶ to play it again, save it as a video":"Deze template beweegt · tik op ▶ om hem opnieuw af te spelen, bewaar hem als video",
  "Could not save":"Bewaren lukte niet","Save as copy":"Bewaar als kopie","Save your own":"Bewaar je eigen","Save it to your Camera Roll":"Bewaar hem in je Filmrol",
  "Don't show after saving":"Niet meer tonen na bewaren","Now add it to your Story":"Zet hem nu op je story","How to add it to your Story":"Zo zet je hem op je story",
  "How to put your sticker on your Story":"Zo zet je je sticker op je story","Place it and share":"Plaats hem en deel","Open a new Story":"Open een nieuwe story",
  "Open your photo in Stories":"Open je foto in Stories","Pick the photo for your Story":"Kies de foto voor je story","Your PNG":"Je PNG","Preview PNG":"Voorbeeld PNG",
  "A transparent PNG: only the letters, no background.":"Een transparante PNG: alleen de letters, geen achtergrond.",
  "Save a transparent PNG to your Camera Roll and place it on top of any photo in your social Stories.":"Bewaar een transparante PNG in je Filmrol en zet hem op eender welke foto in je stories.",
  "Tip: press and hold the image → ‘Save to Photos’. Or use the buttons.":"Tip: houd de afbeelding ingedrukt → ‘Bewaar in Foto's’. Of gebruik de knoppen.",
  "🎁 Send this sticker to a friend":"🎁 Stuur deze sticker naar een vriend","Send message":"Bericht sturen",
  /* --- library / typo editor --- */
  "All":"Alles","Favourites":"Favorieten","Mornings":"Ochtenden","Weather":"Weer","Live":"Live","Studio":"Studio","Stories":"Stories","Story post":"Storypost",
  "Add a design":"Voeg een design toe","Add current design":"Voeg dit design toe","Choose from Library":"Kies uit de bibliotheek","+ New category…":"+ Nieuwe categorie…",
  "New category name":"Naam nieuwe categorie","Delete category":"Categorie verwijderen","Category deleted":"Categorie verwijderd","Name":"Naam",
  "Added to favourites ♥":"Toegevoegd aan favorieten ♥","Removed from favourites":"Verwijderd uit favorieten","No favourites yet":"Nog geen favorieten",
  "Tap the heart on any design to save it here.":"Tik op het hartje bij een design om het hier te bewaren.",
  "Nothing here yet. Edit a design and save it to this category.":"Hier staat nog niets. Bewerk een design en bewaar het in deze categorie.",
  "No free designs here. Turn off":"Geen gratis designs hier. Zet","to see all designs.":"uit om alle designs te zien.",
  "Your designs are stored on this device.":"Je designs worden op dit toestel bewaard.","Change words, fonts and colours":"Pas woorden, lettertypes en kleuren aan",
  "Live details":"Live details","Day, date and time fill in automatically":"Dag, datum en uur vullen zichzelf in","Show your city and today's weather in this design.":"Toon je stad en het weer van vandaag in dit design.",
  "Use my location":"Gebruik mijn locatie","Add your location":"Voeg je locatie toe","Or type it in":"Of typ hem in","e.g. Ghent":"bv. Gent","City":"Stad","Temp":"Temp",
  "Use these details":"Gebruik deze gegevens","Switch to °F / °C":"Wissel naar °F / °C",
  "Your location is only used once to look up your city and the current weather. It's never stored or shared with us.":"Je locatie wordt maar één keer gebruikt om je stad en het huidige weer op te zoeken. Ze wordt nooit bewaard of met ons gedeeld.",
  "☀️ Sunny":"☀️ Zonnig","☁️ Cloudy":"☁️ Bewolkt","⚡ Stormy":"⚡ Onweer","⛅ Partly cloudy":"⛅ Halfbewolkt","❄️ Snowy":"❄️ Sneeuw","🌧️ Rainy":"🌧️ Regen","🌫️ Foggy":"🌫️ Mist","🧊 Hail":"🧊 Hagel",
  "Sunny":"Zonnig","Clear sky":"Heldere lucht",
  /* --- paywall --- */
  "Studio Typo Pro":"Studio Typo Pro","Early access":"Vroege toegang","Every template":"Elke template","Monthly":"Maandelijks","Yearly":"Jaarlijks","Lifetime":"Levenslang",
  "per month":"per maand","per year":"per jaar","/mo":"/mnd","pay once":"eenmalig betalen","cancel any time":"altijd opzegbaar","LAUNCH PRICE":"LANCERINGSPRIJS",
  "Start 7-day free trial":"Start 7 dagen gratis","7 days free":"7 dagen gratis","Restore Purchases":"Aankopen herstellen","Restoring…":"Herstellen…",
  "Privacy Policy":"Privacybeleid","Terms of Use":"Gebruiksvoorwaarden","unlocked":"ontgrendeld","new templates first":"nieuwe templates eerst","designs":"designs","and more":"en meer",
  "Welcome to Studio Typo Pro ✨":"Welkom bij Studio Typo Pro ✨","Purchases restored ✓ Pro is unlocked":"Aankopen hersteld ✓ Pro is ontgrendeld",
  "No previous purchases found on this Apple ID":"Geen eerdere aankopen gevonden op deze Apple ID","Could not restore purchases. Check your connection and try again":"Aankopen herstellen lukte niet. Controleer je verbinding en probeer opnieuw",
  "Purchases are not available right now. Please try again later.":"Aankopen zijn nu niet beschikbaar. Probeer het later opnieuw.","The purchase didn't go through. Please try again.":"De aankoop is niet gelukt. Probeer het opnieuw.",
  "Studio Typo Pro is available in the app for iPhone & iPad.":"Studio Typo Pro is beschikbaar in de app voor iPhone en iPad.",
  "Open the Studio Typo app to restore your purchase":"Open de Studio Typo-app om je aankoop te herstellen",
  /* --- onboarding, how-to, splashes --- */
  "Welcome":"Welkom","WELCOME":"WELKOM","Welcome to":"Welkom bij","HOW TO":"ZO WERKT HET","How to use":"Zo werkt het","How does it work?":"Hoe werkt het?","Quick tip":"Snelle tip",
  "How-to video":"Instructievideo","Watch the instruction video":"Bekijk de instructievideo","Full guide →":"Volledige uitleg →","MAKE IT YOURS":"MAAK HET VAN JOU","SAVE & SHARE":"BEWAAR & DEEL",
  "Pick & style your design":"Kies en style je design","Typography that makes your stories stand out.":"Typografie die je stories laat opvallen.",
  "Four quick steps to put your typography on top of any social Story.":"Vier snelle stappen om je typografie op eender welke story te zetten.",
  "Choose a design in the Library and make it yours in Edit: text, font, colours.":"Kies een design in de bibliotheek en maak het van jou bij Bewerk: tekst, lettertype, kleuren.",
  "Tap any text to write your own words. Change fonts, colours, size and position, and add little ornaments. Everything can be personalised.":"Tik op een tekst om je eigen woorden te schrijven. Pas lettertypes, kleuren, grootte en plaats aan en voeg kleine ornamenten toe. Alles is aan te passen.",
  "Over 180 ready-made templates for every mood and moment: coffee, travel, holidays, weekends and more.":"Meer dan 180 kant-en-klare templates voor elk moment: koffie, reizen, feestdagen, weekends en meer.",
  "In your favourite social app, start a Story and pick the photo you want to post.":"Start in je favoriete app een story en kies de foto die je wilt posten.",
  "Pinch to resize, twist to rotate, drag to move. Done!":"Knijp om de grootte aan te passen, draai om te roteren, sleep om te verplaatsen. Klaar!",
  "Not just a sticker: the Story Builder makes your whole Story. Your photos, type, stickers and effects in one design, ready to share.":"Niet zomaar een sticker: de Story Builder maakt je hele story. Je foto's, typografie, stickers en effecten in één design, klaar om te delen.",
  "Add your photos, make the text yours and share":"Voeg je foto's toe, maak de tekst van jou en deel","NEW IN 2.0 · STORY BUILDER":"NIEUW IN 2.0 · STORY BUILDER",
  "Open Story Builder":"Open de Story Builder","Start a new story":"Begin een nieuwe story","Show Story layout":"Toon storylayout","Show New Year templates":"Toon nieuwjaarstemplates",
  "Posters, glitter and a countdown to midnight. Pick a New Year template, add your party photos and share it before the clock strikes twelve.":"Posters, glitter en aftellen naar middernacht. Kies een nieuwjaarstemplate, voeg je feestfoto's toe en deel hem voor de klok twaalf slaat.",
  "Tap a tool below to start editing.":"Tik hieronder op een tool om te beginnen.","You'll find it at the top of the app":"Je vindt het bovenaan in de app",
  "NEW · ADVENT CALENDAR":"NIEUW · ADVENTSKALENDER","Turn on notifications for Studio Typo in Settings to get the reminder":"Zet meldingen voor Studio Typo aan in Instellingen om de herinnering te krijgen",
  "Get the app – free on the App Store":"Download de app – gratis in de App Store","Tap":"Tik op","Tap the":"Tik op de","You can also tap":"Je kunt ook tikken op","at the top":"bovenaan","icon":"icoon",
  "Make a":"Maak een","Ready for":"Klaar voor","Switch to":"Wissel naar","Typography for":"Typografie voor","Use it twice":"Gebruik het twee keer","complete":"volledig","your":"je","sticker":"sticker",
  "to your Story":"op je story","Saved to":"Bewaard in","Tap the sticker icon":"Tik op het stickericoon",
  "and pick the photo you want to post.":"en kies de foto die je wilt posten.","and select your PNG. Pinch to resize, drag to place, and share!":"en kies je PNG. Knijp om de grootte aan te passen, sleep om te plaatsen en deel!",
  "and select your PNG: it's the newest one in your Photos.":"en kies je PNG: het is de nieuwste in je Foto's.","In your social app, start a new":"Start in je app een nieuwe",
  "when the app offers to paste it.":"wanneer de app voorstelt om hem te plakken.","in step 2, then open your Story and tap":"in stap 2, open dan je story en tik op",
  /* --- more (harvested from every screen) --- */
  "+ City":"+ Stad","+ Date":"+ Datum","+ Day":"+ Dag","+ Temp":"+ Temp","+ Time":"+ Uur","+ Weather":"+ Weer",
  ", choose":", kies",", then choose":", kies dan",". The PNG is transparent: only the letters, no background.":". De PNG is transparant: alleen de letters, geen achtergrond.",
  "A new Christmas sticker unwraps every day until Christmas Eve. Free for everyone. Here's how to put it on your Story.":"Elke dag tot kerstavond pak je een nieuwe kerststicker uit. Gratis voor iedereen. Zo zet je hem op je story.",
  "Add stickers and photos":"Voeg stickers en foto's toe","Add text in any Studio Typo style, then change font and colour.":"Voeg tekst toe in een Studio Typo-stijl en pas daarna lettertype en kleur aan.",
  "Add the PNG as a photo sticker":"Voeg de PNG toe als fotosticker","Advent":"Advent","Arc":"Boog","Backdrop, effects and layers":"Achtergrond, effecten en lagen",
  "Breakfast":"Ontbijt","Camera":"Camera","Coffee":"Koffie","Cosy":"Gezellig","Girly":"Girly","Holidays":"Feestdagen","Movie Night":"Filmavond","Morning":"Ochtend","Evening":"Avond",
  "Socials":"Socials","Sunday":"Zondag","Travel":"Reizen","Trending":"Trending","Vintage":"Vintage","Weekend":"Weekend","Viral":"Viraal","Widgets":"Widgets","Quotes & Notes":"Quotes en notities",
  "Bold & playful":"Vet en speels","Bubble & groovy":"Bubbel en groovy","Handwritten":"Handgeschreven","Typewriter":"Typemachine","Sans":"Schreefloos","Serif":"Schreef","Script":"Schrijfletter","Condensed":"Smal","Caps":"Hoofdletters",
  "Bring to front":"Naar voorgrond","Send to back":"Naar achtergrond","Forward":"Naar voren","Keep":"Behouden","Level":"Recht","Left/right":"Links/rechts","Up/down":"Boven/onder","Centre":"Midden",
  "Outline":"Omlijning","Glow":"Gloed","Knock-out":"Uitsparing","Rotate":"Draai","Size":"Grootte","Spacing":"Spatiëring","Texture":"Textuur","Favourite":"Favoriet",
  "GET PRO":"NEEM PRO","Get Studio Typo Pro":"Neem Studio Typo Pro","Open today's gift":"Open het cadeau van vandaag",
  "Pick a ready-made story and swap in your own photos.":"Kies een kant-en-klare story en zet je eigen foto's erin.","Pick a template:":"Kies een template:",
  "Pro is sold in the Studio Typo app for iPhone & iPad. Download it for free, then start your 7-day free trial in the app.":"Pro koop je in de Studio Typo-app voor iPhone en iPad. Download hem gratis en start daarna je gratis proefperiode van 7 dagen in de app.",
  "Save and share":"Bewaar en deel","Save the finished story to Photos, ready for your Story.":"Bewaar de afgewerkte story in Foto's, klaar voor je story.","Save to my designs":"Bewaar bij mijn designs",
  "Start from a template":"Begin met een template","Story editor":"Story-editor","Tap Stickers to add one. Drag, pinch and twist to place anything.":"Tik op Stickers om er een toe te voegen. Sleep, knijp en draai om alles te plaatsen.",
  "Change the background, add a film look, and reorder everything.":"Pas de achtergrond aan, geef het een filmlook en zet alles in de juiste volgorde.",
  "From Studio":"Uit de studio","This design is part of Studio Typo Pro":"Dit design hoort bij Studio Typo Pro","Write your own words":"Schrijf je eigen woorden",
  "at the top for lettering only.":"bovenaan voor alleen de letters.","is":"is","🔔 Remind me every morning at 8:00":"🔔 Herinner me elke ochtend om 8:00","▶ Video":"▶ Video",
  "Made with":"Gemaakt met","Free videos carry a small “Made with Studio Typo” badge. Pro saves them without it.":"Gratis video's krijgen een kleine badge “Gemaakt met Studio Typo”. Met Pro bewaar je ze zonder.",
  "HOW IT WORKS":"ZO WERKT HET","starts here":"begint hier","1 · pick a template":"1 · kies een template","2 · tap + for photos":"2 · tik op + voor foto's","3 · TEXT & STICKERS":"3 · TEKST & STICKERS",
  "4 · Filters & effects":"4 · Filters & effecten","5 · save to your Story":"5 · bewaar voor je story","THEN SHARE IT":"EN DEEL HEM",
  "Your photos":"Je foto's","Add your photos":"Voeg je foto's toe","Your video":"Je video","Choose your photos":"Kies je foto's","Tap ▶ to watch":"Tik op ▶ om te bekijken","Save it as a video":"Bewaar hem als video","This is a video template · tap Video to add your photos":"Dit is een videotemplate · tik op Video om je foto's toe te voegen","Add “Made with Studio Typo” to the video":"Zet “Gemaakt met Studio Typo” op de video","Pick 1 photo · the template does the rest":"Kies 1 foto · de template doet de rest","NEW IN 2.1":"NIEUW IN 2.1","What's New in":"Nieuw in","Stories that move":"Stories die bewegen",
  "Film roll and Photo reel turn 4 to 14 of your photos into a short video. Pick your photos, the template does the rest.":"Film roll en Photo reel maken van 4 tot 14 van je foto's een korte video. Kies je foto's, de template doet de rest.",
  "New templates with location bubbles, chats and postcards to share your favourite spots.":"Nieuwe templates met locatiebubbels, chats en postkaarten om je favoriete plekjes te delen.",
  "Valentine's templates":"Valentijnstemplates","Eight new templates for your Valentine's Story, with two that move: a heart that bursts open and a photo booth behind a red curtain. They show from 10 January until Valentine's Day.":"Acht nieuwe templates voor je Valentijnsstory, waarvan twee bewegen: een hart dat openbarst en een fotohokje achter een rood gordijn. Ze staan klaar van 10 januari tot Valentijn.",
  "Now in Dutch":"Nu ook in het Nederlands","Studio Typo follows the language of your iPhone.":"Studio Typo volgt de taal van je iPhone.",
  "A new tool bar":"Een nieuwe werkbalk","The Story Builder tools now sit in a Liquid Glass bar at the bottom.":"De tools van de Story Builder staan nu onderaan in een balk van Liquid Glass.",
"Choose at least 4 photos":"Kies minstens 4 foto's","Choose photos":"Kies foto's","Tap a photo to change only that one. Tap a title on your story to change the words.":"Tik op een foto om alleen die te wisselen. Tik op een titel in je story om de woorden aan te passen.",
  "Photos":"Foto's",
  "Slow":"Traag","Watch":"Bekijk","Next":"Volgende","Back":"Terug","Settings":"Instellingen","Language":"Taal"
  };
  /* sentences with a number or a name in them */
  const RX=[
    [/^(\d+) days free$/,(m,n)=>`${n} dagen gratis`],[/^SAVE (\d+)%$/,(m,n)=>`BESPAAR ${n}%`],[/^(\d+)\+ designs$/,(m,n)=>`${n}+ designs`],
    [/^🎁 This one opens on (\d+) December$/,(m,n)=>`🎁 Deze gaat open op ${n} december`],[/^Free: (\d+) designs, the full editor, Build your own and (\d+) Story templates\. Pro: everything\.$/,(m,a,b)=>`Gratis: ${a} designs, de volledige editor, Maak je eigen en ${b} storytemplates. Pro: alles.`],
    [/^(\d+) days of$/,(m,n)=>`${n} dagen`],
    [/^Pick (\d+) photos · the template does the rest$/,(m,n)=>`Kies ${n} foto's · de template doet de rest`],[/^Pick (\d+) to (\d+) photos · the template does the rest$/,(m,a,b)=>`Kies ${a} tot ${b} foto's · de template doet de rest`],[/^Photo (\d+)$/,(m,n)=>`Foto ${n}`],
    [/^Add your photos · (\d+) to go$/,(m,n)=>`Voeg je foto's toe · nog ${n}`],[/^Day (\d+) of (\d+) is ready$/,(m,a,b)=>`Dag ${a} van ${b} staat klaar`]
  ];
  function tr(s){if(LANG!=="nl"||s==null)return s;const t=String(s),k=t.trim();if(!k)return t;let v=NL[k];
    if(v==null){for(const [r,f] of RX){const m=k.match(r);if(m){v=f(...m);break}}}
    if(v==null){if(window.__I18N_MISS)window.__I18N_MISS.add(k);return t}return k===t?v:t.replace(k,v)}
  window.tr=tr;
  const INV={};for(const k in NL)INV[NL[k]]=k;window.trEn=s=>INV[String(s).trim()]||s;
  if(LANG!=="nl")return;
  const SKIP=new Set(["SCRIPT","STYLE","CANVAS","TEXTAREA","INPUT","SVG","PATH"]);
  function doNode(n){if(n.nodeType===3){const p=n.parentNode;if(!p||SKIP.has(p.nodeName)||(p.closest&&p.closest("[data-notr],[contenteditable]")))return;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
    if(n.nodeType!==1||SKIP.has(n.nodeName)||n.hasAttribute("data-notr"))return;
    for(const a of["aria-label","placeholder","title"]){const o=n.getAttribute(a);if(o){const v=tr(o);if(v!==o)n.setAttribute(a,v)}}
    for(const c of n.childNodes)doNode(c)}
  const run=()=>{doNode(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")doNode(m.target);else if(m.type==="attributes")doNode(m.target);else m.addedNodes.forEach(doNode)}})
    .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["aria-label","placeholder","title"]})};
  if(document.body)run();else document.addEventListener("DOMContentLoaded",run);
})();
