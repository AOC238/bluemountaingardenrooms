# The words and photos on every page except the home page and the two designers.
# Change something here, then run:  python3 _tools/build.py
G = 'insulated-garden-rooms-cork'
O = 'insulated-garden-office-cork-city'
M = 'modular-garden-homes-by-blue-mountain-garden-rooms'
P = 'insulated-prefab-homes'
T = 'tiny-garden-homes-ireland'
C = 'chalets-extensions-tiny-homes-cork-city'
S = 'sustainable-garden-rooms-ireland'
PR = 'blue-mountain-garden-room-prices-and-specification'
GA = 'view-gallery'
TE = 'testimonials'
F = 'garden-rooms-cork-faq'
A = 'about-blue-mountain-garden-rooms-cork'
CO = 'contact-blue-mountain-garden-rooms'
R = 'garden-room-review-blue-mountain'
PV = 'privacy-policy'
PL = 'garden-room-planning-permission-cork'
LC = 'log-cabins-ireland'
PJ = 'garden-room-projects-cork'
AR = 'garden-rooms-cork-areas'
PA = 'cedar-garden-office-corner-glass'
PB = 'cedar-garden-room-living-roof'
PC = 'black-timber-garden-studio'
PD = 'black-garden-room-with-store'
PE = 'black-timber-garden-games-room'
PF = 'wide-black-garden-room-glass-doors'

SIZE = 'Garden home, 32 to 45 m²'
RULES_ROOM = 'https://www.irishstatutebook.ie/eli/2026/si/338/made/en/print'
RULES = 'https://www.irishstatutebook.ie/eli/2026/si/340/made/en/print'

REVIEWS = [
    ('F Mc, Midleton', ['We are delighted with our gardenroom, it’s warm and cozy. It has been a great addition to our home. Conor was a pleasure to deal with, he listened to all our ideas and collaborated with us to finish with a high spec shed and office space.']),
    ('Peter, Blackrock', ['We love our new garden room and Conor, and all the crew were absolutely brilliant to deal with throughout the whole process. It was the most stress-free building project that I have ever been involved in. The garden was left spotless at the end of every working day. The room is exactly what we asked for and the high level of sustainability involved in the construction is an added bonus.']),
    ('Conor, Wilton', ['I engaged Blue Mountain Garden Rooms to construct a 4 x 3.5 home office for me in Sept. 2024. I was looking for a contemporary finish that didn’t look like a shed or log cabin style unit and could be customised to suit the space in my garden. Conor and his team were excellent to deal with and delivered exactly what I needed and for a good price compared to some of the larger companies.', 'I am extremely satisfied with the end product and would highly recommend them.']),
    ('R, Douglas', ['Conor and his team did a wonderful job for us, from beginning to end they were always true to their word appointment wise, delivery times etc. Conor always talked through the process and showed creativity and flexibility around the planning and layout of our garden room. it was overall a really pleasant experience and they always seemed to keep everything tidy and in order after a day working in the garden even a very muddy one.']),
    ('Rory, Cork', ['We recently completed a project (home office and workshop combined) here in Cork and I’d like to leave some feedback for your website.', 'Apart from the high quality design and material of construction of the build, I’d also like to compliment Conor McManus on his responsiveness, attention to detail and willingness to accommodate requests for revisions to the design during the build.', 'We are delighted with the finished product and feel that we now have something unique and more importantly, is customized to our needs and looks fantastic in our garden. Our sincere thanks to Conor, his team and Rooms Outside – we would have no hesitation on recommending them to other customers.']),
    ('Brian, Mallow', ['Very high quality finish achieved with Conor’s outside room. Conor was great to deal with, took care of everything and very accommodating.', 'Would have no issues recommending.']),
    ('Maeve, Clonakilty', ['Conor and his team arrived on time, and worked and installed our room efficiently and within the time frame. We are delighted with the room and would recommend Conor and his team.']),
]

PHOTOS = {
    'roof': 'Cedar garden room with a flowering roof and two steps to a sunny lawn',
    'room': 'Cedar garden room with corner glass, lit up',
    'office': 'Cedar home office lit up, with a desk chair and sofa inside',
    'games': 'Black timber games room behind two young birch trees',
    'studio': 'Black timber studio with plants and a desk inside, and pots by the steps',
    'bifold': 'Long black timber room with four glass doors',
    'stones': 'Cedar garden room with stepping stones across a lawn',
    'fields': 'Black garden office in front of open fields',
    'dusk': 'Cedar garden room at dusk with the lights on',
    'store': 'Black garden room with a store, hanging baskets and a stone path',
    'trestle': 'Cedar garden room with a desk inside, seen through the sliding doors',
    'extension': 'White rendered house extension with large sliding doors',
}
HOMES = {
    'black-l1-yellow': 'Black timber modular home with a corner entrance and a yellow front door',
    'cedar-s1-blue': 'Cedar modular home with a deep blue front door',
    'black-s2-yellow': 'Long black timber two bedroom home with a yellow front door',
    'cedar-s2-white': 'Long cedar two bedroom home with a white front door',
    'black-s1-green': 'Black timber modular home with a dark green front door',
}

# Block types: split (heading, html) · rows (heading, intro, [(title, text)]) · photo (name) · home (name, caption)
#              pair (name, name) · say (number of the review, short quote) · faq (heading, [(question, answer)]) · html (raw)
PAGES = {
G: dict(nav='Garden rooms', title='Insulated Garden Rooms Cork | Blue Mountain', short='Garden rooms',
  desc='Insulated timber garden rooms, made in Cork and used all year round. Studios, gyms, games rooms and offices up to 30 m². Get a free quote.',
  h1='Insulated garden rooms in Cork', lead='A warm, finished room a few steps from your back door. We make it in Cork, in cedar or black timber, to fit your garden.',
  img='room', cta2=('designer/', 'Design your garden room'),
  blocks=[
    ('split', 'Built for an Irish winter', '<p>A shed keeps the rain off. A garden room has to be somewhere you want to sit in January. Ours have natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater, so you can use them every day of the year.</p><p>Outside, the timber sits over a breathable membrane with an air gap behind it. That lets the walls dry out after rain, which matters in Cork.</p>'),
    ('rows', 'What people use them for', 'Every room is made to order, so the layout follows what you want to do in it.', [
      ('Home office', 'A quiet place to work, with power, light and a door you can close. <a href="../{O}/">More about garden offices</a>.'),
      ('Studio', 'Good daylight for painting, music, crafts or treatments.'),
      ('Gym', 'A firm floor, fresh air and no monthly membership.'),
      ('Games or sitting room', 'Somewhere for teenagers, friends or a bit of peace.'),
      ('Room and store in one', 'A finished room on one side and a store for bikes and tools on the other.')]),
    ('pair', 'games', 'store'),
    ('rows', 'What you get as standard', 'We finish everything except painting the inside walls.', [
      ('Structure', 'A structural timber frame with double skin wall and roof panels.'),
      ('Outside', 'Cedar, larch or another cladding we agree with you.'),
      ('Power and light', 'Four double sockets, four lights inside, three outside, a heater and a fuse board.'),
      ('Inside', 'A finished floor with skirting, and walls that are ready to paint.'),
      ('Base', 'Galvanised steel piles, so there’s no concrete to pour.')]),
    ('html', '<p class="more"><a href="../{PR}/">See the full specification and what a garden room costs</a></p>'),
    ('say', 1, 'It was the most stress-free building project that I have ever been involved in.'),
    ('faq', 'Before you decide', [
      ('Do I need planning permission for a garden room?', 'Usually not up to 30 m², counting your other sheds, if it sits behind the front of the house, a flat roof is no higher than 3 metres and at least 25 m² of private garden is left open. It can’t be lived or slept in. <a href="../{PL}/">See the rules</a>.'),
      ('Is it the same as a log cabin?', 'No. Ours has a timber frame filled with insulation, not stacked logs. <a href="../{LC}/">See how they compare</a>.'),
      ('What sizes can I have?', 'Any size up to 30 m² for a garden room. Bigger than that, look at our <a href="../{M}/">modular homes</a>.'),
      ('How long does it take?', 'Usually two to three weeks on site once the ground is ready.'),
      ('Where do you build?', 'Cork city and county, and the wider Munster region.')])]),

O: dict(nav='Garden offices', title='Garden Offices Cork | Insulated Home Offices | Blue Mountain', short='Garden offices',
  desc='Insulated garden offices made in Cork, wired, heated and ready to work in. Design yours online, then get a free quote from Blue Mountain.',
  h1='Garden offices, made in Cork', lead='Leave the kitchen table behind. Your office is a few steps away, warm in winter, with the wiring already done.',
  img='office', cta2=('designer/', 'Design your garden office'), use='Home office',
  blocks=[
    ('split', 'Work at home without working in the house', '<p>A spare room is still in the middle of family life. A garden office gives you a door to close at nine and another to lock at five, and there’s no commute and no rent.</p><p>It also looks right in a garden. The outside is cedar or black timber, not steel sheeting.</p>'),
    ('rows', 'Ready for your first morning', 'All of this is included.', [
      ('Power where you need it', 'Four double sockets and the office’s own fuse board.'),
      ('Light for a full day', 'Wide glass doors for daylight, and four LED downlighters for dark afternoons.'),
      ('Heat', 'An electric heater, with insulation in the walls, roof and floor to hold it in.'),
      ('Quiet', 'Thick insulated walls and double glazing between you and the garden.')]),
    ('photo', 'fields'),
    ('split', 'Room for more than a desk', '<p>Tell us how you work and we’ll plan around it: a second desk, a wall of shelves, a sofa for visitors, or a store at the back for everything else. If the job changes, the room can become a studio, a gym or somewhere for the children.</p><p>Think about internet early. We can talk through how to bring a cable from the house when we survey the garden.</p>'),
    ('say', 2, 'Conor and his team were excellent to deal with and delivered exactly what I needed.'),
    ('faq', 'Garden office questions', [
      ('How big should a garden office be?', 'One of our customers in Wilton has a 4 × 3.5 metre office. That’s a comfortable size for one person with a desk and storage. You can try different sizes in the <a href="../designer/">designer</a>.'),
      ('Do I need planning permission for a garden office?', 'Usually not up to 30 m², if your garden meets the conditions. If clients or staff will be coming and going, tell us, because business use can change the answer. <a href="../{PL}/">See the rules</a>.'),
      ('Will it be warm enough in winter?', 'Yes. It’s insulated all round, has A-rated glazing and comes with a heater.'),
      ('What does it cost?', 'Finished rooms start at €25,250 including VAT. <a href="../{PR}/">See what’s included</a>, then ask us for a price for yours.')])]),

M: dict(nav='Modular homes', title='Modular Homes Cork | Garden Homes to 45 m² | Blue Mountain', short='Modular homes',
  desc='Timber modular homes made in Cork. One and two bedroom layouts from 32 to 45 m². Design your own online, then get a free quote.',
  h1='Modular homes, made in Cork', lead='A small timber home with a proper kitchen, bathroom and bedroom, made off site and put up in your garden.',
  home='black-l1-yellow', cta2=('homes/', 'Design your modular home'), size=SIZE,
  blocks=[
    ('split', 'What is a modular home?', '<p>It’s a home made in sections indoors, then brought to your site and assembled. The timber stays dry, the measurements stay exact, and bad weather holds up far less of the work.</p><p>Ours have an insulated timber frame, and are planned around your site and how you want to live.</p>'),
    ('rows', 'Three layouts to start from', 'Each one can be changed. Our free designer lets you move through every room.', [
      ('Corner home', 'A living room and kitchen in the corner, with a bedroom, a study and a shower room.'),
      ('Straight home', 'One bedroom in a simple, compact plan that suits one person or a couple.'),
      ('Two bedroom home', 'Long and narrow, with a bedroom at each end and the living space in the middle.')]),
    ('home', 'black-s2-yellow', 'Computer illustration from our modular home designer'),
    ('split', 'Do you need planning permission?', '<p>Since 27 July 2026, a home of 32 to 45 m² in your own back garden can be exempt. It has to be used along with the main house, which you own and live in. It can’t be sold separately or let short term, and it must meet building regulations.</p><p>There are other conditions, and you have to notify the council at least 14 days before work starts. A home on its own site normally needs permission. <a href="../{PL}/">Read the main conditions</a> or <a href="{RULES}" target="_blank" rel="noopener">the official rules</a>.</p>'),
    ('rows', 'Why build this way', '', [
      ('Less time on site', 'Most of the work is done before anything reaches your garden.'),
      ('Fewer surprises', 'The design and price are agreed before we start making it.'),
      ('Low running costs', 'Insulated walls, roof and floor, with A-rated glazing.'),
      ('Kinder materials', 'Timber frame and natural insulation. <a href="../{S}/">See our carbon figures</a>.')]),
    ('faq', 'Modular home questions', [
      ('How much does a modular home cost?', 'It depends on the size, layout, finish and ground, so we price each one. The quote is free. Start with the <a href="../homes/">designer</a> and send us what you make.'),
      ('How long does it take?', 'Most can be finished within a few months. We’ll give you dates with your quote.'),
      ('Can a parent or grown-up child live in it?', 'That’s what many people want one for. The exemption is for a home used along with the main house. We’ll go through your situation with you first.'),
      ('Can I rent it out?', 'Short-term letting isn’t allowed under the exemption. If you want to let it, talk to us and your council before you plan anything.')])]),

P: dict(nav='Prefab homes', title='Prefab Homes Cork | Insulated Timber Prefabs | Blue Mountain', short='Prefab homes',
  desc='Insulated prefab homes in timber, made off site in Cork. How they’re built, how they compare with a block build, and how to get a free quote.',
  h1='Prefab homes that don’t look it', lead='Forget the school prefab. These are insulated timber homes, made off site with care and finished to live in.',
  home='cedar-s1-blue', cta2=('homes/', 'Design your prefab home'), size=SIZE,
  blocks=[
    ('split', 'What prefab means now', '<p>Prefab is short for prefabricated: made somewhere else first. The wall, roof and floor panels are built off site, then assembled in your garden.</p><p>It’s the same idea as a modular home, and people use both words. What matters is the quality of the panels, the insulation inside them and how they’re put together.</p>'),
    ('rows', 'How it’s put together', '', [
      ('Steel piles, not concrete', 'Galvanised piles hold the building up. They barely disturb the ground and can be removed and reused.'),
      ('Timber frame', 'Structural timber, stiffened with sheathing board.'),
      ('Insulation', 'Natural fibre insulation in the walls, roof and floor.'),
      ('Weatherproof skin', 'A breathable membrane, an air gap and timber cladding on the outside.')]),
    ('home', 'cedar-s2-white', 'Computer illustration from our modular home designer'),
    ('html', '''<section class="wrap sec"><h2>Prefab or block built?</h2><div class="tb"><table><thead><tr><th scope="col"></th><th scope="col">Our timber prefab</th><th scope="col">Block build</th></tr></thead><tbody>
<tr><th scope="row">Where the work happens</th><td>Mostly off site</td><td>Mostly in your garden</td></tr>
<tr><th scope="row">Foundations</th><td>Steel piles</td><td>Usually poured concrete</td></tr>
<tr><th scope="row">Weather delays</th><td>Fewer</td><td>More likely</td></tr>
<tr><th scope="row">Weight</th><td>About a fifth of an equivalent block build</td><td>Heavier to move and support</td></tr>
<tr><th scope="row">At the end of its life</th><td>Can be taken apart and reused</td><td>Usually demolished</td></tr></tbody></table></div></section>'''),
    ('faq', 'Prefab questions', [
      ('Is a prefab home a permanent home?', 'Yes. It’s built to last and has to meet the same building regulations as any other home.'),
      ('How long will the outside last?', 'Our cedar cladding is expected to last up to 40 years.'),
      ('Can I choose the layout?', 'Yes. Start with one of three layouts in the <a href="../homes/">designer</a>, then change the size, windows, kitchen and finishes.'),
      ('Do I need planning permission?', 'A home of 32 to 45 m² in your own back garden can be exempt if it meets the conditions. Most others need permission. <a href="../{PL}/">See the conditions</a>.')])]),

T: dict(nav='Tiny homes', title='Tiny Homes Cork, Ireland | Small Timber Homes | Blue Mountain', short='Tiny homes',
  desc='Tiny homes built in Cork with a kitchen, shower room and bedroom. See the layouts, the planning rules for Ireland and how to get a free quote.',
  h1='Tiny homes, built in Cork', lead='Everything you need from a home, on a smaller footprint that’s easier to heat, clean and pay for.',
  home='black-s1-green', cta2=('homes/', 'Design your tiny home'), size=SIZE,
  blocks=[
    ('split', 'Small, but a real home', '<p>A tiny home is usually somewhere between 20 and 50 m². Ours have a living room and kitchen, a shower room and one or two bedrooms, all insulated for year-round living.</p><p>These are homes that stay where they’re built. They aren’t caravans or sheds with a bed in them.</p>'),
    ('rows', 'Why people go smaller', '', [
      ('A place for family', 'Room for a parent, or a son or daughter who can’t find a home of their own, close to the house.'),
      ('Lower bills', 'There’s less space to heat, and the insulation keeps the warmth in.'),
      ('Less upkeep', 'A small home is quick to clean and simple to look after.'),
      ('Downsizing', 'Keep your garden and your neighbours, with fewer rooms to mind.')]),
    ('home', 'black-l1-yellow', 'Computer illustration from our modular home designer'),
    ('split', 'The size that matters: 32 m²', '<p>Under the 2026 rules, a home in your back garden can be exempt from planning permission if it’s between 32 and 45 m² and meets the other conditions. A smaller one to live in doesn’t fit that exemption, so going a little bigger can be the simpler route.</p><p>Holiday homes and homes on their own site are a different matter and normally need permission. <a href="../{PL}/">See the main conditions</a>.</p>'),
    ('faq', 'Tiny home questions', [
      ('Can I live in a tiny home in Ireland?', 'Yes, if it meets building regulations and either has planning permission or meets the conditions for the exemption.'),
      ('Can I use one for Airbnb?', 'Not under the garden home exemption, which rules out short-term letting. Ask your council before you plan a holiday let.'),
      ('Can it have two bedrooms?', 'Yes. Our two bedroom layout fits within 45 m². <a href="../homes/">Try it in the designer</a>.'),
      ('How much does a tiny home cost?', 'We price each one for the layout, finish and site. The quote is free and there’s no obligation.')])]),

C: dict(nav='Chalets and extensions', title='Garden Chalets and Home Extensions Cork City | Blue Mountain', short='Chalets and extensions',
  desc='Garden chalets and timber frame home extensions in Cork. Add space beside the house or attached to it, with a free quote from Blue Mountain.',
  h1='Garden chalets and home extensions', lead='More space at the end of the garden, or joined on to the house. We build both in insulated timber frame.',
  img='extension', cta2=('homes/', 'Design a garden home'),
  blocks=[
    ('split', 'Attached, or on its own?', '<p>An extension suits you if the new space has to be part of the house, like a bigger kitchen. A separate chalet or garden room keeps the building work away from your home and gives you somewhere quieter.</p><p>If you aren’t sure, ask us. We’ll look at the house and garden and tell you honestly which makes more sense.</p>'),
    ('rows', 'Which one suits you', '', [
      ('Home extension', 'Joined to the house, with large glass doors to the garden. It has its own planning rules, and we’ll check them with you.'),
      ('Garden chalet or tiny home', 'A small home with a kitchen, shower room and bedroom, from 32 to 45 m². <a href="../{T}/">See tiny homes</a>.'),
      ('Garden room', 'An office, studio, gym or games room up to 30 m². Not for sleeping in. <a href="../{G}/">See garden rooms</a>.')]),
    ('pair', 'stones', 'bifold'),
    ('split', 'One team from start to finish', '<p>We survey the site, agree the design with you, make the panels off site and put the building up. You deal with the same people all the way through.</p><p>It’s insulated timber frame throughout, so an extension gets the same warm walls and A-rated glazing as our garden rooms.</p>'),
    ('say', 4, 'We are delighted with the finished product.'),
    ('faq', 'Good to know', [
      ('Do extensions need planning permission?', 'Small ones at the back of a house are often exempt, but it depends on the house and what’s been added before. We’ll go through it with you, and your council can confirm.'),
      ('Can people sleep in a garden chalet?', 'Yes, if it’s built as a home, at 32 to 45 m², and meets the conditions. A garden room can’t be slept in.'),
      ('How do I get a price?', 'Ask for a free quote and tell us roughly what you’re thinking. We’ll ring you, then visit.')])]),

S: dict(nav='Sustainability', title='Sustainable Garden Rooms Ireland | Low Carbon Timber | Blue Mountain', short='Sustainability',
  desc='Timber garden rooms that store more carbon than it takes to make them. Natural insulation, no concrete and local materials. See the figures.',
  h1='Garden rooms that store more carbon than they use', lead='Timber frame, insulation made from recycled newspaper and no concrete. An independent assessment backs up the figures.',
  img='roof', cta2=('designer/', 'Design your garden room'),
  blocks=[
    ('html', '''<section class="wrap sec carb"><div><h2>The figures for a 12 m² room</h2><p>These come from a carbon assessment by Sustineo. They cover the materials in the base, walls and roof.</p></div><div><div class="bar"><b>3,900 kg</b><i></i>stored in the timber and natural materials</div><div class="bar b"><b>1,660 kg</b><i></i>released in making them (both in CO₂e)</div></div></section>'''),
    ('rows', 'Against the usual alternatives', 'The same assessment compared our room with two others of the same size, both on a concrete base.', [
      ('71% less material than a log cabin', 'By weight, our room is 29% of a comparable log cabin. <a href="../{LC}/">Compare the two</a>.'),
      ('88% less than a block build', 'By weight, it’s 12% of a comparable block-built room.')]),
    ('photo', 'studio'),
    ('rows', 'What we build with', '', [
      ('Timber', 'FSC-certified timber for the structure. It can be taken apart and used again.'),
      ('Insulation', 'Made in Cork by Ecocel from recycled newspaper.'),
      ('Cladding', 'Cedar that’s expected to last up to 40 years, so it isn’t replaced often.'),
      ('Foundations', 'Galvanised steel piles that can be removed and reused, with very little digging.'),
      ('Floors', 'Ask us about Marmoleum, our eco-friendly flooring.')]),
    ('split', 'Less waste, less disturbance', '<p>Cutting panels off site means fewer offcuts and less damage from rain. What’s left over is collected by a licensed waste company. We’ve also removed almost all the wet trades, so a build uses very little water.</p><p>The piles need no heavy digging machinery, which protects roots, soil and whatever lives in it. You can also add a planted roof for bees and other insects.</p>'),
    ('split', 'Bought close to home', '<p>Our insulation is made in Cork and our windows are made in Ballincollig by Classic Windows. We buy from Cork suppliers where we can, which cuts down on transport and keeps the work local.</p>'),
    ('faq', 'Questions about materials', [
      ('Is the newspaper insulation safe and warm?', 'Yes. It’s cellulose insulation from Ecocel, a widely used product, and it fills the walls, roof and floor.'),
      ('Can the room be moved or reused?', 'The panels can be dismantled and the piles taken out, so much of the building can be used again.'),
      ('Can I have a green roof?', 'Yes, as an optional extra. Tell us early, because we adapt the roof structure for it.')])]),

PR: dict(nav='Prices', title='Garden Room Prices Cork | Costs and Specification | Blue Mountain', short='Prices and specification',
  desc='Garden rooms from €25,250 including VAT. See everything that’s included, what changes the price, and how to get a free quote for your garden.',
  h1='Garden room prices and what’s included', lead='Finished rooms start at €25,250 including VAT. Yours will depend on the size, the ground and the finish, so we price each one for you.',
  img='dusk', cta2=('designer/', 'Design your garden room'),
  blocks=[
    ('rows', 'What changes the price', 'We confirm your price after we’ve seen the garden, before you commit to anything.', [
      ('Size', 'The biggest factor. Rooms can be made to any size you need.'),
      ('Glass', 'Wider doors, corner glass and extra windows add to the cost.'),
      ('The ground and access', 'Slopes, soft ground or a narrow side passage can mean more work.'),
      ('Power', 'How far the room is from your fuse board.'),
      ('Extras', 'A planted roof, different flooring or a store at one end.')]),
    ('html', '''<section class="tint"><div class="wrap sec"><h2>Everything here is included</h2><p class="lead2">We do it all except paint the inside walls.</p><div class="tb"><table><tbody>
<tr><th scope="row">Frame</th><td>Structural timber frame, strengthened with structural sheathing board. Double skin wall and roof panels.</td></tr>
<tr><th scope="row">Insulation</th><td>Natural fibre insulation in the walls, roof and floor.</td></tr>
<tr><th scope="row">Cladding</th><td>Cedar, larch or another finish we agree with you, over a breathable membrane with a ventilated gap.</td></tr>
<tr><th scope="row">Roof</th><td>Warm, insulated and draught-proofed.</td></tr>
<tr><th scope="row">Windows and doors</th><td>uPVC with A-rated double glazing in 70 mm A-rated frames.</td></tr>
<tr><th scope="row">Electrics</th><td>Four double sockets, four LED downlighters inside, three outside, an electric heater and a fuse board.</td></tr>
<tr><th scope="row">Floor</th><td>Laminate, with an allowance of €20 per m². 100 mm skirting, supplied and fitted.</td></tr>
<tr><th scope="row">Inside walls</th><td>Plasterboard, skimmed or taped and jointed, ready to paint.</td></tr>
<tr><th scope="row">Plinth</th><td>Coated steel around the base.</td></tr></tbody></table></div></div></section>'''),
    ('split', 'How to get your price', '<p>Design a room online or answer four quick questions. We’ll ring you to talk it through, then visit to survey the garden and confirm the price. There’s no charge and no obligation.</p>'),
    ('faq', 'Price questions', [
      ('Is VAT included?', 'Yes. The starting price of €25,250 includes VAT and is subject to a site survey.'),
      ('Is there anything I’ll have to pay for myself?', 'Painting the inside walls is up to you. If your site needs anything unusual, we’ll tell you before you commit.'),
      ('How much does a modular home cost?', 'Homes are priced individually because kitchens, bathrooms and connections vary so much. <a href="../homes/">Design one</a> and we’ll quote for it.'),
      ('Is a garden room cheaper than an extension?', 'Often, because there’s less work on site and nothing has to be knocked through. Ask us to price what you need and compare.')])]),

PJ: {'nav': 'Projects',
 'title': 'Garden Room Projects | Rooms Built by Blue Mountain, Cork',
 'short': 'Projects',
 'desc': 'Garden rooms made by Blue Mountain, Cork: a cedar office, a studio, a games room, a room with a store and more. See how each one was put together.',
 'h1': 'Garden rooms we’ve built',
 'lead': 'Six finished rooms, what makes each one work, and what to think about if you’d like something similar.',
 'plain': True,
 'cta2': ('designer/', 'Design your garden room'),
 'blocks': [('projects',),
    ('rows', 'What people use a garden room for', 'Any of the rooms above could be set up for these.', [
      ('Gym', 'Solid wall for mirrors and racks, and doors you can open while you train. Tell us about heavy weights early on.'),
      ('Music room', 'Somewhere to practise away from the house. Insulated walls help with sound, but they aren’t soundproof, so tell us if you play loud.'),
      ('Hangout space', 'A sofa, a screen and a door to close, for teenagers or for friends at the weekend.'),
      ('Playroom', 'Room for toys and playdates, with glass facing the house so you can keep an eye on things.')]),
    ('split', 'Where we build', '<p>We’re based in Cork city and build across the county, including Douglas, Ballincollig, Carrigaline, Ringaskiddy, Kinsale, Midleton, Mallow, Clonakilty and Bantry.</p><p><a href="../{AR}/">See all the areas we cover</a>. Not on the list? Ring us on <a href="tel:0863644077">086 364 4077</a> and ask.</p>'),
            ('rows',
             'What other customers had built',
             'From their reviews. These are separate from the photos above.',
             [('Home office, Wilton', 'A 4 by 3.5 metre office built in September 2024. The customer wanted “a contemporary finish that didn’t look like a shed”.'),
              ('Office and store, Midleton', 'F Mc finished with “a high spec shed and office space” in one building.'),
              ('Office and workshop, Cork', 'Rory had a home office and workshop combined, with changes to the design made during the build.')]),
            ('html', '<p class="more"><a href="../{TE}/">Read their full reviews</a> or <a href="../{GA}/">see more photos</a></p>')]},

PA: {'nav': 'Cedar garden office',
 'title': 'Cedar Garden Office with Corner Glass | Blue Mountain Projects',
 'short': 'Cedar garden office',
 'desc': 'A cedar garden office built by Blue Mountain, with glass around one corner, lights in the overhang and wraparound steps. See it empty and furnished.',
 'h1': 'Cedar garden office with corner glass',
 'lead': 'A home office tucked between a wall and a hedge, with glass around the corner to bring in light from two sides.',
 'img': 'office',
 'card': 'Desk, sofa and screen in a sheltered corner',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Outside', 'Horizontal cedar boards in mixed tones, with a dark trim along the roof.'),
              ('Glass', 'Sliding doors on the front and a fixed pane around the corner, all in dark frames.'),
              ('Light', 'Small lights set into the overhang above the doors.'),
              ('Steps', 'Two dark steps that follow the glass around the corner.'),
              ('Inside', 'A wood-look floor and pale walls, with a desk and chair, a sofa and a screen on the wall.')]),
            ('photo', 'room'),
            ('split',
             'From empty room to office',
             '<p>The first photo shows the room in use. The one here shows it before the furniture went in, when it was one clear space with sockets and lights in place.</p><p>The desk sits by the corner glass and the '
             'sofa is on the other side, so there’s a place to work and a place to take a call.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'A music room or a quiet reading room would fit the same layout.'),
             ('Where the desk goes', 'Sit side-on to the glass if you can. It cuts glare on your screen.'),
              ('Privacy', 'Corner glass is lovely facing your own garden. If it would face a neighbour, we can put a solid wall there.'),
              ('Cedar’s colour', 'Expect it to soften towards silver-grey outdoors unless you treat it.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

PB: {'nav': 'Cedar room with a living roof',
 'title': 'Garden Room with a Living Roof | Blue Mountain Projects',
 'short': 'Cedar room with a living roof',
 'desc': 'A cedar garden room built by Blue Mountain with a planted, flowering roof, corner glass and steps down to the lawn. What to think about if you want one.',
 'h1': 'Cedar garden room with a living roof',
 'lead': 'A planted roof in flower, seen from above, with cedar walls and pots all around the steps.',
 'img': 'roof',
 'card': 'A planted roof you can enjoy from upstairs',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Roof', 'A planted roof in flower, with a dark trim around the edge.'),
              ('Outside', 'Horizontal cedar boards, light and dark mixed.'),
              ('Glass', 'Sliding doors with a pane around the corner, and a narrow window further along.'),
              ('Steps', 'Two steps down to brick paving and the lawn.'),
              ('Garden', 'Beds along the wall and pots at the corner, so the room sits in among the plants.')]),
            ('split',
             'Why plant the roof?',
             '<p>From an upstairs window, the roof is the part of a garden room you look at most. Planting it gives you something green to look down on, and somewhere for bees to visit.</p><p>A living roof is an '
             'optional extra. Tell us at the start, because the roof has to be made to carry it.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'It would also make a calm hangout space or a playroom beside the lawn.'),
             ('Looking after it', 'A planted roof needs a check now and then for weeds and blocked drainage. Ask us what’s involved.'),
              ('Sun or shade', 'Tell us how much sun the spot gets, because it affects what will grow.'),
              ('The view from the house', 'Stand at your upstairs windows and see how much of the roof you’d notice.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

PC: {'nav': 'Black timber studio',
 'title': 'Black Timber Garden Studio | Blue Mountain Projects',
 'short': 'Black timber studio',
 'desc': 'A black timber garden studio built by Blue Mountain, raised off the ground with three glass panels, a set of steps and handrails. See the details.',
 'h1': 'Black timber garden studio',
 'lead': 'A bright room for making things, raised above the lawn, with plants inside and out.',
 'img': 'studio',
 'card': 'Raised above the lawn, with three panels of glass',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Outside', 'Vertical black timber from top to bottom.'),
              ('Glass', 'Three tall panels side by side, set back under an overhang.'),
              ('Steps', 'Four steps up to the door, with a handrail on each side.'),
              ('Inside', 'A work table, a desk chair, pictures on the back wall and large plants by the glass.')]),
            ('split',
             'A floor that sits higher',
             '<p>This room stands well above the grass at the front, so it has a proper flight of steps and handrails. We measure the levels when we survey your garden, so you’ll know how many steps yours would need.</p><p>Being higher '
             'up also gives you a better view over the garden from inside.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'The same room could be a music room or a small gym.'),
             ('Slopes', 'Tell us if your garden falls away. We’ll measure it when we visit.'),
              ('Getting in and out', 'If steps would be a problem for anyone, say so early and we’ll look at the options with you.'),
              ('Direct sun', 'Big panes warm up in full sun. Think about blinds if you’ll be at a screen.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

PD: {'nav': 'Garden room with a store',
 'title': 'Garden Room with Storage | Blue Mountain Projects',
 'short': 'Garden room with a store',
 'desc': 'A black timber garden room built by Blue Mountain with a separate door for storage beside the main room. One building in place of a room and a shed.',
 'h1': 'Black garden room with a store',
 'lead': 'A sitting-out spot, a finished room and a separate door for the store, all in one building.',
 'img': 'store',
 'card': 'One building, two doors',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Outside', 'Vertical black timber across the whole front.'),
              ('Main room', 'Sliding glass doors under an overhang.'),
              ('Store', 'A solid black door of its own at the other end.'),
              ('Garden', 'Hanging baskets on the wall, a paved area at the doors and a stone path across the lawn.')]),
            ('split',
             'One building in place of two',
             '<p>Bikes, tools and the lawnmower still need somewhere to go. With a store at one end, they have their own door, and the room beside it stays clear.</p><p>It also helps with planning. Sheds and garden '
             'rooms are added together towards the 30 m² limit, so one building that does both jobs can make good use of it. <a href="../{PL}/">See the planning rules</a>.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'The main room could be a playroom or gym, with the gear kept in the store.'),
             ('What’s going in the store', 'Measure the biggest thing, like a mower or a bike with its handlebars.'),
              ('Which end', 'Put the store door where you’d walk to it from the side gate.'),
              ('An old shed', 'If one is coming down, tell us. It frees up space and planning allowance.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

PE: {'nav': 'Garden games room',
 'title': 'Garden Games Room in Black Timber | Blue Mountain Projects',
 'short': 'Garden games room',
 'desc': 'A black timber garden games room built by Blue Mountain, with sliding doors on two sides, wraparound steps and room for a games table.',
 'h1': 'Black timber garden games room',
 'lead': 'Doors on two sides, a games table inside and the lawn right outside.',
 'img': 'games',
 'card': 'Doors on two sides and a games table inside',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Outside', 'Vertical black timber with a deep band above the glass.'),
              ('Glass', 'Sliding doors on both sides of the corner.'),
              ('Steps', 'Two wide steps that run around the corner, deep enough to sit on.'),
              ('Inside', 'A games table, a screen on the wall and space to stand around.')]),
            ('split',
             'Open on two sides',
             '<p>With doors on both sides of the corner, the room opens out to the garden in good weather, and people can come and go without squeezing past a game.</p><p>In winter it’s insulated like all our rooms, so '
             'it’s not only for summer.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'It would work just as well as a hangout space or a playroom.'),
             ('Size of the table', 'For pool, you need space for the cue all the way round, not just the table. Tell us which table you want and we’ll plan around it.'),
              ('Noise', 'Think about who’s on the other side of the fence, and which way the doors face.'),
              ('Wall space', 'Glass on two sides leaves less wall. Decide where the screen and seating go first.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

PF: {'nav': 'Wide room, four glass doors',
 'title': 'Large Garden Room with Four Glass Doors | Blue Mountain Projects',
 'short': 'Wide room, four glass doors',
 'desc': 'A wide black timber garden room built by Blue Mountain, with four full-height glass doors, lights in the overhang and long steps. See the details.',
 'h1': 'Wide black garden room with four glass doors',
 'lead': 'A long, simple building with one big opening in the middle.',
 'img': 'bifold',
 'card': 'A long front with one wide opening',
 'parent': 'PJ',
 'cta2': ('designer/', 'Design one like it'),
 'blocks': [('rows',
             'What you can see',
             '',
             [('Outside', 'Vertical black timber, with plain walls on both sides of the doors.'),
              ('Glass', 'Four tall glass doors in a row, in black frames.'),
              ('Light', 'Small lights set into the overhang above them.'),
              ('Steps', 'Two long steps running the full width of the doors.')]),
            ('split',
             'One wide opening',
             '<p>Putting all the glass in the middle keeps the design calm and leaves solid wall at both ends. That’s where shelves, a kitchenette, mirrors or a desk can go.</p><p>A wide room like this could suit a '
             'gym, a class, a studio or a big family room.</p>'),
            ('rows',
             'If you’d like one like it',
             'Things to think about before we visit.',
             [('Other uses', 'There’s wall at both ends, which suits a gym or a music room.'),
             ('How the doors open', 'Folding and sliding doors use space differently. Ask us which suits your room.'),
              ('Total size', 'Up to 30 m² can be exempt from planning, with your other sheds counted in. <a href="../{PL}/">See the rules</a>.'),
              ('Getting it in', 'We make the panels off site. Tell us how wide your side passage or gate is.')]),
            ('rows',
             'What comes with every room',
             'The same standard finish goes into every garden room we make.',
             [('Warmth', 'Natural fibre insulation in the walls, roof and floor, A-rated double glazing and a heater.'),
              ('Power and light', 'Four double sockets, four lights inside, three outside and a fuse board.'),
              ('Base', 'Galvanised steel piles, so there’s no concrete to pour.'),
              ('Your part', 'Paint the inside walls. We finish everything else. <a href="../{PR}/">See the full specification</a>.')]),
            ('html', '<p class="more">We can build one like this in Douglas, Carrigaline, Ringaskiddy, Kinsale, Midleton, Clonakilty and <a href="../{AR}/">across Cork</a>. <a href="../{PJ}/">See all our projects</a></p>')]},

AR: dict(nav='Areas', title='Garden Rooms: Carrigaline, Douglas, Midleton and All Cork | Blue Mountain', short='Areas we cover',
  desc='Garden rooms built in Cork city and county, including Douglas, Ballincollig, Carrigaline, Ringaskiddy, Kinsale, Midleton, Mallow and Clonakilty.',
  h1='Garden rooms across Cork', lead='We make every room in our workshop in Cork city and install it in your garden. Find your area below.', plain=True, cta2=('{PJ}/', 'See rooms we’ve built'),
  blocks=[
    ('rows', 'Cork city and suburbs', 'Cork City Council looks after planning here.', [
      ('Douglas', 'R in Douglas told us we “seemed to keep everything tidy and in order after a day working in the garden even a very muddy one”.'),
      ('Blackrock', 'Peter in Blackrock called it “the most stress-free building project that I have ever been involved in”.'),
      ('Wilton', 'We built a 4 by 3.5 metre home office here in September 2024. <a href="../{O}/">More about garden offices</a>.'),
      ('Ballincollig', 'Our windows are made here by Classic Windows, so your room starts out as a local one.')]),
    ('rows', 'Around the harbour and the coast', 'Cork County Council looks after planning here.', [
      ('Carrigaline', 'A garden room is a way to get an office, gym or playroom without changing the house. <a href="../{G}/">See what we build</a>.'),
      ('Ringaskiddy', 'If your garden is open to the wind off the harbour, tell us when we ring, so we can plan where the doors go.'),
      ('Kinsale', 'On a sloping garden, we measure the levels when we survey, so you’ll know how many steps you’d need.'),
      ('Clonakilty', 'Maeve in Clonakilty said we “arrived on time, and worked and installed our room efficiently and within the time frame”.'),
      ('Bantry', 'The panels are made in Cork city, so most of the work is done before we make the trip west.')]),
    ('rows', 'East and north Cork', 'Cork County Council looks after planning here too.', [
      ('Midleton', 'F Mc in Midleton has an office and store in one building, and says it’s “warm and cozy”.'),
      ('Mallow', 'Brian in Mallow got a “very high quality finish” on his outside room.')]),
    ('split', 'Somewhere else in Cork or Munster?', '<p>Ring us on <a href="tel:0863644077">086 364 4077</a> and ask. The survey and quote are free, and there’s no obligation.</p>'),
    ('faq', 'Local questions', [
      ('Are the planning rules the same in the city and the county?', 'Yes, the size and height rules are national. What changes is which council you ask if you want it confirmed in writing. <a href="../{PL}/">See the rules and who to contact</a>.'),
      ('How do you get the room into my garden?', 'We make it in panels off site, then put it together where it’s going. Tell us how wide your gate or side passage is.'),
      ('How long will you be there?', 'Usually two to three weeks on site once the ground is ready.')])]),

GA: dict(nav='Gallery', title='Garden Rooms Gallery | Photos of Rooms Built in Cork | Blue Mountain', short='Gallery',
  desc='Photos of finished garden rooms, offices, studios and extensions by Blue Mountain. See cedar and black timber rooms in real gardens.',
  h1='Rooms we’ve built', lead='Real rooms in real gardens. Tap a photo to see it bigger.', plain=True, cta2=('designer/', 'Design your garden room'),
  blocks=[('gallery',)]),

TE: dict(nav='Reviews', title='Garden Room Reviews | Blue Mountain Customers in Cork', short='Reviews',
  desc='What customers in Midleton, Blackrock, Wilton, Douglas, Mallow and Clonakilty say about their Blue Mountain garden rooms.',
  h1='What our customers say', lead='In their own words, from Midleton to Clonakilty.', plain=True, cta2=('{R}/', 'Leave a review'),
  blocks=[('reviews',), ('photo', 'store')]),

F: dict(nav='Questions', title='Garden Rooms Cork FAQ | Planning, Cost and Build Time | Blue Mountain', short='Questions and answers',
  desc='Straight answers about garden rooms in Cork: planning permission, prices, insulation, build time, foundations and garden homes.',
  h1='Garden rooms in Cork: your questions answered', lead='If yours isn’t here, ring us on <a href="tel:0863644077">086 364 4077</a>.', plain=True, cta2=('designer/', 'Design your garden room'), schema='faq',
  blocks=[
    ('faq', 'Planning', [
      ('Do I need planning permission for a garden room in Cork?', 'Usually not up to 30 m², as long as your sheds and garden rooms add up to 30 m² or less, it’s behind the front of the house, 25 m² of private garden is left open and a flat roof is no higher than 3 metres. It can’t be lived or slept in. <a href="../{PL}/">See the full summary</a>.'),
      ('Can someone live in a garden room?', 'No. For that you need a garden home. One of 32 to 45 m² in your own back garden can be exempt from planning permission if it meets the conditions. <a href="../{M}/">See modular homes</a>.'),
      ('When did the rules change?', 'On 27 July 2026. Older advice online often gives 25 m² as the limit for a garden room.'),
      ('Who can confirm it for my house?', 'Your local authority’s planning office. We’ll go through the conditions with you first, so you know what to ask.')]),
    ('faq', 'Cost', [
      ('How much does a garden room cost?', 'Finished rooms start at €25,250 including VAT. Size, ground and finish all change the price, so we quote for each one. <a href="../{PR}/">See what’s included</a>.'),
      ('Is the quote free?', 'Yes. We ring you, then visit to survey the garden. There’s no charge and no obligation.')]),
    ('faq', 'The build', [
      ('How long does it take to build?', 'Usually two to three weeks on site once the ground is ready.'),
      ('Will you be pouring concrete?', 'No. The room sits on galvanised steel piles, which barely disturb the ground.'),
      ('Will the garden be a mess?', 'The panels are made off site, so there’s much less work in your garden. Peter in Blackrock told us it was “left spotless at the end of every working day”.'),
      ('What do I have to do myself?', 'Paint the inside walls. We finish everything else.')]),
    ('faq', 'Living with it', [
      ('Is it warm enough to use in winter?', 'Yes. It has natural fibre insulation in the walls, roof and floor, A-rated double glazing and an electric heater.'),
      ('How long will the timber last?', 'Our cedar cladding is expected to last up to 40 years, and charred larch 60 to 70 years.'),
      ('Is a garden room better than a log cabin?', 'For use all year, look for insulation in the walls, roof and floor. For a summer room, a simple cabin may be enough. <a href="../{LC}/">See how they compare</a>.'),
      ('What can I use it for?', 'An office, studio, gym, games room, sitting room or workshop. Many people put a store at one end.'),
      ('How green is it?', 'A 12 m² room stores more carbon in its materials than is released in making them. <a href="../{S}/">See the figures</a>.')]),
    ('faq', 'Where we work', [
      ('Which areas do you cover?', 'Cork city, Douglas, Ballincollig, Carrigaline, Kinsale, Midleton, Mallow, Clonakilty, Bantry and the wider Munster region.')])]),

PL: dict(nav='Planning permission', title='Garden Room Planning Permission Ireland: 2026 Rules | Blue Mountain', short='Planning permission',
  desc='Do you need planning permission for a garden room in Ireland? The rules since 27 July 2026, how to check your garden, and who to ask in Cork.',
  h1='Do you need planning permission for a garden room?', lead='Usually not, up to 30 m². The rules changed on 27 July 2026. Here they are in plain English, with how to get an answer in writing in Cork.',
  plain=True, cta2=('designer/', 'Design your garden room'),
  blocks=[
    ('html', '<section class="wrap sec"><h2>The rules at a glance</h2><div class="tb fit"><table><thead><tr><td></td><th scope="col">Garden room</th><th scope="col">Garden home</th></tr></thead><tbody><tr><th scope="row">What it’s for</th><td>An office, studio, gym or games room. Not for living in</td><td>A small home, used along with the main house</td></tr><tr><th scope="row">Size without permission</th><td>Up to 30 m², with your other sheds and garden rooms counted in</td><td>32 to 45 m² of floor space inside</td></tr><tr><th scope="row">Where it goes</th><td>Behind the front wall of the house</td><td>In the back garden, at least 0.6 m from the boundary</td></tr><tr><th scope="row">Height</th><td>3 m, or 4 m with a tiled or slated pitched roof</td><td>3 m, or 4 m with a tiled or slated pitched roof</td></tr><tr><th scope="row">Garden left open</th><td>At least 25 m², private, behind or beside the house</td><td>At least 25 m², private</td></tr><tr><th scope="row">Telling the council</th><td>No notice needed if it meets every condition</td><td>Written notice at least 14 days before work starts</td></tr><tr><th scope="row">Time limit</th><td>None</td><td>Started and finished by 31 December 2030</td></tr></tbody></table></div></section>'),
    ('rows', 'Check your own garden', 'For a garden room, you need a yes to all of these. Then confirm your own case with your council before you build.', [('Is it behind the front of the house?', 'It can go behind or beside the house, but not in front of it. If it’s beside the house, the outside finish has to match.'), ('Is the total 30 m² or less?', 'Measure the sheds, garage or garden room you already have and add the new one. A 10 m² shed leaves you 20 m².'), ('Will 25 m² of garden be left?', 'That’s private open space behind or beside the house, about 5 by 5 metres.'), ('Is it low enough?', 'A flat roof can be up to 3 metres high.'), ('Is it for everyday use of the house?', 'Working, painting, exercise and music are the usual ones. Nobody can live or sleep in it.')]),
    ('split', 'If the answer to one is no', '<p>It doesn’t always mean a planning application. A smaller room, a different spot or taking down an old shed can be enough. We’ll look at that with you when we visit.</p><p>If it still doesn’t fit, you’ll need planning permission before any work starts. Protected houses, conservation areas and conditions on an older permission can also change the answer, so ask the council first if any of those might apply to you.</p>'),
    ('rows', 'Get it in writing in Cork', 'You don’t have to ask, but a written answer is handy if you ever sell the house. Both Cork councils currently charge €80.', [('Cork city', 'Ask <a href="https://www.corkcity.ie/en/council-services/services/planning/planning-application-process/exempted-development/" target="_blank" rel="noopener">Cork City Council</a> for a declaration on exempted development. Its page has the current forms.'), ('Cork county', 'Ask <a href="https://www.corkcoco.ie/en/resident/planning-and-development/exempted-development-applications-and-decisions" target="_blank" rel="noopener">Cork County Council</a> for a Section 10 declaration. Older guides call this a Section 5.'), ('What to send', 'The form, the fee, a description of what you want to build, and a site plan and drawings.')]),
    ('split', 'If you want someone to live in it', '<p>A garden room can’t be a bedroom or a granny flat. For that you need a garden home, which has its own exemption and more conditions.</p><p>The main house has to be the owner’s main home. The garden home shares its water, waste and power connections, can’t be sold separately, can’t be used for short-term letting, and must meet building regulations, including fire safety.</p><p><a href="../{M}/">See our modular homes</a></p>'),
    ('faq', 'Planning questions', [('Is the limit 25 m² or 30 m²?', '30 m². It was 25 m² until 27 July 2026, and many websites still show the old figure.'), ('Can I work from a garden room?', 'Yes, a home office for yourself is one of the most common uses. If clients or staff will be coming and going, ask your council first, because business use can change the answer.'), ('Do my sheds count towards the 45 m² for a garden home?', 'The Department of Housing’s note of November 2026 says only an earlier garden home counts, not other sheds. Some guides still say otherwise, so ask your council to confirm it. You still need 25 m² of private garden left open once everything is counted.'), ('Can I put a garden room in front of my house?', 'Not without planning permission.'), ('Will you check it for me?', 'We’ll go through the conditions with you when we visit, at no charge. Your council has the final say.')]),
    ('split', 'Where this comes from', '<p>The official rules for <a href="{RULES_ROOM}" target="_blank" rel="noopener">garden rooms (S.I. 338 of 2026)</a> and <a href="{RULES}" target="_blank" rel="noopener">garden homes (S.I. 340 of 2026)</a>, and the Department of Housing’s <a href="https://assets.gov.ie/static/documents/e1856a9a/PLR_05-2026_SI_340_of_2026_Class_3A_-_Detached_house_in_the_rear_garden_of_a_principal_house.pdf" target="_blank" rel="noopener">note on garden homes, 6 November 2026</a>. This is a summary, not legal advice, and other conditions apply. Please confirm your own case with your council before you build.</p><p>Last checked 30 December 2026.</p>')]),

LC: dict(nav='Log cabins', title='Log Cabin or Garden Room? How to Choose in Ireland | Blue Mountain', short='Log cabin or garden room?',
  desc='Thinking about a log cabin in Ireland? How it compares with an insulated garden room for warmth, upkeep, foundations and planning permission.',
  h1='Log cabin or insulated garden room?', lead='They can look alike in a photo, but they’re built in different ways. Here’s how to tell which one suits what you want to do.',
  img='trestle', cta2=('designer/', 'Design your garden room'),
  blocks=[
    ('split', 'The short answer', '<p>If you want somewhere for summer evenings or a hobby you do now and then, a simple log cabin may be all you need. If you want to work, train or relax in it all year, look for insulation in the walls, roof and floor, whatever the building is called.</p><p>We don’t build log cabins. We build timber framed garden rooms, so we’ve tried to be fair about where each one fits.</p>'),
    ('html', '''<section class="wrap sec"><h2>How they compare</h2><div class="tb fit"><table><thead><tr><td></td><th scope="col">Traditional log cabin</th><th scope="col">Our garden room</th></tr></thead><tbody>
<tr><th scope="row">Walls</th><td>Solid timber logs or boards, stacked and locked at the corners</td><td>A timber frame filled with insulation, with cladding outside and plasterboard inside</td></tr>
<tr><th scope="row">Insulation</th><td>Often the timber itself. Some have more added, so ask</td><td>Natural fibre in the walls, roof and floor</td></tr>
<tr><th scope="row">Movement</th><td>Stacked logs settle, so doors and windows need an allowance for it</td><td>The walls are a fixed frame, not stacked logs</td></tr>
<tr><th scope="row">Base</th><td>Often a concrete slab</td><td>Galvanised steel piles, with no concrete</td></tr>
<tr><th scope="row">Inside</th><td>Usually bare timber</td><td>Smooth walls, ready to paint</td></tr>
<tr><th scope="row">Planning</th><td colspan="2">The same rules for both</td></tr></tbody></table></div><p class="lead2" style="margin:20px 0 0">Log cabins vary a lot. Some makers use double walls and insulated roofs, so compare the actual specification.</p></section>'''),
    ('say', 2, 'I was looking for a contemporary finish that didn’t look like a shed or log cabin style unit'),
    ('rows', 'What to ask before you buy either one', 'Ask every company the same questions and the quotes become much easier to compare.', [
      ('What’s in the walls, roof and floor?', 'Ask for the type of insulation and how thick it is in each one. A thick log is not the same as an insulated wall.'),
      ('What happens to rain that gets behind the outside boards?', 'Ours has a breathable membrane and an air gap, so the walls can dry out.'),
      ('What does it sit on, and is that in the price?', 'A concrete base can be a separate job with a separate bill. Our piles are part of the room.'),
      ('Are the electrics included?', 'Check for sockets, lights, heating and the fuse board. <a href="../{PR}/">See what we include</a>.'),
      ('Who puts it up?', 'Some cabins arrive as a kit for you to build. We make and install ours ourselves.'),
      ('How will the outside age?', 'Ask what timber it is, how long it should last and how often it needs treating.')]),
    ('photo', 'studio'),
    ('split', 'Less material for the same space', '<p>An independent assessment by Sustineo compared our 12 m² room with a log cabin of the same size on a concrete base. By weight, ours used 71% less material.</p><p>The timber and natural materials in our room also store more carbon than is released in making them. <a href="../{S}/">See the carbon figures</a>.</p>'),
    ('faq', 'Log cabin questions', [
      ('Do I need planning permission for a log cabin in Ireland?', 'The rules look at size, height, position and use, not at whether it’s made of logs. Since 27 July 2026 a cabin or garden room can usually be up to 30 m² without permission, counting your other sheds, if it meets the other conditions. <a href="../{PL}/">See the rules</a>.'),
      ('Can I live in a log cabin in my garden?', 'Not under the garden room rules, which don’t allow anyone to live in it. A garden home of 32 to 45 m² has its own exemption with more conditions, including building regulations. <a href="../{M}/">See modular homes</a>.'),
      ('Is a log cabin warm enough in winter?', 'It depends on the insulation, especially in the roof and floor, and on the doors and windows. Ask for the details in writing if you plan to use it every day.'),
      ('How long does timber cladding last?', 'Our cedar cladding is expected to last up to 40 years, and charred larch 60 to 70 years.'),
      ('Can a garden room look like a cabin?', 'Yes. Ours are clad in real timber, in cedar, larch or a black finish. You can try the look in our <a href="../designer/">free designer</a>.')]),
    ('split', 'Where this comes from', '<p>The planning points follow the official <a href="{RULES_ROOM}" target="_blank" rel="noopener">garden room rules (S.I. 338 of 2026)</a>. The points on stacked logs and settling follow the Finnish timber body’s <a href="https://puuinfo.fi/puutieto/timber-construction/log-construction/?lang=en" target="_blank" rel="noopener">guide to log construction</a>. This is a summary, so please confirm your own case with your council before you build.</p>')]),

A: dict(nav='About', title='About Blue Mountain Garden Rooms | Garden Room Builders in Cork', short='About us',
  desc='Blue Mountain designs, makes and installs timber garden rooms and modular homes from its base at Marina Commercial Park in Cork.',
  h1='Garden room builders in Cork', lead='We design, make and install timber garden rooms and small homes from Marina Commercial Park in Cork city.',
  img='stones', cta2=('{CO}/', 'Contact us'),
  blocks=[
    ('split', 'Why we started', '<p>More people wanted space to work at home, and most of what was for sale was a shed or a log cabin. We thought a room in the garden should be as warm and well made as a room in the house, and that it could be built without pouring concrete.</p><p>That’s still what we do. Conor and the team look after each job from the first call to the day you get the key.</p>'),
    ('rows', 'What we look after', '', [
      ('Survey and design', 'We visit, measure and agree the design with you.'),
      ('Making it', 'Timber frame, insulation and panels, made off site.'),
      ('Installing it', 'Piles, assembly, glazing and cladding.'),
      ('Finishing it', 'Electrics, lights, floor, skirting and walls ready to paint.')]),
    ('photo', 'trestle'),
    ('split', 'We shop local', '<p>Our insulation is made in Cork by <a href="https://www.ecocel.ie/" target="_blank" rel="noopener">Ecocel</a> and our windows are made in Ballincollig by <a href="https://classicwindows.ie/" target="_blank" rel="noopener">Classic Windows</a>. We also buy from MD O’Shea, Cork Builders Providers, Brooks and Pat McDonnell Paints.</p><p>We share ideas and best practice with <a href="https://www.roomsoutside.ie/" target="_blank" rel="noopener">Rooms Outside</a> in Dublin.</p>'),
    ('split', 'Where we work', '<p>Cork city, Douglas, Ballincollig, Carrigaline, Kinsale, Midleton, Mallow, Clonakilty, Bantry and the wider Munster region.</p>'),
    ('say', 3, 'From beginning to end they were always true to their word.')]),

CO: dict(nav='Contact', title='Contact Blue Mountain Garden Rooms | Cork | 086 364 4077', short='Contact us',
  desc='Ring 086 364 4077, email or send a message to Blue Mountain Garden Rooms, Marina Commercial Park, Centre Park Road, Cork, T12 X4YW.',
  h1='Contact us', lead='Ring Conor and the team, or send a message and we’ll get back to you.', plain=True, nolead=True, cta2=None,
  blocks=[('contact',)]),

R: dict(nav='Leave a review', title='Leave a Review | Blue Mountain Garden Rooms', short='Leave a review',
  desc='Had a room built by Blue Mountain? Tell us how it went.',
  h1='Tell us how we did', lead='If we built a room for you, we’d love to hear about it. It helps other people decide.', plain=True, nolead=True, cta2=None,
  blocks=[('review',)]),

PV: dict(nav='Privacy policy', title='Privacy Policy | Blue Mountain Garden Rooms', short='Privacy policy',
  desc='What Blue Mountain Garden Rooms does with the details you send through this website, and your rights over them.',
  h1='Privacy policy', lead='What we collect, why, and what you can ask us to do with it.', plain=True, nolead=True, cta2=None, noquote=True,
  blocks=[('html', '''<section class="wrap sec prose">
<h2>Who we are</h2><p>Blue Mountain Garden Rooms, Marina Commercial Park, Centre Park Road, Cork, T12 X4YW. For anything about your details, email <a href="mailto:bluemountaingardenrooms123@gmail.com">bluemountaingardenrooms123@gmail.com</a> or ring <a href="tel:0863644077">086 364 4077</a>.</p>
<h2>What you send us</h2><p>When you ask for a quote, send a message or leave a review, we receive what you type in: your name, phone number, email address, area and what you’re asking about. If you use one of our designers, your design, its pictures and the floor plan come too.</p>
<p>We use this to answer you, prepare your quote and carry out any work you ask for. We only send you news and offers if you tick the box to agree, and you can stop them at any time by telling us.</p><p>We only publish a review if you’ve agreed to it.</p>
<h2>Photos of your garden</h2><p>If you add a photo of your garden to a designer, it stays on your own device. It’s only sent to us if you choose to include it with your quote request.</p>
<h2>What’s kept in your browser</h2><p>Our designers save your designs in your browser so they’re there when you come back. They aren’t sent to us until you ask for a quote. Clearing your browser’s data removes them.</p><p>This website doesn’t use advertising or analytics cookies.</p>
<h2>Who else handles it</h2><p>Requests are delivered through Google’s services and kept in our Gmail account. The website is hosted by GitHub, which records technical details such as your IP address to keep the service secure. If you share a design on WhatsApp, WhatsApp’s own privacy policy applies. Google, GitHub and WhatsApp may handle information outside the EU under their own safeguards. We don’t sell your details.</p>
<h2>How long we keep it</h2><p>We keep enquiries for as long as we need them to deal with your request, and records of work for as long as the law requires.</p>
<h2>Your rights</h2><p>We rely on your request to us to handle your enquiry, and on your consent for news and offers. You can ask to see, correct or delete the details we hold, ask us to stop using them, or ask for a copy. Email us and we’ll reply within a month.</p><p>If you aren’t happy with how we’ve handled your details, you can complain to the <a href="https://www.dataprotection.ie/" target="_blank" rel="noopener">Data Protection Commission</a>.</p>
<p class="upd">Last updated 27 December 2026</p></section>''')]),
}

# Old addresses that now lead somewhere else.
REDIRECTS = {
    'customer-testimonials': TE + '/', 'tiny-homes-ireland': T + '/', 'contact-us': CO + '/', 'prices-specification': PR + '/',
    'thank-you': '', 'blog': '', 'garden-office-ireland': O + '/',
    **{'testimonials/' + s: TE + '/' for s in ('f-mc-midleton', 'conor-wilton', 'peter-blackrock', 'brian-mallow', 'rory-cork', 'maeve-clonakilty', 'r-douglas')},
}
