import { projects } from "./projects";

// Each category becomes a component on the circuit board.
export const skillCategories = [
    {
        id: "U1",
        title: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite", "shadcn/ui"],
    },
    { id: "U2", title: "Backend", skills: ["Laravel", "PHP", "Node.js", "Express.js", "REST APIs"] },
    { id: "U3", title: "Databases", skills: ["MySQL", "MongoDB", "Redis"] },
    {
        id: "U4",
        title: "Systems & Networking",
        skills: ["C", "C++98", "Linux", "Unix", "Sockets", "TCP/IP", "Processes", "Threads", "Signals"],
    },
    { id: "U5", title: "DevOps", skills: ["Docker", "Docker Compose", "Nginx", "Git", "GitHub"] },
    {
        id: "U6",
        title: "Fundamentals",
        skills: ["Algorithms", "Data Structures", "Memory Management", "Concurrency", "OOP (C++)"],
    },
];

export const currentlyLearning = {
    text: "Going deeper into C++, networking and system design through the 1337 curriculum.",
};

// A skill links to a project only when the project's own technology list names it.
const ALIASES = {
    "tailwind css": ["tailwind css", "tailwind css 4"],
    "oop (c++)": ["c++98"],
};

const norm = (s) => s.toLowerCase();

export function projectsForSkill(skill) {
    const keys = ALIASES[norm(skill)] ?? [norm(skill)];
    return projects.filter((p) => p.technologies.some((t) => keys.includes(norm(t)))).map((p) => p.slug);
}

export function projectsForCategory(cat) {
    return [...new Set(cat.skills.flatMap(projectsForSkill))];
}
