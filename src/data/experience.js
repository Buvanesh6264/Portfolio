// Career start used for the "years of experience" figure shown across the site.
// Months are 0-indexed: 6 = July.
export const CAREER_START = new Date(2025, 6, 1);

// Years of experience as a number rounded to 1 decimal (e.g. 1.3).
export const getExperienceYears = (now = new Date()) => {
  const months =
    (now.getFullYear() - CAREER_START.getFullYear()) * 12 +
    (now.getMonth() - CAREER_START.getMonth()) +
    (now.getDate() - CAREER_START.getDate()) / 30;
  return Math.max(0, Math.round((months / 12) * 10) / 10);
};

// Display string, e.g. "1.3" or "2" (no trailing ".0").
export const experienceLabel = () => String(getExperienceYears());

// Newest first.
export const jobs = [
  {
    title: "Full Stack Developer",
    company: "Knock the Globe",
    url: "https://knocktheglobe.com/",
    duration: "July 2025 – Present",
    current: true,
    description: [
      "Building and maintaining full-stack web applications with React, Next.js, Node.js and Express.js.",
      "Integrating third-party and internal APIs to power product features end to end.",
      "Using Redis for caching to keep applications fast and responsive.",
      "Deploying manually: frontend and backend on Linode servers, with the database managed separately on DigitalOcean.",
    ],
    tech: ["React", "Next.js", "Node.js", "Redis", "API Integration"],
  },
  {
    title: "Software Development Intern",
    company: "Renambl Technology",
    url: "https://www.renambl.com/",
    duration: "Feb 2025 – Apr 2025",
    current: false,
    description: [
      "Worked with React, React Native, Express.js, and MongoDB to build secure, scalable, and user-friendly applications.",
      "Gained experience in secure authentication using JWT, bcrypt for password encryption, and API development using Express.js.",
    ],
    tech: ["React", "React Native", "Express.js", "MongoDB", "JWT"],
  },
];
