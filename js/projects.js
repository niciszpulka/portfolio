/*
 * All portfolio content lives here.
 * To change text, edit the strings below.
 * To swap a picture, replace the file in /images/projects/ with one of the same name
 * (or change the file name here).
 * An image can also be written as { src: "...", panorama: true } for very wide pictures:
 * it is then shown at full height and split into panels in the carousel.
 */
const IMG = "images/projects/";

window.CATEGORIES = [
  { id: "brand", num: "01", label: "brand design" },
  { id: "poster", num: "02", label: "poster design" },
  { id: "social", num: "03", label: "social media" },
  { id: "photos", num: "04", label: "photography" },
  // later: { id: "research", num: "05", label: "research projects" },
];

window.PROJECTS = [
  /* ---------- 01 brand design ---------- */
  {
    category: "brand",
    title: "Grzegorz Jakóbczak",
    tag: "logo design 1 · project implementation",
    cover: IMG + "logo-1-wordmark.jpg",
    blocks: [
      {
        title: "logo design 1",
        meta: "2024 | Adobe Illustrator, Figma",
        text: [
          "rebranding of a family business operating in the wood industry",
          "project accompanied by a visual identity guidelines document",
        ],
      },
      {
        title: "project implementation",
        meta: "2025 | Figma, Canva",
        text: [
          "neon sign for the new office building",
          "banner, leaflets and business cards for trade fair",
          "staff clothing & merchandise",
          "truck fleet branding",
        ],
      },
    ],
    images: [
      IMG + "logo-1-wordmark.jpg",
      IMG + "logo-1-symbol.jpg",
      IMG + "implementation-1.jpg",
      IMG + "implementation-2.jpg",
    ],
  },
  {
    category: "brand",
    title: "złoty zakwas",
    tag: "brand design 1 · logo design 1",
    cover: IMG + "brand-1-cover.jpg",
    blocks: [
      {
        title: "brand design 1",
        meta: "2025 | Figma, Canva",
        text: [
          "mock visual identity design for an artisanal bakery located in an industrial Polish city",
          "deliverables: logo, color palette, stamp card & menu mockups, social media templates",
        ],
      },
      {
        title: "logo design 1",
        text: [
          "the name translates to <em>‘golden sourdough’</em>, signaling a premium quality",
          "brand’s audience values hard work, community and authenticity, so those became its three pillars",
          "nature-based color palette: some shades are the bread’s ingredients, others are what you’d find around",
        ],
      },
    ],
    images: [
      IMG + "brand-1-cover.jpg",
      IMG + "brand-1-card.jpg",
      IMG + "brand-1-logo.jpg",
      IMG + "brand-1-palette.jpg",
    ],
  },
  {
    category: "brand",
    title: "AGH forMA",
    tag: "brand design 2 · logo design 2",
    cover: IMG + "logo-2-main.jpg",
    blocks: [
      {
        title: "brand design 2",
        meta: "2025 | Figma",
        text: [
          "the year i co-founded AGH forMA, an academic research circle on accessibility and inclusive design",
          "our main goal is to share awareness about what we do in simple words as they leave room to explain complex issues - the name had to follow the rule:",
          "<strong>forma (pl)</strong> means cake mold or cookie cutter, being a great representation of what we stand for - designing for all people, no matter their ‘form’",
          "<strong>forma (eng)</strong> accounts for our tagline - ‘for more accessibility’, hence forMA",
        ],
      },
      {
        title: "logo design 2",
        text: [
          "the idea for logo design came from the absolute need of fitting all the letters inside of a gingerbread man (my fav cookie cutter was a non-negotiable)",
          "that way, the logo is also modular, so each element can represent a different field of our work (e.g. research, design, coding) when we present it",
          "below you can find the initial sketches and letter breakdown",
        ],
      },
    ],
    images: [
      IMG + "logo-2-main.jpg",
      IMG + "brand-2-sketches.jpg",
      IMG + "logo-2-breakdown.jpg",
    ],
  },
  {
    category: "brand",
    title: "niciszpulka",
    tag: "brand design 3 · logo design 3",
    cover: IMG + "logo-3-main.jpg",
    blocks: [
      {
        title: "brand design 3",
        meta: "2026 | Figma",
        text: [
          "a uni class on visual thinking inspired me to finally draft some ideas on how i want to be represent myself in the online world",
          "my personal brand’s name <em>niciszpulka</em> (eng. spool, bobbin) derives from my surname <em>nitka</em> (eng. thread, strand) - i came up with it some time during pandemic and it stuck to me",
          "i played around with both Polish and English variations, and tried to sneak a bit of my personality into it",
        ],
      },
      {
        title: "logo design 3",
        text: [
          "decided on this version, as it screams kasia nitka (big glasses, eyes wide open, probably confused)",
          "managed to fit the word <em>spool</em> into the logo for the sharp-eyed ones, and stayed with <em>niciszpulka</em> as the main name (i’ve cherished it for so long, it feels weird to even consider letting it go..)",
          "gathered positive feedback on it: some say the raised eyebrow sparks curiosity and the logo overall is distinctive in its simplicity when scrolling on Instagram",
        ],
      },
    ],
    images: [IMG + "logo-3-main.jpg", IMG + "brand-3-sketch-1.jpg", IMG + "brand-3-sketch-2.jpg", IMG + "brand-3-sketch-3.jpg", IMG + "brand-3-spool.jpg", IMG + "brand-3-eyes.jpg"],
  },

  /* ---------- 02 poster design ---------- */
  {
    category: "poster",
    title: "poster 1.0",
    tag: "2025 | Adobe Illustrator",
    cover: IMG + "poster-1.jpg",
    blocks: [
      {
        title: "poster 1.0",
        meta: "2025 | Adobe Illustrator",
        text: [
          "inspired by a lifelong dream of opening a coffee place one day, powered by a student budget while studying in Spain (we have coffee at home.. iykyk)",
          "got to experiment with mixed media: hand-drawn icons, image-traced into vectors, each element with its own texture",
        ],
      },
    ],
    images: [IMG + "poster-1.jpg", IMG + "poster-1-sketches.jpg", IMG + "poster-1-icons.jpg"],
  },
  {
    category: "poster",
    title: "poster 2.0",
    tag: "2025 | Illustrator, Photoshop",
    cover: IMG + "poster-2.jpg",
    blocks: [
      {
        title: "poster 2.0",
        meta: "2025 | Illustrator, Photoshop",
        text: [
          "personal project inspired by Japanese automotive design (and an upcoming birthday)",
          "the goal: sth between a retro poster and a technical drawing",
          "car recolored in PS, poster assembled in AI - it was the first time i used some of the features & experiment with the layout",
        ],
      },
    ],
    images: [IMG + "poster-2.jpg", IMG + "poster-2-references.jpg", IMG + "poster-2-process.jpg"],
  },
  {
    category: "poster",
    title: "poster 3.0",
    tag: "2025 | Adobe Illustrator",
    cover: IMG + "poster-3.jpg",
    blocks: [
      {
        title: "poster 3.0",
        meta: "2025 | Adobe Illustrator",
        text: [
          "<em>‘time to lock in’</em>, my 2025 anthem.. and this is in fact the embodiment of my attempts",
          "besides the photo of my mom’s flowers, other elements were sourced from a public domain library",
          "i find scrolling through such resources as an amazing creativity boost",
          "as of Nov 2026, you can find this poster hanging in <em>a few</em> households across Europe (#locked in)",
        ],
      },
    ],
    images: [IMG + "poster-3.jpg", IMG + "poster-3-elements.jpg", IMG + "poster-3-pattern.jpg"],
  },
  {
    category: "poster",
    title: "poster 4.0",
    tag: "2025 | Photoshop",
    cover: IMG + "poster-4.jpg",
    blocks: [{ title: "poster 4.0", meta: "2025 | Photoshop", text: [] }],
    images: [IMG + "poster-4.jpg"],
  },
  {
    category: "poster",
    title: "poster 5.0",
    tag: "2026 | Illustrator",
    cover: IMG + "poster-5.jpg",
    blocks: [{ title: "poster 5.0", meta: "2026 | Illustrator", text: [] }],
    images: [IMG + "poster-5.jpg"],
  },
  {
    category: "poster",
    title: "calendar",
    tag: "2024/2026 | Figma",
    cover: IMG + "calendar-2026-2.jpg",
    blocks: [
      {
        title: "calendar",
        meta: "2024/2026 | Figma",
        text: [
          "a printable calendar that fixes my usual pain points: no room for notes, dull design, high cost",
          "one can print a singular page or a full set, in any size - adaptability is quite high here",
          "2024 one tests Figma’s auto-layout",
          "2026 one captures my favorite memories",
        ],
      },
    ],
    images: [IMG + "calendar-2026-1.jpg", IMG + "calendar-2026-2.jpg", IMG + "calendar-2026-3.jpg", IMG + "calendar-2024-1.jpg", IMG + "calendar-2024-2.jpg", IMG + "calendar-2024-3.jpg"],
  },

  /* ---------- 03 social media: niciszpulka (personal brand) + ESN ---------- */
  {
    category: "social",
    title: "niciszpulka 1.0",
    tag: "2025 | Canva",
    cover: IMG + "niciszpulka-1-jeans.jpg",
    blocks: [{ title: "niciszpulka 1.0", meta: "2025 | Canva", text: [] }],
    images: [IMG + "niciszpulka-1-jeans.jpg", IMG + "niciszpulka-1-inspo.jpg", IMG + "niciszpulka-1-outcome.jpg"],
  },
  {
    category: "social",
    title: "niciszpulka 2.0",
    tag: "2025 | Canva",
    cover: IMG + "niciszpulka-2-tote.jpg",
    blocks: [{ title: "niciszpulka 2.0", meta: "2025 | Canva", text: [] }],
    images: [IMG + "niciszpulka-2-tote.jpg", IMG + "niciszpulka-2-pattern.jpg", IMG + "niciszpulka-2-keychain.jpg"],
  },
  {
    category: "social",
    title: "niciszpulka 3.0",
    tag: "2025 | Adobe Illustrator, Canva",
    cover: IMG + "niciszpulka-3-panorama.jpg",
    blocks: [
      {
        title: "niciszpulka 3.0",
        meta: "2025 | Adobe Illustrator, Canva",
        text: [
          "tried a different, more personal approach this time with some storytelling",
          "a mixed media collage out of (what others might see as) trash - for me those are micro artworks",
        ],
      },
    ],
    // a wide image: { src, panorama: true } shows it full height, cut into panels you click through
    images: [{ src: IMG + "niciszpulka-3-panorama.jpg", panorama: true }],
  },
  {
    category: "social",
    title: "niciszpulka 4.0",
    tag: "2026 | Figma",
    cover: IMG + "niciszpulka-4-main.jpg",
    blocks: [
      {
        title: "niciszpulka 4.0",
        meta: "2026 | Figma",
        text: [
          "new year, new aesthetic, new features on Figma to test",
          "wanted to create a more high-quality, curated vibe, while still maintaining the raw accent i like",
          "i was prolific during that winter break, which meant yet another opportunity to showcase my new sewing and graphic design projects (even a 3D one!)",
        ],
      },
    ],
    images: [IMG + "niciszpulka-4-main.jpg", IMG + "niciszpulka-4-mention.jpg", IMG + "niciszpulka-4-totes.jpg"],
  },
  {
    category: "social",
    title: "niciszpulka 5.0",
    tag: "2026 | Figma",
    cover: IMG + "niciszpulka-5-chalk-bag.jpg",
    blocks: [{ title: "niciszpulka 5.0", meta: "2026 | Figma", text: [] }],
    images: [IMG + "niciszpulka-5-chalk-bag.jpg", IMG + "niciszpulka-5-detail-1.jpg", IMG + "niciszpulka-5-detail-2.jpg"],
  },
  {
    category: "social",
    title: "niciszpulka 6.0",
    tag: "2026 | Figma",
    cover: IMG + "niciszpulka-6-paracord.jpg",
    blocks: [{ title: "niciszpulka 6.0", meta: "2026 | Figma", text: [] }],
    images: [IMG + "niciszpulka-6-paracord.jpg", IMG + "niciszpulka-6-detail-1.jpg", IMG + "niciszpulka-6-detail-2.jpg"],
  },

  {
    category: "social",
    title: "Erasmus Student Network",
    tag: "2023/2024",
    cover: IMG + "esn-2.jpg",
    blocks: [
      {
        title: "Erasmus Student Network",
        meta: "2023/2024",
        text: ["Instagram stories promoting daily ESN activities for incoming Erasmus students"],
      },
    ],
    images: [IMG + "esn-1.jpg", IMG + "esn-2.jpg", IMG + "esn-3.jpg", IMG + "esn-4.jpg"],
  },

  /* ---------- 04 photography ---------- */
  {
    category: "photos",
    title: "shot on film",
    tag: "2024/?",
    cover: IMG + "shot-on-film-4.jpg",
    blocks: [
      {
        title: "shot on film",
        meta: "2024/?",
        text: ["been in love with 35mm since 2021, result: priceless memories"],
      },
    ],
    images: [IMG + "shot-on-film-1.jpg", IMG + "shot-on-film-2.jpg", IMG + "shot-on-film-3.jpg", IMG + "shot-on-film-4.jpg", IMG + "shot-on-film-5.jpg", IMG + "shot-on-film-6.jpg", IMG + "shot-on-film-7.jpg", IMG + "shot-on-film-8.jpg"],
  },
  {
    category: "photos",
    title: "through your eyes",
    tag: "2024/?",
    cover: IMG + "through-your-eyes-2.jpg",
    blocks: [
      {
        title: "through your eyes",
        meta: "2024/?",
        text: ["an ongoing series on how much context people add to art"],
      },
    ],
    images: [IMG + "through-your-eyes-1.jpg", IMG + "through-your-eyes-2.jpg", IMG + "through-your-eyes-3.jpg", IMG + "through-your-eyes-4.jpg"],
  },
  {
    category: "photos",
    title: "lost & found",
    tag: "2024/25",
    cover: IMG + "lost-found-1.jpg",
    blocks: [
      {
        title: "lost & found",
        meta: "2024/25",
        text: [
          "lost somewhere in the Spanish steppes (twice)",
          "visuals reminding me of an amazing Polish album <em>heartbreaks & promises vol. 4</em>",
        ],
      },
    ],
    images: [IMG + "lost-found-1.jpg", IMG + "lost-found-2.jpg"],
  },
];
