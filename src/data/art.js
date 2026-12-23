import artOrder from './art-order.json';

/*
  Gallery images come from src/assets/art-web/, not src/assets/art/.

  The masters are 250 MB of camera JPEGs and full-res PNGs -- right to keep,
  wrong to serve. `npm run art` (wired to predev/prebuild) re-encodes each one
  into a 1000px .thumb.webp and a 2200px .full.webp, named

      <Folder>__<file>.<variant>.webp

  so nothing under assets/art/ is ever bundled. If a folder comes back empty,
  the derivatives haven't been built -- run `npm run art`.
*/
const artWebModules = import.meta.glob('../assets/art-web/*.webp', {
  eager: true,
  import: 'default',
});

// Images run in filename order. `lead` names a file (without extension) to
// pull to the front -- the first image is the card's cover.
function variants(folderName, variant, lead) {
  const prefix = `../assets/art-web/${folderName}__`;
  const suffix = `.${variant}.webp`;
  const leadPath = lead && `${prefix}${lead}${suffix}`;
  return Object.entries(artWebModules)
    .filter(([path]) => path.startsWith(prefix) && path.endsWith(suffix))
    .sort(([a], [b]) => (b === leadPath) - (a === leadPath) || a.localeCompare(b))
    .map(([, url]) => url);
}

/** Full-size images for lightboxes and detail views. */
function getImages(folderName, lead) {
  return variants(folderName, 'full', lead);
}

/** Matching grid-sized images, index-for-index with getImages(). */
function getThumbs(folderName, lead) {
  return variants(folderName, 'thumb', lead);
}

/*
  `medium` is the full description shown on each card; `tags` are the broader
  groups behind the filter buttons on the visual art tab.
*/
const visualArtEntries = [
  {
    id: 1,
    title: 'Moving On',
    medium: 'Embroidery, Dye, Paint, Old Letters on Button Up',
    tags: ['Textile', 'Mixed Media'],
    year: '2025',
    dimensions: '25" x 55" x 1"',
    description: 'Reimagining an item gifted to me by someone I once loved, with new hope for who I can become without them. An acceptance of the slow process of healing from a traumatic event, and a reflection on the ways we carry our past selves as we move forward.',
    images: getImages('Moving On'),
    thumbs: getThumbs('Moving On'),
    color: '#bcb0dc',
    size: 'tall',
  },
  {
    id: 14,
    title: 'Pigeons',
    medium: 'Silkscreen and Digital',
    tags: ['Silkscreen', 'Digital'],
    year: '2025',
    dimensions: '9" x 12"',
    description: 'My first full CMYK silkscreen print, two pigeons grab hands, gushing out connected arteries.',
    images: getImages('Pigeons', 'IMG_3159'),
    thumbs: getThumbs('Pigeons', 'IMG_3159'),
    color: '#cbd4a4',
    size: 'tall',
  },
  {
    id: 3,
    title: 'Becoming',
    medium: 'Watercolor',
    tags: ['Painting'],
    year: '2025',
    dimensions: '40" x 56"',
    description: 'A triple self-portrait reflecting on the interconnectedness of the past, present, and future self, and the cyclical nature of life and artistic growth, a part two to my high school senior piece "Entangled".',
    images: getImages('Becoming', 'IMG_4188'),
    thumbs: getThumbs('Becoming', 'IMG_4188'),
    color: '#e5a893',
    size: 'tall',
  },
  {
    id: 16,
    title: 'Sketches',
    medium: 'Pencil, Colored Pencil, Watercolor',
    tags: ['Drawing'],
    year: '2026',
    dimensions: '8" x 10"',
    description: 'A collection of sketches exploring various themes and techniques.',
    images: getImages('Sketches', 'IMG_6761'),
    thumbs: getThumbs('Sketches', 'IMG_6761'),
    color: '#d98b83',
    size: 'wide',
  },
  {
    id: 2,
    title: 'Acrylic Paintings',
    medium: 'Acrylic',
    tags: ['Painting'],
    year: '2023',
    dimensions: 'around 6" - 12"',
    description: 'Various practice paintings.',
    images: getImages('Acrylic Paintings'),
    thumbs: getThumbs('Acrylic Paintings'),
    color: '#d98b83',
    size: 'tall',
  },
  {
    id: 4,
    title: 'By the Pond',
    medium: 'Digital and Paper Tunnel Book',
    tags: ['Digital', 'Book Arts'],
    year: '2025',
    dimensions: '12" x 12" x 3" and 12" x 12"',
    description: 'A sweet painting of a girl sitting in a pond, used to create a tunnel book of the same scene to explore the image with depth.',
    images: getImages('By the Pond'),
    thumbs: getThumbs('By the Pond'),
    color: '#9dc2d4',
    size: 'square',
  },
  {
    id: 11,
    title: 'Monoprints',
    medium: 'Silkscreen',
    tags: ['Silkscreen'],
    year: '2026',
    dimensions: '8"x10"',
    description: 'A fun experiment in monoprints and ghost monoprints.',
    images: getImages('Monoprints'),
    thumbs: getThumbs('Monoprints'),
    color: '#a8b78d',
    size: 'wide',
  },
  {
    id: 19,
    title: 'Digital Paintings',
    medium: 'Digital',
    tags: ['Digital', 'Painting'],
    year: '2025',
    dimensions: 'Various',
    description: 'An ongoing set of digital paintings — friends, pets, and quiet domestic scenes painted between larger projects.',
    images: getImages('Digital Paintings'),
    thumbs: getThumbs('Digital Paintings'),
    color: '#8e8ad4',
    size: 'tall',
  },
  {
    id: 12,
    title: 'A Handful',
    medium: 'Ceramics',
    tags: ['Sculpture'],
    year: '2026',
    dimensions: '6" x 2" x 3"',
    description: 'A quick exercise in hand-building (in both ways) to create a piece reflecting on my struggle with carpal tunnel.',
    images: getImages('A Handful'),
    thumbs: getThumbs('A Handful'),
    color: '#efc98d',
    size: 'wide',
  },
  {
    id: 5,
    title: 'Egghunt',
    medium: 'Silkscreen',
    tags: ['Silkscreen'],
    year: '2026',
    dimensions: '8" x 10"',
    description: 'A silkscreen print about searching, and about what we are willing to turn over to find something small and hidden.',
    images: getImages('Egghunt'),
    thumbs: getThumbs('Egghunt'),
    color: '#cbd4a4',
    size: 'tall',
  },
  {
    id: 6,
    title: 'Fireflies',
    medium: 'Silkscreen',
    tags: ['Silkscreen'],
    year: '2026',
    dimensions: '8" x 10"',
    description: 'A print companion to the poem of the same name — an evening of blinking leaves, roadside dust, and flecks of gold.',
    images: getImages('Fireflies'),
    thumbs: getThumbs('Fireflies'),
    color: '#a8b78d',
    size: 'square',
  },
  {
    id: 7,
    title: 'Geese',
    medium: 'Silkscreen',
    tags: ['Silkscreen'],
    year: '2026',
    dimensions: '6" x 4"',
    description: 'Many geese.',
    images: getImages('Geese'),
    thumbs: getThumbs('Geese'),
    color: '#bcb0dc',
    size: 'wide',
  },
  {
    id: 8,
    title: "Heart's Content",
    medium: 'Silkscreen',
    year: '2026',
    dimensions: '10"x14"',
    description: 'A common motif in my work, now in silkscreen form, a woman gouges her heart out and eats it.',
    images: getImages("Heart's Content", 'IMG_4272'),
    thumbs: getThumbs("Heart's Content", 'IMG_4272'),
    color: '#e5a893',
    size: 'tall',
  },
  {
    id: 9,
    title: 'Little Home',
    medium: 'Sculpture',
    tags: ['Sculpture'],
    year: '2025',
    dimensions: '12"x12"x12"',
    description: 'A miniature house designed for Mary Oliver, complete with a floor made of leaves, tiny readable poetry books, soft warm colors, and small birds.',
    images: getImages('Little Home'),
    thumbs: getThumbs('Little Home'),
    color: '#efc98d',
    size: 'square',
  },
  {
    id: 10,
    title: 'Little Things I Love About Humans',
    medium: 'Wood, Clay, Paint, Thread, Mixed Media',
    tags: ['Sculpture', 'Mixed Media'],
    year: '2025',
    dimensions: '6"x12"x6"',
    description: 'A celebration of the people who make my life special, each wrapped in a note that reminds me of them, created with laser cut slabs of wood, designed in Illustrator and hand-painted.',
    images: getImages('Little Things I Love About Humans', 'IMG_3058'),
    thumbs: getThumbs('Little Things I Love About Humans', 'IMG_3058'),
    color: '#a7bad6',
    size: 'wide',
  },
  {
    id: 13,
    title: 'Passengers',
    medium: 'Paper and Clay Sculpture',
    tags: ['Sculpture'],
    year: '2026',
    dimensions: '36" x 36" x 24"',
    description: 'A piece about exploitation, based on the extinction of the passenger pigeon. While passenger pigeons were not cognizant or powerful enough to escape human violence, often we have the power to choose our own safety. I chose to create a fragile, ephemeral sculpture of my own proportions with a gaping center to recreate how I have denied myself agency in times of vulnerability, and vow to value self-determination.',
    images: getImages('Passengers'),
    thumbs: getThumbs('Passengers'),
    color: '#9dc2d4',
    size: 'wide',
  },
  {
    id: 15,
    title: 'Scraps',
    medium: 'Silkscreen and Cyanotype',
    tags: ['Silkscreen'],
    year: '2026',
    dimensions: '60" x 66"',
    description: 'Using pieces of my previous artwork, I created a large-scale silkscreen and cyanotype print to repurpose old materials.',
    images: getImages('Scraps'),
    thumbs: getThumbs('Scraps'),
    color: '#efc98d',
    size: 'square',
  },
  {
    id: 17,
    title: 'Thank You',
    medium: 'Silkscreen',
    tags: ['Silkscreen', 'Book Arts'],
    year: '2026',
    dimensions: '5.5" x 7"',
    description: 'An edition of 16 books, each page contains a poem I wrote in the last year, printed with silkscreen.',
    images: getImages('Thank You'),
    thumbs: getThumbs('Thank You'),
    color: '#e5a893',
    size: 'tall',
  },
  {
    id: 18,
    title: 'Open-Hearted: Thesis Setup',
    medium: 'Silkscreen, Photography, Handbound Book',
    tags: ['Silkscreen', 'Book Arts'],
    year: '2026',
    dimensions: '',
    description: 'The front corner of my thesis setup, featuring my first silkscreen this semester, a daily sketchbook that I handbound, and using a wall from my Little House as a backdrop.',
    images: getImages('Thesis Setup'),
    thumbs: getThumbs('Thesis Setup'),
    color: '#a7bad6',
    size: 'square',
  },
  {
    id: 20,
    title: '(F)light',
    medium: 'Cut Translucent Acrylic Installation',
    tags: ['Installation'],
    year: '2023',
    dimensions: '10\' x 10\'',
    description: 'An experiment with the laser cutter to create work that interacts with light and space.',
    images: getImages('(F)light', 'B5A1CA0F-9253-460B-8ACD-8DFBD921A9F3'),
    thumbs: getThumbs('(F)light', 'B5A1CA0F-9253-460B-8ACD-8DFBD921A9F3'),
    color: '#e9a6c8',
    size: 'tall',
  },
  {
    id: 21,
    title: 'Feeling Blue',
    medium: 'Cyanotype Collage',
    tags: ['Mixed Media'],
    year: '2024',
    dimensions: '3\' x 2\'',
    description: 'An experiment with cyanotype collage techniques.',
    images: getImages('Feeling Blue'),
    thumbs: getThumbs('Feeling Blue'),
    color: '#a7bad6',
    size: 'tall',
  },
  {
    id: 22,
    title: 'Finch In the Park',
    medium: 'Linocut',
    tags: ['Printmaking'],
    year: '2024',
    dimensions: '12" x 12"',
    description: 'A piece about the many symbols I associate with people I hold dear, as a repeating wallpaper.',
    images: getImages('Finch In the Park', 'IMG_2190'),
    thumbs: getThumbs('Finch In the Park', 'IMG_2190'),
    color: '#9dc2d4',
    size: 'square',
  },
  {
    id: 23,
    title: 'In the Forest',
    medium: 'Lithograph',
    tags: ['Printmaking'],
    year: '2023',
    dimensions: '16" x 12"',
    description: 'A wooded area I stumbled upon during a trip to Ireland as a teenager.',
    images: getImages('In the Forest'),
    thumbs: getThumbs('In the Forest'),
    color: '#cbd4a4',
    size: 'wide',
  },
  {
    id: 24,
    title: 'Jack and Zoe',
    medium: 'Lithograph',
    tags: ['Printmaking'],
    year: '2023',
    dimensions: '12" x 12"',
    description: 'A tender moment of my friends, Jack and Zoe, sleeping peacefully on my dorm floor.',
    images: getImages('Jack and Zoe'),
    thumbs: getThumbs('Jack and Zoe'),
    color: '#d8c3a5',
    size: 'square',
  },
  {
    id: 25,
    title: 'Love Comes Naturally Mural',
    medium: 'Mural',
    tags: ['Painting'],
    year: '2021',
    dimensions: '70\' x 10\'',
    description: 'A collaborative mural project exploring themes of love and community, painted with Gyöngy Szászvárosi and Kyra Kramer.',
    images: getImages('Love Comes Naturally Mural'),
    thumbs: getThumbs('Love Comes Naturally Mural'),
    color: '#a3c4bc',
    size: 'wide',
  },
];

/*
  Gallery order lives in art-order.json, a list of titles. Run `npm run dev`
  and use "arrange" on the art page to drag pieces around and save -- that
  rewrites the file. Anything missing from it lands at the end.
*/
const rank = (piece) => {
  const i = artOrder.indexOf(piece.title);
  return i === -1 ? artOrder.length : i;
};
export const visualArt = [...visualArtEntries].sort((a, b) => rank(a) - rank(b));

/*
  Writing is listed newest first. Dates are "Month YYYY"; poems from the same
  month fall back to id, so a later addition sits above an earlier one. The
  writing grid and the prev/next links on each poem both follow this order.
  `tags` drive the filter buttons on the writing tab.

  Every piece belongs to a `collection` (see writingCollections below); the
  writing tab shows one section per collection, and prev/next stays inside it.
  A poem in two collections is two entries with their own ids.

  Poems can also carry an optional `layout`:
    align:   'center' to centre the poem (and its header) on the page
    columns: groups of stanzas to set side by side, each named by the
             stanza's first line, e.g. [['4a.', '4b.']]
    right:   stanzas to set right-aligned, each named by its first line
    rightLines: runs of lines to right-align, [firstLine, lastLine]; a run
             may cross stanza breaks
    indent:  stanzas to indent by a tab, each named by its first line
*/
export const writingCollections = ['Morsel', 'Thank You'];

const writingEntries = [
  /* ───────────── Morsel ───────────── */
  {
    id: 23,
    collection: 'Morsel',
    title: 'Daily Affirmations',
    genre: 'Poetry',
    tags: ['Nature', 'Pain', 'Acceptance', 'Lyric'],
    date: 'December 2026',
    excerpt: 'You can’t take from the river.',
    readTime: '1 min read',
    color: '#e5a893',
    content: `You can’t take from the river.
No matter how many times you reach in,
the earth will still feel your shivering arms,
your wrinkled fingers, heavy with algae from the bank,
and keep its course.

The wind and water will ask
for it back, but you,
determined to learn to make food from the sun,
will hold it cupped between your hands
until the lyngbya dies
and takes your skin with it.

There will come a morning of still air
when you think you've won
and you're covered in scabs,
but the wind will come back,
strip you cold and dry,
and it will keep asking.
`,
  },
  {
    id: 2,
    collection: 'Morsel',
    title: 'Forgetful (A Florida Mouse)',
    genre: 'Poetry',
    tags: ['Abuse', 'Allegory', 'Lyric'],
    date: 'January 2026',
    excerpt: 'It is only safe to forage under the cover of stars.',
    readTime: '1 min read',
    color: '#bcb0dc',
    content: `It is only safe to forage under the cover of stars.
Yes—when He awakens, a fact I cannot escape.
Yes, each night I leave scrawny footprints, I find His precious, tufted wings.
I know His comings, His goings. Once we were entwined in pointed
nests, full of acorns, full of His great warmth. He gave fewer feathers,
pecked more fur from my skin, asked for more spoils.
Sometimes, I can give. Sometimes, your tail becomes a nest.
Every time, He will need. And He said He loved me, so it was true.
I lost balance, then my shallow meat, but I gained something—
He said—so it was true. No. Even though He left my cold bones,
I still need acorns. Under the faint light, I fill my mouth—
two beady eyes open to darkness. I drop just one.
`,
  },
  {
    id: 3,
    collection: 'Morsel',
    title: 'Fireflies',
    genre: 'Poetry',
    tags: ['Nature', 'Loss', 'Lyric'],
    date: 'January 2026',
    excerpt: 'Another night, you said, / another night.',
    readTime: '1 min read',
    color: '#a8b78d',
    content: `In the sticky air you hated,
in pine straw melting into waxy puddles,
they took turns lighting, bruising,
resisting dusk.

Can I have this dance?

They whispered, hummed
waltzing around oaks, swaying
between blinking flecks of yarrow.

One arm stretched by groceries,
one linked with mine, you
tugged towards the big light
drawing our return to the hotel
at my plea, softening
for only a little
longer.

Can I hold this in my fist,
keep it in a jar around my neck?

Another night, you said,
another night.

The air turned cold as you got smaller
brighter, and vanished
behind a sliding door.
Each tiny body dimmed,
grew sluggish, ceased blinking.

The lobby went dark.
`,
  },
  {
    id: 24,
    collection: 'Morsel',
    title: 'Or Current Resident',
    genre: 'Poetry',
    tags: ['Loss', 'Pain', 'Surrealism'],
    date: 'December 2026',
    excerpt: 'until each new envelope / opened up its arms / and put me to sleep.',
    readTime: '1 min read',
    color: '#efc98d',
    content: `When I moved into my first apartment,
my joints still hurt.
Each day I brought it through the yellow door
with junk mail;

I split it in half
and tore, slowly,
as old tenants' credit card bills
spilled out one by one
sometimes with an ache
or not at all.

I stuffed it in my mouth, swallowed,
washed it down with grapefruit
dripping from my chin,
but it kept coming in the mailbox
and between my bones.

I couldn't eat it all
and the papers piled up,
so I covered my walls
in coupons and letters
and sewed it into tablecloths
and gave it a spot
on the right side of the bed
until each new envelope
opened up its arms
and put me to sleep.
`,
  },
  {
    id: 12,
    collection: 'Morsel',
    title: 'My Supposed “Dream Home”',
    genre: 'Poetry',
    tags: ['Intimacy', 'Humor', 'Transformation', 'Experimental'],
    date: 'October 2026',
    excerpt: 'It has a yellow door / with a creak and a person that laughs',
    readTime: '1 min read',
    color: '#f0b98a',
    content: `It has a yellow door
with a creak and a person that laughs
every time the shower stops
just when I've added the conditioner.

This afternoon
I baked a pumpkin pie
and a squash pie
and I bravely wiped their vomited excesses
from the oven until again, that sound crinkled
from your mouth into the walls.

I can hear it even when I'm here, holding pie guts and you're
ten feet away in the bed-bath-living room, giving me that mischievous smile,
the kind you only bring out for those big dogs wearing tiny shoes
and my persistently orange hands.

I go to the sink, scrub my skin
until it resembles something pink.
You say (you always say)
"You missed a spot,"
and with a raised eyebrow you
spread the mess around
the furniture,
the sun in the window,
your hands on my face,
even the once-yellow door,
everything’s

orange.
`,
  },
  {
    id: 5,
    collection: 'Morsel',
    title: 'A Week After My Birthday',
    genre: 'Poetry',
    tags: ['Loss', 'Memory', 'Minimalism', 'Lyric'],
    date: 'January 2026',
    excerpt: 'i opened a pomelo this morning and / seeds spilled and gripped the edges of the plate',
    readTime: '1 min read',
    color: '#cbd4a4',
    content: `i know you're busy. i know you have a lot going on—
what i mean to say is, i opened a pomelo this morning and
seeds spilled and gripped the edges of the plate,
juice dripped everywhere, my pants stained—
you would have laughed and
i would have remembered.

i'm not sure—
it's been a while, but
you're having a good day.
i hope
`,
  },
  {
    id: 30,
    collection: 'Morsel',
    title: 'The Last Day',
    genre: 'Poetry',
    tags: ['Nature', 'Transformation', 'Mortality', 'Surrealism'],
    date: 'January 2026',
    excerpt: 'The sturgeon take us, / and swim upstream again.',
    readTime: '1 min read',
    color: '#a6cee0',
    content: `Tonight the red sun

slithers around the river

to pry its way into my skull

and spill out through my eyes.

What can I do when it claws from above?
When the soil tightens around my feet?
First: take my sore limbs into the stream
and let them take root among pickerelweed.
Limpkins stretch spotted necks down,
dip their feathers in and emerge
swirling, full of apple snails
and the water in my leafy tendons.

The ground opens its great,
muddy mouth,
chews us gently,
and swallows my raveled arms.
The sturgeon take us,
and swim upstream again.
`,
  },
  {
    id: 7,
    collection: 'Morsel',
    title: 'On the Way to Queens',
    genre: 'Poetry',
    tags: ['Belonging', 'Memory', 'Contemporary', 'Lyric'],
    date: 'June 2026',
    excerpt: `one of us ripping the other's tender flesh / into strings between teeth.`,
    readTime: '1 min read',
    color: '#9aa1c8',
    content: `The guy on the corner of 45th and 6th sold me three mangoes for five dollars.

I’d never paid for them before,
never pulled one from a stand,
only from lime green trees
while they fell as if swimming through thick air
tossed from hands smaller than fruit,
nails caked with dirt.

Waiting for the 7, me and mangoes
picking at itchy, reddish skin
one of us ripping the other's tender flesh
into strings between teeth.
Strangers push through strangers
or sleep back-pressed to pillars
while a man's voice over the speaker drowns
in dripping juice
staining my button-down.
In my palm sits a sour, hard pit
and the 7 stops to let us on.
I toss what's left to hungry pigeons.
`,
  },
  {
    id: 8,
    collection: 'Morsel',
    title: 'Deus Ex Machina',
    genre: 'Poetry',
    tags: ['Attachment', 'Transformation', 'Humor', 'Fable', 'Prose'],
    date: 'July 2026',
    excerpt: `The pig plushie I took from the dumpster has one long tear right where its heart should be.`,
    readTime: '2 min read',
    color: '#c2a7e0',
    content: `The pig plushie I took from the dumpster has one long tear right where its heart should be.
Even so, it retains the sort of peace you only get from a permanently sewn-on smile.
I saw it perched on the corner, on a journey like Odysseus out of Ogygia,
and I couldn’t help but snatch it from its tragic fate, bring it safely to my bed.

Examining it, I found a bag embroidered under each eye and faded pinkish-gray cotton down,
so I spent a whole afternoon sewing it shut with some gloriously shiny, red thread.
When I finally tied up the last knot, I asked it,
"Do you feel better now? Do you feel whole?"

It didn't respond, just sat itself tall and dignified on the same curly tail.
Tenderly I looked at my uneven stitches, a scar on the flesh
as fixed as its face.

But even when I placed it on my nightstand, it seemed to be staring out my dorm window towards the dumpster from whence it came.

Last night I wanted to pick it up, turn it over in my hands.
Maybe even sit myself down on the dresser and look out the window
to see what could be so special about a hunk of trash and metal.
Instead, I just looked at it, looking.
Then I turned over and went to sleep.
`,
  },
  {
    id: 9,
    collection: 'Morsel',
    title: 'Someone’s',
    genre: 'Poetry',
    tags: ['Abuse', 'Identity', 'Transformation', 'Surrealism', 'Experimental'],
    date: 'September 2026',
    excerpt: 'My body wasn’t mine before you, either.',
    readTime: '1 min read',
    color: '#d9a5b3',
    content: `My body wasn't mine before you, either.

It was long, unruly hair too beautiful to cut
too dense to run hands through—
even when it sprouted from my arms
grew two legs and tried to walk away from me
and she yanked, unknotted, and cut away
my warm skin.

She wove limbs together
didn't make me make any decisions and
held my—no—our
eyelids open to the tangles, pulled our
mouth long ways

sweetly.
It had been a while
before an our,
when I was—
when you
found us.
Coaxed her away
held us
gathered each strand neatly into place,
named us
yours.
Took a hand,
lifted legs onto feet,
kissed the skin
gently.

But i don't remember how to walk.

Never mind then, you
said,
I'll carry.
`,
  },
  {
    id: 10,
    collection: 'Morsel',
    title: 'Still, Warm: December 13, 2026',
    genre: 'Poetry',
    tags: ['Tragedy', 'Contemporary', 'Lyric'],
    date: 'December 2026',
    excerpt: 'A year later, I check the weather in Providence: / it’s not snowing.',
    readTime: '1 min read',
    color: '#b5c7a3',
    layout: {
      rightLines: [
        ['This morning I took a silver train', 'from test failures, overflows—'],
        ['dead in class.', 'all my money.'],
      ],
    },
    content: `A year later, I check the weather in Providence:
it's not snowing.

This morning I took a silver train
to a building on 55th Street with thirty-three floors
and sat at my desk with three monitors.
I didn't make it back home that evening,
but I did the next day.
They never did.

Along rows of company computers,
someone on another team laughs
at a crowded blue map, a misplaced legend,
while red pours over my screen
from test failures, overflows—
Delirious, I trudged to a freshman dorm,
slept on a public couch, drank from a sink,
but by God,
I got to sleep.
I got to wake up

to soft, clinging snow
that dragged me through,
dropped into my still warm hands,
staining pink as I cried
on the half-mile walk back to bed—8am—
after nine students were shot, two
dead in class.
At my desk: a fancy ergonomic keyboard
I didn’t buy,
a computer on a tab with a funeral fund
a couple bucks from its goal,
and still I hoard
all my money.

It's not snowing here, either.
`,
  },
  {
    id: 11,
    collection: 'Morsel',
    title: 'Open-Mouthed',
    genre: 'Poetry',
    tags: ['Nature', 'Vulnerability', 'Transformation', 'Philosophical', 'Lyric'],
    date: 'September 2026',
    excerpt: 'I eat and I give / I give.',
    readTime: '1 min read',
    color: '#a3c4bc',
    content: `I fed a flock of mallards at the park today.
The first cool day of fall, I saw them:
beaks tucked backwards into themselves
floating with the pushing wind
blinking ferociously.
My hands open
and close, open and close
around fallen nuts
as they take, swim away, and return again
with wide, expecting mouths
asking as if confessing
for acorns, flitting their tails
exposing their downy underbellies
for only a morsel.
I get to my knees, dig for more,
lower my face to the gravel and dirt
press my nails into seeds, into water
open my mouth for acorns
I eat and I give
I give.
`,
  },
  {
    id: 13,
    collection: 'Morsel',
    title: 'The Fly in My Apartment',
    genre: 'Poetry',
    tags: ['Mortality', 'Humor', 'Minimalism'],
    date: 'October 2026',
    excerpt: 'Do you think he waited for the elevator / or flew with the wind / and felt the air on his tiny, fly chest?',
    readTime: '1 min read',
    color: '#c9b8e8',
    content: `must've flown seven floors
to twirl around my desk lamp
looking for a sun on these
flat, white walls.
Do you think he waited for the elevator
or flew with the wind
and felt the air on his tiny, fly chest?

I imagine building him a mini bed and dresser,
putting him on the chore list.
He would scoff at me
for even considering that he might pay rent,
but we still watch movies together every night
sharing one piece of popcorn.

I watch him fly
out of the lamp,
into the kitchen,
into the fly trap.
`,
  },
  {
    id: 14,
    collection: 'Morsel',
    title: 'Listening',
    genre: 'Poetry',
    tags: ['Loss', 'Memory', 'Intimacy', 'Lyric'],
    date: 'October 2026',
    excerpt: 'You knew / we knew / it was just a trick of the light',
    readTime: '1 min read',
    color: '#9fc3d6',
    content: `When you told me you didn’t love me
maybe never had,
I was in your dorm,
but really I was
a week earlier, at Niagara
on a night bus with my head in your lap
and through the glass we saw rainbows
splayed on the water.
You knew
we knew
it was just a trick of the light
and you told the bartender you were old enough
and he believed you,
and I believed you,
on the floor of your bedroom
with two roommates listening,
that I could still see those colors
on your face
on your hands
on your bed.
`,
  },
  {
    id: 15,
    collection: 'Morsel',
    title: 'Strange Bird',
    genre: 'Poetry',
    tags: ['Belonging', 'Identity', 'Allegory', 'Fable'],
    date: 'October 2026',
    excerpt: 'They weren’t expecting her to be covered / in crow feathers, though.',
    readTime: '1 min read',
    color: '#d8c3a5',
    content: `They were expecting a lot of things from their baby.
Crying, for one, kindness, maybe later.
They weren’t expecting her to be covered
in crow feathers, though.

When she was old enough, they sent her off to school
with a tiny backpack and a pencil she couldn't quite grip.
The teachers said she was sharp, if a little too loud,
but the kids hid when they saw her pointed beak
her whiteless eyes, and they ahhed
at her flapping bursts of flight,
at how she smiled, drunk on air.

At home she cooed
and her parents looked at her with a knowing smile,
"you're a strange one," they said.
"It's just how things are."
With a ruffle she clawed up the stairs,
clipped off her wings,
tore off her feathers,
and filed her beak down to a nose-like nub.

The next day at school,
and all the days after,
the other kids spoke to her,

sometimes.
She practiced her voice
and stuffed her claws into tight-laced, heavy shoes
until her jumps landed firmly
on stale ground.

They did homework with her,
but they didn't invite her to play.
As long as she didn't caw.
`,
  },
  {
    id: 16,
    collection: 'Morsel',
    title: 'Patient Reports',
    genre: 'Poetry',
    tags: ['Pain', 'Art-Making', 'Experimental'],
    date: 'October 2026',
    excerpt: 'you’re made of strands and knots',
    readTime: '1 min read',
    color: '#c7a3c9',
    layout: {
      right: [
        'A dull ache in both hands that steadily increases in severity throughout the day.',
        'Stiffness and cracking, left wrist, prominent in the thumb.',
        'Typing, texting, and lifting a pencil are painful, so she uses speech-to-text for most daily tasks.',
        'She reports wearing wrist braces on both arms every night, but still waking up each morning in pain.',
        'Duration of pain: approximately five years. Ranked 7/10 on the scale. This is the third time she has sought care, previous scans inconclusive.',
      ],
    },
    content: `A dull ache in both hands that steadily increases in severity throughout the day.

You pull the needle through one hour each day, an inch of purple at the right ventricle, follow the curve up until the right atrium, then switch to light blue thread.

Stiffness and cracking, left wrist, prominent in the thumb.

The aorta branches into arteries along the left arm. Connect them to the fabric at the wrist, so when you lift your arms it stretches, tangles, reminds you that…

Typing, texting, and lifting a pencil are painful, so she uses speech-to-text for most daily tasks.

you're made of strands and knots and any day you could become too wound to move or too frayed to keep lifting, or your needle could get stuck and then you'd have to start over—

She reports wearing wrist braces on both arms every night, but still waking up each morning in pain.

on the painted section, and you don't want to do that because you've already spent twenty hours making sure each thread is in the right place and, and

Duration of pain: approximately five years. Ranked 7/10 on the scale. This is the third time she has sought care, previous scans inconclusive.

you're tired.
`,
  },
  {
    id: 17,
    collection: 'Morsel',
    title: 'Making Paper',
    genre: 'Poetry',
    tags: ['Loss', 'Memory', 'Art-Making', 'Lyric'],
    date: 'November 2026',
    excerpt: 'they did turn brown after all.',
    readTime: '1 min read',
    color: '#c9b48f',
    content: `I tear up
newspapers, magazines.
The daily ads, the sports columns, the obituaries.
Last year's train tickets, and the playbill with your face on the front.
At the top of the pile, two mini golf tickets from senior year of high school
the last week I spent with you.
They expand in the water, leaching into a yellow soupy dye.
I swirl with both hands until everything's submerged
and my skin is raw but somehow
no more yellow.

In the morning the papers give up their ink;
they relax into mush.
When I blend the mixture,
pull it from the water onto the mold and deckle,
I add the leaves we collected freshman year of college,
the first time I ever saw fall.
All I wanted was to hold onto it
and I thought the leaves would never change
if I was gentle enough, if I was kind,
if I sealed them away in a bag in my room.

When the paper dries I stack it on my desk,
a grayish color, speckled with leaf—
they did turn brown after all.

Write back to me soon.
`,
  },
  {
    id: 18,
    collection: 'Morsel',
    title: 'Please Hold',
    genre: 'Poetry',
    tags: ['Acceptance', 'Nature', 'Contemporary'],
    date: 'November 2026',
    excerpt: 'at least you’re in line with the worms',
    readTime: '1 min read',
    color: '#9fb3c8',
    content: `The world isn't against you.
It's got its own life to live, two legs to walk on, morning commute.
It turns on the television, shakes its head to the same old news stories.
Each day you come to its desk or ring it on the phone, beg for an answer from the manager
or for forgiveness.

It's not ignoring you.
It just can't always hear your cries
over the sounds of hungry men
shaking bags of money to suck black from crumbling ground.

It's not promising to get to you.
But every time you call, at least you're in line with the worms,
listening to the same bird calls,
and you'll both go to voicemail when you reach the other end.
`,
  },
  {
    id: 19,
    collection: 'Morsel',
    title: 'The First Day',
    genre: 'Poetry',
    tags: ['Transformation', 'Belonging', 'Surrealism'],
    date: 'November 2026',
    excerpt: 'a fountain / that fills me with sweetness / until it is me.',
    readTime: '1 min read',
    color: '#e3a9b4',
    content: `I see
bluing and graying, pinking and redding
swirling, teeming fields
of warming and pricking
sinking and sliding.

She gives me
warm swirling skin,
melting and writhing,
and from it a fountain
that fills me with sweetness
until it is me.

I move
and a new clanging brightness
floods the air around me
and it is everything that is alive,
until it is light,
until it is blankets,
until it is only warm milk.
`,
  },
  {
    id: 20,
    collection: 'Morsel',
    title: 'As Wind',
    genre: 'Poetry',
    tags: ['Nature', 'Transformation', 'Minimalism'],
    date: 'November 2026',
    excerpt: 'I trade part of myself for pollen / with the asters',
    readTime: '1 min read',
    color: '#b5cfa0',
    content: `I become breath
then air.

I tumble
into the sky
fill the yard with my body,
taste fly wings and sparrow heads.

Sliced in half
between false hawkweed
I trade part of myself for pollen
with the asters
until whirlabouts swallow us down
with water.

I fall as I rise,
in and around and between
the glint on plastic sandals
and the dirt in the condensing clouds.

And I am breath again.
`,
  },
  {
    id: 21,
    collection: 'Morsel',
    title: 'We Fall Off a Cliff.',
    genre: 'Poetry',
    tags: ['Abuse', 'Memory', 'Contemporary'],
    date: 'November 2026',
    excerpt: 'I cry / out of neither eye / instead of just the right.',
    readTime: '1 min read',
    color: '#a7a3b8',
    content: `You drive more slowly now.
More carefully.

I sit in the passenger seat, reading
and I only check a few times
if you’re on your phone or if you’re speeding.

You don't yell at me
when I tell you to turn a little later than you'd like
(you do yell, when the next car doesn't use the turn signal).

I cry
out of neither eye
instead of just the right.
(You taught me that one.)

I turn the radio up; I sing along.
We get home.
I'm not as nauseous as usual.

When I climb into bed again
I'm in the passenger seat,
I'm begging you to slow down,
and you ignore me,
and every time
`,
  },
  {
    id: 22,
    collection: 'Morsel',
    title: '“You’re definitely my star child, the easier one.”',
    genre: 'Poetry',
    tags: ['Abuse', 'Memory', 'Experimental', 'Prose'],
    date: 'December 2026',
    excerpt: 'Twenty seconds, twenty seconds, twenty seconds…',
    readTime: '4 min read',
    color: '#e8c27a',
    content: `Twenty seconds, and then you have to get out of bed.

1. The day starts at 5:30am. Even if you stayed up until midnight doing homework, or sobbed for two hours just to fall asleep.

2. Only ten hours until school ends. Only eighteen hours until you get to go back to sleep. Only five days until the weekend. Only three months until summer. Only five years until you escape…

3. Get food in your mouth, put on clothes. Get in the car. Get on the bus. Get on the train.

4. Only eight hours until school ends. Only sixteen hours until you get to go back to sleep. Only five days until the weekend. Only three months until summer. Only five years.

5. While you're on the train, one friend will try to steal your phone, while the other pushes you into the corner. It's only forty minutes, and you'll be okay because your best friend hits them with a lunchbox or a metal water bottle on days they won't stop. You scream, and the security guard tells you to shut up. Get on the second bus. Arrive at school. 8:15am.

6. Only seven hours until school ends. Only fifteen hours until you get to go back to sleep. Only five days until the weekend. Only three months until summer.

7. You show one of the girls your drawings, and she laughs at them. (For the next five years, she sends it into group chats randomly, even though you work diligently, even though you get better.)

8. Only seven hours until school ends. Only fourteen hours until you get to go back to sleep. Only five days until the weekend.

9. At school you go to your first class. English. Your teacher gives you an 89. You cry and beg her to change it so that your mom doesn't yell at her over the phone.

10. Only seven hours until school ends. Only fourteen hours until you get to go back to sleep.

11. You walk through the hallways; two kids you don't know very well start hissing at you. They think you're a furry, maybe?

12. Only six hours until school ends. Only thirteen hours until sleep.

13. Go to lunch, sit with more friends. Some of them like you, and you play games together. Secretly your best friend gives you her sandwich, her mom has seen your lunch so she knows. She always packs an extra.

14. Only five hours until school ends.

15. One of them texts you all the time, she tells you she loves you and that she wants to go on a roadtrip with you. (When summer comes, she tells you all her darkest thoughts. You set your alarm in the middle of the night so she's never alone. When autumn comes, she gets better. She never responds to you again.)

16. Only four hours.

17. You go to math, the youngest in geometry by two years, you love it and you know you're good at it. The teacher looks at your colorful highlighters, your sloppy handwriting, and tells you to slow down, you're making stupid mistakes. Stupid, stupid, stupid…

18. Only three.

19. School ends. You take a bus to a train to another bus to a car. You get home, 5:30pm. You spend four hours on your homework. You tell yourself you don't get to eat until it's done.

20. Twenty seconds, twenty seconds, twenty seconds…
`,
  },
  {
    id: 25,
    collection: 'Morsel',
    title: 'Mamma’s Doll',
    genre: 'Poetry',
    tags: ['Family', 'Identity', 'Abuse', 'Lyric'],
    date: 'December 2026',
    excerpt: 'I know better than to wish.',
    readTime: '1 min read',
    color: '#d9b0a0',
    content: `Mamma says her mamma wanted her to have the wedding in D.C.
Big white dress, big city hometown.
She hadn't lived there since before college,
before she gave up a scholarship to follow a man,
before she moved to my hometown, deep in the sawgrass.

My father was a home-grown Florida man
who took her out dancing,
(that's why she married him, she says)
who tried to give away her dog,
who said "Alright, it's been two years,
I guess we can get married now."
And that was that.

She got married in her hometown, to this man
with her mamma and his mamma watching
and none of her friends from Florida
could afford the trip.

She says she wishes she got married in the watery heat
under those lanky palm trees where the parakeets screech.
She says she wishes I would get married, she wishes
I would get pretty for her, she wishes
I would dress
like her.

When she pulls the hair out of my skin
I know better than to wish.
Better than to think anything
Mamma doesn't say.
`,
  },
  {
    id: 26,
    collection: 'Morsel',
    title: 'Chicago',
    genre: 'Poetry',
    tags: ['Family', 'Loss', 'Mortality', 'Lyric'],
    date: 'December 2026',
    excerpt: 'and stepping into / that cutting Chicago wind?',
    readTime: '1 min read',
    color: '#a9b4c9',
    layout: {
      indent: [
        'In government class, senior year, she',
        'She still liked it in Florida,',
      ],
    },
    content: `When her life was cut short, was it done with a knife?
A single slice,
the other car going ninety,
no time to close her eyes?

In government class, senior year, she
got into a dance school in Chicago, her dream,
but her mamma said they couldn't afford it—
not the wind, not the money,
not her going off somewhere else.

Was it like a pair of scissors,
two headlights,
two blades closing in until
there's no room for her, just face
pressed into those airbags?

She still liked it in Florida,
she said.
And she loved her mamma, of course.
So she stayed.

When Mamma placed her baby down
into a limestone hole
covered with pusley and five feet above the Atlantic,
did she imagine her daughter behind a passenger window
wielding a pair of scissors, maybe a knife,
escaping from the car
and stepping into
that cutting Chicago wind?
`,
  },
  {
    id: 27,
    collection: 'Morsel',
    title: 'Perfect Body',
    genre: 'Poetry',
    tags: ['Identity', 'Transformation', 'Experimental'],
    date: 'December 2026',
    excerpt: 'roll you / into dough into / just one meal',
    readTime: '1 min read',
    color: '#d6a3a3',
    content: `Limbless creature I   tore you,
   made you, hole to whole
whole to hole
inside out
   cut up my parts into
neat piles,
   licked dry our skin
and   pulled out each bone
rib by rib.
If I could,
I would   make us
small,   rot you,
   roll you
into dough into
just one meal
for those I   want
to   eat.
`,
  },
  {
    id: 28,
    collection: 'Morsel',
    title: 'Process',
    genre: 'Poetry',
    tags: ['Art-Making', 'Pain', 'Memory', 'Lyric'],
    date: 'December 2026',
    excerpt: 'I cough them into more cotton piles. / I’m not done yet.',
    readTime: '1 min read',
    color: '#c4b8a4',
    content: `It takes a lot of steps to make rag.
A plane to my childhood bedroom, collecting fabric from a bin of old scraps that never became toys.
Another back, left-handed scissors, a little rusted.
Two days of cutting up cupcakes and dog faces and poor stitches.
My fingers pick cotton fibers from my shirt
and a pile forms from each snip
that pulls at the collagen in my skin and between my joints.
Last night I was lucky enough to sleep well and they crawl back together,
join my bones.

The paper at the store is sturdier, sure,
white like someone else’s teeth,
and was made with a machine’s not-hands.
But it’s December, the sun’s just risen,
and I’m still picking at the skin around my thumbs
that keeps growing back.

When I breathe in, the strings float into my throat;
I cough them into more cotton piles.
I’m not done yet.
`,
  },

  /* ───────────── Thank You ───────────── */
  {
    id: 31,
    collection: 'Thank You',
    title: 'Fireflies',
    genre: 'Poetry',
    tags: ['Nature', 'Loss', 'Lyric'],
    date: 'January 2026',
    excerpt: 'Another night, you said, / another night.',
    readTime: '1 min read',
    color: '#a8b78d',
    content: `I saw the face of forever that night.
In the sticky air you hated,
in pine straw melting into
waxy puddles,
they took turns lighting, bruising,
resisting dusk.

Can I have this dance?

They whispered, hummed
waltzing around oaks, swaying
between blinking leaves, exchanging
roadside dust
for flecks of gold.

One arm stretched by groceries,
one linked with mine, you
tugged towards the big light
drawing our return to the hotel
at my plea, softening only
for just a little
longer.

Can I keep this, hold it, call it mine?

Another night, you said,
another night.

The air turned cold as you got smaller
brighter, vanished behind a sliding door.
Each tiny body dimmed,
grew sluggish, laid to rest.

The lobby went dark.
`,
  },
  {
    id: 1,
    collection: 'Thank You',
    title: 'Something Will Rise',
    genre: 'Poetry',
    tags: ['Nature', 'Acceptance', 'Lyric'],
    date: 'January 2026',
    excerpt: 'When you give yourself over to living / the days will break, bake, fold themselves over.',
    readTime: '1 min read',
    color: '#e5a893',
    content: `Some days,\nthe world will not want you,\nor you will not want the world—\nthere isn't much difference\nto shivering arms.\nOn those days,\nthe earth will still feel your wrinkled hands,\nwarm with water from the river,\nand keep its course.\n\nSome days,\nthe cold will ask for something you cannot give.\nSnow will fall, blanket itself.\nSpring will arrive,\ncolor the grass in pickerelweed and pusley\nwithout asking for permission.\n\nThere will come a morning of still air\ndense with breath that may not be yours.\nWhen you give yourself over to living\nthe days will break, bake, fold themselves over.\nWhether or not you join\nthe worms, the bread, the sun—\n
`,
  },
  {
    id: 29,
    collection: 'Thank You',
    title: 'Forgetful (A Florida Mouse)',
    genre: 'Poetry',
    tags: ['Abuse', 'Allegory', 'Lyric'],
    date: 'January 2026',
    excerpt: 'It is only safe to forage under the cover of stars.',
    readTime: '1 min read',
    color: '#bcb0dc',
    content: `It is only safe to forage under the cover of stars.\nYes—when He awakens, a fact I cannot escape.\nYes, each night I leave scrawny footprints, I find His precious, tufted wings.\nI know His comings, His goings. Once we were entwined in pointed\nnests, full of acorns, full of His great warmth. He gave fewer feathers,\npecked more fur from my skin. In the spoils He asked for, kept asking for.\nSometimes, I can give. Sometimes, your tail becomes a nest.\nEvery time, He will need. And He said He loved me, so it was true.\nI lost balance, then my shallow meat, but I gained something—\nHe said—so it was true. No. Even though He left my cold bones,\nI still need acorns. Under the faint light, I fill my mouth—\ntwo beady eyes open to darkness. I drop just one.
`,
  },
  {
    id: 4,
    collection: 'Thank You',
    title: 'Dream Home',
    genre: 'Poetry',
    tags: ['Intimacy', 'Lyric'],
    date: 'January 2026',
    excerpt: 'It has a yellow door / that becomes a window to the sea / in the early sunrise.',
    readTime: '1 min read',
    color: '#efc98d',
    content: `
It has a yellow door\nthat becomes a window to the sea\nin the early sunrise.\nThere are papers strewn about, of what kind\nit doesn't matter,\nI paint in piles and you leave ink stains\nin quiet scratches\nthe kind that are alive\nthat are gently breathing.\n\nI can't say there is no pain\nbut it's smaller than the grapefruit\nI split in half\nand chew, slowly,\nas pink juice drips down my chin\nyou pour the rest, squeezed\ninto iced tea.\n\nWhat is sorrow anyway?\nIf it isn't something I can swallow,\nplace neatly between aging postcards and crumpled receipts,\ntuck in gently each night,\nand fold at the sides.\n\nI think the only things worth keeping fit neatly\nbetween our shoes, strewn near the door,\nin the sock drawer, unpaired,\nand in the lilt between breaths\ntraded in silence.\n\nI spent my whole life waiting\nfor the world to burst with seeds,\nto reveal its secrets of love and longing.\nWading into shores to watch them open\nthen close around me,\nsearching for a way to make myself wanted.\nBut somehow, in all my wandering\nI found the dishes in the sink,\nbathed in soap, juice, ink.
`,
  },
  {
    id: 6,
    collection: 'Thank You',
    title: 'The Last Day',
    genre: 'Poetry',
    tags: ['Nature', 'Transformation', 'Mortality', 'Surrealism'],
    date: 'January 2026',
    excerpt: 'the fish / take the reeds, / take the oats, / and swim upstream again.',
    readTime: '1 min read',
    color: '#a6cee0',
    content: `Tonight the red sun
slithers around the river
to pry its way into my skull
and spill out its fiery guts.

What can I do when the sky presses from above? When
the soil pushes at my feet?
First: take my sore limbs,
bundle them, twist them into reeds,
let the stream weave oats into my legs.
Herons stretch winding necks
towards the swirling expanse,
dip their feathers in the water, emerge
blending with air.

The ground opens its great
muddy mouth
chews me gently,
washes with water,
melts with my raveled arms.
When the biting, seeking sun
crawls over the land
the fish
take the reeds,
take the oats,
and swim upstream again.
`,
  },
];

/*
  Writing tags are either about what a piece is about (theme) or how it is
  built (structure, form and register). Anything not listed here is a theme;
  the writing tab colours the two kinds differently.
*/
const STRUCTURE_TAGS = new Set([
  'Allegory', 'Contemporary', 'Experimental', 'Fable', 'Humor', 'Lyric',
  'Minimalism', 'Philosophical', 'Prose', 'Surrealism',
]);
export const writingTagKind = (tag) => (STRUCTURE_TAGS.has(tag) ? 'structure' : 'theme');

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july',
  'august', 'september', 'october', 'november', 'december'];

// "September 2026" -> 202608, sortable as a plain number.
function monthValue(date) {
  const [month, year] = date.toLowerCase().split(' ');
  return Number(year) * 100 + MONTHS.indexOf(month);
}

export const writing = [...writingEntries].sort(
  (a, b) => monthValue(b.date) - monthValue(a.date) || b.id - a.id,
);
