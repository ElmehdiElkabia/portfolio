export const profile = {
    name: "Elmehdi Elkabia",
    firstName: "Elmehdi",
    lastName: "Elkabia",
    role: "Software Engineer · Full-Stack Developer",
    tagline:
        "I build full-stack web apps with React, Next.js and Laravel, and I study systems programming at 1337: " +
        "C, C++, sockets, processes and Docker.",
    about:
        "I started in web development at OFPPT, where I earned a full-stack diploma and interned at OCP Benguerir. " +
        "At 1337 I moved down the stack, writing a shell, an IRC server and container infrastructure in C, C++ and Docker. " +
        "I'm looking for a PFE internship where I can work on both the product and the systems underneath it.",
    school: "1337 Coding School",
    email: "elmehdielkabia@gmail.com",
    github: "https://github.com/ElmehdiElkabia",
    linkedin: "https://www.linkedin.com/in/el-mehdi-elkabia/",
};

// PFE availability. Fill in start and duration when known; null values are hidden.
export const pfe = {
    available: true,
    start: null,
    duration: null,
};

// Download buttons appear only when public/cv.pdf exists.
export const CV_PATH = `${import.meta.env.BASE_URL}cv.pdf`;

export const lookingFor = [
    "PFE (end-of-studies) internship",
    "Software engineering or full-stack role",
    "React, Next.js or Laravel teams",
];
