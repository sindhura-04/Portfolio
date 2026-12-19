// ALL your content lives in this file.
// To add a project or skill, copy an existing item, paste it, and edit the text.

export const profile = {
  name: "Sindhura Lingampally",
  role: "Backend & Full-Stack Developer",
  intro:
    "I'm a Python Backend Developer passionate about building scalable web applications and practical software solutions. I have hands-on experience working with Python, Django, Django REST Framework, PostgreSQL, and REST APIs. I enjoy solving problems, learning new technologies, and turning ideas into functional applications. I'm always eager to grow as a developer and take on new challenges.",
  email: "sindhuralingampally666@gmail.com",
  github: "https://github.com/sindhura-04",
};

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C"] },
  { group: "Backend & APIs", items: ["Django", "Django REST Framework", "REST APIs", "Token Authentication", "Role-Based Access"] },
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { group: "Databases & Cloud", items: ["PostgreSQL", "MySQL", "AWS S3"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "PyCharm", "VS Code", "pgAdmin"] },
];

// "featured" projects are shown big at the top. "link" can be "" if you have none.
// "featured" projects are shown big at the top.
// about = paragraphs, features = [label, description] pairs. "link" can be "" if you have none.
export const featured = [
  {
    title: "Myra Aesthetics",
    subtitle: "Clinic Management Platform",
    badge: "Ishvaa Technologies",
    link: "https://admin.myraaaesthetics.com/",
    linkText: "Visit site",
    about: [
      "Myra Aesthetics is a comprehensive clinic management platform developed to simplify and streamline daily clinic operations. It provides a centralized system for managing patients, appointments, authentication, user roles, and billing processes.",
      "I contributed to both backend and frontend development, building RESTful APIs using Python, Django, and Django REST Framework, while also developing responsive frontend pages using HTML, CSS, and JavaScript.",
    ],
    features: [
      ["Patient Management", "Developed functionality to manage patient information and records."],
      ["Appointment Scheduling", "Implemented appointment management workflows."],
      ["Authentication & Authorization", "Built secure user authentication and role-based access control."],
      ["Invoice Generation", "Implemented automated PDF invoice generation."],
      ["Frontend Development", "Created responsive web pages and integrated frontend interfaces with backend APIs."],
      ["Database Management", "Designed and integrated PostgreSQL database models and operations."],
      ["File Storage", "Integrated AWS S3 for secure file storage."],
    ],
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "AWS S3", "HTML", "CSS", "JavaScript", "Postman"],
  },
  {
    title: "Connect",
    subtitle: "Universal Product Marketplace Platform",
    badge: "Personal project",
    link: "",
    linkText: "",
    about: [
      "Connect is a universal product marketplace designed to connect consumers with multiple types of providers, including farmers, retailers, dealers, and wholesalers across different product categories.",
      "The platform supports two purchasing approaches: a request-based marketplace where consumers can send offers to providers and convert accepted offers into orders, and a direct e-commerce model where providers can list products for customers to purchase.",
    ],
    features: [
      ["Multi-Role Marketplace", "Designed a marketplace supporting consumers, farmers, retailers, dealers, and wholesalers."],
      ["User Authentication", "Implemented user registration, login, token authentication, and role-based access control."],
      ["Request-Based Purchasing", "Developed workflows allowing consumers to submit product requests and receive offers from providers."],
      ["Offer Management", "Implemented offer acceptance workflows with conversion of accepted offers into orders."],
      ["Direct Product Listings", "Developed APIs supporting direct product listings and e-commerce functionality."],
      ["REST API Development", "Built backend APIs using Django REST Framework to support marketplace operations."],
      ["Database Integration", "Implemented PostgreSQL database models and relationships for managing users, products, offers, and orders."],
    ],
    tech: ["Python", "Django", "Django REST Framework", "PostgreSQL", "Token Authentication", "Postman"],
  },
  {
    title: "Lifeboat",
    subtitle: "Online Learning Platform",
    badge: "Ishvaa Technologies",
    link: "https://lifeboattechnologies.com",
    linkText: "Visit site",
    about: [
      "Lifeboat is an online learning platform designed to deliver structured courses and educational resources through a digital learning environment. It provides learners with access to course content and video-based learning modules.",
      "I contribute to backend development by working on assigned application modules, focusing on authentication, login workflows, course video modules, API integration, and database interactions.",
    ],
    features: [
      ["User Authentication", "Worked on user authentication and login-related backend workflows."],
      ["Course Management", "Contributed to backend modules supporting structured courses and learning resources."],
      ["Video Learning Modules", "Worked on backend functionality related to course video modules."],
      ["REST API Development", "Contributed to API development and integration."],
      ["Database Operations", "Worked with PostgreSQL for application data management."],
      ["Debugging & Collaboration", "Participated in troubleshooting, debugging, and enhancing existing application modules using Git and GitHub."],
    ],
    tech: ["Python", "Django", "REST APIs", "PostgreSQL", "Git", "GitHub"],
  },
];

export const otherProjects = [
  { title: "Student Database Management", text: "Web app to store and manage student records with create, read, update and delete.", tech: ["Python", "Flask", "SQL"], link: "https://student-db-flask.onrender.com", linkText: "Live demo" },
  { title: "Calculator Web App", text: "Responsive calculator with keyboard support.", tech: ["HTML", "CSS", "JavaScript"], link: "https://sindhura-04.github.io/Calculator/", linkText: "Live demo" },
  { title: "MediTrack", text: "Console hospital system in Java with Patient, Doctor and Admin roles, appointment booking and automated billing.", tech: ["Java"], link: "", linkText: "" },
  { title: "IoT Health Monitoring", text: "Tracks heartbeat and temperature, simulated in Proteus, with a mobile app for emergency alerts and cloud sync.", tech: ["IoT", "Proteus"], link: "", linkText: "" },
];

// Timeline items: newest first.
export const timeline = [
  { kind: "Work", title: "Python Developer Intern", place: "Ishvaa Technologies", text: "Backend development on real client projects: REST API design, database integration, debugging and feature work with the team." },
  { kind: "Education", title: "B.Tech, Electronics, Communication and Instrumentation Engineering", place: "Kakatiya Institute of Technology and Science, Warangal", when: "2021 - 2025", text: "CGPA 8.48" },
  { kind: "Education", title: "Intermediate (MPC)", place: "SR Junior College, Waddepally", when: "2019 - 2021", text: "88.2% (883 / 1000)" },
  { kind: "Education", title: "SSC", place: "Bharathi Vidya Bhavan High School, Hanamkonda", when: "2008 - 2019", text: "CGPA 8.83" },
];

// CERTIFICATES. "thumb" = preview picture, "file" = what opens when clicked.
// Files live in public/certs/. Add a new one by copying a line.
export const keyCerts = [
  { title: "Programming, Data Structures and Algorithms using Python", by: "IIT Madras, NPTEL", when: "Jan - Mar 2024", thumb: "certs/nptel.jpg", file: "certs/nptel.pdf" },
  { title: "Programming for Everybody (Getting Started with Python)", by: "University of Michigan, Coursera", when: "Jan 2023", thumb: "certs/coursera.jpg", file: "certs/coursera.pdf" },
];

export const contest = [
  { title: "TCS CodeVita Season 12", by: "Global rank 4840", when: "Coding contest", thumb: "certs/codevita.jpg", file: "certs/codevita.pdf" },
];

export const otherCerts = [
  { title: "Data Analytics Internship", by: "IBM SkillsBuild, AICTE and Edunet Foundation", when: "Jun - Jul 2023", thumb: "certs/ibm.jpg", file: "certs/ibm.jpg" },
  { title: "Machine Learning and Data Science Internship", by: "NIT Tiruchirappalli", when: "Jul 2024", thumb: "certs/nit.jpg", file: "certs/nit.jpg" },
  { title: "Front End Development", by: "TASK and Edunet Foundation", when: "Jun - Jul 2023", thumb: "certs/frontend.jpg", file: "certs/frontend.jpg" },
  { title: "Cybersecurity Virtual Internship", by: "Cisco Networking Academy", when: "2023", thumb: "certs/cisco.jpg", file: "certs/cisco.jpg" },
  { title: "Data Analytics Job Simulation", by: "Deloitte (Forage)", when: "Feb 2025", thumb: "certs/deloitte.jpg", file: "certs/deloitte.pdf" },
];
