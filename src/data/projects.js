// All projects. Titles, descriptions, technologies, categories and links are kept verbatim
// from the previous site. `tier` decides where a project is presented:
//   featured → large case study with a blueprint drawer
//   client   → the "client work" desk
//   archive  → the systems terminal listing
//
// `architecture` drives the blueprint figure. These diagrams are drafted from each project's
// own description; correct them where the real implementation differs.

export const projects = [
    {
        slug: "maison-saffron",
        tier: "client",
        title: "Maison Saffron",
        description:
            "A premium Moroccan restaurant and café website concept with an editorial visual identity, responsive menu browsing, reservation enquiries, and WhatsApp contact flow.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS 4", "Lucide"],
        category: "Restaurant / Commercial Demo",
        github: "https://github.com/ElmehdiElkabia/maison-saffron",
        demo: "https://maison-saffron.vercel.app/",
        print: { tone: "#b4532a", sections: ["Menu", "Reserve", "WhatsApp"] },
    },
    {
        slug: "dar-noor-riad",
        tier: "client",
        title: "Dar Noor Riad",
        description:
            "A boutique Moroccan riad website concept designed to showcase rooms, amenities, local experiences, property details, and WhatsApp-based reservation enquiries.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        category: "Hospitality / Commercial Demo",
        github: "https://github.com/ElmehdiElkabia/dar-noor-riad",
        demo: "https://dar-noor-riad.vercel.app/",
        print: { tone: "#2f6f73", sections: ["Rooms", "Amenities", "Enquire"] },
    },
    {
        slug: "forge",
        tier: "client",
        title: "Forge — Premium Fitness Club",
        description:
            "A bold, responsive fitness-club website concept with training programs, membership information, brand customization, and direct WhatsApp contact journeys.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS 4", "Framer Motion"],
        category: "Fitness / Commercial Demo",
        github: "https://github.com/ElmehdiElkabia/forge-gym-website",
        demo: "https://forge-gym-website-one.vercel.app/",
        print: { tone: "#1d1d1f", sections: ["Programs", "Plans", "Join"] },
    },
    {
        slug: "trivia-trap",
        tier: "featured",
        title: "Trivia Trap",
        description:
            "A multiplayer trivia game focused on bluffing, voting, and real-time interaction. Designed with a modern gaming interface and built as a full-stack web experience.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WebSockets"],
        category: "Full-Stack Web App",
        github: "https://github.com/ElmehdiElkabia/trivia_trap",
        demo: "https://trivia-trap.duckdns.org/",
        highlights: ["Real-time rooms over WebSockets", "Bluff → vote → reveal game loop", "Modern gaming interface"],
        architecture: {
            fig: "Real-time game loop",
            nodes: [
                { id: "p", label: "Players", sub: "browsers", x: 40, y: 150, w: 130 },
                { id: "ui", label: "Next.js UI", sub: "TypeScript · Tailwind", x: 230, y: 150, w: 170 },
                { id: "ws", label: "WebSocket server", sub: "rooms · events", x: 460, y: 150, w: 180 },
                { id: "bl", label: "Bluff", x: 700, y: 60, w: 110 },
                { id: "vo", label: "Vote", x: 700, y: 150, w: 110 },
                { id: "sc", label: "Reveal + score", x: 700, y: 240, w: 110 },
            ],
            edges: [["p", "ui"], ["ui", "ws", "both"], ["ws", "bl"], ["ws", "vo"], ["ws", "sc"], ["bl", "vo"], ["vo", "sc"]],
        },
    },
    {
        slug: "eventflow",
        tier: "featured",
        title: "EventFlow Pro",
        description:
            "A full-stack event management platform with role-based access, event moderation, ticketing, QR workflows, authentication, transactions, and real-time notifications.",
        technologies: ["React", "Vite", "Laravel", "MySQL", "Redis", "Docker", "Nginx"],
        category: "Full-Stack Web App",
        github: "https://github.com/ElmehdiElkabia/EventFlow",
        demo: "https://event-flow-gamma-kohl.vercel.app/",
        highlights: ["Role-based access + moderation", "Ticketing with QR workflows", "Real-time notifications"],
        architecture: {
            fig: "Request path",
            frame: { label: "docker compose", x: 210, y: 20, w: 620, h: 300 },
            nodes: [
                { id: "c", label: "React SPA", sub: "Vite", x: 20, y: 150, w: 150 },
                { id: "n", label: "Nginx", sub: "reverse proxy", x: 240, y: 150, w: 130 },
                { id: "api", label: "Laravel API", sub: "auth · roles · tickets", x: 420, y: 150, w: 190 },
                { id: "db", label: "MySQL", sub: "events · transactions", x: 660, y: 70, w: 150 },
                { id: "r", label: "Redis", sub: "cache · queues", x: 660, y: 230, w: 150 },
            ],
            edges: [["c", "n", "both"], ["n", "api", "both"], ["api", "db", "both"], ["api", "r", "both"]],
        },
    },
    {
        slug: "ft_irc",
        tier: "featured",
        title: "ft_irc",
        description:
            "An IRC server project focused on socket programming, client-server communication, channels, authentication, messaging, and operator commands.",
        technologies: ["C++98", "Sockets", "TCP/IP", "IRC", "Linux"],
        category: "Systems / Networking",
        github: "https://github.com/ElmehdiElkabia/ft_irc",
        demo: null,
        highlights: ["Non-blocking sockets", "Channels, auth and messaging", "Operator commands"],
        architecture: {
            fig: "Event loop",
            nodes: [
                { id: "cl", label: "IRC clients", sub: "TCP", x: 20, y: 150, w: 140 },
                { id: "so", label: "Sockets", sub: "accept · recv · send", x: 210, y: 150, w: 170 },
                { id: "lp", label: "poll() loop", sub: "single thread", x: 430, y: 150, w: 150 },
                { id: "pa", label: "Command parser", sub: "PASS NICK USER …", x: 640, y: 60, w: 170 },
                { id: "ch", label: "Channels + users", sub: "JOIN PRIVMSG", x: 640, y: 150, w: 170 },
                { id: "op", label: "Operator cmds", sub: "KICK INVITE TOPIC MODE", x: 640, y: 240, w: 170 },
            ],
            edges: [["cl", "so", "both"], ["so", "lp", "both"], ["lp", "pa"], ["pa", "ch"], ["pa", "op"]],
        },
    },
    {
        slug: "inception",
        tier: "featured",
        title: "Inception",
        description:
            "A Docker-based infrastructure project combining Nginx, WordPress with PHP-FPM, and MariaDB, with HTTPS/TLS, persistent volumes, and isolated services.",
        technologies: ["Docker", "Docker Compose", "Nginx", "WordPress", "MariaDB", "TLS"],
        category: "DevOps / Infrastructure",
        github: "https://github.com/ElmehdiElkabia/Inception",
        demo: null,
        highlights: ["Isolated services on one network", "HTTPS/TLS at the edge", "Persistent volumes"],
        architecture: {
            fig: "Service topology",
            frame: { label: "docker network", x: 190, y: 20, w: 640, h: 300 },
            nodes: [
                { id: "u", label: "Client", sub: "HTTPS :443", x: 20, y: 150, w: 120 },
                { id: "n", label: "Nginx", sub: "TLS termination", x: 230, y: 150, w: 150 },
                { id: "wp", label: "WordPress", sub: "PHP-FPM :9000", x: 440, y: 150, w: 160 },
                { id: "db", label: "MariaDB", sub: ":3306", x: 660, y: 150, w: 140 },
                { id: "v1", label: "volume", sub: "wp files", x: 450, y: 260, w: 140, dashed: true },
                { id: "v2", label: "volume", sub: "db data", x: 660, y: 260, w: 140, dashed: true },
            ],
            edges: [["u", "n", "both"], ["n", "wp", "both"], ["wp", "db", "both"], ["wp", "v1"], ["db", "v2"]],
        },
    },
    {
        slug: "minishell",
        tier: "featured",
        title: "Minishell",
        description:
            "A Unix-like shell implemented in C, covering process creation, pipes, redirections, environment variables, signals, command execution, and memory management.",
        technologies: ["C", "Unix", "Processes", "Pipes", "Signals", "Bash"],
        category: "Systems Programming",
        github: "https://github.com/ElmehdiElkabia/minishell",
        demo: null,
        highlights: ["Pipes and redirections", "Environment expansion", "Signal handling"],
        architecture: {
            fig: "Command pipeline",
            nodes: [
                { id: "in", label: "readline", sub: "prompt", x: 20, y: 150, w: 120 },
                { id: "lx", label: "Lexer", sub: "tokens", x: 180, y: 150, w: 110 },
                { id: "ps", label: "Parser", sub: "command tree", x: 330, y: 150, w: 130 },
                { id: "ex", label: "Expander", sub: "$VAR · quotes", x: 500, y: 150, w: 130 },
                { id: "run", label: "Executor", sub: "fork · execve · pipe", x: 670, y: 150, w: 150 },
                { id: "sig", label: "Signals", sub: "SIGINT · SIGQUIT", x: 330, y: 260, w: 130, dashed: true },
                { id: "env", label: "Environment", sub: "export · unset", x: 500, y: 40, w: 130, dashed: true },
            ],
            edges: [["in", "lx"], ["lx", "ps"], ["ps", "ex"], ["ex", "run"], ["env", "ex"], ["sig", "run"]],
        },
    },
    {
        slug: "cub3d",
        tier: "archive",
        title: "Cub3D",
        description:
            "A raycasting-based 3D game project inspired by classic first-person engines, with map parsing, DDA raycasting, textures, movement, and rendering.",
        technologies: ["C", "Raycasting", "DDA", "MiniLibX", "Graphics"],
        category: "Graphics / Game Development",
        github: "https://github.com/ElmehdiElkabia/cub3d",
        demo: null,
    },
    {
        slug: "philosophers",
        tier: "archive",
        title: "Philosophers",
        description:
            "A concurrency project implementing the dining philosophers problem to study threads, mutexes, synchronization, timing, and race-condition prevention.",
        technologies: ["C", "Threads", "Mutexes", "Concurrency", "Linux"],
        category: "Systems Programming",
        github: "https://github.com/ElmehdiElkabia/philosophers",
        demo: null,
    },
    {
        slug: "push_swap",
        tier: "archive",
        title: "Push_swap",
        description:
            "A sorting algorithm project focused on constrained stack operations, algorithm design, optimization, and efficient data manipulation in C.",
        technologies: ["C", "Algorithms", "Stacks", "Sorting", "Optimization"],
        category: "Algorithms",
        github: "https://github.com/ElmehdiElkabia/push-swap-1337",
        demo: null,
    },
    {
        slug: "pipex",
        tier: "archive",
        title: "Pipex",
        description:
            "A Unix process and piping project reproducing shell pipeline behavior using processes, pipes, file descriptors, and command execution.",
        technologies: ["C", "Processes", "Pipes", "File Descriptors", "Unix"],
        category: "Systems Programming",
        github: "https://github.com/ElmehdiElkabia/pipex",
        demo: null,
    },
    {
        slug: "libft",
        tier: "archive",
        title: "Libft",
        description:
            "A personal C library implementing standard utility functions and reusable data-structure helpers as a foundation for later systems projects.",
        technologies: ["C", "Pointers", "Memory Management", "Data Structures"],
        category: "C Library",
        github: "https://github.com/ElmehdiElkabia/Libft-1337",
        demo: null,
    },
    {
        slug: "get_next_line",
        tier: "archive",
        title: "get_next_line",
        description:
            "A C project implementing line-by-line file reading while handling buffers, file descriptors, and dynamic memory allocation efficiently.",
        technologies: ["C", "File I/O", "Buffers", "Memory Management"],
        category: "C Programming",
        github: "https://github.com/ElmehdiElkabia/get_next_line-1337",
        demo: null,
    },
];

// Featured order: strongest recruiter signal first.
const FEATURED_ORDER = ["eventflow", "trivia-trap", "ft_irc", "inception", "minishell"];

export const featured = FEATURED_ORDER.map((s) => projects.find((p) => p.slug === s));
export const clientWork = projects.filter((p) => p.tier === "client");
export const archive = projects.filter((p) => p.tier === "archive");
export const findProject = (slug) => projects.find((p) => p.slug === slug);

export const stats = {
    projects: projects.length,
    liveDemos: projects.filter((p) => p.demo).length,
};
