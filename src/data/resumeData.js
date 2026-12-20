export const personalInfo = {
  name: "Dnyaneshwari Gaidhani",
  title: "Full Stack Developer",
  subtitle: "Computer Engineering Graduate (2026) | Java | React | Node.js",
  tagline: "Building scalable full-stack web applications with clean code and thoughtful design.",
  phone: "+919322604550",
  phoneDisplay: "+91 XXXXXX4550",
  email: "dgaidhani1335@gmail.com",
  linkedin: "https://www.linkedin.com/in/dnyaneshwari-gaidhani",
  github: "https://github.com/dnyaneshwarigaidhani",
  twitter: "https://x.com/DnyaneshwariG",
  medium: "https://medium.com/@dgaidhani1335",
  location: "Nashik, India",
  profileImage: "/profile.jpg",
  objective:
    "Motivated Computer Engineering graduate (2026) with a CGPA of 8.41/10 with hands-on full-stack development experience and strong communication and presentation skills. Appeared for the GATE 2026 examination, strengthening my understanding of core computer science concepts. Proficient in Java, JavaScript, HTML, CSS, and MySQL. Passionate about creating clear technical content, simplifying complex concepts, structuring detailed notifications into simple PowerPoint presentations, and contributing to software development and educational initiatives.",
};

export const education = [
  {
    institution: "Sanghavi College of Engineering",
    location: "Nashik",
    degree: "Bachelor of Engineering in Computer Engineering",
    period: "Aug 2022 – Jul 2026",
    score: "CGPA: 8.41",
    status: "Graduated",
    description:
      "Built a strong foundation in software engineering, full-stack web development, and core computer science fundamentals. Appeared for GATE 2026 in Computer Science & IT.",
    subjects: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Database Management Systems",
      "Web Development",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  {
    institution: "K. J. Mehta High School & E. Y. Fadole Jr. College",
    location: "Nashik",
    degree: "Higher Secondary Certificate (12th HSC)",
    period: "Mar 2022",
    score: "",
    status: "Completed",
    description:
      "Completed higher secondary education with focus on Science and Mathematics, building analytical and problem-solving skills.",
    subjects: ["Mathematics", "Physics", "Chemistry", "Information Technology", "English"],
  },
  {
    institution: "Madhyamik Vidyalaya Sant Janardan Swami Nagar, Palse",
    location: "Nashik",
    degree: "Secondary School Certificate (10th SSC)",
    period: "Mar 2020",
    score: "Percentage: 89.40%",
    status: "Completed",
    description:
      "Achieved 89.40% overall distinction in Secondary School Certificate examinations with strong academic consistency.",
    subjects: ["Mathematics", "Science", "Social Studies", "English", "Marathi", "Hindi"],
  },
];

export const experience = [
  {
    role: "Software Engineer Intern",
    company: "Yuga Yatra Retail (OPC) Pvt. Ltd.",
    period: "Apr 2026 – Jun 2026",
    type: "Internship · Remote",
    location: "Bengaluru, Karnataka",
    summary:
      "Engineered full-stack e-commerce features for NorthEastStore.in, focusing on responsive customer storefronts, REST API integration, and checkout workflows.",
    points: [
      "Contributed to the NortheastStore.in Project, a full-stack e-commerce platform for authentic North-East Indian products.",
      "Built responsive UI components and integrated REST APIs for authentication, cart management, wishlist functionality, checkout, and order processing.",
      "Improved user experience by optimizing performance, resolving bugs, and implementing usability enhancements.",
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "MongoDB", "REST APIs"],
  },
  {
    role: "Java Full Stack Development Intern",
    company: "Sumago Infotech Pvt. Ltd.",
    period: "Dec 2024 – Feb 2025",
    type: "Internship · Remote",
    location: "Nashik, Maharashtra",
    summary:
      "Developed Foodie Hunter, an end-to-end Java web application covering authentication, restaurant browsing, cart state, and MySQL database operations.",
    points: [
      "Developed Foodie Hunter, a full-stack online food ordering platform with authentication, restaurant menus, cart, and order management.",
      "Built backend services using Java Servlets, JSP, JDBC, and MySQL for business logic and database operations.",
      "Designed a responsive frontend using HTML, CSS, JavaScript, and Bootstrap for a seamless user experience.",
    ],
    tech: ["Core Java", "Advance Java", "JSP", "JDBC", "MySQL", "Bootstrap"],
  },
];

export const projects = [
  // ── FEATURED ─────────────────────────────────────────
  {
    name: "SensiQ – Inclusive E-Learning Platform",
    tagline: "For Deaf, Mute & Visually Impaired People",
    role: "Full Stack Developer",
    category: "Full-Stack",
    period: "Jan 2026 – Jun 2026",
    description:
      "An inclusive e-learning platform featuring Speech-to-Text, Text-to-Speech, voice navigation, sign-language learning, and customizable accessibility settings for users with sensory disabilities.",
    points: [
      "Secure authentication, personalized learning profiles, course management, and progress tracking using Node.js, Express.js, MongoDB, and Passport.js.",
      "Responsive, browser-accessible UI using HTML, CSS, Bootstrap, JavaScript, and EJS with AI-assisted speech recognition.",
    ],
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript", "Node.js", "Express.js", "MongoDB", "EJS", "Passport.js"],
    github: "https://github.com/dnyaneshwarigaidhani/SensiQ-An-Inclusive-E-Learning-Paltform",
    demo: null,
    featured: true,
  },
  {
    name: "Foodie Hunter",
    tagline: "Full-Stack Food Ordering Web App",
    role: "Full Stack Developer",
    category: "Full-Stack",
    period: "Dec 2024 – Feb 2025",
    description:
      "A Java-based full-stack application with user login and registration. Worked mainly on backend development using Java, JDBC, Servlets, and MySQL. Implemented database connectivity and basic CRUD operations.",
    points: [
      "Backend built with Java Servlets, JDBC, and MySQL for user auth and CRUD operations.",
      "Responsive frontend with HTML, CSS, Bootstrap, and JavaScript.",
    ],
    tech: ["Java", "Servlets", "JDBC", "MySQL", "HTML", "CSS", "Bootstrap", "JavaScript"],
    github: "https://github.com/dnyaneshwarigaidhani/Foodie-Hunter",
    demo: "https://foodie-hunter-snowy.vercel.app",
    featured: true,
  },
  {
    name: "NorthEastStore.in",
    tagline: "Full-Stack E-Commerce Platform",
    role: "Full Stack Developer",
    category: "Full-Stack",
    period: "Apr 2026 – Jun 2026",
    description:
      "A modern e-commerce platform for discovering and purchasing authentic products from Northeast India. Features product listings, cart management, and user authentication.",
    points: [
      "Full-stack e-commerce platform with product catalogue, cart, wishlist, and checkout.",
      "Dedicated to authentic Northeast India products with modern responsive UI.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/dnyaneshwarigaidhani/NorthEastStore.in---Full-Stack-E-Commerce-Platform",
    demo: null,
    featured: true,
  },
  // ── OTHERS ──────────────────────────────────────────
  {
    name: "Portfolio Website",
    tagline: "Personal Developer Portfolio",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Sep 2026",
    description:
      "Modern responsive portfolio built with React + Tailwind CSS v4, featuring animated splash screen, interactive particle canvas, cursor glow, and project showcase.",
    points: [
      "React + Vite + Tailwind CSS v4 with animated 'Hello!' splash screen and smooth section navigation.",
      "Interactive project filtering, certificate lightbox, and resume request workflow.",
    ],
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript"],
    github: "https://github.com/dnyaneshwarigaidhani/dnyaneshwari-gaidhani-portfolio",
    demo: "https://dnyaneshwari-gaidhani-portfolio.vercel.app",
    featured: false,
  },
  {
    name: "Netflix Clone",
    tagline: "Frontend UI Clone",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Sep 2026",
    description:
      "Pixel-perfect frontend clone of the Netflix landing page built with HTML and CSS, showcasing advanced layout and styling skills.",
    points: [
      "Responsive Netflix UI recreated with pure HTML and CSS.",
      "Practiced flexbox, grid layouts, and media queries.",
    ],
    tech: ["HTML", "CSS"],
    github: "https://github.com/dnyaneshwarigaidhani/Netflix-clone",
    demo: null,
    featured: false,
  },
  {
    name: "Amazon Clone",
    tagline: "Frontend UI Clone",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Sep 2026",
    description:
      "A frontend clone of the Amazon e-commerce homepage built with HTML and CSS, replicating the layout, navigation, product cards, and footer.",
    points: [
      "Amazon homepage UI cloned with HTML and CSS.",
      "Responsive multi-section layout with product grid.",
    ],
    tech: ["HTML", "CSS"],
    github: "https://github.com/dnyaneshwarigaidhani/Amazon-clone",
    demo: null,
    featured: false,
  },
  {
    name: "Spotify Clone",
    tagline: "Music Streaming UI Clone",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Sep 2026",
    description:
      "A clone of the Spotify website using HTML, CSS, and Bootstrap — replicating the streaming platform's interface with responsive design.",
    points: [
      "Spotify UI cloned with HTML, CSS, and Bootstrap.",
      "Responsive layout with music player-style interface.",
    ],
    tech: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/dnyaneshwarigaidhani/Spotify-clone",
    demo: null,
    featured: false,
  },
  {
    name: "Pizza Hub",
    tagline: "Mini Project — Restaurant UI",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Aug 2026",
    description:
      "A mini project restaurant website for a pizza hub built using HTML and CSS, featuring a clean food menu layout and responsive design.",
    points: [
      "Restaurant landing page with HTML and CSS.",
      "Clean food menu with responsive grid layout.",
    ],
    tech: ["HTML", "CSS"],
    github: "https://github.com/dnyaneshwarigaidhani/Pizza-Hub",
    demo: null,
    featured: false,
  },
  {
    name: "Photo Studio",
    tagline: "Mini Project — Photography UI",
    role: "Frontend Developer",
    category: "Frontend",
    period: "Aug 2026",
    description:
      "A mini project photography studio website built using HTML and CSS, showcasing photo gallery, services, and a clean studio landing page design.",
    points: [
      "Photography studio landing page with HTML and CSS.",
      "Gallery layout with clean and minimal design.",
    ],
    tech: ["HTML", "CSS"],
    github: "https://github.com/dnyaneshwarigaidhani/Photo-Studio",
    demo: null,
    featured: false,
  },
];

export const skills = {
  "Programming Languages": ["C", "C++", "Java", "Python", "HTML", "CSS", "JavaScript", "SQL"],
  "Frameworks & Libraries": ["Bootstrap", "Tailwind CSS", "React.js", "Node.js", "Express.js", "EJS", "Passport.js"],
  Databases: ["MySQL", "MongoDB"],
  "Tools & Platforms": ["Git", "GitHub", "VS Code", "Postman", "Microsoft Office", "Eclipse"],
  "Soft Skills": ["Communication", "Team Collaboration", "Time Management", "Leadership", "Problem Solving", "PPT Presentation"],
  Languages: ["English", "Hindi", "Marathi"],
};

export const certifications = [
  // ── With certificate images ──────────────────────────
  {
    title: "Software Developer Intern",
    issuer: "Yuga Yatra Retail (OPC) Pvt. Ltd.",
    date: "Apr 2026 – Jun 2026",
    image: "/cert-yuga-yatra.jpg",
    id: "Intern ID: 280400762",
    category: "internship",
    verified: true,
    description:
      "Completed Software Engineering Internship contributing full-stack UI and REST API integrations for NorthEastStore.in.",
    skills: ["React.js", "REST APIs", "MongoDB", "Tailwind CSS"],
  },
  {
    title: "Full Stack Development Using Java",
    issuer: "Sumago Infotech Pvt. Ltd. (SCOPE)",
    date: "Dec 2024 – Feb 2025",
    image: "/cert-sumago.jpg",
    id: "Cert No: SIPL|DEGIntern-25|134",
    category: "internship",
    verified: true,
    description:
      "Completed Java Full Stack internship building database-backed web apps with Servlets, JSP, JDBC, and MySQL.",
    skills: ["Core Java", "Servlets", "JSP", "JDBC", "MySQL"],
  },
  // ── Online / Digital ─────────────────────────────────
  {
    title: "Interview Skills",
    issuer: "TCS ION",
    date: "Jul 2026",
    image: null,
    category: "online",
    verified: true,
    description:
      "Professional communication, technical interview readiness, and structured problem presentation skills.",
    skills: ["Communication", "Presentation", "Interview Prep"],
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "May 2026",
    image: null,
    category: "online",
    verified: true,
    description:
      "Completed practical data analysis, forensic technology, and business insight reporting tasks.",
    skills: ["Data Analytics", "SQL", "Reporting"],
  },
  {
    title: "GenAI Powered Data Analytics Simulation",
    issuer: "TATA",
    date: "May 2026",
    image: null,
    category: "online",
    verified: true,
    description:
      "Applied Generative AI workflows to exploratory data analysis, risk profiling, and predictive insights.",
    skills: ["GenAI", "Data Analysis", "AI Workflows"],
  },
  {
    title: "Developed a Free Website using WordPress",
    issuer: "Coursera",
    date: "Apr 2026",
    image: null,
    category: "online",
    verified: true,
    description:
      "Designed and deployed a structured content website using WordPress themes, plugins, and responsive layouts.",
    skills: ["WordPress", "Web Design", "CMS"],
  },
  // ── Exam / Achievement ────────────────────────────────
  {
    title: "GATE 2026 — Computer Science & IT",
    issuer: "IIT Delhi (GATE)",
    date: "Feb 2026",
    image: null,
    category: "achievement",
    verified: true,
    note: "Appeared for GATE 2026, strengthening core CS fundamentals",
    description:
      "Strengthened foundational mastery in Algorithms, OS, DBMS, Computer Networks, and Theory of Computation.",
    skills: ["DSA", "OS", "DBMS", "Computer Networks"],
  },
  {
    title: "B.E. Computer Engineering",
    issuer: "Sanghavi College of Engineering, Nashik",
    date: "2022 – 2026",
    image: null,
    category: "achievement",
    verified: true,
    note: "CGPA: 8.41 / 10",
    description:
      "Graduated with 8.41 CGPA in Computer Engineering with hands-on project and internship experience.",
    skills: ["Computer Engineering", "Full Stack", "8.41 CGPA"],
  },
];
