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

const img = (id: string, w = 1800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=85&auto=format&fit=crop`;

export const imagery = {
  heroPoster: img("1613490493576-7fde63acd811", 2400),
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

export type Category = "Residence" | "Interior" | "Workspace" | "Holiday Home";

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
    image: img("1613490493576-7fde63acd811"),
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
    image: img("1600585154340-be6161a56a0c"),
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
    image: img("1518780664697-55e3ad937233"),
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
    image: img("1600047509807-ba8f99d2cdde"),
    gallery: [img("1600585154526-990dced4db0d"), img("1598928506311-c55ded91a20c"), img("1466692476868-aef1dfb1e735")],
  },
  {
    slug: "shamnad-residence",
    title: "Shamnad Residence",
    category: "Interior",
    location: "Mananthavady, Wayanad",
    area: "3,300 sq.ft",
    summary: "Interior works for a 3,300 sq.ft residence in Mananthavady.",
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
    image: img("1618221195710-dd6b41faaea6"),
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
    image: img("1497366216548-37526070297c"),
    gallery: [img("1524758631624-e2822e304c36"), img("1493809842364-78817add7ffb"), img("1554995207-c18c203602cb")],
  },
  {
    slug: "vinu-nisha-residence",
    title: "Vinu & Nisha Residence",
    category: "Residence",
    location: "Kochi, Kerala",
    area: "2,250 sq.ft",
    summary: "Architecture by A CONCEPT Studio, featured by Volume Zero magazine.",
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
];

export const services = [
  {
    slug: "architecture",
    index: "01",
    title: "Architecture",
    line: "Homes and spaces shaped by land, light and breeze.",
    description:
      "From the first concept sketch to drawings a builder can trust, we design buildings that belong to their place — oriented for Kerala's sun and monsoon, opened to green, and planned around real daily life.",
    scope: ["Concept design & massing", "Floor plans & elevations", "Working drawings & detailing", "Site coordination support"],
    image: imagery.architecture,
  },
  {
    slug: "interior",
    index: "02",
    title: "Interior",
    line: "Rooms with warmth, proportion and calm.",
    description:
      "Interiors treated as architecture at close range — material, colour, light and furniture composed so a space feels considered the moment you step in, and effortless every day after.",
    scope: ["Space planning & layouts", "Material & colour palettes", "Custom furniture & joinery", "Lighting design"],
    image: imagery.interior,
  },
  {
    slug: "landscape",
    index: "03",
    title: "Landscape",
    line: "Gardens that let Wayanad into the home.",
    description:
      "Courtyards, decks, planting and pathways that stitch a building into its landscape — so the green outside and the life inside are one continuous experience.",
    scope: ["Courtyard & garden design", "Planting plans", "Decks, paths & outdoor rooms", "Water & shade elements"],
    image: imagery.landscape,
  },
];

export const processSteps = [
  { index: "01", title: "Concept", text: "Every project begins with A Concept — one clear idea drawn from your land, your life and your light." },
  { index: "02", title: "Design", text: "Plans, forms and materials take shape together, reviewed with you at every step." },
  { index: "03", title: "Detail", text: "Drawings and details are resolved so what is built matches what was imagined." },
  { index: "04", title: "Build", text: "We stay close to the site as the work rises, guarding the idea through construction." },
  { index: "05", title: "Handover", text: "You receive a finished space — and a home that already feels like yours." },
];

export const stats = [
  { value: 3, suffix: "", label: "Design disciplines" },
  { value: 8, suffix: "", label: "Featured projects" },
  { value: 90, suffix: "", label: "Stories on Instagram" },
  { value: 3.5, suffix: "k", label: "Community following the work", decimals: 1 },
];
