export const profile = {
  name: "Arnav Srivastava",
  role: "Java Backend Developer · Data Engineer · Data Scientist",
  location: "Charlotte, North Carolina",
  summary:
    "MS Data Science graduate from Indiana University Bloomington with hands-on experience in Java (Spring Boot), Angular, Python, SQL, machine learning, REST APIs, and AWS cloud services.",
  aboutTitle: "Turning data into meaningful stories",
  aboutText:
   "I am an MS Data Science graduate student at Indiana University Bloomington with hands-on experience in Java, Python, SQL, statistical modeling, machine learning, and AWS cloud services. I build end-to-end systems, from REST APIs in Java (Spring Boot) and Angular front ends to ETL pipelines, ML models, and GenAI applications. I have built GenAI-powered systems, computer vision pipelines, and REST APIs deployed on AWS infrastructure.\n\nKnown for strong analytical thinking and a problem-solving mindset, I focus on building reliable, scalable data systems while communicating results clearly to both technical and non-technical audiences. I am currently seeking full-time opportunities in Java Backend Development, Data Engineering, Data Science, AI/ML Engineering, and Python Developer roles where I can contribute to impactful, data-driven solutions.",
  focus: ["Machine Learning", "Data Science & Analytics", "Cloud Computing(AWS)", "Statistical Modeling", "NLP", "Data Visualization & BI", "Deep Learning"],
  links: {
    email: "arnav.1508.srivastava@gmail.com",
    linkedin: "https://www.linkedin.com/in/mearnav/",
    github: "https://github.com/mearnav",
    resume: "/Arnav_Srivastava_Resume.pdf",
  },
};

export const education = [
  {
    degree: "Master's in Data Science",
    school: "Indiana University Bloomington",
    location: "Indiana, United States",
    date: "Aug 2024 – May 2026",
    gpa: "3.4/4.00",
    accent: "from-blue-600 to-indigo-600",
    iconBg: "bg-blue-600",
    courses: ["Statistics", "Data Mining", "Data Visualization", "Applied Algorithms"],
  },
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "SRM Institute of Science and Technology",
    location: "Chennai, India",
    date: "Aug 2020 – May 2024",
    gpa: "3.75/4.00",
    accent: "from-emerald-600 to-teal-600",
    iconBg: "bg-emerald-600",
    courses: ["Advanced Calculus", "Data Structures and Algorithms", "OOPs", "Database Management Systems"],
  },
];

export const certifications = [
  { name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Bloomington, IN", date: "May 2026" },
  { name: "PCAP-31-0x Certified Associate Python Programmer", issuer: "Charlotte, NC", date: "June 2026" },
  { name: "Claude 101", issuer: "Anthropic Education, Charlotte, NC", date: "July 2026" },
];

export const skillCards = [
  {
    title: "Languages",
    icon: "languages",
    chips: ["Python", "Java", "SQL", "R"],
  },
  {
    title: "Machine Learning",
    icon: "ml",
    chips: [
      "Statistical Modeling", "Hypothesis Testing", "Causal Inference (DiD)",
      "Regression & Classification", "Exploratory Data Analysis (EDA)",
      "Data Cleaning & Preprocessing", "Feature Engineering", "Deep Learning",
      "CNNs", "Computer Vision",
    ],
  },
  {
    title: "Generative AI",
    icon: "genai",
    chips: [
      "LLM Evaluation", "Retrieval-Augmented Generation (RAG)", "Vector Embeddings",
      "Agentic AI", "AI Agents", "Multimodal AI (Vision-Language Models)",
      "LLM Application Development", "Prompt Engineering",
    ],
  },
  {
    title: "Data Engineering",
    icon: "data-eng",
    chips: [
      "ETL/ELT", "Data Pipeline Development", "Data Transformation",
      "Schema Harmonization", "Longitudinal Data Integration", "Data Quality Validation",
      "Schema Design", "SQL Migrations", "API Integration",
      "Stored Procedures & Functions", "Batch Processing Workflows", "Data Structures & Algorithms",
    ],
  },
  {
    title: "Backend & Software Engineering",
    icon: "backend",
    chips: [
      "REST API Development", "Flask", "Spring Boot", "Angular", "OOP",
      "CRUD Operations", "Structured Exception Handling", "Parameterized APIs",
      "JSON Response Standardization", "Pydantic", "Unit Testing", "Docker",
      "CI/CD Concepts", "MkDocs",
    ],
  },
  {
    title: "Visualization",
    icon: "viz",
    chips: ["Power BI", "Tableau", "Streamlit", "Jupyter Notebook"],
  },
  {
    title: "Cloud/DB",
    icon: "cloud-db",
    chips: [
      "AWS (EC2, Lambda, S3)", "Microsoft Azure", "PostgreSQL", "MySQL",
      "Oracle", "SQLite", "ChromaDB", "SQLAlchemy",
    ],
  },
  {
    title: "Tools",
    icon: "tools",
    chips: [
      "Odoo 17", "Pandas", "NumPy", "SciPy", "Scikit-learn", "OpenAI",
      "Ollama LLMs", "Google Gemini", "Groq", "Tavily", "OpenCV", "Postman",
      "Git", "GitHub", "JIRA",
    ],
  },
  {
    title: "Interpersonal",
    icon: "interpersonal",
    chips: [
      "Stakeholder Communication", "Cross-functional Collaboration",
      "Data Storytelling", "Data-Driven Decision Making", "Problem Solving",
    ],
  },
];

export const experience = [
    {
    kind: "Part-time",
    date: "July 2026 – Present",
    role: "Backend Developer Intern",
    org: "Local Grown Salads",
    location: "Charlotte, NC",
    bullets: [
      "Built the farmer-sdk Python package (client class, Pydantic validation, error handling, versioned wheel, MkDocs docs) integrating Odoo 17 with Assembly and Agronomist APIs, backed by 27 passing unit tests.",
      "Mapped Agronomist product and grow-formula fields against Farmer's BOM needs, comparing PDFs, Excel mappings and the live PostgreSQL schema to flag gaps (missing carton data, 12 absent tables).",
      "Developed Odoo 17 inventory and scheduling logic in Python, with formula-driven BOM quantities, shortage-only requests, grow-start dates from delivery date and grow days, and recurring orders created by a daily cron.",
      "Engineered PostgreSQL integrations with SQL migrations (Assembly status updates, 8 Inspector location tables), validated with 60 self-checks on dummy data, in Docker with a Git pull-request workflow and JIRA.",

    ],
  },
  {
    kind: "Part-time",
    date: "Jan 2026 – May 2026",
    role: "Faculty Assistance in Data Science (FADS)",
    org: "Indiana University Bloomington",
    location: "Bloomington, IN",
    bullets: [
  "Engineered ETL pipelines in Python (Pandas) on multi-year Gallup panel data (2008–2017), implementing a data-quality validation routine with an 80% missingness threshold and vectorized Pandas/NumPy operations to merge yearly exports into one unified longitudinaldataset, optimizing memory and runtime at scale.",
  "Built reusable data-transformation modules and cross-year variable dictionaries in Python, applying schema harmonization and longitudinal data integration to consolidate demographic, attitudinal, and well-being constructs into an analysis-ready panel.",
  "Designed a Difference-in-Differences (DiD) causal inference framework and ran hypothesis testing to estimate intervention effects, sharpening the 2014–2017 event-aligned modeling window for behavioral research.",
  "Applied K-Means clustering (Scikit-learn) and exploratory factor analysis to segment survey response patterns across cohorts, surfacing actionable demographic insights for stakeholders.",
  ],
  },
  {kind: "Full-time",
    date: "Mar 2021 - May 2024",
    role: "Backend Developer",
    org: "Nurture Dreams",
    location: "Chennai, India",
    bullets: [
      "Developed role-based RESTful APIs with Python (Flask) and Java (Spring Boot) with SQL on AWS EC2, applying OOP design, structured exception handling (try/except/finally), parameterized architecture, and standardized JSON responses for secure, scalable data services.",
      "Built serverless ETL ingestion pipelines using AWS Lambda triggered by S3 uploads to validate and transform TXT/Excel/configuration files into analytics-ready structured datasets, automating batch-processing workflows and data-quality checks.",
      "Integrated the OpenAI API behind Spring Boot services to auto-generate class-specific question papers and grade scanned answer sheets, and built the Angular front end for teachers to generate, review and download papers, eliminating manual teacher effort and cutting question repetition across exam cycles.",
      "Engineered SQL stored procedures and functions, invoked from Java (Spring Boot) service layers, to automate CRUD operations, enforcing data integrity and consistent transformation logic across the ingestion and reporting layers.",
    ],
  },
{
kind: "Internship",
date: "Mar 2023 – Aug 2023",
role: "Data Analytics Consulting Virtual Intern",
org: "KPMG",
location: "Remote, India",
bullets: [
  "Designed and implemented Python-based data cleansing utilities for downstream analytics pipelines.",
  "Conducted RFM-based segmentation to identify high-value customers and improve client targeting.",
  "Created data visualization dashboards in Pandas and Matplotlib to support KPI-driven business decisions.",
  "Performed exploratory data analysis on large client datasets to uncover patterns and deliver actionable insights for business strategy.",
],
},
{
kind: "Internship",
date: "June 2023 – Sep 2023",
role: "Web Development Intern",
org: "Primewayz Infotech Pvt. Ltd.",
location: "New Delhi, India",
bullets: [
  "Developed web app components using React.js, HTML/CSS, and OpenCV for car service management.",
  "Implemented license plate recognition using OpenCV for automated vehicle data retrieval.",
  "Enhanced UX with dynamic scheduling modules, search functions, and error handling mechanisms.",
  "Collaborated with QA team to execute and document test cases, improving product reliability and system stability.",
],
}
];

export const projects = [
  {
    title: "AI Exam Generation & Auto-Grading Platform",
    desc:
      "Architected a modular, end-to-end application (10+ single-responsibility modules with OOP design) in Python and Java (Spring Boot) integrating multiple LLM and search APIs (Groq, Google Gemini, Tavily), with an agentic orchestration layer for input validation and a RAG pipeline grounding generation in live web-retrieved syllabus context to produce original, copyright-safe questions. Designed the data layer with SQLAlchemy over a normalized one-to-many schema (question sets ↔ questions/answers) alongside a ChromaDB vector store for semantic deduplication using vector embeddings and cosine-similarity search, and built PDF generation and parsing pipelines (ReportLab, pdfplumber, PyMuPDF) for document I/O, exposed through Spring Boot REST endpoints. Developed a multimodal auto-grading and LLM-evaluation module that reads typed and handwritten answer sheets (Gemini vision) and scores MCQ and open-ended responses via deterministic matching and LLM-as-judge evaluation, with a deterministic verification layer flagging malformed outputs; delivered through an Angular web interface alongside a live Streamlit web app.",
    tags: ["Python", "Java", "Spring Boot", "Angular", "RAG", "Agentic AI", "SQLAlchemy", "ChromaDB", "Gemini Vision"],
    code: "https://github.com/mearnav/Exam-AI",

    tint: "bg-cyan-50",
    bar: "bg-cyan-600",
  },
  {
    title: "GenAI Product Intelligence",
    desc:
      "Built a GenAI Text-to-SQL backend with an LLM (Ollama / OpenAI-compatible) that converts natural-language business questions into SQL queries on SQLite, engineered as a modular Python pipeline with OOP design for maintainable, reusable components, surfaced via a Streamlit analytics dashboard. Implemented a SQL safety validation layer in Python to automatically block destructive operations (DELETE, DROP, UPDATE), preventing accidental or malicious database modifications before execution. Designed an LLM evaluation and monitoring module in Python (Pandas) tracking success/failure rates, latency (p50/p90/p99), failure classification, and a full query log with timestamps and row counts, with a Streamlit dashboard for real-time reliability monitoring.",
    tags: ["Python", "GenAI", "SQL", "Streamlit", "LLM", "Ollama"],
    code: "https://github.com/mearnav/genai-product-intelligence",

    tint: "bg-sky-50",
    bar: "bg-sky-600",
  },
  {
    title: "IndyGo Ridership & On-Time Performance Dashboard",
    desc:
      "Built a data-integration pipeline consolidating 9 fact/dimension tables across a multi-year transit dataset (2022–2024), enforcing schema validation and NULL standardization in Power Query to ensure data integrity across all tables. Engineered data-transformation logic (hour-level extraction, route simplification) and modeled relationships into a clean, query-optimized star schema with DAX measures to evaluate ridership and on-time performance trends. Designed an interactive Power BI dashboard with route-level filtering, geospatial map visualizations, and multi-page layouts, delivering data storytelling visuals that translated transit KPIs into actionable operational insights for stakeholders.",
    tags: ["Power BI", "Data Analytics", "SQL", "DAX", "Power Query", "Dashboard Design"],
    code: "https://github.com/mearnav/Indygo-PowerBI",

    tint: "bg-amber-50",
    bar: "bg-amber-600",
  },
  {
    title: "Game Recommendation System",
    desc:
      "Built a game recommendation system using content-based and collaborative filtering on merged Kaggle datasets. Performed EDA to analyze data dependencies, handled input matching, data cleaning, and model scalability challenges to deliver personalized game suggestions.",
    tags: ["Python", "Machine Learning", "Collaborative Filtering", "EDA", "Kaggle"],
    code: "https://github.com/mearnav/Data_Mining_Project",
    
    tint: "bg-rose-50",
    bar: "bg-rose-600",
  },
  {
    title: "Smart System for Workplace Posture Monitoring",
    desc:
      "Developed a real-time posture classification system using CNNs (deep learning) and OpenCV to categorize multiple employee postures from live surveillance footage, extending support to multi-person detection in a single frame. Built an OpenCV video ingestion and preprocessing pipeline (normalization, splitting, scaling) in Python to convert raw surveillance footage into a structured dataset for model training and live inference. Engineered a feature-extraction module from body-point coordinates and ran model training & evaluation on the CNN across posture classes using classification metrics, iterating on the architecture to improve real-time prediction accuracy.",
    tags: ["Python", "Deep Learning", "CNNs", "OpenCV", "Computer Vision"],
    code: "https://github.com/mearnav/Major-Project-2024",
    
    tint: "bg-indigo-50",
    bar: "bg-indigo-600",
  },
  {
      title: "Accident Detection System using YOLOv8 Deep Learning",
      desc:
        "Built a real-time accident detection system using YOLOv8 and CNNs on surveillance camera footage to automatically identify traffic accidents. Trained models on large labeled datasets with OpenCV for live video capture, improving detection resilience and accuracy.",
      tags: [
        "Python",
        "YOLOv8",
        "CNNs",
        "OpenCV",
        "Deep Learning",
      ],
      code: "https://github.com/mearnav/Minor-Project-2023",
      tint: "bg-teal-50",
      bar: "bg-teal-600",
    }
    
];
