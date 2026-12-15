import { projects } from "./projects";

// Skill categories, kept verbatim from the previous site. Each becomes a component on the board.
export const skillCategories = [
    {
        id: "U1",
        title: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite", "shadcn/ui"],
    },
    { id: "U2", title: "Backend", skills: ["Laravel", "PHP", "Node.js", "Express.js", "REST APIs"] },
    { id: "U3", title: "Databases & Caching", skills: ["MySQL", "MongoDB", "Redis", "Database Design"] },
    {
        id: "U4",
        title: "Systems & Networking",
        skills: ["C", "C++98", "Linux", "Unix", "Sockets", "TCP/IP", "HTTP", "Processes", "Threads", "Algorithms", "Data Structures"],
    },
    { id: "U5", title: "DevOps & Infrastructure", skills: ["Docker", "Docker Compose", "Nginx", "Git", "GitHub"] },
    {
        id: "U6",
        title: "Engineering",
        skills: ["Object-Oriented Programming", "System Design", "API Design", "Problem Solving", "Debugging", "Memory Management"],
    },
];

export const currentlyLearning = {
    text: "Deepening my knowledge of C++, networking, system architecture, and advanced software engineering at 1337 Coding School.",
    topics: ["C++", "Networking", "System Design", "Software Engineering"],
};

// Traces are derived, never drawn by hand: a skill connects to a project only when the
// project's own technology list names it (with a few explicit equivalences).
const ALIASES = {
    "tailwind css": ["tailwind css", "tailwind css 4"],
};

const norm = (s) => s.toLowerCase();

export function projectsForSkill(skill) {
    const keys = ALIASES[norm(skill)] ?? [norm(skill)];
    return projects.filter((p) => p.technologies.some((t) => keys.includes(norm(t)))).map((p) => p.slug);
}

export function projectsForCategory(cat) {
    return [...new Set(cat.skills.flatMap(projectsForSkill))];
}
