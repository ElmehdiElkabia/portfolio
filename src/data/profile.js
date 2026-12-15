// Single source of truth for personal details and links.

export const profile = {
    name: "Elmehdi Elkabia",
    firstName: "Elmehdi",
    lastName: "Elkabia",
    role: "Software Engineer | Full-Stack Developer",
    headline: "Software engineer — from systems to full-stack.",
    tagline:
        "Building scalable web applications and reliable software systems with modern full-stack technologies, " +
        "C/C++, networking, and DevOps. Passionate about solving complex problems and turning ideas into real products.",
    about:
        "Software Engineer and Full-Stack Developer with a strong foundation in systems programming, " +
        "networking, and modern web development. I enjoy building reliable, scalable applications and " +
        "solving complex technical problems from low-level systems to full-stack products.",
    school: "1337 Coding School",
    email: "elmehdielkabia@gmail.com",
    github: "https://github.com/ElmehdiElkabia",
    linkedin: "https://www.linkedin.com/in/el-mehdi-elkabia/",
    codingSince: 2022,
};

// PFE internship status. Fill these in; null values are simply not shown.
export const pfe = {
    available: true,
    start: null, // TODO: e.g. "February 2027"
    duration: null, // TODO: e.g. "4–6 months"
};

// The CV button appears only when this file exists in /public.
export const CV_PATH = `${import.meta.env.BASE_URL}cv.pdf`;

export const lookingFor = {
    opportunities: [
        "PFE (end-of-studies) internship",
        "Full-stack development roles",
        "React/Laravel projects",
        "Collaborative team environments",
    ],
    collaborations: ["Open source contributions", "Freelance projects", "Learning partnerships"],
};
