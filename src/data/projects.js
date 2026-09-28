const projects = [
  {
    id: 1,
    title: "Ajaya Venture Management System (AVMS)",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=60&auto=format&fit=crop",
    tags: [
      "Java 17",
      "Spring Boot 3",
      "Spring Data JPA",
      "Spring Security",
      "Oracle 21c",
      "Flyway",
      "React 19",
      "JWT",
    ],
    description:
      "Designed, developed and delivered a multi-business ERP application for future self-business operations. Implemented 13 Spring Boot REST modules covering masters, inventory, purchasing, sales billing, returns, payments, expenses, HR and reporting, with a React 19 frontend, Oracle 21c database, Flyway migrations, JWT authentication and role-based authorization.",
    link: "",
  },

  {
    id: 2,
    title: "Employee Payroll System",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=60&auto=format&fit=crop",
    tags: ["Oracle SQL", "PL/SQL"],
    description:
      "Designed and developed an enterprise-style payroll database system using Oracle SQL and PL/SQL. Created a normalized schema with 10+ relational tables covering employees, departments, attendance, leave, salary, tax, bonus and payroll processing, along with database procedures for automated payroll operations.",
    link: "https://github.com/Ajaya68/employee-payroll-system",
  },

  {
    id: 3,
    title: "Banking Transaction Reporting System",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=60&auto=format&fit=crop",
    tags: ["Oracle SQL", "PL/SQL"],
    description:
      "Designed and implemented a normalized Oracle database for banking operations covering customers, accounts, branches, loans and transactions. Developed PL/SQL procedures for deposit processing, account updates and transaction reporting, with SQL queries for generating operational and financial insights.",
    link: "https://github.com/Ajaya68/banking-transaction-reporting-system-oracle",
  },

  {
    id: 4,
    title: "Diabetes Prediction Web App",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=60&auto=format&fit=crop",
    tags: ["Python", "scikit-learn", "pandas", "Streamlit"],
    description:
      "Built and deployed a machine learning web application for diabetes risk prediction using Python, scikit-learn, pandas and Streamlit. Implemented data preprocessing, feature scaling, classification model training and evaluation, and integrated the trained model into an interactive prediction interface.",
    link: "https://diabetes-prediction-rc9us66qzdoqhqt7gerdfx.streamlit.app/",
  },

  {
    id: 5,
    title: "E-Commerce Shopping Platform",
    image:
      "https://plus.unsplash.com/premium_photo-1681488262364-8aeb1b6aac56?w=600&q=60&auto=format&fit=crop",
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "React.js"],
    description:
      "Designed and developed a responsive e-commerce shopping platform using React.js, JavaScript ES6+, Bootstrap 5, HTML5 and CSS3. Implemented reusable components, responsive layouts, product-focused UI, navigation and client-side cart and wishlist state management.",
    link: "https://ajaya68.github.io/LUMINA-ECOMMERCE-WEBSITE/",
  },

  {
    id: 6,
    title: "Developer Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=60&auto=format&fit=crop",
    tags: ["React 19", "Vite", "Bootstrap 5", "JavaScript", "CSS3"],
    description:
      "Designed, developed and deployed a responsive developer portfolio using React 19, Vite, Bootstrap 5 and JavaScript. Implemented reusable data-driven components, smooth navigation, scroll-reveal animations, responsive layouts and structured sections for projects, skills, certifications and contact information.",
    link: "https://ajayafullstackdev.netlify.app",
  },
];

export default projects;
