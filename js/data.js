/* ==========================================================================
   ASPIREX – Enhanced Data Store (Full Course Details, Curriculums, Roadmaps, Tests)
   ========================================================================== */

var DATA = {};

// ── External Links & Community ──────────────────────────
DATA.CFG = {
  ig: "https://www.instagram.com/mv2.aspirex?stkn=dHhubHIyNGh5cng0",
  wa: "https://chat.whatsapp.com/DncgRApLn1UIwHssRMZnFK",
  tg: "https://t.me/",
  yt: "https://youtube.com/@mv2campuscatalyst?si=ViG4e5cm_4MEkhRu",
};

// ── Course Catalog with In-depth Details & Expandable Curriculum ──────────
DATA.COURSES_DETAILED = [
  {
    id: "c-programming-core",
    title: "Programming Fundamentals (C, C++)",
    image: "assets/course-images/programming-fundamentals.svg",
    category: "Programming Languages",
    duration: "6 Weeks",
    level: "Beginner",
    tech: ["C", "C++", "Programming Logic", "Problem Solving"],
    shortDesc: "Build strong programming foundations with C and C++, logic building and problem-solving techniques.",
    fullDesc: "Build strong programming foundations with C and C++, logic building and problem-solving techniques.",
    bannerGradient: "linear-gradient(135deg, rgba(124, 92, 255, 0.4), rgba(0, 212, 255, 0.3))",
    learnOutcomes: ["Write and debug programs in C and C++.", "Build programming logic with variables, conditions, loops, and functions.", "Apply structured problem-solving techniques to coding challenges."],
    prerequisites: ["No prior programming experience is required."],
    skills: ["C", "C++", "Programming Logic", "Problem Solving"],
    curriculum: [
      { module: "Module 1 – Programming Foundations", lessons: ["Algorithms, flowcharts, and problem decomposition", "Variables, data types, and operators", "Input, output, and compiling your first program"] },
      { module: "Module 2 – C and C++ Essentials", lessons: ["Conditions, loops, and functions", "Arrays, strings, and pointers", "C++ classes and object-oriented basics"] },
      { module: "Module 3 – Practical Problem Solving", lessons: ["Debugging and writing clean code", "Common patterns for beginner coding challenges", "Guided C and C++ practice projects"] }
    ]
  },
  {
    id: "python-complete-dev",
    title: "Python and Java",
    image: "assets/course-images/python-java.svg",
    category: "Programming Languages",
    duration: "10 Weeks",
    level: "Beginner to Intermediate",
    tech: ["Python", "Java", "OOP", "Programming"],
    shortDesc: "Learn Python and Java programming, object-oriented concepts and practical application development.",
    fullDesc: "Learn Python and Java programming, object-oriented concepts and practical application development.",
    bannerGradient: "linear-gradient(135deg, rgba(0, 212, 255, 0.4), rgba(124, 92, 255, 0.3))",
    learnOutcomes: ["Write programs using Python and Java fundamentals.", "Apply object-oriented programming concepts in both languages.", "Build and test practical programming applications."],
    prerequisites: ["No prior programming experience is required; basic computer skills are helpful."],
    skills: ["Python", "Java", "OOP", "Programming"],
    curriculum: [
      { module: "Module 1 – Programming with Python", lessons: ["Syntax, data types, and control flow", "Functions, collections, and modules", "File handling and practical Python exercises"] },
      { module: "Module 2 – Java and Object-Oriented Programming", lessons: ["Java syntax, classes, and methods", "Encapsulation, inheritance, and polymorphism", "Collections, exceptions, and debugging"] },
      { module: "Module 3 – Application Development", lessons: ["Designing reusable program components", "Building a small application in each language", "Testing, reviewing, and presenting your work"] }
    ]
  },
  {
    id: "cs-fundamentals-core",
    title: "Core Computer Science",
    image: "assets/course-images/core-computer-science.svg",
    category: "Computer Science Fundamentals",
    duration: "12 Weeks",
    level: "Beginner to Advanced",
    tech: ["DSA", "DBMS", "Operating Systems", "Computer Networks", "OOP"],
    shortDesc: "Understand essential CS concepts including DSA, DBMS, operating systems and computer networks.",
    fullDesc: "Understand essential CS concepts including DSA, DBMS, operating systems and computer networks.",
    bannerGradient: "linear-gradient(135deg, rgba(124, 92, 255, 0.4), rgba(0, 212, 255, 0.3))",
    learnOutcomes: ["Choose and apply fundamental data structures and algorithms.", "Understand relational databases, SQL, and data modeling.", "Explain operating-system and networking fundamentals.", "Use object-oriented principles to structure software."],
    prerequisites: ["Basic programming familiarity is helpful; concepts are introduced progressively."],
    skills: ["DSA", "DBMS", "Operating Systems", "Computer Networks", "OOP"],
    curriculum: [
      { module: "Module 1 – Data Structures and Algorithms", lessons: ["Complexity analysis and problem-solving patterns", "Arrays, lists, stacks, queues, trees, and graphs", "Searching, sorting, and introductory dynamic programming"] },
      { module: "Module 2 – Databases and DBMS", lessons: ["Relational models and database design", "SQL queries, joins, and aggregation", "Transactions, indexes, and normalization"] },
      { module: "Module 3 – Operating Systems", lessons: ["Processes, threads, and scheduling", "Memory management and virtual memory", "File systems, synchronization, and deadlocks"] },
      { module: "Module 4 – Networks and Object-Oriented Design", lessons: ["Networking layers, addressing, and common protocols", "Classes, interfaces, and object-oriented principles", "Review exercises across core CS subjects"] }
    ]
  },
  {
    id: "ai-ml-mastery",
    title: "AI, GenAI and Agentic AI",
    image: "assets/course-images/ai-genai-agentic-ai.svg",
    category: "Artificial Intelligence and Machine Learning",
    duration: "12 Weeks",
    level: "Beginner to Advanced",
    tech: ["Artificial Intelligence", "Machine Learning", "Generative AI", "LLMs", "AI Agents"],
    shortDesc: "Explore AI fundamentals, machine learning, LLMs, generative AI and intelligent AI agents.",
    fullDesc: "Explore AI fundamentals, machine learning, LLMs, generative AI and intelligent AI agents.",
    bannerGradient: "linear-gradient(135deg, rgba(0, 212, 255, 0.4), rgba(124, 92, 255, 0.3))",
    learnOutcomes: ["Explain core artificial intelligence and machine-learning concepts.", "Build and evaluate introductory machine-learning models.", "Use LLMs and generative AI tools to create useful applications.", "Design agent workflows that use tools to complete tasks."],
    prerequisites: ["Basic programming and problem-solving familiarity is recommended; foundational concepts are covered."],
    skills: ["Artificial Intelligence", "Machine Learning", "Generative AI", "LLMs", "AI Agents"],
    curriculum: [
      { module: "Module 1 – Artificial Intelligence and Machine Learning", lessons: ["AI concepts, data, and responsible use", "Machine-learning workflows and model evaluation", "Supervised and unsupervised learning foundations"] },
      { module: "Module 2 – Generative AI and Large Language Models", lessons: ["How generative models and LLMs work", "Prompt design, embeddings, and structured outputs", "Building a grounded generative AI application"] },
      { module: "Module 3 – AI Agents and Tool Use", lessons: ["Agent components, planning, and tool calling", "Connecting agents to data and application tools", "Testing, safety, and evaluating agent behavior"] },
      { module: "Module 4 – Applied AI Project", lessons: ["Plan an AI solution for a practical use case", "Build and evaluate an end-to-end prototype", "Present project results and improvement opportunities"] }
    ]
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    image: "assets/course-images/data-engineering.svg",
    category: "Data Engineering",
    duration: "10 Weeks",
    level: "Intermediate",
    tech: ["Python", "SQL", "ETL", "Data Pipelines", "Big Data"],
    shortDesc: "Learn data processing, SQL, ETL workflows, data pipelines and big data fundamentals.",
    fullDesc: "Learn data processing, SQL, ETL workflows, data pipelines and big data fundamentals.",
    bannerGradient: "linear-gradient(135deg, rgba(124, 92, 255, 0.4), rgba(0, 212, 255, 0.3))",
    learnOutcomes: ["Process and transform data with Python and SQL.", "Design reliable ETL workflows and data pipelines.", "Understand storage and processing patterns used in big data systems."],
    prerequisites: ["Comfort with basic programming concepts and introductory SQL is recommended."],
    skills: ["Python", "SQL", "ETL", "Data Pipelines", "Big Data"],
    curriculum: [
      { module: "Module 1 – Data Processing with Python and SQL", lessons: ["Working with structured and semi-structured data", "SQL queries, joins, and transformations", "Data quality checks and validation"] },
      { module: "Module 2 – ETL and Data Pipelines", lessons: ["Extract, transform, and load workflow design", "Scheduling, dependencies, and pipeline monitoring", "Building reliable batch data pipelines"] },
      { module: "Module 3 – Big Data Fundamentals", lessons: ["Distributed data processing concepts", "Storage formats and scalable data architecture", "Capstone: design and present a data pipeline"] }
    ]
  },
  {
    id: "devops-fundamentals",
    title: "DevOps Fundamentals",
    image: "assets/course-images/devops-fundamentals.svg",
    category: "DevOps",
    duration: "8 Weeks",
    level: "Beginner to Intermediate",
    tech: ["Git", "GitHub", "Linux", "Docker", "Kubernetes", "CI/CD"],
    shortDesc: "Understand Git, Linux, Docker, Kubernetes, CI/CD and modern deployment workflows.",
    fullDesc: "Understand Git, Linux, Docker, Kubernetes, CI/CD and modern deployment workflows.",
    bannerGradient: "linear-gradient(135deg, rgba(0, 212, 255, 0.4), rgba(124, 92, 255, 0.3))",
    learnOutcomes: ["Collaborate with Git and GitHub workflows.", "Use essential Linux commands and scripting practices.", "Package applications with Docker and understand Kubernetes basics.", "Build an introductory CI/CD deployment pipeline."],
    prerequisites: ["Basic command-line and programming familiarity is helpful but not required."],
    skills: ["Git", "GitHub", "Linux", "Docker", "Kubernetes", "CI/CD"],
    curriculum: [
      { module: "Module 1 – Version Control and Linux", lessons: ["Git fundamentals, branches, and collaboration on GitHub", "Linux files, permissions, processes, and shell commands", "Automating common tasks with scripts"] },
      { module: "Module 2 – Containers and Orchestration", lessons: ["Building and running Docker containers", "Container images, registries, and configuration", "Kubernetes concepts, deployments, and services"] },
      { module: "Module 3 – CI/CD and Deployment", lessons: ["Continuous integration and delivery principles", "Automating tests and deployment workflows", "Deploying and monitoring a sample application"] }
    ]
  },
  {
    id: "agile-development",
    title: "Agile Development",
    image: "assets/course-images/agile-development.svg",
    category: "Agile Development",
    duration: "4 Weeks",
    level: "Beginner",
    tech: ["Agile", "Scrum", "Sprint Planning", "Jira", "Team Collaboration"],
    shortDesc: "Learn Agile principles, Scrum methodology, sprint planning and collaborative software development.",
    fullDesc: "Learn Agile principles, Scrum methodology, sprint planning and collaborative software development.",
    bannerGradient: "linear-gradient(135deg, rgba(124, 92, 255, 0.4), rgba(0, 212, 255, 0.3))",
    learnOutcomes: ["Apply Agile values and principles to software projects.", "Understand Scrum roles, events, and artifacts.", "Plan sprints and track work collaboratively with Jira."],
    prerequisites: ["No prior Agile or project-management experience is required."],
    skills: ["Agile", "Scrum", "Sprint Planning", "Jira", "Team Collaboration"],
    curriculum: [
      { module: "Module 1 – Agile Principles", lessons: ["Agile values, principles, and iterative delivery", "Working agreements and feedback loops", "Choosing an approach for a team project"] },
      { module: "Module 2 – Scrum and Sprint Planning", lessons: ["Scrum roles, events, and artifacts", "Backlogs, estimation, and sprint goals", "Facilitating planning, review, and retrospectives"] },
      { module: "Module 3 – Team Collaboration and Jira", lessons: ["Organizing project work in Jira", "Tracking progress and managing blockers", "Simulating a collaborative sprint"] }
    ]
  },
  {
    id: "placement-prep-mastery",
    title: "Placement Preparation",
    image: "assets/course-images/placement-preparation.svg",
    category: "Placement Preparation",
    duration: "10 Weeks",
    level: "All Levels",
    tech: ["Aptitude", "Coding", "DSA", "Technical Interviews", "HR Interviews", "Resume Preparation"],
    shortDesc: "Prepare for placements through aptitude, coding practice, technical interviews, HR interviews and resume development.",
    fullDesc: "Prepare for placements through aptitude, coding practice, technical interviews, HR interviews and resume development.",
    bannerGradient: "linear-gradient(135deg, rgba(0, 212, 255, 0.4), rgba(124, 92, 255, 0.3))",
    learnOutcomes: ["Strengthen quantitative, logical, and verbal aptitude.", "Practice coding and core data-structure problems.", "Communicate clearly in technical and HR interviews.", "Create a focused resume that presents skills and projects effectively."],
    prerequisites: ["Open to students at all experience levels; activities are tailored to your starting point."],
    skills: ["Aptitude", "Coding", "DSA", "Technical Interviews", "HR Interviews", "Resume Preparation"],
    curriculum: [
      { module: "Module 1 – Aptitude and Coding Practice", lessons: ["Quantitative, logical, and verbal reasoning", "Coding patterns and data-structure practice", "Timed assessments and problem-solving strategies"] },
      { module: "Module 2 – Technical Interviews and Resume", lessons: ["Core technical interview preparation", "Explaining projects and technical decisions", "Writing and tailoring a clear resume"] },
      { module: "Module 3 – HR Interviews and Placement Practice", lessons: ["Behavioral questions and structured responses", "Communication, confidence, and interview etiquette", "Mock interview and personalized preparation plan"] }
    ]
  }
];

// Compatibility array for legacy references
DATA.COURSES = DATA.COURSES_DETAILED.map(function(c) {
  return [c.title, c.image, c.duration, c.level, c.shortDesc];
});

// ── Roadmaps with Detailed Stages & Checklists ──────────────────────────
DATA.ROADMAPS = {
  "AI Engineer": {
    role: "AI & Machine Learning Engineer",
    icon: "🤖",
    level: "Intermediate",
    duration: "10 Months",
    desc: "Complete comprehensive learning path from Python & linear algebra to deep neural networks, transformers, and production MLOps.",
    skills: ["Python", "NumPy", "Pandas", "Scikit-Learn", "PyTorch", "Transformers", "Docker", "FastAPI"],
    stages: [
      {
        title: "Python & Mathematics Foundations",
        timeframe: "Months 1-2",
        desc: "Master Python programming, matrix operations, multivariable calculus, and statistical hypothesis testing.",
        topics: ["Vector calculus & gradients", "Linear algebra matrix transformations", "Probability distributions & Bayes rule", "NumPy & Pandas data manipulation"],
        resources: "ASPIREX Python Course, 3Blue1Brown Linear Algebra"
      },
      {
        title: "Machine Learning & Scikit-Learn",
        timeframe: "Months 3-4",
        desc: "Supervised and unsupervised algorithms, cross-validation, hyperparameter tuning, and real-world evaluation metrics.",
        topics: ["Linear & logistic regression", "Tree-based models (XGBoost, Random Forest)", "Evaluation metrics (ROC-AUC, F1-Score)", "Feature engineering & PCA"],
        resources: "ASPIREX ML Track, Hands-on ML Book"
      },
      {
        title: "Deep Learning & Neural Architectures",
        timeframe: "Months 5-6",
        desc: "Build neural networks from scratch and master PyTorch for computer vision and sequence modeling.",
        topics: ["Multi-layer perceptrons & Backprop", "Convolutional Neural Networks (CNNs)", "Transfer learning with ResNet", "Loss functions & regularization"],
        resources: "PyTorch Official Tutorials, Fast.ai"
      },
      {
        title: "Generative AI & LLMs",
        timeframe: "Months 7-8",
        desc: "Transformers, self-attention, prompt engineering, vector databases, and Retrieval-Augmented Generation (RAG).",
        topics: ["Self-attention & Transformer blocks", "Prompt design & few-shot learning", "Vector databases (Chroma, Pinecone)", "Building RAG applications"],
        resources: "ASPIREX GenAI Course, HuggingFace Course"
      },
      {
        title: "MLOps & Cloud Deployment",
        timeframe: "Month 9",
        desc: "Package models into scalable APIs, containerize with Docker, and monitor models in production.",
        topics: ["FastAPI model serving", "Docker containerization", "CI/CD pipelines for models", "Drift monitoring"],
        resources: "Full Stack Deep Learning"
      },
      {
        title: "Portfolio Projects & Interview Rounds",
        timeframe: "Month 10",
        desc: "Build 2 impressive end-to-end GitHub projects and prepare for machine learning engineering interviews.",
        topics: ["End-to-end live deployed project", "System design for ML systems", "Technical and coding mock interviews"],
        resources: "ASPIREX AI Mock Interview"
      }
    ]
  },
  "Data Analyst": {
    role: "Data Analyst & Business Intelligence",
    icon: "📊",
    level: "Beginner",
    duration: "7 Months",
    desc: "From Excel formulas and SQL queries to Python data analysis, interactive Power BI dashboards, and business problem solving.",
    skills: ["Excel", "SQL", "Python", "Pandas", "Power BI", "Tableau", "Statistics"],
    stages: [
      {
        title: "Advanced Excel & Descriptive Statistics",
        timeframe: "Month 1",
        desc: "Master VLOOKUP, XLOOKUP, Pivot Tables, conditional formulas, and business statistics.",
        topics: ["Pivot tables & summary calculations", "Data cleaning with Power Query", "Mean, median, variance, and standard deviation"],
        resources: "ASPIREX Excel Bootcamp"
      },
      {
        title: "SQL & Relational Databases",
        timeframe: "Months 2-3",
        desc: "Write complex SQL queries, multi-table joins, subqueries, and analytical window functions.",
        topics: ["INNER, LEFT, RIGHT, FULL OUTER joins", "GROUP BY, HAVING, and Aggregations", "Window functions (ROW_NUMBER, RANK, DENSE_RANK)", "Query optimization & indexing"],
        resources: "ASPIREX SQL Practice Track"
      },
      {
        title: "Python for Data Analysis (Pandas & Seaborn)",
        timeframe: "Months 3-4",
        desc: "Perform exploratory data analysis (EDA), clean dirty datasets, and create insightful visualizations.",
        topics: ["Pandas DataFrame indexing & filtering", "Handling missing values and duplicates", "Visual storytelling with Matplotlib & Seaborn"],
        resources: "ASPIREX Python Course"
      },
      {
        title: "Power BI & Tableau Dashboarding",
        timeframe: "Month 5",
        desc: "Build dynamic, executive-ready dashboards with interactive filters, drill-downs, and storytelling.",
        topics: ["Data modeling & star schema", "DAX measures and calculated columns", "Interactive dashboard design"],
        resources: "Microsoft Power BI Guided Learning"
      },
      {
        title: "Real-World Business Case Studies",
        timeframe: "Month 6",
        desc: "Solve end-to-end business problems in e-commerce, healthcare, finance, and marketing.",
        topics: ["Customer lifetime value analysis", "Sales churn & cohort retention", "Presenting data insights to stakeholders"],
        resources: "ASPIREX Case Study Library"
      },
      {
        title: "Portfolio & Placement Preparation",
        timeframe: "Month 7",
        desc: "Create an attractive GitHub/NovyPro portfolio and prepare for SQL and case study interview rounds.",
        topics: ["Portfolio dashboard publication", "Live SQL challenge prep", "Behavioral & problem solving rounds"],
        resources: "ASPIREX Mock Tests"
      }
    ]
  },
  "Java Developer": {
    role: "Enterprise Java & Backend Engineer",
    icon: "☕",
    level: "Beginner to Intermediate",
    duration: "9 Months",
    desc: "Solid foundational Java, collections framework, databases, Spring Boot microservices, system design, and placement prep.",
    skills: ["Java", "OOP", "Collections", "PostgreSQL", "Spring Boot", "REST APIs", "Docker"],
    stages: [
      {
        title: "Core Java & Object-Oriented Programming",
        timeframe: "Months 1-2",
        desc: "Master JVM architecture, encapsulation, inheritance, polymorphism, and exception handling.",
        topics: ["JVM memory model (Heap vs Stack)", "SOLID design principles", "Custom exception handling architecture"],
        resources: "ASPIREX Java Course"
      },
      {
        title: "Collections Framework & DSA",
        timeframe: "Months 3-4",
        desc: "Deep dive into lists, maps, sets, generics, streams, and solving placement coding problems.",
        topics: ["ArrayList, LinkedList, HashMap internals", "Java 8 Streams and Lambdas", "Sorting, searching, and common DSA patterns"],
        resources: "ASPIREX Practice Tracker"
      },
      {
        title: "Databases, JDBC & Hibernate ORM",
        timeframe: "Month 5",
        desc: "Relational database modeling with PostgreSQL, JDBC connectivity, and Hibernate object-relational mapping.",
        topics: ["Relational schemas & normalization", "JDBC connections & PreparedStatements", "Hibernate entity mappings & JPQL"],
        resources: "ASPIREX DBMS Notes"
      },
      {
        title: "Spring Boot, REST APIs & Security",
        timeframe: "Months 6-7",
        desc: "Build secure, scalable RESTful web services with Spring Boot, Spring Security, and JWT tokens.",
        topics: ["Spring Dependency Injection & Annotations", "RESTful resource design & DTOs", "JWT authentication & authorization"],
        resources: "Spring Official Guides"
      },
      {
        title: "System Design & Microservices",
        timeframe: "Month 8",
        desc: "Microservices architecture, API gateways, database sharding, and caching strategies.",
        topics: ["Microservice communication (REST vs Message queues)", "Redis caching & rate limiting", "Load balancing & service discovery"],
        resources: "ASPIREX System Design Course"
      },
      {
        title: "Full Stack Project & Mock Interviews",
        timeframe: "Month 9",
        desc: "Ship a full-scale enterprise project and practice technical Java interview questions.",
        topics: ["E-Commerce / Banking Backend Project", "Spring Boot technical interview questions", "Mock technical rounds"],
        resources: "ASPIREX AI Mock Interview"
      }
    ]
  },
  "Python Backend": {
    role: "Python Backend & API Engineer",
    icon: "🐍",
    level: "Beginner to Intermediate",
    duration: "8 Months",
    desc: "From Python fundamentals and Linux terminal to FastAPI, Django, PostgreSQL, Redis, Docker, and scalable APIs.",
    skills: ["Python", "FastAPI", "Django", "PostgreSQL", "Redis", "Docker", "Git"],
    stages: [
      {
        title: "Python Mastery & Clean Code",
        timeframe: "Months 1-2",
        desc: "Master Python OOP, decorators, context managers, generators, and clean code practices.",
        topics: ["Memory model, mutable vs immutable", "Decorators & custom context managers", "Writing modular Python packages"],
        resources: "ASPIREX Python Course"
      },
      {
        title: "Git, Terminal & Linux Systems",
        timeframe: "Month 3",
        desc: "Essential command-line skills, shell scripting, Git branching strategies, and server navigation.",
        topics: ["Bash commands, pipes & grep", "Git branching, merge, rebase & PRs", "SSH keys and remote server setups"],
        resources: "The Linux Command Line Guide"
      },
      {
        title: "FastAPI / Django REST Framework",
        timeframe: "Months 4-5",
        desc: "Architect modern, asynchronous REST APIs with input validation, authentication, and documentation.",
        topics: ["Async/await with FastAPI & Pydantic", "Django ORM and model migrations", "JWT authentication and CORS policies"],
        resources: "FastAPI Official Documentation"
      },
      {
        title: "Databases, Caching & Message Queues",
        timeframe: "Month 6",
        desc: "Production database modeling, Redis caching, and asynchronous task queues with Celery.",
        topics: ["PostgreSQL indexing & query tuning", "Redis key-value caching & TTL", "Background tasks with Celery and Redis"],
        resources: "PostgreSQL Tutorial"
      },
      {
        title: "Docker, CI/CD & Cloud Deployment",
        timeframe: "Month 7",
        desc: "Containerize Python backends with Docker, write automated GitHub Actions workflows, and deploy to the cloud.",
        topics: ["Dockerfiles, multi-stage builds & docker-compose", "GitHub Actions automated testing", "Cloud deployment (AWS/Render/Railway)"],
        resources: "Docker Official Docs"
      },
      {
        title: "Capstone Scalable Backend & Interviews",
        timeframe: "Month 8",
        desc: "Build a production-grade backend project and crack technical backend interview rounds.",
        topics: ["High-throughput API capstone project", "System design & API security review", "Backend technical interview prep"],
        resources: "ASPIREX Mock Tests"
      }
    ]
  },
  "Placement Ready": {
    role: "Campus Placement Ready Student",
    icon: "🎯",
    level: "All levels",
    duration: "16 Weeks",
    desc: "High-impact, focused curriculum designed specifically to clear online assessments and technical/HR interviews.",
    skills: ["Aptitude", "DSA (Top 150)", "OS", "DBMS", "CN", "Resume", "HR Answers"],
    stages: [
      {
        title: "Quantitative Aptitude & Logical Reasoning",
        timeframe: "Weeks 1-3",
        desc: "Fast-track aptitude formulas, mental calculation shortcuts, and daily timed practice tests.",
        topics: ["Percentages, Profit-Loss, Time-Speed-Distance", "Blood relations, Syllogisms, Seating arrangements", "Timed aptitude practice rounds"],
        resources: "ASPIREX Mock Tests - Aptitude"
      },
      {
        title: "DSA High-Frequency Interview Patterns",
        timeframe: "Weeks 4-10",
        desc: "Solve the top 150 most frequently asked coding problems across arrays, strings, trees, and dynamic programming.",
        topics: ["Two pointers & sliding window", "Binary search and matrix traversals", "Binary trees and graph traversals", "Essential DP patterns"],
        resources: "ASPIREX Practice Tracker"
      },
      {
        title: "CS Fundamentals Revision (OS, DBMS, CN)",
        timeframe: "Weeks 11-13",
        desc: "High-yield revision of Operating Systems, Database Management Systems, and Computer Networks.",
        topics: ["CPU scheduling & deadlocks", "SQL joins, normalization, and ACID", "TCP/IP vs OSI, HTTP vs HTTPS"],
        resources: "ASPIREX Handwritten Notes"
      },
      {
        title: "ATS Resume, LinkedIn & HR Behavioral Prep",
        timeframe: "Week 14",
        desc: "Build an ATS-optimized single-page resume and master the STAR method for behavioral rounds.",
        topics: ["ATS resume review & formatting", "STAR method answers for behavioral rounds", "Professional LinkedIn profile checklist"],
        resources: "ASPIREX Placement Course"
      },
      {
        title: "Timed Mock Assessments & Final Interviews",
        timeframe: "Weeks 15-16",
        desc: "Full-length simulated online tests and live technical/HR mock interviews with scoring.",
        topics: ["Company-specific simulated test rounds", "Live mock interviews with scoring", "Final preparation checklist"],
        resources: "ASPIREX AI Mock Interview"
      }
    ]
  }
};

// ── Notes (Focused Exclusively on Genuine Handwritten Notes) ─────────────
DATA.NOTES = [
  {
    title: "DSA: Arrays, Strings & Hashing Master Notes",
    type: "Handwritten",
    subject: "DSA",
    date: "2026-11-03",
    size: "4.8 MB",
    pages: "24 Pages",
    desc: "Complete handwritten notes covering dynamic arrays, two-pointer templates, hash tables, and sliding window algorithms with illustrated diagrams.",
    fileUrl: "#"
  },
  {
    title: "OS: Process Scheduling & Deadlocks Quick Notes",
    type: "Handwritten",
    subject: "Computer Science Fundamentals",
    date: "2026-10-27",
    size: "3.2 MB",
    pages: "18 Pages",
    desc: "Clear handwritten notes on CPU scheduling algorithms (FCFS, SJF, Round Robin), Banker's algorithm, semaphore synchronization, and virtual memory.",
    fileUrl: "#"
  },
  {
    title: "Java Core & OOP Concepts Handwritten Guide",
    type: "Handwritten",
    subject: "Programming Languages",
    date: "2026-10-18",
    size: "5.1 MB",
    pages: "30 Pages",
    desc: "Comprehensive handwritten summary of Java JVM architecture, inheritance, polymorphism, abstract classes, interfaces, and collections framework.",
    fileUrl: "#"
  },
  {
    title: "DBMS: Normalization & SQL Joins Illustrated Notes",
    type: "Handwritten",
    subject: "Database Management",
    date: "2026-10-20",
    size: "3.9 MB",
    pages: "22 Pages",
    desc: "Step-by-step handwritten explanations of functional dependencies, 1NF to BCNF normalization, relational algebra, and inner/outer SQL joins.",
    fileUrl: "#"
  },
  {
    title: "System Design: Scalability & Caching Handwritten Blueprint",
    type: "Handwritten",
    subject: "Computer Science Fundamentals",
    date: "2026-10-24",
    size: "4.4 MB",
    pages: "26 Pages",
    desc: "Handcrafted architectural diagrams illustrating load balancers, horizontal sharding, Redis caching patterns, and microservices trade-offs.",
    fileUrl: "#"
  },
  {
    title: "Computer Networks: OSI & TCP/IP Protocol Suite",
    type: "Handwritten",
    subject: "Computer Science Fundamentals",
    date: "2026-10-15",
    size: "3.6 MB",
    pages: "20 Pages",
    desc: "Clear visual breakdown of the 7 OSI layers, TCP 3-way handshake, socket connections, IP subnetting, and DNS packet flow.",
    fileUrl: "#"
  }
];

DATA.NOTE_ICONS = { "Handwritten": "✍️" };

// ── Class Recordings ──────────────────────────────────────────────────────
DATA.RECORDINGS = [
  {
    title: "Python Class 12: Object-Oriented Programming Basics",
    course: "Python Programming",
    subject: "Programming Languages",
    topic: "OOP & Classes",
    date: "2026-11-05",
    duration: "1h 24m",
    desc: "Live class covering class declarations, __init__ constructors, instance methods, and practical inheritance examples.",
    link: DATA.CFG.yt
  },
  {
    title: "DSA Class 08: Two Pointers & Sliding Window Mastery",
    course: "Data Structures & Algorithms",
    subject: "DSA",
    topic: "Two Pointers",
    date: "2026-11-03",
    duration: "1h 45m",
    desc: "Systematic pattern walkthrough with live coding of 4 standard LeetCode interview problems.",
    link: DATA.CFG.yt
  },
  {
    title: "SQL Live Workshop: Inner, Left & Self Joins Practice",
    course: "CS Fundamentals",
    subject: "Database Management",
    topic: "SQL Joins",
    date: "2026-11-01",
    duration: "1h 15m",
    desc: "Hands-on query execution solving top 10 interview questions with complex table joins.",
    link: DATA.CFG.yt
  },
  {
    title: "Aptitude Shortcuts: Time, Speed, Work & Percentages",
    course: "Placement Preparation",
    subject: "Placement Preparation",
    topic: "Quantitative Aptitude",
    date: "2026-10-29",
    duration: "1h 30m",
    desc: "Mental math shortcuts, ratio approximations, and speed solving techniques for campus placement tests.",
    link: DATA.CFG.yt
  },
  {
    title: "System Design Intro: Scalability, Caching & Load Balancers",
    course: "System Design",
    subject: "Computer Science Fundamentals",
    topic: "High Level Design",
    date: "2026-10-27",
    duration: "2h 00m",
    desc: "Comprehensive intro to client-server architecture, horizontal scaling, Nginx load balancing, and Redis caching.",
    link: DATA.CFG.yt
  },
  {
    title: "Java Core: Exception Handling & Custom Exceptions",
    course: "Java Full Stack",
    subject: "Programming Languages",
    topic: "Exceptions",
    date: "2026-10-25",
    duration: "1h 18m",
    desc: "Try-catch-finally blocks, throw vs throws, and designing custom business exception hierarchies.",
    link: DATA.CFG.yt
  },
  {
    title: "Computer Networks: TCP vs UDP Protocol Deep Dive",
    course: "CS Fundamentals",
    subject: "Computer Science Fundamentals",
    topic: "Transport Layer",
    date: "2026-10-23",
    duration: "1h 10m",
    desc: "Packet structure, 3-way handshake, sequence numbers, congestion control, and live Wireshark inspection.",
    link: DATA.CFG.yt
  },
  {
    title: "Operating Systems: CPU Process Scheduling Algorithms",
    course: "CS Fundamentals",
    subject: "Computer Science Fundamentals",
    topic: "CPU Scheduling",
    date: "2026-10-20",
    duration: "1h 35m",
    desc: "FCFS, SJF, SRTF, and Round Robin scheduling algorithms with Gantt chart solved problems.",
    link: DATA.CFG.yt
  }
];

// ── Practice Trackers (LeetCode & Core Coding) ─────────────────────────────
DATA.PRACTICE = {
  "Data Structures and Algorithms": [
    ["Two Sum", "two-sum", "Easy", "LeetCode", "Arrays & Hashing"],
    ["Valid Parentheses", "valid-parentheses", "Easy", "LeetCode", "Stacks"],
    ["Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock", "Easy", "LeetCode", "Sliding Window"],
    ["Contains Duplicate", "contains-duplicate", "Easy", "LeetCode", "Arrays"],
    ["Binary Search", "binary-search", "Easy", "LeetCode", "Binary Search"],
    ["Reverse Linked List", "reverse-linked-list", "Easy", "LeetCode", "Linked Lists"],
    ["Linked List Cycle", "linked-list-cycle", "Easy", "LeetCode", "Linked Lists"],
    ["Merge Two Sorted Lists", "merge-two-sorted-lists", "Easy", "LeetCode", "Linked Lists"],
    ["Climbing Stairs", "climbing-stairs", "Easy", "LeetCode", "Dynamic Programming"],
    ["Maximum Subarray", "maximum-subarray", "Medium", "LeetCode", "Kadane's Algorithm"],
    ["Product of Array Except Self", "product-of-array-except-self", "Medium", "LeetCode", "Arrays"],
    ["Group Anagrams", "group-anagrams", "Medium", "LeetCode", "Hashing"],
    ["Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "Medium", "LeetCode", "Sliding Window"],
    ["3Sum", "3sum", "Medium", "LeetCode", "Two Pointers"],
    ["Container With Most Water", "container-with-most-water", "Medium", "LeetCode", "Two Pointers"],
    ["Number of Islands", "number-of-islands", "Medium", "LeetCode", "Graphs"],
    ["Coin Change", "coin-change", "Medium", "LeetCode", "Dynamic Programming"],
    ["Merge Intervals", "merge-intervals", "Medium", "LeetCode", "Intervals"],
    ["Top K Frequent Elements", "top-k-frequent-elements", "Medium", "LeetCode", "Heaps"],
    ["LRU Cache", "lru-cache", "Medium", "LeetCode", "Design"]
  ],
  "Python Practice": [
    ["Palindrome Number", "palindrome-number", "Easy", "LeetCode", "Math"],
    ["Fizz Buzz", "fizz-buzz", "Easy", "LeetCode", "Basics"],
    ["Valid Palindrome", "valid-palindrome", "Easy", "LeetCode", "Strings"],
    ["Valid Anagram", "valid-anagram", "Easy", "LeetCode", "Hashing"],
    ["Missing Number", "missing-number", "Easy", "LeetCode", "Bit Manipulation"],
    ["Majority Element", "majority-element", "Easy", "LeetCode", "Arrays"],
    ["Single Number", "single-number", "Easy", "LeetCode", "Bit Manipulation"],
    ["Move Zeroes", "move-zeroes", "Easy", "LeetCode", "Two Pointers"],
    ["Reverse String", "reverse-string", "Easy", "LeetCode", "Two Pointers"],
    ["Roman to Integer", "roman-to-integer", "Easy", "LeetCode", "Math"],
    ["Longest Common Prefix", "longest-common-prefix", "Easy", "LeetCode", "Strings"]
  ],
  "SQL Practice": [
    ["Combine Two Tables", "combine-two-tables", "Easy", "LeetCode", "Joins"],
    ["Second Highest Salary", "second-highest-salary", "Medium", "LeetCode", "Subqueries"],
    ["Employees Earning More Than Their Managers", "employees-earning-more-than-their-managers", "Easy", "LeetCode", "Self Joins"],
    ["Duplicate Emails", "duplicate-emails", "Easy", "LeetCode", "Aggregation"],
    ["Customers Who Never Order", "customers-who-never-order", "Easy", "LeetCode", "Subqueries"],
    ["Delete Duplicate Emails", "delete-duplicate-emails", "Easy", "LeetCode", "DML"],
    ["Rising Temperature", "rising-temperature", "Easy", "LeetCode", "Date Functions"],
    ["Rank Scores", "rank-scores", "Medium", "LeetCode", "Window Functions"],
    ["Department Highest Salary", "department-highest-salary", "Medium", "LeetCode", "Window Functions"]
  ]
};

// ── Mock Tests (Interactive Placement Exam Catalog) ───────────────────────
DATA.MOCK_TESTS = {
  "Aptitude": {
    title: "Quantitative Aptitude Placement Test",
    category: "Aptitude",
    durationMinutes: 15,
    difficulty: "Medium",
    desc: "Speed, time, work, percentage, and probability questions reflecting standard company online assessments.",
    questions: [
      {
        q: "A train 120 meters long passes an electric pole in 6 seconds. What is the speed of the train in km/h?",
        options: ["60 km/h", "72 km/h", "80 km/h", "90 km/h"],
        answer: 1,
        explanation: "Speed = Distance / Time = 120m / 6s = 20 m/s. Converting to km/h: 20 * (18 / 5) = 72 km/h."
      },
      {
        q: "What is 15% of 240 plus 25% of 160?",
        options: ["66", "72", "76", "80"],
        answer: 2,
        explanation: "15% of 240 = 36. 25% of 160 = 40. 36 + 40 = 76."
      },
      {
        q: "5 workers can finish a construction task in 12 days. How many days will 10 workers take to complete the same task?",
        options: ["24 days", "6 days", "8 days", "10 days"],
        answer: 1,
        explanation: "Total Work = 5 * 12 = 60 man-days. With 10 workers: 60 / 10 = 6 days."
      },
      {
        q: "If pipe A fills a tank in 10 hours and pipe B fills it in 15 hours, how long do they take when working together?",
        options: ["5 hours", "6 hours", "7.5 hours", "8 hours"],
        answer: 1,
        explanation: "Combined rate = 1/10 + 1/15 = (3 + 2)/30 = 5/30 = 1/6. Time = 6 hours."
      },
      {
        q: "A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself?",
        options: ["10 years", "12 years", "15 years", "20 years"],
        answer: 2,
        explanation: "Doubling means Interest = Principal P in 5 years (rate = 20%). For 4 times, Interest = 3P. Time = 3 * 5 = 15 years."
      }
    ]
  },
  "Logical Reasoning": {
    title: "Logical Reasoning Assessment",
    category: "Logical Reasoning",
    durationMinutes: 15,
    difficulty: "Medium",
    desc: "Analytical patterns, series completion, blood relations, and deductive logic tests.",
    questions: [
      {
        q: "Find the missing term in the sequence: 2, 6, 12, 20, 30, ?",
        options: ["36", "40", "42", "48"],
        answer: 2,
        explanation: "Differences are +4, +6, +8, +10. Next difference is +12. 30 + 12 = 42 (or n^2 + n)."
      },
      {
        q: "Book is to Reading as Fork is to:",
        options: ["Drawing", "Eating", "Writing", "Stirring"],
        answer: 1,
        explanation: "A book is an instrument used for reading; a fork is an instrument used for eating."
      },
      {
        q: "Pointing to a photograph, Rohit says: 'She is the daughter of my grandfather's only son.' How is Rohit related to the girl?",
        options: ["Father", "Brother", "Cousin", "Uncle"],
        answer: 1,
        explanation: "Grandfather's only son is Rohit's father. The daughter of Rohit's father is Rohit's sister, making Rohit her brother."
      },
      {
        q: "In a certain code, COMPUTER is written as RFUVQNPC. How is MEDICINE written in that code?",
        options: ["EOJDEJFM", "EOJDJEFM", "MFEDJJOE", "MFEJDJOE"],
        answer: 1,
        explanation: "The first and last letters are swapped and other letters are shifted forward by 1 in reverse order."
      }
    ]
  },
  "Computer Networks": {
    title: "Computer Networks Fundamentals",
    category: "Computer Networks",
    durationMinutes: 12,
    difficulty: "Medium",
    desc: "OSI architecture, TCP/IP, IP addressing, DNS, and HTTP/HTTPS protocol mechanics.",
    questions: [
      {
        q: "At which layer of the OSI model does the Internet Protocol (IP) operate?",
        options: ["Transport Layer", "Network Layer", "Data Link Layer", "Application Layer"],
        answer: 1,
        explanation: "The Internet Protocol (IP) is the core protocol operating at Layer 3 (Network Layer)."
      },
      {
        q: "Which protocol is connectionless and does not guarantee packet delivery?",
        options: ["TCP", "UDP", "HTTP", "FTP"],
        answer: 1,
        explanation: "User Datagram Protocol (UDP) is connectionless and provides best-effort datagram delivery."
      },
      {
        q: "What is the default port number used by secure HTTPS connections?",
        options: ["80", "21", "443", "8080"],
        answer: 2,
        explanation: "HTTPS default port is 443; unencrypted HTTP operates on port 80."
      },
      {
        q: "Which protocol resolves a known IP address to a physical MAC address on a local area network?",
        options: ["DNS", "DHCP", "ARP", "RARP"],
        answer: 2,
        explanation: "Address Resolution Protocol (ARP) translates an IPv4 address into a physical MAC hardware address."
      }
    ]
  },
  "Operating Systems": {
    title: "Operating Systems Core Concepts",
    category: "Operating Systems",
    durationMinutes: 12,
    difficulty: "Medium",
    desc: "Processes, threads, CPU scheduling algorithms, virtual memory, and deadlocks.",
    questions: [
      {
        q: "Which CPU scheduling algorithm can lead to process starvation if short jobs arrive continuously?",
        options: ["Round Robin", "First-Come First-Served (FCFS)", "Shortest Job First (SJF / Priority)", "None"],
        answer: 2,
        explanation: "In Shortest Job First or static Priority scheduling, longer processes can starve if shorter/higher priority jobs keep arriving."
      },
      {
        q: "How many Coffman conditions must hold simultaneously for a system deadlock to occur?",
        options: ["2", "3", "4", "5"],
        answer: 2,
        explanation: "All 4 conditions (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) must hold simultaneously."
      },
      {
        q: "What is the phenomenon where the CPU spends more time swapping pages in/out of memory than executing processes?",
        options: ["Paging", "Thrashing", "Fragmentation", "Segmentation"],
        answer: 1,
        explanation: "Thrashing occurs when memory is overcommitted and the page fault rate is so high that the CPU is choked with I/O swapping."
      },
      {
        q: "Which mechanism is used in modern operating systems to prevent race conditions among concurrent threads?",
        options: ["Mutex / Semaphore", "Virtual Memory", "Paging", "Dynamic Linking"],
        answer: 0,
        explanation: "Mutual exclusion locks (Mutexes) and Semaphores are synchronization primitives that protect critical sections."
      }
    ]
  },
  "DBMS": {
    title: "Database Management Systems (DBMS)",
    category: "DBMS",
    durationMinutes: 12,
    difficulty: "Medium",
    desc: "Relational schemas, 1NF to BCNF normalization, ACID properties, and transaction locks.",
    questions: [
      {
        q: "Which Normal Form eliminates partial functional dependency on a composite primary key?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        answer: 1,
        explanation: "Second Normal Form (2NF) requires 1NF plus the elimination of all partial dependencies."
      },
      {
        q: "In database ACID transaction properties, what does the letter 'I' represent?",
        options: ["Integrity", "Isolation", "Indexing", "Identity"],
        answer: 1,
        explanation: "ACID stands for Atomicity, Consistency, Isolation, and Durability."
      },
      {
        q: "Which key uniquely identifies each record in a relational database table?",
        options: ["Foreign Key", "Primary Key", "Composite Index", "Secondary Key"],
        answer: 1,
        explanation: "A Primary Key uniquely identifies every row and cannot contain NULL values."
      },
      {
        q: "Which SQL command cancels all changes made in the current uncommitted transaction?",
        options: ["COMMIT", "ROLLBACK", "REVOKE", "TRUNCATE"],
        answer: 1,
        explanation: "ROLLBACK reverts all uncommitted modifications back to the last savepoint or start of transaction."
      }
    ]
  },
  "SQL": {
    title: "SQL Query Fundamentals",
    category: "SQL",
    durationMinutes: 12,
    difficulty: "Medium",
    desc: "SELECT clauses, filtering, aggregations, JOIN semantics, and window functions.",
    questions: [
      {
        q: "Which SQL clause is used to filter rows after an aggregation with GROUP BY has been performed?",
        options: ["WHERE", "HAVING", "ORDER BY", "FILTER BY"],
        answer: 1,
        explanation: "WHERE filters rows before aggregation; HAVING filters aggregated groups."
      },
      {
        q: "Which type of JOIN returns all records from the left table, plus matched records from the right table?",
        options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "FULL JOIN"],
        answer: 1,
        explanation: "LEFT (OUTER) JOIN returns all rows from the left table and matched or NULL rows from the right table."
      },
      {
        q: "Which SQL keyword eliminates duplicate rows from query results?",
        options: ["UNIQUE", "DISTINCT", "DIFFERENT", "REMOVE"],
        answer: 1,
        explanation: "SELECT DISTINCT removes duplicate rows from the final result set."
      },
      {
        q: "What is the difference between TRUNCATE and DROP in SQL?",
        options: [
          "TRUNCATE removes all rows keeping the table structure; DROP removes the entire table structure and data",
          "DROP only deletes rows; TRUNCATE deletes table schema",
          "There is no difference",
          "TRUNCATE is reversible with ROLLBACK in all systems, DROP is not"
        ],
        answer: 0,
        explanation: "TRUNCATE empties the rows of a table while preserving columns and schema; DROP deletes the table object entirely from the database."
      }
    ]
  },
  "Computer Science Fundamentals": {
    title: "Computer Science Comprehensive Fundamentals",
    category: "Computer Science Fundamentals",
    durationMinutes: 15,
    difficulty: "Medium",
    desc: "Algorithmic time complexity, data structure properties, OOP encapsulation, and recursion.",
    questions: [
      {
        q: "What is the average time complexity of searching in a sorted array using Binary Search?",
        options: ["O(N)", "O(log N)", "O(N log N)", "O(1)"],
        answer: 1,
        explanation: "Binary search repeatedly halves the search space, yielding O(log N) runtime."
      },
      {
        q: "Which data structure operates on a Last-In First-Out (LIFO) access pattern?",
        options: ["Queue", "Stack", "Binary Tree", "Priority Queue"],
        answer: 1,
        explanation: "Stacks follow LIFO (Last-In, First-Out)."
      },
      {
        q: "Which core Object-Oriented Programming (OOP) concept focuses on bundling data and methods while restricting direct access?",
        options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
        answer: 1,
        explanation: "Encapsulation hides internal state and requires all interaction to be performed through public methods."
      },
      {
        q: "What is the worst-case time complexity of QuickSort when a poorly chosen pivot is used on an already sorted array?",
        options: ["O(N log N)", "O(N^2)", "O(N)", "O(2^N)"],
        answer: 1,
        explanation: "If the pivot repeatedly partitions the array into size 0 and N-1, QuickSort degrades to O(N^2)."
      }
    ]
  }
};
DATA.MOCKTESTS = DATA.MOCK_TESTS;

// ── AI Mock Interviews (7 Core Placement Tracks) ────────────────────────
DATA.INTERVIEWS = {
  "Technical Interview": {
    role: "Full Stack & Software Engineering",
    rolePresets: ["Full Stack Software Engineer", "Backend Engineer", "Frontend Engineer", "AI & ML Engineer"],
    category: "Technical Interview",
    icon: "💻",
    interviewer: "Alex Rivera",
    title: "Senior Staff Engineer & Tech Lead",
    avatar: "👨‍💻",
    intro: "Welcome! I'll assess your system architecture, API design, database tradeoffs, and debugging intuition. Think out loud and mention edge cases.",
    recCourse: "Technical Interview Masterclass",
    recRoadmap: "Java Developer",
    recNote: "System Design: Scalability & Caching Handwritten Blueprint",
    recPractice: "Data Structures and Algorithms",
    questions: [
      {
        q: "How does a web browser render a webpage after you press Enter on a URL? Walk me through DNS lookup, TCP/TLS handshake, DOM/CSSOM parsing, and the render tree.",
        category: "Web Architecture & Performance",
        difficulty: "Medium",
        hint: "Structure your explanation chronologically: Network resolution -> Handshake & HTTP Request -> Parsing HTML & CSS -> Layout -> Paint/Composite.",
        keywords: ["dns", "tcp", "tls", "handshake", "dom", "cssom", "render tree", "layout", "paint", "reflow"],
        modelAnswer: "1) Browser checks DNS cache or queries DNS servers to resolve IP. 2) Establishes TCP connection via 3-way handshake + TLS negotiation for HTTPS. 3) Sends HTTP GET request; receives HTML response bytes. 4) Tokenizes and parses HTML into DOM tree, parses CSS into CSSOM tree. 5) Combines both into Render Tree (excluding hidden elements). 6) Computes geometry and layout (reflow). 7) Paints pixels to screen layers and composites them on GPU.",
        recCourse: "Technical Interview Masterclass",
        recRoadmap: "Java Developer",
        recNote: "Computer Networks: OSI & TCP/IP Protocol Suite",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "What is the difference between SQL and NoSQL databases? In what real-world scenarios would you choose MongoDB or DynamoDB over PostgreSQL?",
        category: "Databases & Architecture",
        difficulty: "Medium",
        hint: "Contrast relational schemas, ACID transactions, and vertical scaling with document-based structures, flexible schemas, and horizontal sharding.",
        keywords: ["sql", "nosql", "acid", "schema", "relational", "sharding", "horizontal", "vertical", "indexing"],
        modelAnswer: "SQL databases (PostgreSQL/MySQL) have structured schemas, table joins, and strict ACID guarantees, making them ideal for financial ledgers, inventory, and relational queries. NoSQL databases (MongoDB/DynamoDB) store flexible document or key-value data with native horizontal partitioning, making them optimal for unstructured data, high-velocity clickstreams, and global horizontal scale.",
        recCourse: "Java Full Stack & Backend",
        recRoadmap: "Java Developer",
        recNote: "DBMS: Normalization & SQL Joins Illustrated Notes",
        recPractice: "SQL Practice"
      },
      {
        q: "Explain how asynchronous programming and the Event Loop work in Node.js or JavaScript. How does microtask queue priority differ from macrotasks?",
        category: "Asynchronous Programming",
        difficulty: "Medium",
        hint: "Detail the call stack, Node Libuv/browser Web APIs, task queue (setTimeout), and microtask queue (Promise, process.nextTick).",
        keywords: ["event loop", "call stack", "microtask", "macrotask", "promise", "settimeout", "non-blocking", "libuv"],
        modelAnswer: "JavaScript executes on a single main thread. Asynchronous operations are delegated to background worker threads (Libuv/browser). Once completed, callbacks wait in queues. The Event Loop continuously checks if the Call Stack is empty; if empty, it first exhausts all Microtasks (Promises, process.nextTick) before picking the oldest Macrotask (setTimeout, setInterval, I/O).",
        recCourse: "Technical Interview Masterclass",
        recRoadmap: "Python Backend",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Python Practice"
      },
      {
        q: "How do you securely handle user authentication in modern Single-Page Applications (SPAs)? Compare HttpOnly Cookies vs LocalStorage for JWT tokens.",
        category: "Security & Auth",
        difficulty: "Hard",
        hint: "Discuss XSS vs CSRF vulnerabilities, token expiration, refresh tokens, and SameSite cookie attributes.",
        keywords: ["jwt", "httponly", "cookie", "localstorage", "xss", "csrf", "refresh token", "samesite"],
        modelAnswer: "Storing JWTs in LocalStorage leaves them vulnerable to XSS scripts. Storing short-lived access tokens in memory and refresh tokens in HttpOnly, Secure, SameSite cookies mitigates XSS token theft and CSRF attacks.",
        recCourse: "Java Full Stack & Backend",
        recRoadmap: "Java Developer",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  },

  "HR Interview": {
    role: "HR & Behavioral Fit Assessment",
    rolePresets: ["Software Engineer Fresher", "Graduate Trainee", "Product Engineering Intern", "Associate Developer"],
    category: "HR Interview",
    icon: "🗣️",
    interviewer: "Sarah Jenkins",
    title: "Head of Global University Recruiting",
    avatar: "👩‍💼",
    intro: "Hi there! In this behavioral round I'm looking for clarity, ownership, teamwork, and self-awareness. Use the STAR method (Situation, Task, Action, Result) whenever possible.",
    recCourse: "HR & Behavioral Questions Mastery",
    recRoadmap: "Placement Ready",
    recNote: "DSA: Arrays, Strings & Hashing Master Notes",
    recPractice: "Data Structures and Algorithms",
    questions: [
      {
        q: "Tell me about yourself, your core technical interests, and why you are excited to pursue a career in technology.",
        category: "Personal Introduction",
        difficulty: "Easy",
        hint: "Structure using the Present-Past-Future model: What you are currently studying/building -> key milestones -> future career vision.",
        keywords: ["passion", "experience", "projects", "learning", "college", "growth", "goals", "teamwork"],
        modelAnswer: "I am currently completing my degree in Computer Science with a focus on scalable software systems. Over the past two years, I built full-stack applications and solved 200+ algorithm challenges. I enjoy dissecting complex systems into clear modular code and I am eager to contribute to high-impact production engineering teams.",
        recCourse: "HR & Behavioral Questions Mastery",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Describe a situation where you had a disagreement with a team member during a project. How did you resolve it, and what was the outcome?",
        category: "Conflict Resolution & Teamwork",
        difficulty: "Medium",
        hint: "Use the STAR method (Situation, Task, Action, Result). Focus on empathy, objective facts, data-driven decisions, and the shared project goal.",
        keywords: ["conflict", "disagreement", "communication", "listening", "compromise", "data", "resolution", "outcome"],
        modelAnswer: "In our capstone project, my teammate and I disagreed on whether to use SQL or MongoDB. Instead of debating subjectively, I benchmarked our access patterns and prepared a brief pros-and-cons document. We discussed our relational constraints together and agreed on PostgreSQL with a JSONB column. The project finished ahead of schedule and our collaboration strengthened.",
        recCourse: "HR & Behavioral Questions Mastery",
        recRoadmap: "Placement Ready",
        recNote: "DBMS: Normalization & SQL Joins Illustrated Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Tell me about a time you failed or faced a major setback in code or college. What did you learn and how did you bounce back?",
        category: "Resilience & Growth Mindset",
        difficulty: "Medium",
        hint: "Pick an authentic technical or project failure, show personal accountability, and emphasize the concrete constructive habits you adopted.",
        keywords: ["failure", "mistake", "learning", "accountability", "growth", "resilience", "improvement"],
        modelAnswer: "During an early hackathon, our database collapsed due to unindexed queries under peak simulated traffic. Instead of placing blame, I took ownership of our backend load testing. I spent the following week studying database execution plans and query indexing. Since then, I run load benchmarks before deploying any backend release.",
        recCourse: "HR & Behavioral Questions Mastery",
        recRoadmap: "Placement Ready",
        recNote: "OS: Process Scheduling & Deadlocks Quick Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Where do you see yourself professionally in 3 years, and how do you plan to bridge the gap from campus to production engineer?",
        category: "Career Vision & Ambition",
        difficulty: "Easy",
        hint: "Balance technical depth, reliability, and team mentorship with realistic near-term milestones.",
        keywords: ["growth", "learning", "mentorship", "system design", "impact", "ownership"],
        modelAnswer: "In 3 years, I aim to grow into a dependable backend or full-stack engineer owning end-to-end features, writing clean well-tested code, and mentoring incoming interns while deepening my distributed systems knowledge.",
        recCourse: "Campus Placement Preparation",
        recRoadmap: "Placement Ready",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  },

  "Coding Interview": {
    role: "Live Problem Solving & Coding",
    rolePresets: ["SDE-1 (DSA & Problem Solving)", "Competitive Programming Round", "Backend Coding Screen"],
    category: "Coding Interview",
    icon: "⚡",
    interviewer: "David Chen",
    title: "Principal Software Engineer & Competitive Programmer",
    avatar: "👨‍💻",
    isCoding: true,
    intro: "Welcome to the live coding sandbox. Write clean, modular code in your chosen language and explain your time/space complexity and edge cases in the response box.",
    recCourse: "Data Structures & Algorithms",
    recRoadmap: "Placement Ready",
    recNote: "DSA: Arrays, Strings & Hashing Master Notes",
    recPractice: "Data Structures and Algorithms",
    starterTemplates: {
      JavaScript: "// Write your solution in JavaScript\nfunction solve(input) {\n  // TODO: implement optimal approach\n  return null;\n}\n\n// Optional quick check:\nconsole.log('Ready to test');\n",
      Python: "# Write your solution in Python\ndef solve(nums, target=None):\n    # TODO: implement optimal approach\n    pass\n",
      Java: "// Write your solution in Java\nimport java.util.*;\n\nclass Solution {\n    public int[] solve(int[] nums, int target) {\n        // TODO: implement optimal approach\n        return new int[]{};\n    }\n}\n",
      "C++": "// Write your solution in C++\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> solve(vector<int>& nums, int target) {\n        // TODO: implement optimal approach\n        return {};\n    }\n};\n"
    },
    starterCode: "// Write your solution in JavaScript\nfunction solve(nums, target) {\n  // TODO: implement optimal approach\n  return [];\n}\n",
    questions: [
      {
        q: "Given an array of integers nums and an integer target, write an algorithm that returns indices of the two numbers such that they add up to target in O(N) time.",
        category: "Arrays & Hash Maps",
        difficulty: "Easy",
        hint: "Use a hash map to store previously seen numbers and their indices. For each number x, check if (target - x) is in the map.",
        keywords: ["hash map", "time complexity", "o(n)", "space complexity", "complement", "lookup", "indices"],
        modelAnswer: "Using a single-pass hash map, we compute complement = target - nums[i]. If complement is in our map, we immediately return [map.get(complement), i]. Otherwise, we store nums[i] -> i in the map. This achieves O(N) time complexity and O(N) auxiliary space.",
        starterCode: "function twoSum(nums, target) {\n  // Return [i, j] in O(N) time\n  \n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));",
        recCourse: "Data Structures & Algorithms",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "How would you detect a cycle in a singly linked list with O(1) extra space? Implement Floyd's Tortoise and Hare algorithm and explain why it works.",
        category: "Linked Lists & Pointers",
        difficulty: "Medium",
        hint: "Use two pointers moving at different speeds: slow moves 1 step at a time, fast moves 2 steps at a time.",
        keywords: ["floyd", "tortoise and hare", "slow", "fast", "cycle", "linked list", "o(1) space"],
        modelAnswer: "Initialize two pointers: slow and fast at head. In each iteration, advance slow by 1 step and fast by 2 steps. If fast or fast.next reaches null, there is no cycle. If fast and slow pointers meet, a cycle exists. This operates in O(N) time and O(1) space.",
        starterCode: "function hasCycle(head) {\n  // slow & fast pointers\n  \n}",
        recCourse: "Data Structures & Algorithms",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid (properly opened and closed in order) using a Stack.",
        category: "Stacks & Parsers",
        difficulty: "Easy",
        hint: "Iterate through characters. Push opening brackets onto a stack. When a closing bracket is seen, pop from stack and check match.",
        keywords: ["stack", "lifo", "parentheses", "matching", "push", "pop", "empty stack"],
        modelAnswer: "Iterate through the string. Push open brackets '(', '{', '[' onto a stack. When encountering a closing bracket, check if the stack is non-empty and whether the popped element is the corresponding opening bracket. If not, return false. After iteration, return true if stack is empty.",
        starterCode: "function isValid(s) {\n  // Use a stack\n  \n}\n\nconsole.log(isValid('()[]{}'));",
        recCourse: "Data Structures & Algorithms",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  },

  "Core CS Interview": {
    role: "OS, DBMS, Computer Networks & OOP",
    rolePresets: ["Core CS Fundamentals", "Systems & Backend Engineer", "Database & Networking Engineer"],
    category: "Core CS Interview",
    icon: "⚙️",
    interviewer: "Dr. Vikram Raman",
    title: "Systems Architect & Computer Science Professor",
    avatar: "👨‍🏫",
    intro: "Let's test your first-principles understanding of Operating Systems, DBMS, Computer Networks, and OOP. Precision in terminology and real-world examples matters here.",
    recCourse: "CS Fundamentals: OS, DBMS & CN",
    recRoadmap: "Placement Ready",
    recNote: "OS: Process Scheduling & Deadlocks Quick Notes",
    recPractice: "SQL Practice",
    questions: [
      {
        q: "What is the fundamental difference between a Process and a Thread? How do context switching overheads compare?",
        category: "Operating Systems",
        difficulty: "Medium",
        hint: "Contrast address space isolation, memory protection, page tables, cache invalidation, and inter-thread communication.",
        keywords: ["process", "thread", "address space", "virtual memory", "context switch", "overhead", "pcb", "tcb", "cache"],
        modelAnswer: "A process is an executing program instance with its own private virtual address space, file descriptors, and PCB. A thread is a lightweight execution unit within a process sharing the same address space and heap. Context switching between processes requires reloading page table base registers and flushing TLB/caches, making it significantly heavier than thread context switching.",
        recCourse: "CS Fundamentals: OS, DBMS & CN",
        recRoadmap: "Placement Ready",
        recNote: "OS: Process Scheduling & Deadlocks Quick Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Explain the 4 ACID properties in database management systems and how Write-Ahead Logging (WAL) ensures Durability.",
        category: "Database Management",
        difficulty: "Medium",
        hint: "Break down Atomicity (all or nothing), Consistency (valid state), Isolation (concurrency control), and Durability (persistence after crash).",
        keywords: ["acid", "atomicity", "consistency", "isolation", "durability", "wal", "write-ahead logging", "crash recovery"],
        modelAnswer: "Atomicity ensures all operations in a transaction succeed or all rollback. Consistency guarantees database transitions between valid states preserving constraints. Isolation ensures concurrent transactions execute without interference (via locks/MVCC). Durability guarantees committed changes persist even through power outages, achieved by Write-Ahead Logging where log records are flushed to non-volatile disk before modifying data pages.",
        recCourse: "CS Fundamentals: OS, DBMS & CN",
        recRoadmap: "Data Analyst",
        recNote: "DBMS: Normalization & SQL Joins Illustrated Notes",
        recPractice: "SQL Practice"
      },
      {
        q: "What happens during the TCP 3-way handshake, and why is a 2-way handshake insufficient for reliable connections?",
        category: "Computer Networks",
        difficulty: "Medium",
        hint: "Detail SYN -> SYN-ACK -> ACK packet exchanges, sequence number synchronization, and handling delayed duplicated packets.",
        keywords: ["tcp", "syn", "syn-ack", "ack", "3-way handshake", "sequence number", "reliable", "duplicate"],
        modelAnswer: "Client sends SYN with an Initial Sequence Number (ISN_c). Server responds with SYN-ACK containing its own ISN_s and acknowledging client ISN_c + 1. Client completes handshake with ACK for ISN_s + 1. A 2-way handshake fails because old duplicate SYN packets could falsely open half-open connections on the server without client confirmation.",
        recCourse: "CS Fundamentals: OS, DBMS & CN",
        recRoadmap: "Placement Ready",
        recNote: "Computer Networks: OSI & TCP/IP Protocol Suite",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "What are the four Coffman conditions for a Deadlock? Contrast Deadlock Avoidance (Banker's Algorithm) with Deadlock Prevention.",
        category: "Concurrency & Deadlocks",
        difficulty: "Hard",
        hint: "Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait; breaking one condition vs checking safe resource states.",
        keywords: ["mutual exclusion", "hold and wait", "no preemption", "circular wait", "banker", "safe state"],
        modelAnswer: "Deadlock occurs when Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait hold simultaneously. Prevention breaks at least one Coffman condition structurally (e.g., global lock ordering breaks Circular Wait). Avoidance dynamically inspects allocation requests via Banker's Algorithm to allow only Safe States.",
        recCourse: "CS Fundamentals: OS, DBMS & CN",
        recRoadmap: "Placement Ready",
        recNote: "OS: Process Scheduling & Deadlocks Quick Notes",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  },

  "Resume-Based Interview": {
    role: "Tailored Resume & Project Deep Dive",
    rolePresets: ["Full Stack Developer", "Backend Engineer", "AI / Data Science Intern", "Software Engineer"],
    category: "Resume-Based Interview",
    icon: "📄",
    interviewer: "Maya Sen",
    title: "Lead Talent Partner & Engineering Director",
    avatar: "👩‍💻",
    isResumeBased: true,
    intro: "I've reviewed your uploaded resume. Expect deep-dive questions on your real projects, architectural choices, trade-offs, and claimed skills.",
    recCourse: "Campus Placement Preparation",
    recRoadmap: "Placement Ready",
    recNote: "System Design: Scalability & Caching Handwritten Blueprint",
    recPractice: "Data Structures and Algorithms",
    questions: [
      {
        q: "Walk me through the most technically challenging project on your resume. What architecture did you choose, what bottlenecks did you encounter, and how did you resolve them?",
        category: "Project Architecture & Bottlenecks",
        difficulty: "Medium",
        hint: "Describe project context, technical stack choices, a specific technical challenge (concurrency, data volume, API latency), and your measured resolution.",
        keywords: ["architecture", "project", "bottleneck", "optimization", "database", "latency", "trade-offs", "tech stack"],
        modelAnswer: "In my project, I built a high-throughput notifications service. When load testing at 5,000 concurrent requests, our relational database experienced connection starvation. I introduced Redis to cache active user sessions and implemented an asynchronous message queue with RabbitMQ to throttle database writes, reducing response latency by 68%.",
        recCourse: "System Design & Distributed Systems",
        recRoadmap: "Java Developer",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "Looking at your skills, how do you manage state and security in your web or backend applications? How do you prevent SQL injection and XSS?",
        category: "Web Security & Best Practices",
        difficulty: "Medium",
        hint: "Discuss prepared statements/parameterized queries, input sanitization, JWT tokens stored in HttpOnly cookies, and Content Security Policies.",
        keywords: ["sql injection", "parameterized", "xss", "sanitization", "jwt", "httponly", "csrf", "security"],
        modelAnswer: "To prevent SQL injection, I always use parameterized queries or ORM query builders that separate data from executable SQL commands. To mitigate XSS, I sanitize and escape all user inputs and render with safe frameworks that auto-encode output, along with setting Content Security Policy (CSP) headers and HttpOnly, Secure flags on cookies.",
        recCourse: "Java Full Stack & Backend",
        recRoadmap: "Java Developer",
        recNote: "DBMS: Normalization & SQL Joins Illustrated Notes",
        recPractice: "SQL Practice"
      }
    ]
  },

  "Company-Based Practice Interview": {
    role: "Company-Targeted Placement Round",
    rolePresets: ["SDE-1 Candidate", "Systems Engineer", "Associate Software Engineer"],
    companies: ["Amazon", "Google", "Microsoft", "TCS / Infosys / Wipro", "Accenture / Cognizant", "High-Growth Startup"],
    category: "Company-Based Practice Interview",
    icon: "🏢",
    interviewer: "Rohan Mehta",
    title: "Ex-Amazon Senior SDE & Hiring Committee Member",
    avatar: "👨‍💼",
    intro: "Today's simulation mirrors real campus and off-campus company hiring bars — balancing coding depth, CS fundamentals, and company culture principles.",
    recCourse: "Campus Placement Preparation",
    recRoadmap: "Placement Ready",
    recNote: "Java Core & OOP Concepts Handwritten Guide",
    recPractice: "Data Structures and Algorithms",
    questions: [
      {
        q: "Amazon Leadership Principle: Customer Obsession. Tell me about a time when you had to advocate for a user or student experience over a shortcut or easier technical choice.",
        category: "Company Values & Leadership",
        difficulty: "Medium",
        hint: "Use the STAR format. Highlight customer empathy, proactive metric tracking, and long-term value over quick temporary fixes.",
        keywords: ["customer", "user", "experience", "quality", "feedback", "trade-off", "star method", "advocacy"],
        modelAnswer: "While building a college resource portal, the team proposed uploading raw uncompressed student PDFs to save development time. Knowing that many students access the portal over poor mobile networks, I insisted on creating an automatic client-side compressor and thumbnail generator. This increased initial dev effort by two days but reduced page load times by 75% for 1,200 active users.",
        recCourse: "HR & Behavioral Questions Mastery",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "In mass recruiting rounds (TCS, Infosys, Wipro, Accenture), OOP and CS fundamentals are heavily tested. Explain the difference between compile-time and runtime polymorphism with a clear code example.",
        category: "Company Placement Fundamentals",
        difficulty: "Medium",
        hint: "Contrast Method Overloading (compile-time, static binding) with Method Overriding (runtime, dynamic dispatch with virtual tables).",
        keywords: ["polymorphism", "compile-time", "runtime", "overloading", "overriding", "static binding", "dynamic dispatch", "vtable"],
        modelAnswer: "Compile-time polymorphism occurs when multiple methods share the same name but different signatures within the same class (Method Overloading); binding happens at compile time. Runtime polymorphism occurs when a subclass overrides a superclass method; the specific implementation executed is resolved dynamically at runtime based on the actual object instance (dynamic dispatch).",
        recCourse: "Java Full Stack & Backend",
        recRoadmap: "Java Developer",
        recNote: "Java Core & OOP Concepts Handwritten Guide",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "In product company system rounds (Google/Microsoft/Amazon), how would you design a URL shortener or rate limiter that handles 10,000 requests per second?",
        category: "Scalable Design",
        difficulty: "Hard",
        hint: "Cover hashing/Base62 or Token Bucket algorithm, Redis atomic counters, and horizontal load balancing.",
        keywords: ["redis", "rate limiter", "token bucket", "base62", "load balancer", "caching", "latency"],
        modelAnswer: "Use an API gateway backed by Redis for sub-millisecond atomic state (Token Bucket or Sliding Window counters for rate limiting, or LRU hot cache for Base62 URL lookups), partitioned across shards by key hash.",
        recCourse: "System Design & Distributed Systems",
        recRoadmap: "Java Developer",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  },

  "Group Discussion": {
    role: "AI GD Moderator & Communication Round",
    rolePresets: ["Campus Placement GD Candidate", "Leadership & Communication Track"],
    gdTopics: [
      "Generative AI & Software Engineering Jobs",
      "Remote vs Hybrid Engineering Culture",
      "Open Source vs Proprietary AI Models",
      "Data Privacy vs Personalization in Campus Tech"
    ],
    category: "Group Discussion",
    icon: "👥",
    interviewer: "Pooja Nair",
    title: "Senior Corporate Communication Coach",
    avatar: "👩‍🏫",
    isGD: true,
    intro: "Welcome to the Group Discussion Arena. I'll act as the moderator and peer panel. Aim for structured opening points, respectful counter-arguments, evidence-backed reasoning, and clear synthesis.",
    recCourse: "HR & Behavioral Questions Mastery",
    recRoadmap: "Placement Ready",
    recNote: "DSA: Arrays, Strings & Hashing Master Notes",
    recPractice: "Python Practice",
    questions: [
      {
        q: "Topic for Discussion: 'Will Generative AI empower software engineers or replace entry-level IT jobs?' Present your structured opening statement with clear reasoning and evidence.",
        category: "Group Discussion & Articulation",
        difficulty: "Medium",
        hint: "Begin with a strong hook, state a balanced stance, present 2-3 logical arguments (productivity multipliers, shifts toward architecture/system design), and summarize constructively.",
        keywords: ["generative ai", "software engineers", "productivity", "copilot", "automation", "entry-level", "upskilling", "critical thinking"],
        modelAnswer: "Generative AI will fundamentally transform, rather than replace, software engineering by acting as a high-velocity cognitive multiplier. While boilerplate generation and syntax troubleshooting are now automated, the demand for sound system architecture, security validation, and business domain translation is higher than ever. Entry-level engineers who master problem deconstruction and AI orchestration will deliver senior-level business value.",
        recCourse: "Generative AI & LLM Applications",
        recRoadmap: "AI Engineer",
        recNote: "System Design: Scalability & Caching Handwritten Blueprint",
        recPractice: "Python Practice"
      },
      {
        q: "A peer in the discussion argues: 'Remote work has completely destroyed team productivity and young developer mentorship.' Formulate a polite, constructive counter-argument or synthesis.",
        category: "Constructive Argumentation & Listening",
        difficulty: "Medium",
        hint: "Acknowledge the peer's valid concern (mentorship friction), then offer data-backed solutions (async documentation, pair programming tools, hybrid flexibility).",
        keywords: ["mentorship", "remote work", "hybrid", "collaboration", "async", "documentation", "pair programming", "perspective"],
        modelAnswer: "I appreciate my peer's point that spontaneous hallway mentorship requires deliberate effort in distributed teams. However, remote work eliminates commuting fatigue and enables asynchronous, written documentation that creates permanent learning artifacts for new joiners. With structured pair-programming sessions and virtual standups, teams achieve both high developer satisfaction and disciplined collaboration.",
        recCourse: "HR & Behavioral Questions Mastery",
        recRoadmap: "Placement Ready",
        recNote: "Java Core & OOP Concepts Handwritten Guide",
        recPractice: "Data Structures and Algorithms"
      },
      {
        q: "As the Group Discussion wraps up, summarize the key perspectives raised on balancing AI speed with code quality and propose a balanced conclusion.",
        category: "Synthesis & Consensus Building",
        difficulty: "Easy",
        hint: "Bridge both viewpoints cleanly, highlight 2 takeaways, and end with an actionable concluding statement.",
        keywords: ["summary", "consensus", "balance", "quality", "review", "collaboration", "takeaway"],
        modelAnswer: "To summarize our discussion, while AI accelerates initial implementation, human engineering judgment remains essential for security, testing, and maintainable architecture. The winning approach combines AI-assisted velocity with rigorous code reviews and continuous skill building.",
        recCourse: "Technical Interview Masterclass",
        recRoadmap: "Placement Ready",
        recNote: "DSA: Arrays, Strings & Hashing Master Notes",
        recPractice: "Data Structures and Algorithms"
      }
    ]
  }
};
