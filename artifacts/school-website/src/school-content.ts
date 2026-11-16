/** Central editing: update contacts here, media paths in `media`, and article copy in `stories`.
 * Development contacts are authorised for this private preview. Before publication confirm
 * phone ownership, school details, domain and mailboxes. Emails deliberately have no mailto links.
 */
export const school = {
  name: "Kwa Njenga School",
  reportedName: "Kwa Njenga Primary School",
  locality: "Mukuru kwa Njenga",
  city: "Nairobi",
  contact: {
    phone: "0702 237 633",
    phoneInternational: "+254702237633",
    email: "info@kwanjengaschool.ac.ke",
    admissionsEmail: "admissions@kwanjengaschool.ac.ke",
    gateAddress: "Mukuru kwa Njenga, Nairobi, Kenya",
    visitingHours: null as string | null,
  },
};

export type SchoolMedia = {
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
    name: "Pre-Primary / ECDE",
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
    alias: "Foundations & discovery",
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
  history:
    "https://www.mercymukuru.co.ke/wp-content/uploads/2025/08/MPC-February-Newsletter-2025.pdf",
  nabu: "https://www.nabu.org/news/nabu-team-s-kwa-njenga-school-visit",
  rockefeller:
    "https://www.rockefellerfoundation.org/news-and-insights/deep-dive-series/in-earth-engaged-classrooms-teachers-are-shaping-tomorrows-stewards/kenya-third-graders-improve-waste-management-while-alleviating-hunger/",
  liverpool:
    "https://news.liverpool.ac.uk/2023/06/08/pupils-at-kenyan-schools-create-art-for-cleaner-air/",
  kna: "https://www.kenyanews.go.ke/kwa-njenga-primary-school-receives-us-funded-facelift/",
};

/** Activity details supplied firsthand by the developer in the editorial brief.
 * Image slots are illustrative until approved documentary media is supplied. */
export const activityMedia: Record<string, SchoolMedia> = {
  numeracy: {
    src: "/activity-numeracy.webp",
    webp: null,
    alt: "Illustrative close-up of children counting bottle caps on a paper ten-frame.",
    width: 1536,
    height: 1024,
  },
  voices: {
    src: "/activity-voices.webp",
    webp: null,
    alt: "Illustrative scene of children rehearsing a song and expressive performance together.",
    width: 1536,
    height: 1024,
  },
  chess: {
    src: "/activity-chess.webp",
    webp: null,
    alt: "Illustrative scene of children considering a move on a chessboard together.",
    width: 1536,
    height: 1024,
  },
  play: {
    ...media.earlyLearning,
    src: "/early-learning-concept.jpg",
    alt: "Generated illustration of children exploring wooden blocks and paper shapes.",
    width: 1122,
    height: 1402,
  },
};

export const heritage = [
  {
    date: "1991",
    title: "Classrooms built around a community's need.",
    copy: "The Sisters of Mercy, supported by Child Aid Ireland and Fr Pat O'Toole, developed the classrooms that became Mukuru Kwa Njenga Primary School.",
    href: "/our-school",
  },
  {
    date: "June 2023",
    title: "Stories shared. Ideas expressed.",
    copy: "A NABU literacy visit brought learners together around a Kiswahili story and word games. In the same year, pupils explored cleaner air through art.",
    href: "/stories/reading-together",
  },
  {
    date: "April 2025",
    title: "More room to learn.",
    copy: "Eight classrooms and three ablution blocks were commissioned, expanding the school's learning environment.",
    href: "/stories/classroom-expansion",
  },
  {
    date: "2025–2026",
    title: "Everyday learning, shaped together.",
    copy: "ECDE teaching brought play, tactile materials and early number experiences into the classroom. Teachers, parents and partners contributed to classroom painting and the acquisition of tables.",
    href: "/school-life#community-initiatives",
  },
  {
    date: "2026",
    title: "A new move in school life.",
    copy: "A chess initiative introduced another space for strategy, concentration and learning with others.",
    href: "/school-life#chess",
  },
];

/** Approximate researched school coordinates; confirm the visitor entrance before launch. */
export const location = {
  latitude: -1.314848,
  longitude: 36.884279,
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=36.8800%2C-1.3180%2C36.8890%2C-1.3100&layer=mapnik&marker=-1.314848%2C36.884279",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=-1.314848%2C36.884279",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=-1.314848%2C36.884279",
};

/** Dated reporting, not a claim that historical projects are current programmes. */
export const stories = [
  {
    slug: "plastic-bottles-school-garden",
    title: "From Plastic Bottles to a School Garden",
    date: null,
    dateLabel: "From the school archive",
    category: "Environment & discovery",
    image: media.juniorLearning,
    caption:
      "Illustrative learning scene; not a photograph of the garden project.",
    summary:
      "Discarded bottles became vegetable planters as learners explored practical answers to waste and food insecurity.",
    paragraphs: [
      "The Rockefeller Foundation describes a project led by educator Esther Gacigi in which third-graders collected discarded bottles and reused them to grow vegetables. The garden connected lessons about climate change with waste and food challenges in their community.",
      "With help from parents and older pupils, the learners grew vegetables including spinach, collard greens and carrots. Earth Cubs independently links Gacigi and this gardening work to Kwa Njenga Primary School during her 2022–2023 Teach for Kenya fellowship.",
      "Reusing bottles gave children a practical way to investigate their surroundings and contribute ideas. The project brought learning beyond the classroom, connecting environmental questions with growing food together.",
    ],
    source: reports.rockefeller,
    sourceName: "The Rockefeller Foundation",
    relatedSources: [
      {
        name: "Earth Cubs: Esther Gacigi's climate education work",
        href: "https://earthcubs.com/diary/teacher-superheroes",
      },
      { name: "NABU: Esther Gacigi at Kwa Njenga", href: reports.nabu },
    ],
  },
  {
    slug: "classroom-expansion",
    title: "New Classrooms for Kwa Njenga",
    date: "2025-04-02",
    dateLabel: "2 April 2025",
    category: "School environment",
    image: media.classrooms2025,
    caption:
      "Kwa Njenga classroom block, 2025. Photo: U.S. Embassy Nairobi / DVIDS.",
    summary:
      "A classroom expansion marks a new chapter in the school's learning environment.",
    paragraphs: [
      "Kenya News Agency reported the handover of eight classrooms and three ablution blocks in April 2025. The project added learning space at Kwa Njenga Primary School.",
      "Funded by the United States Department of Defence and delivered in collaboration with Kenya's Ministry of Education, the development was designed to ease congestion and give pupils more space to learn. The handover brought together educators, learners and community representatives.",
    ],
    source: reports.kna,
    sourceName: "Kenya News Agency",
    photoSource:
      "https://www.dvidshub.net/image/9227639/massachusetts-national-guard-expands-nairobi-school-marks-10-year-partnership-with-kenya",
  },
  {
    slug: "reading-together",
    title: "A Visit That Brought Stories to Life",
    date: "2023-06-30",
    dateLabel: "30 June 2023",
    category: "Reading & language",
    image: media.reading,
    caption:
      "Generated reading illustration; not a photograph of the reported NABU visit.",
    summary:
      "A NABU visit brought Kiswahili storytelling, word puzzles and group games into the classroom.",
    paragraphs: [
      "In its June 2023 account, NABU describes a visit with Grade 2 and Grade 5 pupils at Kwa Njenga Primary School. A teacher read a Kiswahili story before pupils worked in groups on a word-search puzzle.",
      "Teacher Josephine Koima led the reading, while pupils and visitors joined a lively word-search activity. Teacher Esther Gacigi rounded off the visit with a game testing concentration, memory and quick responses. Reading became a shared experience, with everyone taking part.",
    ],
    source: reports.nabu,
    sourceName: "NABU",
  },
  {
    slug: "art-for-cleaner-air",
    title: "Art and Cleaner Air",
    date: "2023-06-08",
    dateLabel: "8 June 2023",
    category: "Art & community",
    image: media.learners2025,
    caption:
      "School community at the 2025 commissioning; not the 2023 art activity. U.S. Embassy Nairobi / DVIDS.",
    summary:
      "Pupils used drawing to explore the importance of cleaner air in their community.",
    paragraphs: [
      "The University of Liverpool reported that pupils at Kwa Njenga and kwa Ruben primary schools took part in a CLEAN-Air(Africa) drawing competition in 2023.",
      "The theme connected drawing with community health. Children used art to show how air pollution affected their surroundings, giving teachers, families and researchers a starting point for discussion. Participating schools received art supplies and winning work was presented in frames.",
    ],
    source: reports.liverpool,
    sourceName: "University of Liverpool",
  },
];
export const learningPages = [
  {
    path: "/learning/ecde",
    stage: learningStages[0],
    title: "Small discoveries. A big beginning.",
    intro:
      "Play, conversation and curiosity make the first steps into learning feel familiar.",
    heading: "Learning begins with taking part.",
    body: "The early years introduce the language, relationships and routines that help children join in. Building, drawing, listening and talking offer simple ways to explore ideas together.",
    topics: [
      [
        "Play & exploration",
        "Sorting shapes, building with blocks and imaginative play give children ways to try, notice and explain.",
      ],
      [
        "Early language",
        "Songs, picture books and conversation build listening, vocabulary and a growing interest in stories.",
      ],
      [
        "First number ideas",
        "Counting everyday objects, comparing sizes and recognising patterns connect early numeracy to the world children know.",
      ],
    ],
    next: "Ask about the current Pre-Primary classes, settling-in routines, the school day and what your child should bring.",
  },
  {
    path: "/learning/primary",
    stage: learningStages[1],
    title: "Strong foundations. Wider horizons.",
    intro:
      "Reading, language and number open the way to more independent thinking.",
    heading: "From understanding to expression.",
    body: "The primary years bring together reading, writing, mathematics and discovery. A documented NABU visit with Grade 2 and Grade 5 pupils shows how a shared story can lead to discussion, group problem-solving and word games.",
    topics: [
      [
        "Read & communicate",
        "Listening carefully, understanding a story and explaining an idea connect literacy to everyday classroom participation.",
      ],
      [
        "Think & investigate",
        "Number work, observation and questions help learners make sense of problems and describe how they reached an answer.",
      ],
      [
        "Create & collaborate",
        "Shared tasks and creative expression give learners different ways to contribute. The 2023 clean-air art project is one documented example.",
      ],
    ],
    next: "Ask which grades are currently offered, how classes are organised and how the school supports the next learning transition.",
  },
  {
    path: "/learning/junior-school",
    stage: learningStages[2],
    title: "New questions. Growing independence.",
    intro:
      "A next stage for developing ideas, taking responsibility and looking ahead.",
    heading: "More room to think for yourself.",
    body: "The junior years are a time to connect knowledge with experience: asking questions, comparing evidence and explaining a point of view. Explore this stage with the school to understand its current subjects, practical opportunities and transition arrangements.",
    topics: [
      [
        "Practical exploration",
        "Observation, measuring and recording are useful ways to connect an idea with something a learner can investigate.",
      ],
      [
        "Learner participation",
        "Working with others and presenting an idea can build confidence, responsibility and respect for different viewpoints.",
      ],
      [
        "Looking ahead",
        "Families can discuss the next transition with the school, including current learning options and the guidance available.",
      ],
    ],
    next: "Confirm current Junior School grades, subjects, facilities and transition guidance directly with the school before making an admissions decision.",
  },
];
