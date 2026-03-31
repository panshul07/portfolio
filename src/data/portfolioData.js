// ═══════════════════════════════════════════════════════
// PORTFOLIO DATA — Single source of truth
// ═══════════════════════════════════════════════════════

export const personalInfo = {
  name: "Panshul Gade",
  title: "Data Analyst & BI Developer",
  company: "Schneider Electric",
  email: "panshulgade@gmail.com",
  phone: "9347302618",
  location: "Hyderabad, India",
  linkedin: "https://www.linkedin.com/in/panshul-gade-184950238/",
  github: "https://github.com/panshulgade",
  taglines: [
    "Data Analyst @ Schneider Electric",
    "BI Developer & Data Engineer",
    "ML Enthusiast & Problem Solver",
    "Turning Raw Data into Impact",
  ],
  bio: "I engineer data pipelines, build intelligent dashboards, and transform raw data into strategic decisions at Schneider Electric. From MongoDB to Power BI — I bridge the gap between data chaos and business clarity.",
};

export const stats = [
  { value: 8, suffix: "+", label: "Projects Shipped" },
  { value: 98, suffix: "%", label: "ML Model Accuracy" },
  { value: 1, suffix: "", label: "Research Paper" },
  { value: 5, suffix: "+", label: "Certifications" },
];

export const aboutParagraphs = [
  {
    text: 'I\'m a <highlight>Data Analyst and BI Developer</highlight> at <accent>Schneider Electric</accent>, where I design and operate end-to-end data pipelines that power business-critical dashboards for global teams.',
  },
  {
    text: "My daily toolkit spans extracting data from Google Analytics, MongoDB, and RDS, transforming it with Python per business requirements, loading into MySQL RDS, and visualizing insights in Power BI. I turn messy, scattered data into clean, actionable intelligence.",
  },
  {
    text: "With a B.Tech in Computer Science from Amrita Vishwa Vidyapeetham (9.56 CGPA) and a strong foundation in Machine Learning & AI, I've published research on deep learning-based disease detection systems and built models achieving 98.83% accuracy. I thrive at the intersection of data engineering, analytics, and machine learning.",
  },
];

export const quickFacts = [
  { icon: "💼", label: "Current", value: "Schneider Electric" },
  { icon: "🎓", label: "Degree", value: "B.Tech CS — 9.56 CGPA" },
  { icon: "📍", label: "Location", value: "Hyderabad, India" },
  { icon: "📄", label: "Research", value: "ICIRCA Conference Paper" },
  { icon: "🔬", label: "Focus", value: "Data & AI/ML" },
  { icon: "🗣️", label: "Languages", value: "English, Hindi, Telugu" },
];

export const skillCategories = [
  {
    title: "Languages & Core",
    icon: "⚡",
    skills: [
      { name: "Python", level: 90, color: "#3b82f6" },
      { name: "SQL", level: 88, color: "#06b6d4" },
      { name: "Java", level: 75, color: "#f97316" },
      { name: "HTML/CSS", level: 78, color: "#ec4899" },
    ],
  },
  {
    title: "Data & Analytics",
    icon: "📊",
    skills: [
      { name: "Power BI", level: 92, color: "#eab308" },
      { name: "Google Analytics", level: 82, color: "#22c55e" },
      { name: "Data Pipelines (ETL)", level: 85, color: "#8b5cf6" },
      { name: "Data Visualization", level: 88, color: "#06b6d4" },
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "MySQL / AWS RDS", level: 88, color: "#3b82f6" },
      { name: "MongoDB", level: 80, color: "#22c55e" },
      { name: "PostgreSQL", level: 78, color: "#6366f1" },
      { name: "Data Modeling", level: 75, color: "#f97316" },
    ],
  },
  {
    title: "AI & Machine Learning",
    icon: "🧠",
    skills: [
      { name: "Machine Learning", level: 85, color: "#a78bfa" },
      { name: "Deep Learning / CNN", level: 82, color: "#ec4899" },
      { name: "NLP", level: 72, color: "#06b6d4" },
      { name: "Scikit-learn / TF", level: 80, color: "#f97316" },
    ],
  },
];

export const experiences = [
  {
    period: "2024 — Present",
    role: "Data Analyst / BI Developer",
    company: "Schneider Electric",
    description:
      "Design and maintain end-to-end data pipelines. Extract data from Google Analytics, MongoDB, and AWS RDS. Transform using Python per business requirements. Store in MySQL RDS and visualize in Power BI for global stakeholders. Bridge the gap between raw data and executive-level decision making.",
    tags: ["Python", "SQL", "Power BI", "MongoDB", "Google Analytics", "MySQL RDS", "ETL"],
    type: "work",
  },
  {
    period: "Mar 2023 — May 2023",
    role: "AI/ML Intern",
    company: "CoInCent × IIT Roorkee",
    description:
      "Worked on two AI projects including a Boston Housing Price prediction model. Applied supervised ML algorithms, feature engineering, and model evaluation pipelines.",
    tags: ["Python", "Machine Learning", "Regression", "Data Science"],
    type: "internship",
  },
  {
    period: "2023",
    role: "Research Author — DeepTuber",
    company: "ICIRCA Conference",
    description:
      "Published research on sequential CNN-based disease detection in potato plants. Achieved 98.83% accuracy. Accepted for oral presentation at the 5th International Conference on Inventive Research in Computing Applications.",
    tags: ["Deep Learning", "CNN", "Research", "Computer Vision"],
    type: "research",
  },
  {
    period: "2021 — 2025",
    role: "B.Tech Computer Science",
    company: "Amrita Vishwa Vidyapeetham",
    description:
      "Graduated with 9.56 CGPA. Specialized coursework in ML, Data Science, Operating Systems, DBMS, and Computer Networks. Delivered 8+ academic projects with top scores.",
    tags: ["Computer Science", "ML", "Data Science", "DBMS"],
    type: "education",
  },
];

export const projects = [
  {
    title: "DeepTuber — CNN Disease Detection",
    subtitle: "Published Research • ICIRCA Conference",
    description:
      "A sequential CNN-based disease detection system for potato plants achieving 98.83% accuracy. Combines deep learning and classical ML methods. Accepted for oral presentation at the 5th International Conference on Inventive Research in Computing Applications. Provides farmers a potent tool for quick disease management, maximizing yields and reducing crop losses.",
    tags: ["CNN", "Deep Learning", "Research", "Computer Vision", "SVM"],
    score: "98.83% Accuracy",
    gradient: "linear-gradient(135deg, #06b6d4, #3b82f6)",
    icon: "🔬",
  },
  {
    title: "Pneumonia Detection System",
    subtitle: "Deep Learning • Medical AI",
    description:
      "Built a lung disease detection system using CNN for detection and SVM/Decision Trees for training. Addresses the growing rate of lung diseases with an automated diagnostic tool for X-ray analysis.",
    tags: ["CNN", "SVM", "Decision Trees", "Medical Imaging"],
    score: "10/10",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    icon: "🫁",
  },
  {
    title: "Heart Disease Prediction",
    subtitle: "Machine Learning • Healthcare",
    description:
      "Responsive prediction model achieving 0.99 accuracy using ensemble ML techniques including Linear Regression, SVM, and Random Forests for cardiac risk assessment.",
    tags: ["SVM", "Random Forest", "Linear Regression", "Scikit-learn"],
    score: "0.99 Accuracy",
    gradient: "linear-gradient(135deg, #ef4444, #f97316)",
    icon: "❤️",
  },
  {
    title: "Cyber Bullying Detection",
    subtitle: "NLP • Social Network Analysis",
    description:
      "ML model to detect cyberbullying using NLP techniques including Emoji analysis, Lemmatization, and multiple classifiers. Applied advanced text preprocessing pipelines for social media content.",
    tags: ["NLP", "SVM", "Random Forest", "Text Processing"],
    score: "8.5/10",
    gradient: "linear-gradient(135deg, #22c55e, #06b6d4)",
    icon: "🛡️",
  },
  {
    title: "Economic Loss Analysis — Africa",
    subtitle: "Data Science • Visualization",
    description:
      "Comprehensive analysis of Africa's economic losses using advanced data visualization techniques. Generated actionable insights for understanding economic impact patterns across the continent.",
    tags: ["Data Visualization", "Pandas", "Analysis", "Python"],
    score: "9/10",
    gradient: "linear-gradient(135deg, #eab308, #f97316)",
    icon: "📊",
  },
  {
    title: "Hospital Management System",
    subtitle: "Full-Stack • OOP",
    description:
      "Full hospital management system with GUI built in Java NetBeans integrated with PostgreSQL. Features modules for patient management, appointments, billing, and records.",
    tags: ["Java", "PostgreSQL", "NetBeans", "GUI", "DBMS"],
    score: "10/10",
    gradient: "linear-gradient(135deg, #6366f1, #a78bfa)",
    icon: "🏥",
  },
];

export const certifications = [
  {
    title: "IBM Data Science",
    issuer: "IBM",
    description: "Data analysis, ML, visualization, and data manipulation for deriving insights from complex datasets.",
    icon: "📘",
    color: "#3b82f6",
  },
  {
    title: "Cisco Networking Essentials",
    issuer: "Cisco Academy",
    description: "Network communication, protocols, wireless connections, security measures, and Cisco device configuration.",
    icon: "🌐",
    color: "#22c55e",
  },
  {
    title: "Pwc Salesforce Cloud",
    issuer: "PwC",
    description: "Salesforce cloud technology development and enterprise CRM solutions.",
    icon: "☁️",
    color: "#8b5cf6",
  },
  {
    title: "Google Cloud Data Analyst",
    issuer: "Google",
    description: "Cloud-based data analysis, BigQuery, and Google Cloud Platform analytics tools.",
    icon: "📊",
    color: "#eab308",
  },
  {
    title: "Python Certification",
    issuer: "Certified",
    description: "Python syntax, data structures, OOP, libraries and frameworks for data science and automation.",
    icon: "🐍",
    color: "#06b6d4",
  },
  {
    title: "ET Campus Stars",
    issuer: "Economic Times",
    description: "Visibility program building professional connections and expanding career opportunities network.",
    icon: "⭐",
    color: "#f97316",
  },
];

export const heroCodeLines = [
  'const panshul = {',
  '  role: "Data Analyst & BI Developer",',
  '  company: "Schneider Electric",',
  '  stack: ["Python", "SQL", "Power BI",',
  '          "Prompt Engineering","AI/ML Developer"],',
  '  passion: "Turning data into decisions",',
  '};',
];
