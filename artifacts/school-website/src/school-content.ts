/** Working site content. Confirm institutional details with the school before launch. */
export const school = {
  name: "Kwa Njenga School",
  reportedName: "Kwa Njenga Primary School",
  locality: "Mukuru kwa Njenga",
  city: "Nairobi",
  contact: {
    phone: null as string | null,
    email: null as string | null,
    gateAddress: null as string | null,
    visitingHours: null as string | null,
  },
};

type SchoolMedia = {
  src: string;
  webp: string | null;
  alt: string;
  width: number;
  height: number;
};

/** Change an asset here when the school supplies approved photography. */
export const media: Record<string, SchoolMedia> = {
  heroArrival: {
    src: "/concept-courtyard.png",
    webp: "/concept-courtyard.webp",
    alt: "",
    width: 1672,
    height: 941,
  },
  heroLearning: {
    src: "/concept-learning.png",
    webp: "/concept-learning.webp",
    alt: "",
    width: 1672,
    height: 941,
  },
  classrooms2025: {
    src: "/kwa-njenga-classrooms-2025.jpg",
    webp: null,
    alt: "Classroom block photographed at Kwa Njenga Primary School in 2025.",
    width: 1000,
    height: 667,
  },
  learners2025: {
    src: "/kwa-njenga-learners-2025.jpg",
    webp: null,
    alt: "Kwa Njenga learners at the 2025 commissioning of a classroom block.",
    width: 1400,
    height: 933,
  },
  earlyLearning: {
    src: "/early-learning-v2.webp",
    webp: null,
    alt: "Illustrative scene of young children smiling while building with blocks together.",
    width: 1120,
    height: 1400,
  },
  primaryLearning: {
    src: "/primary-learning-v2.webp",
    webp: null,
    alt: "Illustrative scene of primary pupils reading and playing a word game together.",
    width: 1120,
    height: 1400,
  },
  juniorLearning: {
    src: "/junior-learning-v2.webp",
    webp: null,
    alt: "Illustrative scene of older learners measuring a seedling and recording observations together.",
    width: 1120,
    height: 1400,
  },
  reading: {
    src: "/reading-concept.jpg",
    webp: null,
    alt: "Illustrative scene of two children reading together at a desk.",
    width: 1536,
    height: 1024,
  },
};

export const learningStages = [
  {
    name: "Pre-Primary",
    alias: "ECDE / early years",
    line: "A place to begin.",
    description:
      "Young learners begin with play, language, curiosity and the first routines of school.",
    gradeRange: null as string | null,
    className: "stage-early",
    foot: "Starting school",
    action: "Plan a visit",
    image: media.earlyLearning,
  },
  {
    name: "Primary School",
    alias: "Lower · middle · upper",
    line: "Building strong foundations.",
    description:
      "Reading, writing, mathematics and wider discovery shape the primary years.",
    gradeRange: null as string | null,
    className: "stage-primary",
    foot: "The primary years",
    action: "Plan a visit",
    image: media.primaryLearning,
  },
  {
    name: "Junior School",
    alias: "The next stage",
    line: "Ready for what comes next.",
    description:
      "A further stage of learning, with growing independence, new questions and preparation for the next transition.",
    gradeRange: null as string | null,
    className: "stage-junior",
    foot: "Moving forward",
    action: "Plan a visit",
    image: media.juniorLearning,
  },
];

export const reports = {
  nabu: "https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit",
  rockefeller:
    "https://www.rockefellerfoundation.org/news-and-insights/deep-dive-series/in-earth-engaged-classrooms-teachers-are-shaping-tomorrows-stewards/kenya-third-graders-improve-waste-management-while-alleviating-hunger/",
  liverpool:
    "https://news.liverpool.ac.uk/2023/06/08/pupils-at-kenyan-schools-create-art-for-cleaner-air/",
  kna: "https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/",
};

/** Search-based location until the school confirms its visitor entrance. */
export const location = {
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=36.8800%2C-1.3180%2C36.8890%2C-1.3100&layer=mapnik",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=Kwa+Njenga+Primary+School%2C+Mukuru+kwa+Njenga%2C+Nairobi",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Kwa+Njenga+Primary+School%2C+Mukuru+kwa+Njenga%2C+Nairobi",
};
