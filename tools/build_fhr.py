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

import json as _json
CATALOG = {}

def ctl(cfg):
    """A cart control; cfg: id, name, price (int or None), unit, min, opts=[(label, price)]."""
    CATALOG[cfg['id']] = cfg
    return f'<div class="ctl" data-id="{cfg["id"]}"></div>'

REC = {}
def cards(items, slide, tall=False):
    REC[slide] = [(it[0], it[1], it[2], f'fhr-h/img/{slide}_{i}.jpg') for i, it in enumerate(items)]
    out = '<div class="cards tall">' if tall else '<div class="cards">'
    for i, it in enumerate(items):
        name, detail, price = it[:3]
        c = ctl(it[3]) if len(it) > 3 else ''
        out += (f'<div class="card"><div class="ph" style="background-image:url({IMG}{slide}_{i}.jpg)"></div>'
                f'<b>{name}</b><span>{detail}</span><em>{price}</em>{c}</div>')
    return out + '</div>'

def addrow(label, cfg):
    return f'<div class="addrow"><span>{label}</span>{ctl(cfg)}</div>'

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
SHARE = {'h': 'share_h2.jpg', 's': 'share_s2.jpg'}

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
        '</div>' + note('Our team: 1 room at the wedding resort and 3 rooms at a nearby hotel, with all meals at the venue · 4 shadows and 6 operations staff.'))

    decor = (
        '<div class="price"><b>From ₹9,00,000</b><span>Design specific</span></div>'
        + note('An indicative price to help you plan. We’ll design your décor together, and the final quote will follow the concepts you select.') +
        '<p class="body">We get to the heart of who you are and turn it into an experience true to you. We develop a concept grounded in your values, then build a blueprint for everything, from space design and lighting to florals, textiles and centrepieces.</p>'
        '<div class="tiles">' + ''.join(f'<div class="tile"><b>{t}</b><span>{d}</span></div>' for t, d in DECOR[v]) + '</div>'
        + note('Each design is custom tailored, so your celebration is as unique as you are.'))

    dj = (
        '<div class="price"><b>₹1,75,000</b><span>Two-day package · Pioneer XZ console</span></div>'
        '<div class="tiles">' + ''.join(f'<div class="tile"><b>{t}</b><span>{d}</span></div>' for t, d in DJ[v]) + '</div>'
        '<div class="grp inc"><h4>Also included</h4>' + ul(['One after party, after the Sangeet', 'Dance floor (12×16 ft) for the Sangeet and the Haldi']) + '</div>'
        '<div class="grp ext"><h4>Optional</h4>'
        + addrow('Second after party <em>₹25,000</em>', dict(id='ap2', name='Second after party', price=25000, unit='party', max=1))
        + addrow('DJ for the baraat <em>₹30,000 per event</em>', dict(id='djbaraat', name='DJ for the baraat', price=30000, unit='event'))
        + addrow('LED wall <em>₹20,000 per event</em>', dict(id='led', name='LED wall', price=20000, unit='event'))
        + addrow('Live band tech rider <em>as per the band’s specifications</em>', dict(id='bandrider', name='Live band tech rider', price=None, unit='band'))
        + '</div>')

    sfx = cards([
        ('Pyros', '10 cold pyro shots', '₹8,000', dict(id='pyro', name='Pyros (10 shots)', price=8000, unit='set')), ('Dry ice', '10 units', '₹8,000', dict(id='dryice', name='Dry ice (10 units)', price=8000, unit='set')),
        ('Coloured smoke', '10 smoke bombs', '₹7,500', dict(id='cbomb', name='Coloured smoke (10)', price=7500, unit='set')), ('Flower shower', '2 units', '₹16,000', dict(id='flower', name='Flower shower (2 units)', price=16000, unit='set')),
        ('Coloured sky shots', 'One show', '₹60,000', dict(id='sky', name='Coloured sky shots', price=60000, unit='show')),
        ('Electric fireworks', '60 or 90 seconds', '60 sec ₹21,000 · 90 sec ₹31,000', dict(id='fire', name='Electric fireworks', unit='show', opts=[['60 seconds',21000],['90 seconds',31000]])),
        ('Confetti guns', 'Per gun', '₹6,000', dict(id='confetti', name='Confetti guns', price=6000, unit='gun')),
        ('Victoria carriage', 'Including décor', '₹30,000', dict(id='carriage', name='Victoria carriage', price=30000, unit='booking')),
        ('Transparent bubble effect', 'Per event', '₹15,000', dict(id='bubbles', name='Transparent bubble effect', price=15000, unit='event')), ('Vintage car', 'Pearl white or cherry red', '₹40,000', dict(id='vcar', name='Vintage car', price=40000, unit='booking'))], 'fx', tall=True) \
        + note('A travel charge of ₹4,000 is added once for special effects · hotel approval required for fireworks · a designated area is needed for other effects')

    ent = cards([
        ('Female dhol players', 'Minimum 4 players · 4 hours', '₹10,000 per player', dict(id='fdhol', name='Female dhol players', price=10000, unit='player', min=4)),
        ('Celebrity dhol players', 'Minimum 4 players · 4 hours', '₹5,000 per player', dict(id='cdhol', name='Celebrity dhol players', price=5000, unit='player', min=4)),
        ('Traditional dhol players', '1–2 players · 8 hours', '₹2,500 per player', dict(id='tdhol', name='Traditional dhol players', price=2500, unit='player', min=1)),
        ('Malwai Gidda group', '6 artists with sound · 2–3 hours', '₹40,000', dict(id='gidda', name='Malwai Gidda group', price=40000, unit='performance')),
        ('Punjabi folk singers', 'Group of 4–5 · 2–3 hours', '₹40,000', dict(id='folk', name='Punjabi folk singers', price=40000, unit='performance')),
        ('Safa tying', 'With fabric from ₹300 · tying only ₹100 · groom’s safa ₹2,100 and team travel ₹4,000 added', 'Per turban', dict(id='safa', name='Safa tying', unit='turban', min=1, opts=[['Single colour',300],['Single colour, golden border',350],['Printed',400],['Printed, golden border',450],['Tying only (own fabric)',100]])),
        ('Baraat band', '11 pieces with horse', '₹35,000', dict(id='band', name='Baraat band with horse', price=35000, unit='booking')),
        ('Interactive painting', 'Live painting activity for guests', '₹12,000', dict(id='ipaint', name='Interactive painting', price=12000, unit='session')),
        ('Live event painting', '2–3 hour session · single frame', '₹45,000 onwards', dict(id='lpaint', name='Live event painting (from)', price=45000, unit='frame'))], 's06') + note(TRAVEL)

    counters = cards([
        ('Anil Chat, Ambala', 'Minimum 4 counters · transport ₹15,000 per day', '₹18,000 per counter', dict(id='anil', name='Anil Chat, Ambala', price=18000, unit='counter', min=4)), ('Chandigarh chaat', 'Minimum 4 counters · transport ₹10,000 per day', '₹15,000 per counter', dict(id='chdchaat', name='Chandigarh chaat', price=15000, unit='counter', min=4)),
        ('Sagar Ratna South Indian', 'Selection of 7 dishes', '₹50,000', dict(id='sagar', name='Sagar Ratna South Indian', price=50000, unit='counter')), ('Wadera Fruits', 'Selection of 12 fruits', 'On request', dict(id='wadera', name='Wadera Fruits', price=None, unit='counter')),
        ('Fruits by Samual', 'Selection of 12 fruits', 'On request', dict(id='samual', name='Fruits by Samual', price=None, unit='counter')), ('Shahtoot', 'Priced by set-up and serving style', 'On request', dict(id='shahtoot', name='Shahtoot', price=None, unit='counter')),
        ('Fun food', 'Popcorn, gola, cotton candy, sugarcane', '₹12,000 – ₹15,000 per stall', dict(id='fun', name='Fun food stall (from)', price=12000, unit='stall')),
        ('Tea stall', '12 hours', '₹15,000', dict(id='tea', name='Tea stall (12 hours)', price=15000, unit='stall')), ('Gourmet culinary', 'Pan-Asian, Mediterranean, Arabic', 'On request', dict(id='gourmet', name='Gourmet culinary counter', price=None, unit='counter'))], 's07') \
        + note('All prices for 150 guests · transport of ₹10,000 is added for each priced counter you choose')

    incl = ul(['1 welcome card', '2 soft drinks · 2 fruit juices', '3 kinds of biscuits', '2 kinds of chocolates', '1 Polo mint · 1 chips · 1 nachos'])
    hampers = ('<div class="cards two">'
               f'<div class="card"><div class="ph" style="background-image:url({IMG}s08_0.jpg)"></div><b>Paper bag hamper</b><em>₹550 per hamper</em>' + ctl(dict(id='hpaper', name='Paper bag hampers', price=550, unit='hamper', min=1, start=150, big=True)) + '</div>'
               f'<div class="card"><div class="ph" style="background-image:url({IMG}s08_1.jpg)"></div><b>Jute bag hamper</b><em>₹650 per hamper</em>' + ctl(dict(id='hjute', name='Jute bag hampers', price=650, unit='hamper', min=1, start=150, big=True)) + '</div></div>'
               '<div class="grp inc"><h4>Each hamper includes</h4>' + incl + '</div>'
               '<div class="grp ext"><h4>Upgrades</h4><p class="body">Cold coffee · coconut water · cup noodles · nuts · assorted chocolates · cheese &amp; salsa · piccolo champagne · stuffed olives · cappuccino mix · wet wipes · air freshener</p></div>'
               + note('All hampers curated on request · upgrades priced on actuals · customisation available'))

    bar = (f'<div class="barimg" style="background-image:url({IMG}s09_0.jpg)"></div>'
           '<div class="sched"><b>₹90,000</b><span>Single event</span><b>₹1,50,000</b><span>Two events, same day</span>'
           '<b>₹1,90,000</b><span>Three events over 2 days</span><b>₹2,20,000</b><span>Four events over 2 days</span></div>'
           + addrow('Choose your bar package', dict(id='bar', name='Molecular bar', unit='package', max=1, opts=[['Single event',90000],['Two events, same day',150000],['Three events over 2 days',190000],['Four events over 2 days',220000]]))
           + '<div class="grp inc"><h4>Bar set-up</h4>' + ul(['Theme-based bar', '3 male bartenders · 2 bar butlers · 1 bar manager', 'Professional bar wear and bar props', 'Ice crusher machine · team uniforms', 'Bar mats · bar lamps · shots bar props']) + '</div>'
           '<div class="grp inc"><h4>Cocktail ingredients</h4>' + ul(['Botanicals: rosemary, thyme, basil, lemongrass, elderflower', 'Fresh imported berries, fruits and herbs', 'Dehydrated fruits · spices', 'Homemade and imported bitters', 'Imported syrups and purées · homemade syrups', 'Dry material · fancy shots']) + '</div>'
           '<div class="grp inc"><h4>Bar specialities</h4>' + ul(['Molecular bar · cocktail house · sangrias', 'Fresh fruit cocktails and mocktails', 'Test tube shots · injection shots', 'Paan gulkand · vodka · fusion shots', 'Customised LED menu, coasters and stirrers', 'Bar garnish · Monin syrups · dry ice']) + '</div>'
           '<div class="grp ext"><h4>Add-on</h4>' + ul(['Fresh coconut counter: ₹25,000 per event <span>(including travel, accommodation and meals)</span>'])
           + addrow('Coconut counters', dict(id='coconut', name='Fresh coconut counter', price=25000, unit='event')) + '</div>'
           + note('Red Bull, tonic water and ginger ale charged on actuals'))

    akaraj_chap = chap('Anand Karaj at the resort', 'With a team of 5 Granthis', '1 option',
            '<div class="grp inc"><h4>Includes</h4>' + ul(['A team of 5 Granthis', 'Anand Karaj', 'Kirtan', 'Prashad']) + '</div>'
            + addrow('Anand Karaj at the resort <em>₹31,000</em>', dict(id='akaraj', name='Anand Karaj at the resort (5 Granthis, Kirtan &amp; Prashad)', price=31000, unit='ceremony', max=1)))
    pandit_chap = chap('Panditji for your wedding', 'Sehrabandi &amp; Pheras, with travel and samagri included', '3 options',
            '<div class="grp inc"><h4>Includes</h4>' + ul(['Panditji for Sehrabandi and Pheras', 'Travel charges', 'All samagri required for the wedding']) + '</div>'
            + addrow('Panditji for Sehrabandi &amp; Pheras <em>₹21,000</em>', dict(id='pandit', name='Panditji for Sehrabandi &amp; Pheras (travel &amp; samagri included)', price=21000, unit='ceremony', max=1))
            + addrow('Morning rituals on the wedding day, such as Havan and Chooda ceremony <em>₹3,100</em>', dict(id='pmorning', name='Panditji · morning rituals on the wedding day (Havan, Chooda ceremony)', price=3100, unit='booking', max=1, requires='pandit', reqText='Add Panditji for Sehrabandi &amp; Pheras first'))
            + addrow('Panditji on day 1, for Shagun or another evening ritual <em>₹3,100</em>', dict(id='pday1', name='Panditji · day 1 evening ritual (accommodation &amp; meals provided by the family)', price=3100, unit='booking', max=1, requires='pandit', reqText='Add Panditji for Sehrabandi &amp; Pheras first'))
            + note('When Panditji joins on day 1 as well, his accommodation and meals are to be provided by the family.'))
    ceremony = akaraj_chap if v == 's' else pandit_chap
    if v == 'h':
        addons_page([('pandit', 'Panditji', pandit_chap), ('akaraj', 'Anand Karaj', akaraj_chap),
                     ('fx', 'special effects', chap('Special effects', 'Leave a sparkle wherever you go', '10 options', sfx)),
                     ('ent', 'entertainment', chap('Entertainment', 'Performances &amp; experiences', '9 options', ent)),
                     ('counters', 'speciality counters', chap('Speciality counters', 'Where every bite tells a story', '9 options', counters)),
                     ('hampers', 'welcome hampers', chap('Welcome hampers', 'Curated with love · from ₹550 per hamper', '2 options', hampers)),
                     ('bar', 'the molecular bar', chap('Signature molecular bar', 'From ₹90,000', '4 packages', bar))])
    roman = ['I', 'II', 'III']
    html = f'''<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>The Hills Edition · Kasauli · The Select™</title>
<meta name="description" content="A two-day celebration in Kasauli, planned and looked after by The Select.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Select™ · Destination Weddings">
<meta property="og:title" content="The Hills Edition · A two-day celebration in Kasauli">
<meta property="og:description" content="A two-day celebration in the hills, planned and looked after by one dedicated team.">
<meta property="og:url" content="https://invite.selectindia.co/fhr-{v}/">
<meta property="og:image" content="https://invite.selectindia.co/fhr-h/img/{SHARE[v]}">
<meta property="og:image:secure_url" content="https://invite.selectindia.co/fhr-h/img/{SHARE[v]}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="theme-color" content="#F8F5F0">
<style>{CSS}
.cards.tall .card .ph{{aspect-ratio:4/5;background-position:center top}}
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
.ctl{{padding:8px 10px 0}}
.ctl .add{{width:100%;border:1px solid var(--gold);background:#fff;color:var(--gold-d);font:500 13px Jost;letter-spacing:1.5px;text-transform:uppercase;padding:8px;border-radius:4px;cursor:pointer}}
.ctl.in .add{{display:none}}
.ctl .on{{display:none}}
.ctl.in .on{{display:block}}
.ctl select{{width:100%;font:14px Jost;padding:6px;border:1px solid var(--line);border-radius:4px;background:#fff;margin-bottom:6px}}
.step{{display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--ink);color:#fff;border-radius:4px;padding:3px}}
.step button{{background:none;border:0;color:#E2C894;font-size:20px;width:34px;height:30px;cursor:pointer}}
.ctl .step span,.card .ctl .step span{{display:inline;padding:0;color:#fff;font-size:13.5px;white-space:nowrap;line-height:1.2}}
.step input{{width:70px;text-align:center;font:500 15px Jost;border:0;border-radius:3px;padding:4px 2px;background:#fff;color:var(--ink)}}
.card .ctl .sub{{padding:0}}
.ctl .rm{{display:block;margin:6px auto 0;background:none;border:0;color:var(--soft);font:12px Jost;text-decoration:underline;cursor:pointer}}
.ctl .sub{{display:block;text-align:center;font-size:12px;color:var(--gold-d);margin-top:4px}}
.addrow{{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px dashed #ece3d4}}
.addrow>span{{font-size:15px;flex:1}}
.addrow>span em{{display:block;font-style:normal;font-size:12.5px;color:var(--gold-d)}}
.addrow .ctl{{flex:0 0 150px;padding:0}}
.build{{margin:16px 24px 0;padding:20px;background:#fff;border:1px solid var(--gold);border-radius:6px}}
.build h3{{font-family:Cor;font-weight:500;font-size:26px}}
.tog{{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:4px 12px;padding:12px 0;border-top:1px solid var(--line);cursor:pointer}}
.tog .box{{width:24px;height:24px;border:1.5px solid var(--gold);border-radius:4px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px}}
.tog.checked .box,.tog.locked .box{{background:var(--gold)}}
.tog b{{font-family:Cor;font-weight:500;font-size:21px}}
.tog em{{font-style:normal;font-size:14px;color:var(--gold-d);font-weight:500}}
.tog small{{grid-column:2/4;font-size:12px;color:var(--soft);margin-top:-4px}}
.tog.locked{{cursor:default}}
.refs{{margin:22px 24px 0;padding:18px 20px;text-align:center;border:1px solid var(--line);border-radius:6px;background:var(--sand)}}
.refs small{{display:block;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:var(--gold-d)}}
.refs p{{font-family:Cor;font-style:italic;font-size:20px;line-height:1.4;margin-top:6px}}
.cartspace{{height:90px}}
.cartbar{{position:fixed;left:0;right:0;bottom:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:560px;margin:0 auto;padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:var(--ink);color:#fff;box-shadow:0 -6px 20px rgba(0,0,0,.15)}}
.cartbar small{{display:block;font-size:10.5px;letter-spacing:2.5px;text-transform:uppercase;color:#E2C894}}
.cartbar b{{font-family:Cor;font-weight:500;font-size:26px}}
.cartbar button{{background:#E2C894;color:var(--ink);border:0;border-radius:4px;padding:11px 14px;font:500 13px Jost;letter-spacing:1px;text-transform:uppercase;cursor:pointer}}
.cartpanel{{position:fixed;inset:0;z-index:30;background:rgba(31,27,24,.55);display:flex;align-items:flex-end;justify-content:center}}
.cartpanel[hidden]{{display:none}}
.cpin{{background:var(--ivory);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:14px 14px 0 0;padding:22px 22px calc(22px + env(safe-area-inset-bottom))}}
.chead{{display:flex;justify-content:space-between;align-items:center}}
.chead h3{{font-family:Cor;font-weight:500;font-size:30px}}
.chead button{{background:none;border:0;font-size:30px;color:var(--soft);cursor:pointer}}
.cl{{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px dashed #e2d6c3;font-size:14.5px}}
.cl small{{display:block;color:var(--soft);font-size:12.5px}}
.cl b{{font-weight:500;white-space:nowrap}}
.ctot{{display:flex;justify-content:space-between;align-items:baseline;padding:16px 0 4px}}
.ctot span{{font-size:12px;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold-d)}}
.ctot b{{font-family:Cor;font-weight:500;font-size:32px}}
.cl.auto{{color:var(--soft)}}
.fine{{font-size:12.5px;color:var(--soft);font-style:italic;margin:4px 0 16px}}
</style></head>
<body><div class="wrap">
<header class="top">
  <span class="toplogo"><img class="logo" src="../explore/img/logo-dark.png" alt="The Select – Destination Weddings"><sup class="tm">™</sup></span>
  <span class="eyebrow">Kasauli · A two-day celebration</span>
  <h1>The Hills <em>Edition</em></h1>
  <p>Four beautiful events in the hills, planned and looked after by one dedicated team.</p>
</header>
<div class="herophoto"></div>

<section class="sec"><span class="eyebrow">Your celebration</span><h2>Two days, four events</h2></section>
<div class="days">{flow}</div>

<section class="sec"><span class="eyebrow">The package</span><h2>Planning, décor &amp; sound</h2><p class="lead">Tap a chapter to see it in full.</p></section>
<div class="chaps">
{chap('Wedding planning', 'Planning fee ₹3,25,000 · team of 10', '', planning, 'I')}
{chap('Décor', 'From ₹9,00,000 · design specific', '', decor, 'II')}
{chap('DJ, light &amp; sound', '₹1,75,000 for both days', '', dj, 'III')}
</div>
<div class="build">
  <h3>Build your package</h3>
  <p class="body">Tick what you would like. Your estimated total updates as you go.</p>
  <div class="tog locked"><span class="box">✓</span><b>Wedding planning</b><em>₹3,25,000</em><small>Always included</small></div>
  {ctl(dict(id='decor', name='Décor (design specific)', price=900000, toggle=True, label='Décor', shown='From ₹9,00,000', on=True))}
  {ctl(dict(id='dj', name='DJ, light &amp; sound (2 days)', price=175000, toggle=True, label='DJ, light &amp; sound', shown='₹1,75,000', on=True))}
</div>

<section class="sec"><span class="eyebrow">Tailored to you</span><h2>Make it your own</h2><p class="lead">Add any extras to your package, and choose how many you need.</p></section>
<div class="chaps">
{ceremony}{chap('Special effects', 'Leave a sparkle wherever you go', '10 options', sfx)}
{chap('Entertainment', 'Performances &amp; experiences', '9 options', ent)}
{chap('Speciality counters', 'Where every bite tells a story', '9 options', counters)}
{chap('Welcome hampers', 'Curated with love · from ₹550 per hamper', '2 options', hampers)}
{chap('Signature molecular bar', 'From ₹90,000', '4 packages', bar)}
</div>

<div class="refs"><small>Trusted references available for</small><p>Photographers · live bands · makeup artists · mehndi artists · logistics partners</p></div>
<nav class="links cta">
  <a class="btn primary" href="https://wa.me/919888292868?text=Hello%20The%20Select%2C%20we%20would%20love%20to%20book%20a%20discovery%20call%20about%20the%20Hills%20Edition." target="_blank" rel="noopener">
    <i><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.2 1.8.8-.4 1.6c-3.6.4-7.6-3.6-7.2-7.2l1.6-.4.8 1.8z"/></svg></i>
    <div><b>Book a discovery call</b><span>Chat with us on WhatsApp</span></div><em class="arr">&rsaquo;</em></a>
  <a class="btn" href="../explore/">
    <i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/></svg></i>
    <div><b>Discover The Select</b><span>Our story, profile and weddings</span></div><em class="arr">&rsaquo;</em></a>
</nav>
<div class="cartspace"></div>
<footer>
  <div class="n"><img src="../explore/img/logo-dark.png" alt="The Select – Destination Weddings" class="logo"><sup class="tm">™</sup></div>
  <p>Best Wedding Planner, five years in a row<br>Michael G. Singh &amp; Shikha Sharma<br>+91 98882 92868 · +91 98882 78120<br>weddings@selectindia.co</p>
</footer>
</div>
<div class="cartbar" id="cartbar"><div><small>Estimated total</small><b id="ctotal">₹0</b></div><button id="copen">View my package <span id="ccount"></span></button></div>
<div class="cartpanel" id="cpanel" hidden><div class="cpin">
  <div class="chead"><h3>My package</h3><button id="cclose" aria-label="Close">×</button></div>
  <div id="clist"></div>
  <div class="ctot"><span>Estimated total</span><b id="ctotal2">₹0</b></div>
  <p class="fine">GST as applicable · travel to Kasauli extra · final quote confirmed after your discovery call.</p>
  <a class="btn primary" id="csend" target="_blank" rel="noopener"><i><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg></i><div><b>Send my selection</b><span>Share it with us on WhatsApp</span></div><em class="arr">&rsaquo;</em></a>
</div></div>
<script>window.CAT={_json.dumps(CATALOG)};window.PKG="The Hills Edition ({'H' if v=='h' else 'S'})";</script>
<script src="../fhr-h/cart.js"></script>
</body></html>'''
    (ROOT / f'fhr-{v}' / 'index.html').write_text(html)

ADDON_SECS = []
def addons_page(secs):
    ADDON_SECS[:] = secs

def write_addons():
    """Data for the Add-ons sender in Select Links (links/addons.json): text and PDF."""
    FIX = {'Safa tying': ('Tying only ₹100 · groom’s safa ₹2,100 and turban team travel ₹4,000 added', 'From ₹300 per turban, with fabric')}
    it = lambda rec: [dict(name=n, detail=FIX.get(n, (d, p))[0], price=FIX.get(n, (d, p))[1], img=im) for n, d, p, im in rec]
    data = [
      dict(id='pandit', title='Panditji for your wedding', label='Panditji', items=[
        dict(name='Panditji for Sehrabandi & Pheras', detail='Includes travel and all samagri for the wedding', price='₹21,000'),
        dict(name='Morning rituals on the wedding day', detail='Such as Havan and Chooda ceremony', price='₹3,100'),
        dict(name='Panditji on day 1', detail='For Shagun or another evening ritual', price='₹3,100')],
        notes=['When Panditji joins on day 1 as well, his accommodation and meals are to be provided by the family.']),
      dict(id='akaraj', title='Anand Karaj at the resort', label='Anand Karaj', items=[
        dict(name='Anand Karaj at the resort', detail='A team of 5 Granthis, Anand Karaj, Kirtan and Prashad', price='₹31,000')], notes=[]),
      dict(id='fx', title='Special effects', label='special effects', items=it(REC['fx']),
        notes=['A travel charge of ₹4,000 is added once for special effects', 'Hotel approval required for fireworks', 'A designated area is needed for other effects']),
      dict(id='ent', title='Entertainment', label='entertainment', items=it(REC['s06']), notes=[TRAVEL]),
      dict(id='counters', title='Speciality counters', label='speciality counters', items=it(REC['s07']),
        notes=['All prices for 150 guests', 'Transport of ₹10,000 is added for each priced counter']),
      dict(id='hampers', title='Welcome hampers', label='welcome hampers', items=[
        dict(name='Paper bag hamper', detail='', price='₹550 per hamper', img='fhr-h/img/s08_0.jpg'),
        dict(name='Jute bag hamper', detail='', price='₹650 per hamper', img='fhr-h/img/s08_1.jpg')],
        notes=['Each hamper includes 1 welcome card, 2 soft drinks, 2 fruit juices, 3 kinds of biscuits, 2 kinds of chocolates, 1 Polo mint, 1 chips and 1 nachos', 'Upgrades priced on actuals · customisation available']),
      dict(id='bar', title='Signature molecular bar', label='the molecular bar', img='fhr-h/img/s09_0.jpg', items=[
        dict(name='Single event', detail='', price='₹90,000'), dict(name='Two events, same day', detail='', price='₹1,50,000'),
        dict(name='Three events over 2 days', detail='', price='₹1,90,000'), dict(name='Four events over 2 days', detail='', price='₹2,20,000'),
        dict(name='Fresh coconut counter', detail='Per event, including travel, accommodation and meals', price='₹25,000')],
        notes=['Theme-based bar with 3 bartenders and 1 bar manager', 'Red Bull, tonic water and ginger ale charged on actuals'])]
    (ROOT / 'links' / 'addons.json').write_text(_json.dumps(data, ensure_ascii=False, indent=1))


for v in ('h', 's'):
    page(v)
write_addons()
print('built fhr-h, fhr-s and links/addons.json')
