export const profile = {
  name: "Arnav Srivastava",
  role: "Data Scientist",
  location: "Bloomington, Indiana",
  summary:
    "MS Data Science graduate from Indiana University Bloomington with hands-on experience in Python, SQL, machine learning, REST APIs, and AWS cloud services.",
  aboutTitle: "Turning data into meaningful stories",
  aboutText:
   "I am an MS Data Science graduate student at Indiana University Bloomington with hands-on experience in Python, SQL, statistical modeling, machine learning, and AWS cloud services. I specialize in transforming complex datasets into actionable insights through EDA, predictive analytics, and end-to-end ML pipelines. I have built GenAI-powered systems, computer vision pipelines, and REST APIs deployed on AWS infrastructure.\n\nKnown for strong analytical thinking and a problem-solving mindset, I focus on building reliable, scalable data systems while communicating results clearly to both technical and non-technical audiences. I am currently seeking full-time opportunities in Data Science, AI/ML Engineering, and Python Developer roles where I can contribute to impactful, data-driven solutions.",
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
    date: "May 2026",
    gpa: "3.4/4.00",
    accent: "from-blue-600 to-indigo-600",
    iconBg: "bg-blue-600",
    courses: ["Machine Learning", "Statistics", "Data Mining", "Data Visualization", "Advance Database Concepts"],
  },
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "SRM Institute of Science and Technology",
    location: "Chennai, India",
    date: "June 2024",
    gpa: "3.75/4.00",
    accent: "from-emerald-600 to-teal-600",
    iconBg: "bg-emerald-600",
    courses: ["DSA", "OOP", "DBMS", "Operating Systems", "ML/DL", "Design and Analysis of Algorithms", "Artificial Intelligence", "Advanced Programming Practice"],
  },
];

export const skillCards = [
  { title: "Programming", icon: "code", chips: ["Python", "SQL", "Object-Oriented Programming", "C++", "REST API Development"] },
  { title: "Analytics & BI", icon: "code", chips: ["EDA",
"Data Visualization",
"Data Storytelling",
"Dashboarding",
"A/B Testing",
"Hypothesis Testing",
"Data Cleaning & Preprocessing",
"Reporting & Insights"]},
  { title: "Machine Learning & AI", icon: "brain", chips: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras", "OpenCV", "CNNs", "YOLOv8", "Real-Time Video Analytics", "Predictive Analytics"] },
  {
title: "Data Science",
icon: "chart",
chips: [
  "Regression",
  "Classification",
  "Data Mining",
  "Feature Engineering",
  "Predictive Analytics",
  "Statistical Analysis",
  "NumPy"
]
},
  { title: "Databases & Tools", icon: "db", chips: ["MySQL", "Oracle", "SQL Queries", "Stored Procedures", "Workbench", "Postman", "JSON", "SQL Developer"] },
  {
title: "Cloud & Big Data",
icon: "cloud",
chips: [
  "AWS",
  "Azure",
  "EC2",
  "S3",
  "Databricks",
  "Lambda",
  "SSH",
  "API Testing"
]
},
  { title: "Dev Tools", icon: "tools", chips: ["Git", "GitHub", "Jupyter Notebook", "Visual Studio", "Power BI", "Tableau"] },
];

export const experience = [
    {
    kind: "Part-time",
    date: "July 2026 – Present",
    role: "Backend Developer Intern",
    org: "Local Grown Salads",
    location: "Hybrid, Charlotte, NC",
    bullets: [
      "Built an automated Bill of Materials (BOM) cloning system in Odoo 17 using Python and the Odoo ORM, extending product.template with custom fields and enabling new product variants to inherit components from master BOMs without manual entry.",
      "Designed a BOM recipe engine that auto-generates component lists for 7 product-packaging combinations (Microgreens, Herbs, Greens, Small Vegetables), integrating with Odoo's Manufacturing module (mrp.bom, mrp.bom.line) to sync Bills of Materials and Work Orders.",
      "Analyzed SOPs, XML product data, and PostgreSQL schemas to correct component names across BOMs, validating changes via the Odoo shell and PostgreSQL in a Docker-based development environment.",
      "Investigated data mapping (LGS_Data_Mapping_2025) to link growing-location context (Farm, Growroom, Grow Unit, Harvest/Crop) to real-time Inspector alerts, identifying alert_id as the reliable join key and proposing a fix for a farm_id linkage gap.",
      "Collaborated cross-functionally with the Inspector team in an Agile/Scrum environment (JIRA, Git/GitHub PR workflow) to scope a Python package for real-time growing-location integration, authoring technical documentation of findings and integration approach.",
    ],
  },
  {
    kind: "Part-time",
    date: "Jan 2026 – Present",
    role: "Faculty Assistant – Data Science",
    org: "Indiana University Bloomington",
    location: "Indiana, United States",
    bullets: [
  "Conducted systematic data mining on multi-year Gallup panel datasets to extract structured behavioral and attitudinal patterns across survey cohorts.",
  "Applied an 80% missingness threshold to remove low-quality variables, manually reviewed dropped features, and standardized yearly datasets before appending them into a unified longitudinal structure.",
  "Processed and analyzed attitudinal and open-ended survey constructs, applying text normalization and variable harmonization to prepare unstructured response data for downstream modeling.",
  "Performed exploratory factor analysis and contributed to refined year-month analytical datasets, including focused work on PURPOSE/HWB measures and the 2014–2017 event-aligned modeling window.",
  ],
  },
  {kind: "Full-time",
    date: "Aug 2021 - Jan 2024",
    role: "Python Developer & Cloud Engineer",
    org: "Nurture Dreams",
    location: "Chennai, Tamil Nadu, India",
    bullets: [
      "Deployed and managed backend services on AWS EC2 using custom AMIs, configuring SSH, security groups, and IAM roles/policies to ensure secure, scalable cloud infrastructure.",
      "Designed and implemented secure, role-based RESTful APIs using Python (Flask) and SQL, integrating AWS IAM-based access control and standardized JSON responses for academic data.",
      "Built serverless data processing workflows using AWS Lambda triggered by S3 uploads to ingest, validate, and transform TXT/Excel/configuration files into analytics-ready JSON datasets.",
      "Developed a unified, parameterized API architecture with activity tracking and logging, and built scalable ingestion and batch processing pipelines using Lambda and S3 for automated structured and semi-structured data integration.",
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
      "Built an end-to-end AI platform using RAG and agentic orchestration to generate syllabus-accurate exam questions, grounding an LLM (Llama 3.3 via Groq) in live web-retrieved context. Engineered a semantic uniqueness engine with vector embeddings (ChromaDB) to eliminate duplicate questions, and a multimodal auto-grading module using Gemini vision to score handwritten and typed answer sheets, deployed as a live Streamlit app.",
    tags: ["Python", "RAG", "LLM", "Agentic AI", "Vector Search"],
    code: "https://github.com/mearnav/Exam-AI",

    tint: "bg-cyan-50",
    bar: "bg-cyan-600",
  },
  {
    title: "OCR + Huffman Pipeline",
    desc:
      "Built a two-stage pipeline combining a UNet denoiser with a CNN-based OCR model trained on EMNIST Balanced + NoisyOffice datasets, achieving 96.97% digit accuracy. Implemented Adaptive Huffman Encoding (FGK algorithm) achieving 2.027 compression ratio and deployed as a FastAPI REST service with ~421ms inference latency.",
    tags: ["Python", "Deep Learning", "CNNs", "FastAPI", "Image Processing"],
    code: "https://github.com/mearnav/OCR-Huffman-Pipeline",
   
    tint: "bg-violet-50",
    bar: "bg-violet-600",
  },
  {
    title: "GenAI Product Intelligence",
    desc:
      "Built a GenAI-powered Text-to-SQL system using Python and an LLM that converts natural language questions into SQL queries on a SQLite database. Implemented SQL safety validation, LLM performance monitoring (p50/p90/p99 latency), and an analytics dashboard via Streamlit for real-time AI system reliability tracking.",
    tags: ["Python", "GenAI", "SQL", "Streamlit", "LLM"],
    code: "https://github.com/mearnav/genai-product-intelligence",

    tint: "bg-sky-50",
    bar: "bg-sky-600",
  },
  {
    title: "IndyGo Ridership & On-Time Performance Dashboard",
    desc:
      "Built a Power BI dashboard analyzing IndyGo ridership and on-time performance (2022–2024). Integrated and validated 9 fact/dimension tables, cleaned missing values and duplicates, and created interactive visuals with custom measures, route simplification, and map visuals highlighting the busiest stops.",
    tags: ["Power BI", "Data Analytics", "SQL", "Data Cleaning", "Dashboard Design"],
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
      "Built a deep learning system using CNNs to track and evaluate employee posture in real time via surveillance footage. Refined CNN models to categorize postures, applied normalization and data splitting, and integrated real-time video processing using OpenCV and TensorFlow.",
    tags: ["Python", "Deep Learning", "CNNs", "OpenCV", "TensorFlow"],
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
