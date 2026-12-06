"""Builds the two FHR package pages (fhr-h and fhr-s) from one source.
Run: python3 tools/build_fhr.py  (from the repo root)."""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
base = (ROOT / 'packages' / 'index.html').read_text()
CSS = base[base.index('<style>') + 7:base.index('</style>')]
IMG = '../fhr-h/img/'

def ul(items):
    return '<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

def chap(title, sub, cnt, body, num=''):
    n = f'<span class="cn">{num}</span>' if num else ''
    c = f'<em class="cnt">{cnt}</em>' if cnt else ''
    return (f'<details class="chap"><summary>{n}<span class="ct"><b>{title}</b><small>{sub}</small>{c}</span>'
            f'<span class="pl">+</span></summary><div class="cb">{body}</div></details>')

def cards(items, slide):
    out = '<div class="cards">'
    for i, (name, detail, price) in enumerate(items):
        out += (f'<div class="card"><div class="ph" style="background-image:url({IMG}{slide}_{i}.jpg)"></div>'
                f'<b>{name}</b><span>{detail}</span><em>{price}</em></div>')
    return out + '</div>'

def note(t):
    return f'<p class="note">{t}</p>'

FLOWS = {
    'h': [('Day one', [('Lunch', 'Welcome &amp; Mehndi'), ('Evening', 'Sangeet dinner, followed by the after party')]),
          ('Day two', [('Morning', 'Haldi'), ('Evening', 'Pheras &amp; reception')])],
    's': [('Day one', [('Lunch', 'Welcome, Haldi &amp; Mehndi'), ('Evening', 'Sangeet dinner, followed by the after party')]),
          ('Day two', [('Morning', 'Anand Karaj'), ('Evening', 'Reception')])],
}
DECOR = {
    'h': [('Mehndi', 'A bohemian, ethnic setting for a relaxed, colourful afternoon.'),
          ('Sangeet dinner', 'Curated mood boards guide every choice, from the colour palette to the textiles.'),
          ('Haldi', 'Vibrant, joyful décor with its own identity.'),
          ('Pheras &amp; reception', 'A sacred mandap, a grand reception stage, a sweetheart table, a full venue transformation and a show-stopping arrival.')],
    's': [('Haldi &amp; Mehndi', 'Vibrant, joyful décor with a bohemian, ethnic touch.'),
          ('Sangeet dinner', 'Curated mood boards guide every choice, from the colour palette to the textiles.'),
          ('Anand Karaj', 'Sacred ceremony design: palki, floral canopy, aisle décor and a carefully considered layout.'),
          ('Reception', 'A grand reception stage, a sweetheart table, a full venue transformation and a show-stopping arrival.')],
}
DJ = {
    'h': [('Day one · Mehndi lunch', 'Day setup: 2 monitors · 1 bass · 1 microphone'),
          ('Day one · Sangeet &amp; after party', 'Evening setup: 2 top speakers · 2 monitors · 1 bass · 1 microphone · 4 sharpy lights · 6 parcan lights · 12×16 ft wooden dance floor'),
          ('Day two · Haldi', 'Day setup: 2 monitors · 1 bass · 1 microphone · 12×16 ft dance floor with flex'),
          ('Day two · Pheras &amp; reception', 'Evening setup: 2 top speakers · 2 monitors · 1 bass · 1 microphone · 4 sharpy lights · 6 parcan lights')],
    's': [('Day one · Haldi &amp; Mehndi lunch', 'Day setup: 2 monitors · 1 bass · 1 microphone · 12×16 ft dance floor with flex'),
          ('Day one · Sangeet &amp; after party', 'Evening setup: 2 top speakers · 2 monitors · 1 bass · 1 microphone · 4 sharpy lights · 6 parcan lights · 12×16 ft wooden dance floor'),
          ('Day two · Anand Karaj', 'Tech rider for the Raagis: 2 monitors · 1 bass · 3 microphones'),
          ('Day two · Reception', 'Evening setup: 2 top speakers · 2 monitors · 1 bass · 1 microphone · 4 sharpy lights · 6 parcan lights')],
}

TRAVEL = 'Travel to Kasauli is charged extra.'
HERO = {'h': 'hero.jpg', 's': 'hero_s.jpg'}
HEROPOS = {'h': 'center 40%', 's': 'center 35%'}
SHARE = {'h': 'share_h.jpg', 's': 'share_s.jpg'}

def page(v):
    flow = ''.join(
        f'<div class="day"><span class="dl">{d}</span>' +
        ''.join(f'<div class="ev"><i>{t}</i><b>{e}</b></div>' for t, e in evs) + '</div>'
        for d, evs in FLOWS[v])

    planning = (
        '<div class="price"><b>₹3,25,000</b><span>Planning fee · team of 10</span></div>'
        '<div class="grp inc"><h4>Planning &amp; design</h4>' + ul([
            'Comprehensive event planning: one master plan for all your celebrations',
            'Budget management: transparent handling of every budget line, for maximum value',
            'Vendor curation: the finest, most experienced vendors, aligned with your theme',
            'Event coordination: every part of planning and execution, handled with care',
            'Collaborative styling: we work closely with you on themes, décor, menus and entertainment',
            'Design &amp; stationery: itinerary cards, key jackets and luggage tags <span>(printing on actuals)</span>',
            'Welcome hampers: bespoke hampers tailored to your preferences <span>(products on actuals)</span>']) +
        '</div><div class="grp inc"><h4>Coordination &amp; guests</h4>' + ul([
            'Guest assistance &amp; transport: a smooth check-in and coordinated group transport',
            'Dedicated event adviser: a trusted adviser by your side throughout the planning',
            'On-site management: an experienced team ensuring flawless execution behind the scenes',
            'RSVP &amp; guest communication: every guest question and RSVP handled for you',
            'Signature moments: grand entrances, fireworks, petal showers, dry ice and more <span>(products on actuals)</span>',
            'Social media coordination: key moments captured beautifully <span>(The Select may feature content for promotion)</span>']) +
        '</div>' + note('Our team: 1 room at Forest Hill Resort and 3 rooms at a nearby hotel, with all meals at the venue · 4 shadows and 6 operations staff.'))

    decor = (
        '<div class="price"><b>Approx. ₹10,00,000</b><span>Design specific</span></div>'
        '<p class="body">We get to the heart of who you are and turn it into an experience true to you. We develop a concept grounded in your values, then build a blueprint for everything, from space design and lighting to florals, textiles and centrepieces.</p>'
        '<div class="tiles">' + ''.join(f'<div class="tile"><b>{t}</b><span>{d}</span></div>' for t, d in DECOR[v]) + '</div>'
        + note('Each design is custom tailored, so your celebration is as unique as you are.'))

    dj = (
        '<div class="price"><b>₹1,75,000</b><span>Two-day package · Pioneer XZ console</span></div>'
        '<div class="tiles">' + ''.join(f'<div class="tile"><b>{t}</b><span>{d}</span></div>' for t, d in DJ[v]) + '</div>'
        '<div class="grp inc"><h4>Also included</h4>' + ul(['One after party, after the Sangeet', 'Dance floor (12×16 ft) for the Sangeet and the Haldi']) + '</div>'
        '<div class="grp ext"><h4>Optional</h4>' + ul([
            'Second after party: ₹25,000', 'DJ for the baraat: ₹30,000 per event', 'LED wall: ₹20,000 per event',
            'Live band tech riders: as per the band’s specifications']) + '</div>')

    sfx = cards([
        ('Cold pyros', '10 shots', '₹8,000'), ('Dry ice', '10 units', '₹8,000'),
        ('Colour bombs', '10 handheld smoke bombs', '₹7,500'), ('Flower shower', '2 units with petals', '₹16,000'),
        ('Colour sky shots', 'Premium · minimum 5 colours', '₹60,000'),
        ('Fireworks', 'Multi-colour fire shots', '60 sec ₹21,000 · 90 sec ₹31,000'),
        ('Victoria carriage', 'Including décor', 'Victoria ₹30,000 · Buggy ₹10,000'),
        ('Bubbles', 'Automated bubble machine', '₹15,000'), ('Vintage car', 'Pearl white or cherry red', '₹40,000')], 's05') \
        + note('Hotel approval required for fireworks · a designated area is needed for other effects · ' + TRAVEL)

    ent = cards([
        ('Female dhol players', 'Minimum 4 players · 4 hours', '₹10,000 per player'),
        ('Celebrity dhol players', 'Minimum 4 players · 4 hours', '₹5,000 per player'),
        ('Traditional dhol players', '1–2 players · 8 hours', '₹2,500 per player'),
        ('Malwai Gidda group', '6 artists with sound · 2–3 hours', '₹40,000'),
        ('Punjabi folk singers', 'Group of 4–5 · 2–3 hours', '₹40,000'),
        ('Safa tying', 'Including fabric ₹300 onwards · tying only ₹100', 'Per turban'),
        ('Baraat band', '11 pieces with horse', '₹35,000'),
        ('Interactive painting', 'Live painting activity for guests', '₹12,000'),
        ('Live event painting', '2–3 hour session · single frame', '₹45,000 onwards')], 's06') + note(TRAVEL)

    counters = cards([
        ('Anil Chat, Ambala', 'Minimum 4 stalls', '₹15,000 per stall'), ('Chandigarh chaat', 'Minimum 4 stalls', '₹14,000 per stall'),
        ('Sagar Ratna South Indian', 'Selection of 7 dishes', '₹50,000'), ('Wadera Fruits', 'Selection of 12 fruits', 'On request'),
        ('Fruits by Samual', 'Selection of 12 fruits', 'On request'), ('Shahtoot', 'Priced by set-up and serving style', 'On request'),
        ('Fun food', 'Popcorn, gola, cotton candy, sugarcane', '₹12,000 – ₹15,000 per stall'),
        ('Tea stall', '12 hours', '₹15,000'), ('Gourmet culinary', 'Pan-Asian, Mediterranean, Arabic', 'On request')], 's07') \
        + note('All prices for 150 guests · transport charged extra')

    incl = ul(['1 welcome card', '2 soft drinks · 2 fruit juices', '3 kinds of biscuits', '2 kinds of chocolates', '1 Polo mint · 1 chips · 1 nachos'])
    hampers = ('<div class="cards two">'
               f'<div class="card"><div class="ph" style="background-image:url({IMG}s08_0.jpg)"></div><b>Paper bag hamper</b><em>₹550 per guest</em></div>'
               f'<div class="card"><div class="ph" style="background-image:url({IMG}s08_1.jpg)"></div><b>Jute bag hamper</b><em>₹650 per guest</em></div></div>'
               '<div class="grp inc"><h4>Each hamper includes</h4>' + incl + '</div>'
               '<div class="grp ext"><h4>Upgrades</h4><p class="body">Cold coffee · coconut water · cup noodles · nuts · assorted chocolates · cheese &amp; salsa · piccolo champagne · stuffed olives · cappuccino mix · wet wipes · air freshener</p></div>'
               + note('All hampers curated on request · upgrades priced on actuals · customisation available'))

    bar = (f'<div class="barimg" style="background-image:url({IMG}s09_0.jpg)"></div>'
           '<div class="sched"><b>₹90,000</b><span>Single event</span><b>₹1,25,000</b><span>Two events, same day</span>'
           '<b>₹1,75,000</b><span>Three events over 2 days</span><b>₹2,10,000</b><span>Four events over 2 days</span></div>'
           '<div class="grp inc"><h4>Bar set-up</h4>' + ul(['Theme-based bar', '3 male bartenders · 1 bar manager', 'Professional bar wear and bar props', 'Ice crusher machine · team uniforms', 'Bar mats · bar lamps · shots bar props']) + '</div>'
           '<div class="grp inc"><h4>Cocktail ingredients</h4>' + ul(['Botanicals: rosemary, thyme, basil, lemongrass, elderflower', 'Fresh imported berries, fruits and herbs', 'Dehydrated fruits · spices', 'Homemade and imported bitters', 'Imported syrups and purées · homemade syrups', 'Dry material · fancy shots']) + '</div>'
           '<div class="grp inc"><h4>Bar specialities</h4>' + ul(['Molecular bar · cocktail house · sangrias', 'Fresh fruit cocktails and mocktails', 'Test tube shots · injection shots', 'Paan gulkand · vodka · fusion shots', 'Customised LED menu, coasters and stirrers', 'Bar garnish · Monin syrups · dry ice']) + '</div>'
           '<div class="grp ext"><h4>Add-on</h4>' + ul(['Fresh coconut counter: ₹25,000 per event <span>(including travel, accommodation and meals)</span>']) + '</div>'
           + note('Red Bull, tonic water and ginger ale charged on actuals'))

    roman = ['I', 'II', 'III']
    html = f'''<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>The FHR Package · Forest Hill Resort, Kasauli · The Select™</title>
<meta name="description" content="A two-day celebration at Forest Hill Resort, Kasauli, planned and looked after by The Select.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Select™ · Destination Weddings">
<meta property="og:title" content="The FHR Package · Forest Hill Resort, Kasauli">
<meta property="og:description" content="A two-day celebration in the hills, planned and looked after by one dedicated team.">
<meta property="og:url" content="https://invite.selectindia.co/fhr-{v}/">
<meta property="og:image" content="https://invite.selectindia.co/fhr-h/img/{SHARE[v]}">
<meta property="og:image:secure_url" content="https://invite.selectindia.co/fhr-h/img/{SHARE[v]}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="theme-color" content="#F8F5F0">
<style>{CSS}
.herophoto{{margin:28px 24px 0;aspect-ratio:3/2;border-radius:6px;background:url({IMG}{HERO[v]}) {HEROPOS[v]}/cover}}
.days{{margin:16px 24px 0;display:grid;gap:12px}}
.day{{background:#fff;border:1px solid var(--line);border-radius:6px;padding:18px 20px}}
.dl{{display:block;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--gold-d);margin-bottom:6px}}
.ev{{display:flex;gap:14px;padding:8px 0;border-bottom:1px dashed #ece3d4;align-items:baseline}}
.ev:last-child{{border-bottom:0}}
.ev i{{font-style:normal;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--soft);width:70px;flex:0 0 70px}}
.ev b{{font-family:Cor;font-weight:500;font-size:21px;line-height:1.2}}
.price{{display:flex;align-items:baseline;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:16px 0 6px;flex-wrap:wrap}}
.price b{{font-family:Cor;font-weight:500;font-size:30px;color:var(--ink)}}
.price span{{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:var(--gold-d)}}
.body{{font-size:14.5px;color:var(--soft);margin-top:8px}}
.note{{font-size:13px;color:var(--soft);font-style:italic;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}}
.tiles{{display:grid;gap:10px;margin-top:12px}}
.tile{{background:var(--ivory);border-left:2px solid var(--gold);padding:12px 14px;border-radius:2px}}
.tile b{{display:block;font-family:Cor;font-weight:500;font-size:20px}}
.tile span{{display:block;font-size:13.5px;color:var(--soft);margin-top:3px}}
.cards{{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}}
.card{{background:var(--ivory);border-radius:4px;overflow:hidden;padding-bottom:10px}}
.card .ph{{aspect-ratio:4/3;background-size:cover;background-position:center;margin-bottom:8px}}
.card b{{display:block;font-family:Cor;font-weight:500;font-size:18px;line-height:1.15;padding:0 10px}}
.card span{{display:block;font-size:12px;color:var(--soft);padding:2px 10px 0;line-height:1.4}}
.card em{{display:block;font-style:normal;font-size:13px;font-weight:500;color:var(--gold-d);padding:6px 10px 0}}
.barimg{{aspect-ratio:3/4;max-width:260px;margin:16px auto 4px;background-size:cover;background-position:center;border-radius:4px}}
.cb .sched{{margin-top:14px}}
.top .eyebrow{{display:block}}
</style></head>
<body><div class="wrap">
<header class="top">
  <span class="toplogo"><img class="logo" src="../explore/img/logo-dark.png" alt="The Select – Destination Weddings"><sup class="tm">™</sup></span>
  <span class="eyebrow">Forest Hill Resort · Kasauli</span>
  <h1>The FHR <em>Package</em></h1>
  <p>A two-day celebration in the hills, planned and looked after by one dedicated team.</p>
</header>
<div class="herophoto"></div>

<section class="sec"><span class="eyebrow">Your celebration</span><h2>Two days, four events</h2></section>
<div class="days">{flow}</div>

<section class="sec"><span class="eyebrow">The package</span><h2>Planning, décor &amp; sound</h2><p class="lead">Tap a chapter to see it in full.</p></section>
<div class="chaps">
{chap('Wedding planning', 'Planning fee ₹3,25,000 · team of 10', '', planning, 'I')}
{chap('Décor', 'Approx. ₹10,00,000 · design specific', '', decor, 'II')}
{chap('DJ, light &amp; sound', '₹1,75,000 for both days', '', dj, 'III')}
</div>

<section class="sec"><span class="eyebrow">Tailored to you</span><h2>Make it your own</h2><p class="lead">Optional extras, each priced separately.</p></section>
<div class="chaps">
{chap('Special effects', 'Leave a sparkle wherever you go', '9 options', sfx)}
{chap('Entertainment', 'Performances &amp; experiences', '9 options', ent)}
{chap('Speciality counters', 'Where every bite tells a story', '9 options', counters)}
{chap('Welcome hampers', 'Curated with love · from ₹550 per guest', '2 options', hampers)}
{chap('Signature molecular bar', 'From ₹90,000', '4 packages', bar)}
</div>

<nav class="links cta">
  <a class="btn primary" href="https://wa.me/919888292868?text=Hello%20The%20Select%2C%20we%20would%20love%20to%20book%20a%20discovery%20call%20about%20the%20FHR%20package." target="_blank" rel="noopener">
    <i><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.2 1.8.8-.4 1.6c-3.6.4-7.6-3.6-7.2-7.2l1.6-.4.8 1.8z"/></svg></i>
    <div><b>Book a discovery call</b><span>Chat with us on WhatsApp</span></div><em class="arr">&rsaquo;</em></a>
  <a class="btn" href="../explore/">
    <i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/></svg></i>
    <div><b>Discover The Select</b><span>Our story, profile and weddings</span></div><em class="arr">&rsaquo;</em></a>
</nav>

<footer>
  <div class="n"><img src="../explore/img/logo-dark.png" alt="The Select – Destination Weddings" class="logo"><sup class="tm">™</sup></div>
  <p>Best Wedding Planner, five years in a row<br>Michael G. Singh &amp; Shikha Sharma<br>+91 98882 92868 · +91 98882 78120<br>weddings@selectindia.co</p>
</footer>
</div></body></html>'''
    (ROOT / f'fhr-{v}' / 'index.html').write_text(html)

for v in ('h', 's'):
    page(v)
print('built fhr-h and fhr-s')
