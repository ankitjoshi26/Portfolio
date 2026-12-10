// ✏️ Edit everything about your site here.
export const profile = {
  name: "Ankit Joshi",
  title: "Full Stack Developer | Problem Solver",
  email: "ankitjoshi9315@gmail.com",
  github: "https://github.com/ankitjoshi26",
  instagram: "https://instagram.com/ankit.joshi26",
  linkedin: "https://www.linkedin.com/in/ankitjoshi26",
  resumePath: "/resume.pdf", // put your PDF in /public/resume.pdf (or change this path)
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || "", // e.g. a Formspree URL; empty = opens your email app
  summary: "I build fast, clean web apps from database to interface, and I enjoy untangling hard problems along the way.",
  about: [
    "I'm an MCA graduate and a fresher who loves turning ideas into working products. I work across the stack with React, Node.js and MongoDB or MySQL.",
    "Solving problems with data structures and algorithms in Java sharpened how I think about code: simple, efficient and easy to maintain.",
    "I'm looking for a first full-time role where I can ship real features, learn from a strong team and grow quickly.",
  ],
  facts: [["Degree", "MCA"], ["Focus", "Full Stack"], ["Status", "Open to work"]],
};
export const nav = ["About", "Skills", "Projects", "Resume", "Education", "Contact"];
export const skills = [
  { group: "Frontend", icon: "Layout", items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { group: "Backend", icon: "Server", items: ["Node.js", "Express.js"] },
  { group: "Database", icon: "Database", items: ["MongoDB", "MySQL"] },
  { group: "Programming", icon: "Coffee", items: ["Java"] },
  { group: "Problem Solving", icon: "Puzzle", items: ["Data Structures", "Algorithms"] },
];
// Leave github/live as "" until the link exists; those buttons show as "Coming soon".

export const projects = [
  {
    title: "HirePrep",
    status: "In Progress",
    description: "An interview preparation platform featuring practice questions, progress tracking, and focused study plans. Currently under development.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "",
    live: "",
    image: "",
    colors: ["#3347FF", "#14C8A0"]
  },
  {
    title: "Employee Management System",
    status: "Completed",
    description: "An employee management application built to organize employee information and simplify employee-related operations.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/ankitjoshi26/Employee-Management-System",
    live: "https://employee-management-system-indol-gamma.vercel.app/",
    image: "./public/Images/employee.jpeg",
    colors: ["#7C3AED", "#3347FF"]
  },
  {
    title: "Kanban Board",
    status: "Completed",
    description: "A fully functional task management board with drag-and-drop functionality, task organization, and local storage support.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Kanban-Board",
    live: "https://ankitjoshi26.github.io/Kanban-Board/",
    image: "./public/Images/kanban.png",
    colors: ["#0EA5E9", "#14C8A0"]
  },
  {
    title: "Product Filter & Search",
    status: "Completed",
    description: "An interactive product browsing application featuring dynamic category, price, and keyword-based filtering.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Product-Filter-and-Search",
    live: "https://ankitjoshi26.github.io/Product-Filter-and-Search/",
    image: "./public/Images/product.png",
    colors: ["#14B8A6", "#3347FF"]
  },
  {
    title: "Quiz Website",
    status: "Completed",
    description: "An interactive quiz application that allows users to attempt questions and test their knowledge.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Quiz-Website",
    live: "https://ankitjoshi26.github.io/Quiz-Website/",
    image: "./public/Images/quiz.jpeg",
    colors: ["#7C3AED", "#EC4899"]
  },
  {
    title: "Music Player",
    status: "Completed",
    description: "A responsive music player with an interactive interface, audio playback, and playlist visuals.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Music-player",
    live: "https://ankitjoshi26.github.io/Music-player/",
    image: "./public/Images/music.jpeg",
    colors: ["#EC4899", "#7C3AED"]
  },
  {
    title: "Snake Game",
    status: "Completed",
    description: "A classic snake game developed using JavaScript with interactive gameplay and keyboard controls.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Snake-Game",
    live: "https://ankitjoshi26.github.io/Snake-Game/",
    image: "./public/Images/snake.jpeg",
    colors: ["#14C8A0", "#161E3D"]
  },
  {
    title: "Calculator",
    status: "Completed",
    description: "A responsive calculator application that performs basic arithmetic operations using JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Calculator",
    live: "https://ankitjoshi26.github.io/Calculator/",
    image: "./public/Images/calculator.jpg",
    colors: ["#0EA5E9", "#14C8A0"]
  },
  {
    title: "Password Generator",
    status: "Completed",
    description: "A random password generator that helps users generate passwords through a simple and responsive interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Password-generator",
    live: "https://ankitjoshi26.github.io/Password-generator/",
    image: "./public/Images/password.jpeg",
    colors: ["#EC4899", "#7C3AED"]
  },
  {
    title: "Digital Clock",
    status: "Completed",
    description: "A real-time digital clock displaying the current time with a clean and responsive user interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ankitjoshi26/Digital-Clock",
    live: "https://ankitjoshi26.github.io/Digital-Clock/",
    image: "./public/Images/clock.jpg",
    colors: ["#3347FF", "#14C8A0"]
  }
];

// image: "/projects/name.png" (file in /public/projects) replaces the generated thumbnail.
export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "ITS Ghaziabad | AKTU", period: "2025-2027"},
  { degree: "Bachelor of Computer Applications (BCA)", school: "ITS Ghaziabad | CCSU", period: "2022-2025"},
  { degree: "Senior Secondary (12th)", school: "Shambhu Dayal Inter College | UP Board", period: "Add year"},
];
