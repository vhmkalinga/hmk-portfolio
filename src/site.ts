/**
 * Personal details and links for the portfolio.
 *
 * Fill these in and the site updates everywhere. Any value left as an
 * empty string is simply hidden — visitors never see "not supplied" text.
 *
 * Files such as the CV and profile photo go in /public and are referenced
 * by their file name, e.g. "cv.pdf" -> public/cv.pdf.
 */
export const site = {
  name: "Harsha Madhushanka Kalinga",
  shortName: "Harsha Kalinga",

  /** Shown in the contact section and used as the form's fallback. */
  email: "harshamkalinga@gmail.com",

  linkedin: "https://www.linkedin.com/in/harsha-kalinga/",
  github: "https://github.com/vhmkalinga",

  /** File name in /public, e.g. "Harsha-Kalinga-CV.pdf". */
  cvFile: "Harsha-Kalinga-CV.pdf",

  /** File name in /public, e.g. "profile.jpg" (square or 6:7 portrait works best). */
  photoFile: "profile.jpg",
};

/** Repository / live-demo links per project id. Empty = hidden. */
export const projectLinks: Record<string, { repo?: string; demo?: string }> = {
  defenxion: { repo: "https://github.com/vhmkalinga/DefenXion" },
  baton: { repo: "https://github.com/vhmkalinga/baton" },
  "deploy-pulse": { repo: "https://github.com/vhmkalinga/deploy-pulse" },
  nexlayer: { repo: "https://github.com/vhmkalinga/nexlayer-website" },
  minipaas: { repo: "https://github.com/vhmkalinga/minipaas" },
  "provenance-gate": { repo: "https://github.com/vhmkalinga/provenance-gate" },
  "preview-envs": { repo: "https://github.com/vhmkalinga/preview-envs" },
  "flash-sale": { repo: "https://github.com/vhmkalinga/flash-sale" },
  kade: { repo: "https://github.com/vhmkalinga/kade" },
};

export type Certification = {
  title: string;
  issuer: "IBM" | "LinkedIn Learning";
  /** Month issued, e.g. "Jun 2026". */
  date: string;
  /** Credential URL. Empty = hidden. */
  url: string;
  /** Shown before "Show all". */
  featured?: boolean;
};

const coursera = (id: string) => `https://www.coursera.org/account/accomplishments/records/${id}`;
const linkedinLearning = (id: string) => `https://www.linkedin.com/learning/certificates/${id}/`;

/** Ordered most relevant first; featured ones are shown before "Show all". */
export const certifications: Certification[] = [
  { title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift", issuer: "IBM", date: "Jun 2026", url: coursera("X81DO34SUFIF"), featured: true },
  { title: "Application Development using Microservices and Serverless", issuer: "IBM", date: "Jun 2026", url: coursera("Z5DDELRIPT74"), featured: true },
  { title: "DevOps Foundations", issuer: "LinkedIn Learning", date: "Jun 2026", url: linkedinLearning("5af7b9970cf5e289918bcf6c18e9d23fc7d096ffe924c13bdf0a90594b8b99a8"), featured: true },
  { title: "Introduction to Cloud Computing", issuer: "IBM", date: "May 2026", url: coursera("LY1JBZD6Z50H"), featured: true },
  { title: "Developing Back-End Apps with Node.js and Express", issuer: "IBM", date: "Jun 2026", url: coursera("WQLDZFA39GNU"), featured: true },
  { title: "Python for Data Science, AI & Development", issuer: "IBM", date: "Jun 2026", url: coursera("3N8BG7W83SUL"), featured: true },
  { title: "Developing AI Applications with Python and Flask", issuer: "IBM", date: "Jun 2026", url: coursera("BQO09TGW0FOP"), featured: true },
  { title: "Generative AI: Elevate your Software Development Career", issuer: "IBM", date: "Jun 2026", url: coursera("K8ZI3DNTKPEY"), featured: true },
  { title: "Full Stack Software Developer Assessment", issuer: "IBM", date: "Jun 2026", url: coursera("5P0UVRPMPBQR") },
  { title: "Django Application Development with SQL and Databases", issuer: "IBM", date: "Jun 2026", url: coursera("SIHDBLSMQL2E") },
  { title: "Developing Front-End Apps with React", issuer: "IBM", date: "Jun 2026", url: coursera("B57M7J3TDDUD") },
  { title: "Introduction to Software Engineering", issuer: "IBM", date: "Jun 2026", url: coursera("LOWB9H8ZQM12") },
  { title: "Getting Started with Git and GitHub", issuer: "IBM", date: "Jun 2026", url: coursera("7ME02TSFXV6J") },
  { title: "Introduction to HTML, CSS, & JavaScript", issuer: "IBM", date: "Jun 2026", url: coursera("UBSB3C18TOBY") },
  { title: "Software Developer Career Guide and Interview Preparation", issuer: "IBM", date: "Jun 2026", url: coursera("JF4ZTE4NLCBE") },
  { title: "Become a Full-Stack Web Developer", issuer: "LinkedIn Learning", date: "Jun 2026", url: linkedinLearning("d8e246b89d0eceec1eff7d3cfbde109ce6508931ca47a80085e89ca5f3a75684") },
  { title: "Learning REST APIs", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("96a61971c2e4a2ad9fb2c3031ecf6aa7e6e868c9ff5cb1c78e3ad7ecf9eb3bd3") },
  { title: "SQL Essential Training", issuer: "LinkedIn Learning", date: "Jun 2026", url: linkedinLearning("689fad534022558df6366e32b24a9663e536e9d8a5b243db0ed1be721f6e00ea") },
  { title: "NoSQL Essential Training", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("59b4fde9629b3ec05be7636a76634ae5d2123e8c4048311eb3b895276576b44c") },
  { title: "Node.js Essential Training", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("10d1bf4564d567fdc532771c9103bb32893fd50ea4bd692eda9181c1865b8b60") },
  { title: "React Essential Training", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("6cff41d30250edcc01c42c24014018e997032694bce5603784fcad9782542a6b") },
  { title: "Git Essential Training", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("46549dfa28bb05691b765a9eb6d6f3d7a31c7861f2cde1cf40c210acf822a85a") },
  { title: "Learning ECMAScript 6+ (ES6+)", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("e7f623f3ec2e3c41d7ffc14220fd5b68ae229d746d8f6be523f4cf546d4755ec") },
  { title: "Search Techniques for Web Developers", issuer: "LinkedIn Learning", date: "May 2026", url: linkedinLearning("fd44a577aa5d4aa1af49a21dfc8b19cb574409c2ac95210c284aaf7538d6a783") },
  { title: "Artificial Intelligence Foundations: Machine Learning", issuer: "LinkedIn Learning", date: "Dec 2025", url: linkedinLearning("cf9c064247be159e1c08829e140cebc586aed092cdc574a95af6dbfa39285bf1") },
  { title: "JavaScript Essential Training", issuer: "LinkedIn Learning", date: "Dec 2025", url: linkedinLearning("10ccead777342d0cc62c311678126194022ed0cf9d98572a4ced07dc528e51c8") },
  { title: "HTML Essential Training", issuer: "LinkedIn Learning", date: "Dec 2025", url: linkedinLearning("5bf3fd3b0ca2e5d0aa94e111b0e361dfa8ab30de7c6824231b15283bb16100c6") },
  { title: "CSS Essential Training", issuer: "LinkedIn Learning", date: "Dec 2025", url: linkedinLearning("db90ddeff7558c7dd471c38e4176c58f6dd361545b613c5de45a45f050a79e2d") },
];

/** Resolve a file in /public against the configured base path. */
export function publicAsset(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\//, "")}`;
}
