export type Author = { name: string; self?: true };

export type Publication = {
  // Also the id of the paper's card, so /#surf links to it.
  id: string;
  // The short line shown on featured papers. Paired == markers delimit accent
  // text, here and in award.
  headline: string;
  // The paper's real title, shown in the All view.
  title: string;
  description?: string;
  authors: Author[];
  // abbr ends in the year, like "UIST '25"; anything else (a preprint) is
  // listed before every dated paper.
  venue: { abbr: string; full: string };
  award?: string;
  paper?: string;
  cover?: string;
  // In the packed layout (from lg) this card is text only, so that it and
  // the card with a cover beside it are together as tall as their lead card.
  textOnlyWhenPacked?: true;
  // How the Featured view shows the paper: as a large lead card or a regular
  // one. Without it the paper appears only in the All view.
  feature?: "lead" | "regular";
  // Not shown anywhere yet.
  project?: string;
  video?: string;
};

// In the order the Featured view shows them. Each lead card is paired with
// the next two regular ones (see lib/publications.ts).
export const publications: Publication[] = [
  {
    id: "qayak",
    feature: "lead",
    headline: "Transcribing ==nonverbal== cues.",
    title:
      "Reading Between the Lines: Enriching Transcripts with Audiovisual Cues for Think-Aloud Analysis",
    description:
      "Qayak is a usability analysis tool that visually encodes audiovisual cues like vocal delivery and on-screen interactions within transcripts.",
    authors: [
      { name: "R. Huang", self: true },
      { name: "A. K. Zhao" },
      { name: "S. Maladi" },
      { name: "A. H.-C. Hwang" },
      { name: "S. Chattopadhyay" },
    ],
    venue: {
      abbr: "CHI '27",
      full: "ACM CHI Conference on Human Factors in Computing Systems",
    },
    paper: "https://arxiv.org/pdf/2612.10431",
    cover: "/pics/qayak_cover.png",
  },
  {
    id: "surf",
    feature: "lead",
    headline: "We put ==twitter== into ==research papers==.",
    title:
      "Beyond the Page: Enriching Academic Paper Reading with Social Media Discussions",
    description:
      "SURF enriches research papers with social media discussions, connecting readers with peer perspectives and community insights.",
    authors: [
      { name: "R. Huang", self: true },
      { name: "A. K. Zhao" },
      { name: "Z. Saghi" },
      { name: "S. Sabouri" },
      { name: "S. Chattopadhyay" },
    ],
    venue: {
      abbr: "UIST '25",
      full: "ACM Symposium on User Interface Software and Technology",
    },
    paper: "https://dl.acm.org/doi/full/10.1145/3746059.3747647",
    cover: "/pics/surf-cover.png",
    project: "https://aceatusc.github.io/surf",
    video: "kMw4qqfSzWU",
  },
  {
    id: "creativity",
    feature: "regular",
    headline: "Is AI coding away our creativity?",
    title:
      '"Like Taking the Path of Least Resistance": Exploring the Impact of LLM Interaction on the Creative Process of Programming',
    description:
      "AI-assisted programming improves code correctness but comes at the cost of creative exploration.",
    authors: [
      { name: "Z. Saghi" },
      { name: "R. Huang", self: true },
      { name: "S. Chattopadhyay" },
    ],
    venue: {
      abbr: "TOSEM '26",
      full: "ACM Transactions on Software Engineering and Methodology",
    },
    paper: "https://arxiv.org/abs/2605.13776",
    cover: "/pics/tosem26_cover.png",
  },
  {
    id: "alice",
    feature: "regular",
    headline: "Can medical chatbots be too empathetic?",
    title:
      "Factors Shaping Trust and Satisfaction with AI Medical Chatbots: A Mixed-Methods Vignette Survey of Caregivers Seeking Guidance on Pediatric Infectious Diseases",
    description:
      "Caregivers value concise, actionable advice in medical chatbots, but excessive empathy can undermine trust.",
    authors: [
      { name: "R. Huang", self: true },
      { name: "J. Cecil" },
      { name: "M. Freedman" },
      { name: "S. Chattopadhyay" },
    ],
    venue: { abbr: "JMIR '26", full: "Journal of Medical Internet Research" },
    paper: "https://www.jmir.org/2026/1/e88126",
  },
  {
    id: "pista",
    feature: "regular",
    headline: "Version control for agentic workflows.",
    title: "Pista: Path-Preserving Steering of Spreadsheet Agents",
    description:
      "Pista is a spreadsheet AI agent that lets users inspect and steer its actions at every step.",
    authors: [
      { name: "S. Sabouri" },
      { name: "Z. Saghi" },
      { name: "R. Huang", self: true },
      { name: "S. Maladi" },
      { name: "E. Eufracio" },
      { name: "S. Gulwani" },
      { name: "S. Chattopadhyay" },
    ],
    venue: {
      abbr: "IUI '27",
      full: "ACM Conference on Intelligent User Interfaces",
    },
    paper: "https://arxiv.org/abs/2604.20070",
    cover: "/pics/pista_cover.png",
  },
  {
    id: "sciso",
    headline: "What research papers are cited by developers on stack overflow?",
    title:
      "A Tale of Two Communities: Exploring Academic References on Stack Overflow",
    authors: [{ name: "R. Huang", self: true }, { name: "S. Chattopadhyay" }],
    venue: { abbr: "WWW '24", full: "ACM The Web Conference, Short Paper" },
    paper: "https://dl.acm.org/doi/10.1145/3589335.3651464",
    project: "https://sciso.vercel.app/",
    video: "vp57dFmh4Ik",
  },
  {
    id: "cdn",
    feature: "regular",
    headline: "Where is your web content served from?",
    title: "Locating CDN Edge Servers with HTTP Responses",
    description:
      "We uncover geographic clues hidden in HTTP headers to uncloak and locate CDN edge servers.",
    award: "🏆 Gold Medal in ACM SRC",
    authors: [
      { name: "R. Huang", self: true },
      { name: "M. Zhou" },
      { name: "T. Guo" },
      { name: "Y. Chen" },
    ],
    venue: { abbr: "SIGCOMM '22", full: "ACM SIGCOMM, Demo Paper" },
    paper: "https://dl.acm.org/doi/abs/10.1145/3546037.3546051",
    cover: "/pics/sigcomm_cover.png",
    textOnlyWhenPacked: true,
    video: "KJSj_DCQ1bI",
  },
];
