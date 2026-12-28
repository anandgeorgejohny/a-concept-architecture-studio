export const studio = {
  name: "A CONCEPT",
  suffix: "Architecture Studio",
  tagline: "Architecture · Interior · Landscape",
  motto: "Let's begin with A Concept!",
  founder: "Ar. Amal Benny",
  founderInstagram: "https://www.instagram.com/ar.amal_benny",
  instagram: "https://www.instagram.com/a_concept_studio_",
  instagramHandle: "@a_concept_studio_",
  phoneDisplay: "+91 80864 64622",
  phoneHref: "tel:+918086464622",
  whatsapp: "https://wa.me/918086464622",
  email: "aconceptcareer@gmail.com",
  base: "Wayanad, Kerala, India",
};

const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=85&auto=format&fit=crop`;

export const imagery = {
  heroDay: "/media/hero-day.webp",
  heroNight: "/media/hero-night.webp",
  heroFgDay: "/media/hero-fg-day.webp",
  heroFgNight: "/media/hero-fg-night.webp",
  poolHome: "/media/pool-home.webp",
  glassHouse: "/media/glass-house.webp",
  palmHome: "/media/palm-home.webp",
  courtyard: "/media/courtyard.webp",
  modernHome: "/media/modern-home.webp",
  wayanadMist: "/media/wayanad-mist.webp",
  heroPoster: "/media/hero-night.webp",
  heroVideoDesktop:
    "https://videos.pexels.com/video-files/7578541/7578541-hd_1920_1080_30fps.mp4",
  heroVideoMobile:
    "https://videos.pexels.com/video-files/7578541/7578541-sd_960_540_30fps.mp4",
  forest: img("1441974231531-c6227db76b6e"),
  garden: img("1416879595882-3373a0480b5b"),
  architecture: img("1600585154340-be6161a56a0c"),
  interior: img("1600607687939-ce8a6c25118c"),
  landscape: img("1466692476868-aef1dfb1e735"),
  studioDesk: img("1524758631624-e2822e304c36"),
};

export type Category = "Residence" | "Interior" | "Workspace" | "Holiday Home" | "Institutional";
/* Status vocabulary: only stated where the studio record supports it.
   Absence means "not stated in the studio record" — never infer completion. */
export type ProjectStatus = "Completed" | "Proposed" | "Interior works";
export const imageryNote = "Illustrative imagery — not photography of this project. See the studio Instagram post for the real work.";

export interface Project {
  slug: string;
  title: string;
  category: Category;
  location?: string;
  area?: string;
  summary: string;
  story: string[];
  facts: { label: string; value: string }[];
  instagram: string;
  image: string;
  gallery: string[];
  featured?: boolean;
  status?: ProjectStatus;
  credit?: string;
}

/*
 * Real projects from the studio's Instagram (@a_concept_studio_).
 * Photography here is illustrative atmosphere only — replace with the
 * studio's own project photography before public launch (see README).
 * Every card links to the studio's original Instagram post.
 */
export const projects: Project[] = [
  {
    slug: "moon-residence",
    title: "MOON Residence",
    category: "Residence",
    location: "Wayanad, Kerala",
    summary: "A home named for the night sky over the Wayanad hills.",
    story: [
      "MOON Residence is a home in Wayanad, shared by the studio under a name that says everything about its mood — calm, luminous and unhurried.",
      "Rooted in the green of the hills, it carries the studio's signature approach: architecture that listens to its land first, and lets light, breeze and landscape shape the rooms within.",
    ],
    facts: [
      { label: "Location", value: "Wayanad, Kerala" },
      { label: "Type", value: "Residence" },
      { label: "Studio", value: "A CONCEPT Architecture Studio" },
    ],
    instagram: "https://www.instagram.com/p/DVVAOAjE40R/",
    image: imagery.modernHome,
    gallery: [img("1613977257363-707ba9348227"), img("1600607687920-4e2a09cf159d"), img("1512917774080-9991f1c4c750")],
    featured: true,
  },
  {
    slug: "sebastian-residence",
    title: "Sebastian Residence",
    category: "Residence",
    location: "Sulthan Bathery, Wayanad",
    area: "2,950 sq.ft",
    summary: "Designed for the breeze, the green, and the gentle rhythm of slow living.",
    story: [
      "At Sulthan Bathery in Wayanad, the Sebastian Residence was designed for the breeze, the green, and the gentle rhythm of slow living.",
      "Across 2,950 sq.ft, the home is planned around how a family actually moves through a Kerala day — open to air and garden, shaded from the hard sun, and quiet where it needs to be.",
    ],
    facts: [
      { label: "Location", value: "Sulthan Bathery, Wayanad" },
      { label: "Area", value: "2,950 sq.ft" },
      { label: "Type", value: "Residence" },
    ],
    instagram: "https://www.instagram.com/p/DP3zpZ2kz9O/",
    image: imagery.heroDay,
    gallery: [img("1600566753086-00f18fb6b3ea"), img("1616486338812-3dadae4b4ace"), img("1416879595882-3373a0480b5b")],
    featured: true,
  },
  {
    slug: "holiday-home-kenichira",
    title: "Holiday Home, Kenichira",
    category: "Holiday Home",
    location: "Kenichira, Wayanad",
    summary: "A quiet retreat rooted in tradition, surrounded by nature — for Mr. Gurdeepak Singh.",
    story: [
      "In Kenichira, Wayanad, this holiday home for Mr. Gurdeepak Singh is a quiet retreat rooted in tradition and surrounded by nature.",
      "A place to arrive, exhale and slow down — where the architecture steps back and the landscape of Wayanad does the talking.",
    ],
    facts: [
      { label: "Location", value: "Kenichira, Wayanad" },
      { label: "Client", value: "Mr. Gurdeepak Singh" },
      { label: "Type", value: "Holiday Home" },
    ],
    instagram: "https://www.instagram.com/p/DfpCblUE8Ie/",
    image: imagery.palmHome,
    gallery: [img("1470770841072-f978cf4d019e"), img("1441974231531-c6227db76b6e"), img("1586023492125-27b2c045efd7")],
  },
  {
    slug: "olivet-villa",
    title: "Olivet Villa",
    category: "Residence",
    location: "Nadavayal, Wayanad",
    summary: "Where warmth meets thoughtful design.",
    story: [
      "Olivet Villa at Nadavayal, Wayanad, is where warmth meets thoughtful design.",
      "Shared by founder Ar. Amal Benny, the villa reflects the studio's belief that a home should feel as considered as it looks — generous with light, honest in material, and at ease in its green setting.",
    ],
    facts: [
      { label: "Location", value: "Nadavayal, Wayanad" },
      { label: "Type", value: "Villa Residence" },
      { label: "Studio", value: "A CONCEPT Architecture Studio" },
    ],
    instagram: "https://www.instagram.com/reel/Dgcsrejho-I/",
    image: imagery.courtyard,
    gallery: [img("1600585154526-990dced4db0d"), img("1598928506311-c55ded91a20c"), img("1466692476868-aef1dfb1e735")],
  },
  {
    slug: "shamnad-residence",
    title: "Shamnad Residence",
    category: "Interior",
    location: "Mananthavady, Wayanad",
    area: "3,300 sq.ft",
    summary: "Interior works for a 3,300 sq.ft residence in Mananthavady.",
    status: "Interior works",
    story: [
      "At Mananthavady in Wayanad, the studio carried out the interior works for the 3,300 sq.ft Shamnad Residence.",
      "Interiors here are treated as architecture at close range — the same attention to light, proportion and calm, applied to the surfaces a family touches every day.",
    ],
    facts: [
      { label: "Location", value: "Mananthavady, Wayanad" },
      { label: "Area", value: "3,300 sq.ft" },
      { label: "Scope", value: "Interior Works" },
    ],
    instagram: "https://www.instagram.com/reel/DgNgxQUBeOz/",
    image: imagery.glassHouse,
    gallery: [img("1600121848594-d8644e57abab"), img("1567016432779-094069958ea5"), img("1615873968403-89e068629265")],
  },
  {
    slug: "n-kreatives",
    title: "N Kreatives",
    category: "Workspace",
    location: "Wayanad, Kerala",
    summary: "A creative workspace and podcast studio designed by A CONCEPT.",
    story: [
      "N Kreatives is a creative workspace and podcast studio in Wayanad, designed by A CONCEPT Architecture Studio.",
      "The studio was inaugurated with Kerala Agriculture Minister Shri T. Siddique present, and the work received appreciation at the opening — a proud moment for a young practice rooted in the hills.",
    ],
    facts: [
      { label: "Location", value: "Wayanad, Kerala" },
      { label: "Type", value: "Creative Workspace / Podcast Studio" },
      { label: "Scope", value: "Design by A CONCEPT" },
    ],
    instagram: "https://www.instagram.com/reel/DgCmbvhh6gd/",
    image: imagery.poolHome,
    gallery: [img("1524758631624-e2822e304c36"), img("1493809842364-78817add7ffb"), img("1554995207-c18c203602cb")],
  },
  {
    slug: "vinu-nisha-residence",
    title: "Vinu & Nisha Residence",
    category: "Residence",
    location: "Kochi, Kerala",
    area: "2,250 sq.ft",
    summary: "Architecture by A CONCEPT Studio with interiors by Atmofic Interiors, featured by Volume Zero magazine.",
    credit: "Architecture: A CONCEPT Studio (Ar. Amal Benny) · Interiors: Atmofic Interiors",
    story: [
      "The 2,250 sq.ft Vinu & Nisha Residence in Kochi carries architecture by A CONCEPT Studio (Ar. Amal Benny), with interiors by Atmofic Interiors.",
      "The project was featured by Volume Zero magazine — recognition that the studio's quiet, place-led approach travels well beyond Wayanad.",
    ],
    facts: [
      { label: "Location", value: "Kochi, Kerala" },
      { label: "Area", value: "2,250 sq.ft" },
      { label: "Architecture", value: "A CONCEPT Studio (Ar. Amal Benny)" },
      { label: "Interiors", value: "Atmofic Interiors" },
      { label: "Featured", value: "Volume Zero magazine" },
    ],
    instagram: "https://www.instagram.com/p/De1mhffjmV7/",
    image: img("1600607687939-ce8a6c25118c"),
    gallery: [img("1600210492486-724fe5c67fb0"), img("1631679706909-1844bbd07221"), img("1595526114035-0d45ed16cfbf")],
    featured: true,
  },
  {
    slug: "sojet-residence",
    title: "Sojet Residence",
    category: "Residence",
    summary: "A studio residence project by A CONCEPT Architecture Studio.",
    story: [
      "The Sojet Residence is one of the studio's residential projects, shared on its Instagram as part of its growing body of home-making work.",
      "Like every A CONCEPT home, it begins with a single idea — a concept — and grows from the land, the light and the life it will hold.",
    ],
    facts: [
      { label: "Type", value: "Residence" },
      { label: "Studio", value: "A CONCEPT Architecture Studio" },
    ],
    instagram: "https://www.instagram.com/a_concept_studio_",
    image: img("1512917774080-9991f1c4c750"),
    gallery: [img("1613977257363-707ba9348227"), img("1522708323590-d24dbb6b0267"), img("1487958449943-2429e8be8625")],
  },
  {
    slug: "gopura", title: "GOPURA", category: "Interior", location: "Sobha Marina One, Kochi",
    summary: "Cozy, colorful, elegant and peaceful — the apartment interior that travelled from concept to the cover of Vanitha Veedu.",
    story: [
      "GOPURA is our completed apartment interior at Sobha Marina One, Kochi, for actors Govind Padmasoorya (GP) and Gopika Anil — a home where vibrancy and calm share the same space.",
      "The work became the cover of the famous Malayalam magazine Vanitha (Vanitha Veedu) — concept to cover. GP and Gopika's own video testimony says the rest better than we can.",
    ],
    facts: [
      { label: "Location", value: "Sobha Marina One, Kochi" },
      { label: "Clients", value: "Govind Padmasoorya & Gopika Anil" },
      { label: "Recognition", value: "Vanitha Veedu magazine cover" },
      { label: "Type", value: "Apartment Interior" },
    ],
    instagram: "https://www.instagram.com/reel/DIP8gFYy8qH/",
    image: imagery.glassHouse, gallery: [imagery.poolHome, imagery.courtyard, imagery.modernHome], featured: true, status: "Completed",
  },
  {
    slug: "sibi-residence", title: "Sibi Residence", category: "Residence", location: "Amarakuni, Wayanad",
    summary: "A Wayanad residence shared in short films from the site and the finished rooms.",
    story: ["The Sibi Residence at Amarakuni, Wayanad, is part of the studio's growing body of homes in the green — documented in short videos on our Instagram."],
    facts: [{ label: "Location", value: "Amarakuni, Wayanad" }, { label: "Type", value: "Residence" }],
    instagram: "https://www.instagram.com/reel/CxgJN6-Scr0/",
    image: imagery.palmHome, gallery: [imagery.heroDay, imagery.wayanadMist, imagery.courtyard],
  },
  {
    slug: "dharan-villa", title: "Dharan Villa", status: "Proposed", category: "Residence", location: "Kenichira, Wayanad",
    summary: "A proposed villa at Kenichira, Wayanad — one clear concept drawn from the land.",
    story: ["Dharan is a proposed villa at Kenichira in Wayanad, shared by the studio as design views — the concept stage where every A CONCEPT home begins."],
    facts: [{ label: "Location", value: "Kenichira, Wayanad" }, { label: "Status", value: "Proposed" }, { label: "Type", value: "Villa" }],
    instagram: "https://www.instagram.com/p/DNlDFw3yj_-/",
    image: imagery.modernHome, gallery: [imagery.heroNight, imagery.poolHome, imagery.wayanadMist],
  },
  {
    slug: "dawn-meadow", title: "Dawn Meadow", category: "Residence", location: "Wayanad, Kerala", area: "715 sq.ft",
    summary: "A compact 715 sq.ft home in Wayanad — small footprint, full life.",
    story: ["Dawn Meadow proves a home does not need size to hold a life: 715 sq.ft in Wayanad, composed with the same care as our largest residences."],
    facts: [{ label: "Location", value: "Wayanad, Kerala" }, { label: "Area", value: "715 sq.ft" }, { label: "Type", value: "Residence" }],
    instagram: "https://www.instagram.com/p/CztexteSjK6/",
    image: imagery.wayanadMist, gallery: [imagery.palmHome, imagery.heroDay, imagery.courtyard],
  },
  {
    slug: "lvl-7-residence", title: "LVL 7 Residence", category: "Residence", location: "Wayanad, Kerala", area: "2,300 sq.ft",
    summary: "2,300 sq.ft with an indoor courtyard merged with the workspace — green at the centre of work and home.",
    story: ["LVL 7 Residence in Wayanad merges an indoor courtyard with the workspace across 2,300 sq.ft — landscape brought inside, so work and home breathe together."],
    facts: [{ label: "Location", value: "Wayanad, Kerala" }, { label: "Area", value: "2,300 sq.ft" }, { label: "Idea", value: "Indoor courtyard + workspace" }],
    instagram: "https://www.instagram.com/reel/C3acNxfSDNO/",
    image: imagery.courtyard, gallery: [imagery.glassHouse, imagery.poolHome, imagery.modernHome], featured: true,
  },
  {
    slug: "mattathil-residence", title: "Mattathil Residence", category: "Residence", location: "Amarakuni, Wayanad",
    summary: "A family residence at Amarakuni, Wayanad, rooted in green.",
    story: ["The Mattathil Residence at Amarakuni continues the studio's Wayanad story — homes shaped by breeze, shade and the rhythm of family life."],
    facts: [{ label: "Location", value: "Amarakuni, Wayanad" }, { label: "Type", value: "Residence" }],
    instagram: "https://www.instagram.com/p/CsinR6AyloU/",
    image: imagery.heroDay, gallery: [imagery.palmHome, imagery.wayanadMist, imagery.glassHouse],
  },
  {
    slug: "adoration-convent", title: "Adoration Convent", category: "Institutional", location: "Pulpally, Wayanad", area: "5,500 sq.ft",
    summary: "A 5,500 sq.ft convent at Pulpally — quiet architecture for a life of prayer.",
    story: ["The Adoration Convent at Pulpally, Wayanad, spans 5,500 sq.ft — institutional work held to the same standard of calm, light and material honesty as our homes."],
    facts: [{ label: "Location", value: "Pulpally, Wayanad" }, { label: "Area", value: "5,500 sq.ft" }, { label: "Type", value: "Institutional" }],
    instagram: "https://www.instagram.com/p/CuCBK9RygHM/",
    image: imagery.wayanadMist, gallery: [imagery.heroDay, imagery.courtyard, imagery.palmHome],
  },
  {
    slug: "holiday-home-850", title: "Holiday Home", category: "Holiday Home", location: "Wayanad, Kerala", area: "850 sq.ft",
    summary: "An 850 sq.ft holiday home — a small retreat composed around green and quiet.",
    story: ["This 850 sq.ft holiday home is a retreat in miniature: arrive, exhale, and let Wayanad's green do the rest."],
    facts: [{ label: "Area", value: "850 sq.ft" }, { label: "Type", value: "Holiday Home" }],
    instagram: "https://www.instagram.com/p/DMIWnh5yBwQ/",
    image: imagery.poolHome, gallery: [imagery.heroNight, imagery.palmHome, imagery.wayanadMist],
  },

];

export const services = [
  {
    slug: "architecture",
    index: "01",
    title: "Architecture",
    line: "Climate-responsive villas and private estates engineered for natural cross-ventilation, deep overhangs, and panoramic framing.",
    description:
      "From the first concept sketch to drawings a builder can trust, we design buildings that belong to their place — oriented for Kerala's sun and monsoon, opened to green, and planned around real daily life.",
    scope: ["Concept design & massing", "Floor plans & elevations", "Working drawings & detailing", "Site coordination support"],
    image: imagery.heroDay,
  },
  {
    slug: "interior",
    index: "02",
    title: "Interior Spatial Design",
    line: "Tactile material palettes — raw limestone, brushed bronze, and custom teak joinery — crafted to age with quiet warmth.",
    description:
      "Interiors treated as architecture at close range — material, colour, light and furniture composed so a space feels considered the moment you step in, and effortless every day after.",
    scope: ["Space planning & layouts", "Material & colour palettes", "Custom furniture & joinery", "Lighting design"],
    image: imagery.glassHouse,
  },
  {
    slug: "landscape",
    index: "03",
    title: "Landscape & Terrain",
    line: "Native planting, reflective water bodies, and contoured stonework that dissolve the boundary between house and forest.",
    description:
      "Courtyards, decks, planting and pathways that stitch a building into its landscape — so the green outside and the life inside are one continuous experience.",
    scope: ["Courtyard & garden design", "Planting plans", "Decks, paths & outdoor rooms", "Water & shade elements"],
    image: imagery.wayanadMist,
  },
  {
    slug: "renovation",
    index: "04",
    title: "Renovation",
    line: "Old buildings, second lives — adaptive reuse with respect for what stands.",
    description:
      "We give existing buildings a second life — reading what is sound and beautiful in them, and composing the new around it rather than erasing it.",
    scope: ["Adaptive reuse studies", "Renovation design", "Interior transformation", "Heritage-sensitive detailing"],
    image: imagery.palmHome,
  },
];

export const processSteps = [
  { index: "01", title: "Site Immersion", text: "Topographical mapping, sun-path studies, and soil analysis before a single line is drawn — we walk the plot and read its wind, slope and silence." },
  { index: "02", title: "Concept & Massing", text: "One clear concept: spatial volumes, diagonal sightlines, and material moodboards tailored to how you live." },
  { index: "03", title: "Technical Resolution", text: "Detailed structural, services and custom millwork documentation — joinery, screens, stone and tile drawn before they are built." },
  { index: "04", title: "Craft & Construction", text: "On-site architectural guidance through construction, so joints, shadow gaps and finishes follow the drawings." },
  { index: "05", title: "Handover & Living", text: "Final walkthrough, landscape maturity planning, and a home handed over ready for everyday life." },
];

export const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 3, suffix: "", label: "Core disciplines, one hand" },
  { value: 16, suffix: "", label: "Featured projects" },
  { value: 1, suffix: "", label: "Vanitha magazine cover" },
  { value: 1, suffix: "", label: "Volume Zero feature" },
];


export const mission = "In A Concept Studio, we ensure spaces that respond to the needs of people and the environment. We are rooted in technical excellence, driven by imagination and focused on a solitary goal: to deliver solutions that inspire clients and communities.";

export const proof = [
  { title: "Vanitha Cover", project: "GOPURA · Sobha Marina One, Kochi", text: "Our completed apartment interior for Govind Padmasoorya & Gopika Anil became the cover of Vanitha Veedu magazine — concept to cover.", reel: "DIP8gFYy8qH", href: "https://www.instagram.com/reel/DIP8gFYy8qH/" },
  { title: "Celebrity Testimony", project: "Govind Padmasoorya (GP) & Gopika Anil", text: "Not just a testimonial — a video testimony from the actors themselves, in the home we designed for them.", reel: "DBlgKZ0yrTn", href: "https://www.instagram.com/reel/DBlgKZ0yrTn/" },
  { title: "Minister Appreciation", project: "N Kreatives · Wayanad", text: "Design and interior work appreciated by Kerala Agriculture Minister Shri T. Siddique at the N Kreatives inauguration.", reel: "DgFtdQ0BjYC", href: "https://www.instagram.com/reel/DgFtdQ0BjYC/" },
  { title: "Volume Zero Feature", project: "Vinu & Nisha Residence · Kochi", text: "Architecture by A CONCEPT Studio featured by Volume Zero architecture magazine.", reel: null, href: "https://www.instagram.com/p/De1mhffjmV7/" },
];
