export const profile = {
  name: 'Vinayak Maskar',
  role: 'Software Developer',
  specialty: 'Java Full Stack Developer',
  location: 'Kolhapur, Maharashtra, India',
  phone: '+91 8010153990',
  email: 'vinayakmaskar3990@gmail.com',
  github: 'https://github.com/vinayak3990',
  linkedin: 'https://www.linkedin.com/in/vinayak-maskar-7a9389320/',
  objective: 'MCA student with a strong foundation in Java, Spring Boot, MySQL and modern web technologies. I enjoy building reliable backend services, REST APIs and full-stack applications. My project work spans AI-assisted recruitment, e-commerce and online marketplaces. I am seeking an opportunity to contribute to real-world software development while continuing to grow as an engineer.'
}

export const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institute: "KIT's Institute of Management Education and Research (KIT's IMER)",
    place: 'Kolhapur, Maharashtra',
    period: '2025 — 2027',
    status: 'Currently pursuing',
    detail: 'Postgraduate study focused on computer applications and software development.'
  },
  {
    degree: 'Bachelor of Computer Science',
    short: 'BCS',
    institute: 'The New College',
    place: 'Kolhapur, Maharashtra',
    period: '2022 — 2025',
    status: 'Completed',
    score: '8.52 CGPA',
    detail: 'Undergraduate foundation in computer science.'
  }
]

export const skillGroups = [
  { name: 'Programming', skills: ['Core Java', 'Advanced Java', 'JavaScript', 'C++', 'Python'] },
  { name: 'Backend', skills: ['Spring Boot', 'Spring MVC', 'Hibernate', 'JPA', 'REST APIs', 'JWT'] },
  { name: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { name: 'Databases', skills: ['MySQL', 'PostgreSQL'] },
  { name: 'Tools & Platforms', skills: ['IntelliJ IDEA', 'VS Code', 'Git', 'GitHub', 'Postman', 'Ollama', 'Judge0'] },
  { name: 'Core Concepts', skills: ['OOP', 'Collections Framework', 'Exception Handling', 'Multithreading', 'Design Patterns'] }
]

export const projects = [
  {
    id: 'devpilot',
    number: '01',
    name: 'DevPilotAI',
    category: 'AI • Recruitment',
    tagline: 'AI-powered recruitment platform',
    description: 'A recruitment workflow platform designed to reduce manual screening effort through resume evaluation, structured assessments and coding evaluation.',
    problem: 'Recruitment teams can spend significant time reviewing resumes and coordinating multiple assessment stages.',
    solution: 'A role-based platform that brings job management, resume screening, candidate assessments and coding evaluation into one workflow.',
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Hibernate / JPA', 'Spring Security', 'JWT', 'Ollama AI', 'Judge0'],
    highlights: [
      'Built REST APIs for authentication, job management and candidate applications.',
      'Implemented role-based access for Admin, Company, HR and Candidate roles.',
      'Developed resume upload, parsing and AI-assisted ATS evaluation workflows.',
      'Designed aptitude, technical and behavioral assessment stages.',
      'Integrated Judge0 for programming assessment execution.'
    ],
    accent: 'mint',
    visual: 'recruitment'
  },
  {
    id: 'martify',
    number: '02',
    name: 'Martify',
    category: 'E-commerce',
    tagline: 'Grocery e-commerce application',
    description: 'A full-stack grocery shopping application that lets users explore grocery products and supports administration of the store.',
    problem: 'Customers need a convenient way to browse grocery products and place orders online.',
    solution: 'A web application with a Spring Boot backend, relational data storage and a responsive shopping experience.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'JPA / Hibernate', 'HTML', 'CSS', 'JavaScript', 'Razorpay'],
    highlights: [
      'Developed backend REST APIs for application functionality.',
      'Integrated MySQL using JPA and Hibernate.',
      'Implemented grocery product management functionality.',
      'Integrated Razorpay payment functionality.',
      'Designed a responsive interface and admin dashboard.'
    ],
    accent: 'orange',
    visual: 'martify'
  },
  {
    id: 'vehiclevault',
    number: '03',
    name: 'VehicleVault',
    category: 'Marketplace',
    tagline: 'Online vehicle buying and selling platform',
    description: 'A vehicle marketplace that connects buyers and sellers through searchable vehicle listings and user interactions.',
    problem: 'Buyers need a straightforward way to discover listings, while sellers need a place to present vehicles.',
    solution: 'A PHP and MySQL web application with authentication, vehicle listings, search, favorites and buyer-seller interaction.',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Implemented user authentication.',
      'Developed vehicle listing and management functionality.',
      'Added vehicle search and favorites.',
      'Implemented buyer-seller interaction.',
      'Used MySQL for persistent data management.'
    ],
    accent: 'blue',
    visual: 'vehicles'
  }
]

export const certifications = [
  { name: 'Full Stack Java Development', issuer: 'Udemy', kind: 'Course' },
  { name: 'Web Development', issuer: 'Acmegrade', kind: 'Course / Internship' },
  { name: 'MongoDB Add-on Course', issuer: "KIT's IMER", kind: 'Add-on course' }
]

export const softSkills = ['Problem Solving', 'Teamwork', 'Time Management', 'Analytical Thinking', 'Adaptability']
