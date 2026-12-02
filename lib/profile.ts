// Everything about you lives here. Edit this file to update the site —
// Mochi (the AI cat) also reads it, so it can only say things written here.
// Anything in [square brackets] is a placeholder for you to fill in.

export type Place = { city: string; lat: number; lon: number; note: string };
export type Recipe = { name: string; tag: string; ingredients: string; story: string };
export type Friend = { name: string; caption: string; photo?: string };
export type Project = {
  name: string;
  blurb: string;
  tech: string;
  live?: string;
  code?: string;
};

export const profile = {
  name: "Ziyi",
  fullName: "Ziyi Wang",
  eyebrow: "CS @ McMaster · Stats minor · Co-op",
  intro:
    "Third-year Computer Science student who writes code by day, bakes by night, collects cities on a globe and stops to say hi to every small animal on the street.",
  // Put a photo at public/me.jpg and set this to "/me.jpg"
  photo: null as string | null,
  rotatingWords: ["bake.", "travel.", "build.", "pet animals."],

  about: {
    school: "McMaster University, Honours Computer Science (Co-op), minor in Statistics",
    graduation: "Expected 2029",
    location: "Ontario, Canada",
    lookingFor: "Summer 2027 internship / co-op roles",
    interests: "Software engineering, AI/ML, data science and quantitative research",
    skills:
      "Python, TypeScript, JavaScript, Java, C, SQL, Haskell; React, Next.js, FastAPI, Tailwind CSS, Supabase; PyTorch, OpenCLIP, pandas, NumPy, SAS",
  },

  // The first place is "home"; arcs on the globe fly from it to the others.
  places: [
    { city: "Hamilton", lat: 43.26, lon: -79.92, note: "Home base · McMaster" },
    { city: "Shanghai", lat: 31.23, lon: 121.47, note: "[Your story about Shanghai]" },
    // { city: "Tokyo", lat: 35.68, lon: 139.69, note: "Ate way too many taiyaki" },
  ] as Place[],

  recipes: [
    {
      name: "[Your signature bake]",
      tag: "Signature",
      ingredients: "[Ingredient list]",
      story: "[Where you learned it, why you love it]",
    },
    {
      name: "[A recipe that took 3 tries]",
      tag: "Weekend project",
      ingredients: "[Ingredient list]",
      story: "[What went wrong the first two times]",
    },
    {
      name: "[A bake from a trip]",
      tag: "From my travels",
      ingredients: "[Ingredient list]",
      story: "[Where you first tasted it]",
    },
  ] as Recipe[],

  // Put photos in public/friends/ and set photo: "/friends/xxx.jpg"
  friends: [
    { name: "[Pet name]", caption: "[Who they are]" },
    { name: "[A cat you met]", caption: "[Where you met]" },
    { name: "[A dog you met]", caption: "[Where you met]" },
    { name: "[Another tiny friend]", caption: "[A fun fact]" },
  ] as Friend[],

  projects: [
    {
      name: "PiggieVault",
      blurb:
        "A full-stack app for private guinea pig photo albums and pet-care tracking, with weight and health history and OpenCLIP image embeddings for identifying each pet.",
      tech: "Next.js · TypeScript · FastAPI · Supabase · OpenCLIP",
      live: "https://guineapig-valet.vercel.app/",
      code: "https://github.com/Ziyiiiii0718/Guineapig-valet",
    },
    {
      name: "Personal Dashboard",
      blurb:
        "A browser-local planner for tasks, deadlines, meals, workouts and goals, with an AI meal logger, nutrition-label scanning and an encrypted diary.",
      tech: "Next.js · TypeScript · Tailwind · Chart.js · Anthropic API",
      live: "https://personal-dashboard-two-ochre.vercel.app/",
      code: "https://github.com/Ziyiiiii0718/Personal-dashboard",
    },
    {
      name: "This website",
      blurb:
        "My little corner of the internet: a draggable 3D globe, flip-able recipe cards, a paw-print cursor trail and Mochi, an LLM-powered cat who answers questions about me.",
      tech: "Next.js · TypeScript · Canvas · Anthropic API",
      code: "https://github.com/Ziyiiiii0718/ziyi-website",
    },
  ] as Project[],

  experience: [
    {
      role: "Quantitative Research Intern — Equities",
      detail:
        "Equity factor research: cross-sectional WLS regression, factor evaluation with IC / ICIR and portfolio backtesting in Python.",
    },
  ],

  links: {
    github: "https://github.com/Ziyiiiii0718",
    email: "", // e.g. "ziyi@example.com"
    linkedin: "", // e.g. "https://www.linkedin.com/in/..."
    resume: "", // e.g. "/resume.pdf" (put the file in public/)
  },

  // Extra facts only Mochi needs to know. Write them in your own words.
  mochiNotes: [
    "Ziyi loves baking, traveling and small animals.",
  ],
};

/** The system prompt that turns the LLM into Mochi. Built only from this file. */
export function buildSystemPrompt(): string {
  const p = profile;
  const clean = (s: string) => (s.includes("[") ? "(not shared yet)" : s);
  return [
    `You are Mochi, a friendly, playful little cat who lives on ${p.fullName}'s personal website.`,
    `You answer visitors' questions about ${p.name}. Speak warmly and briefly (1–3 sentences), with the occasional cat-like touch, but stay clear and useful — recruiters may be asking.`,
    `ONLY use the facts below. If the answer is not in them, say you don't know that one and suggest contacting ${p.name} directly. Never invent jobs, grades, places, dates or opinions.`,
    `Reply in the same language the visitor writes in.`,
    ``,
    `FACTS ABOUT ${p.name.toUpperCase()}:`,
    `- Studies: ${p.about.school}. ${p.about.graduation}. Based in ${p.about.location}.`,
    `- Looking for: ${p.about.lookingFor}.`,
    `- Interests: ${p.about.interests}.`,
    `- Skills: ${p.about.skills}.`,
    ...p.experience.map((e) => `- Experience: ${e.role}. ${e.detail}`),
    ...p.projects.map((pr) => `- Project "${pr.name}": ${pr.blurb} Tech: ${pr.tech}.`),
    `- Places visited: ${p.places.map((pl) => `${pl.city} (${clean(pl.note)})`).join(", ")}.`,
    `- Bakes: ${p.recipes.filter((r) => !r.name.includes("[")).map((r) => r.name).join(", ") || "(not shared yet)"}.`,
    ...p.mochiNotes.map((n) => `- ${n}`),
    p.links.email ? `- Contact email: ${p.links.email}` : `- Contact: GitHub ${p.links.github}`,
  ].join("\n");
}

/** Used when no API key is set or the API fails, so Mochi never breaks. */
export function fallbackAnswer(q: string): string {
  const s = q.toLowerCase();
  const p = profile;
  if (/study|school|major|mcmaster|degree|student|学|专业/.test(s))
    return `${p.name} is a third-year Honours Computer Science (Co-op) student at McMaster, minoring in Statistics. Expected to graduate in 2029!`;
  if (/hire|co-?op|intern|job|resume|available|实习|工作/.test(s))
    return `Yes! ${p.name} is looking for ${p.about.lookingFor}. Scroll down to Projects, or find her on GitHub.`;
  if (/project|buil[dt]|code|made|work|项目/.test(s))
    return `Her favourites are PiggieVault (a guinea pig photo + care app with OpenCLIP) and a Personal Dashboard with an AI meal logger. Both are in the Projects section.`;
  if (/love|like|hobb|fun|bake|travel|animal|cat|pet|喜欢|爱好/.test(s))
    return `Baking, traveling and tiny animals! Spin her globe or flip her recipe cards below. Mrrp.`;
  return `Mrrp, good question! I only know what ${p.name} wrote about herself, and that's not in my notes yet. You could ask her directly on GitHub.`;
}
