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
  email: "",

  linkedin: "https://www.linkedin.com/in/harsha-kalinga/",
  github: "https://github.com/vhmkalinga",

  /** File name in /public, e.g. "Harsha-Kalinga-CV.pdf". */
  cvFile: "",

  /** File name in /public, e.g. "profile.jpg" (square or 6:7 portrait works best). */
  photoFile: "",
};

/** Repository / live-demo links per project id. Empty = hidden. */
export const projectLinks: Record<string, { repo?: string; demo?: string }> = {
  threat: { repo: "" },
  emotion: { repo: "" },
  restaurant: { repo: "" },
};

/** Credential URLs, matched by certification title. Empty = hidden. */
export const certificationLinks: Record<string, string> = {
  "Generative AI: Elevate Your Software Development Career": "",
  "Python for Data Science, AI & Development": "",
  "Introduction to Containers with Docker, Kubernetes & OpenShift": "",
  "Django Application Development with SQL and Databases": "",
  "Application Development Using Microservices and Serverless": "",
  "Developing AI Applications with Python and Flask": "",
  "Developing Back-End Apps with Node.js and Express": "",
};

/** Resolve a file in /public against the configured base path. */
export function publicAsset(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\//, "")}`;
}
