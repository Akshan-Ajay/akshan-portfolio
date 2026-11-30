export const profile = {
  name: 'Akshan Suthakaran',
  role: 'Data Science Undergraduate',
  location: 'Trincomalee, Sri Lanka',
  tagline: 'Reading the signal before the surge arrives.',
  summary:
    "I build models that forecast what's coming — flight traffic, delivery delays, perishable-stock demand — so the people relying on that data have time to act. From statistics and time series to CNNs and LLM retrieval systems, I take a problem from raw data to a tested, working application. Currently a final-year Data Science undergraduate at NSBM Green University, affiliated with Plymouth University, UK, and open to remote roles.",
  email: 'akshan.suthakaran.ds@gmail.com',
  phone: '+94 76 966 4541',
  linkedin: 'https://www.linkedin.com/in/akshan-suthakaran-34311b355/',
  github: 'https://github.com/Akshan-Ajay',
}

export const heroStats = [
  { value: '43.6K+', label: 'delivery records analysed' },
  { value: '195mo', label: 'time series forecasted' },
  { value: '~5%', label: 'SARIMA forecast error' },
  { value: '6', label: 'projects built, 1 live client site' },
]

export const aboutFacts = [
  { value: 'Python · SQL', label: 'Primary tools' },
  { value: 'NSBM / Plymouth', label: 'BSc (Hons) Data Science' },
  { value: 'SARIMA · CNN · RAG', label: 'Modelling focus' },
  { value: 'Tamil · English', label: 'Languages' },
]

export const workflowSteps = [
  { emoji: '📥', label: 'Data' },
  { emoji: '🧹', label: 'Cleaning' },
  { emoji: '🔎', label: 'EDA' },
  { emoji: '📐', label: 'Statistics' },
  { emoji: '⚙️', label: 'Feature Eng.' },
  { emoji: '🤖', label: 'ML Model' },
  { emoji: '📏', label: 'Evaluation' },
  { emoji: '🔮', label: 'Prediction' },
  { emoji: '📊', label: 'Visualization' },
]

export const projects = [
  {
    type: 'Data Analysis',
    title: 'Food Delivery Time Prediction',
    stack: 'Python · Pandas · NumPy · Matplotlib · Seaborn · Scikit-learn',
    link: 'https://github.com/Akshan-Ajay/food-delivery-time-prediction',
    points: [
      'Cleaned and preprocessed a final dataset of 43,607 records — missing values, feature engineering, IQR-based outlier handling.',
      'Applied one-hot encoding and statistical testing (ANOVA, t-test, correlation) to isolate real drivers of delivery time.',
      'Found traffic and festival conditions are the strongest factors, with evening peak hours and foggy weather also slowing deliveries.',
      'Higher-rated delivery personnel consistently deliver faster than the pack.',
    ],
    stats: [
      { value: '43,607', label: 'Records cleaned' },
      { value: '3', label: 'Statistical tests' },
    ],
    note: 'Next: Random Forest / XGBoost upgrade and a live Streamlit prediction app.',
  },
  {
    type: 'SARIMA Modelling',
    title: 'SF Air Traffic Landings Forecast',
    stack: 'Python · Pandas · Statsmodels · Matplotlib',
    link: 'https://github.com/Akshan-Ajay/sarima-air-traffic-forecasting',
    points: [
      'Processed 195 monthly observations of SF airport landings (Apr 2002 – Mar 2017), interpolating missing values into a clean continuous series.',
      'Ran ADF stationarity tests plus first, seasonal and combined differencing before reading ACF/PACF plots for candidate parameters.',
      'Compared multiple SARIMA models on AIC/BIC and selected SARIMA(2,1,1)(1,1,1,12) as the best fit.',
      'Diagnosed residuals with the Ljung-Box test and validated the forecast against a held-out test period.',
    ],
    stats: [
      { value: '945.53', label: 'RMSE' },
      { value: '755.35', label: 'MAE' },
      { value: '~5%', label: 'Error rate' },
    ],
    note: null,
  },
  {
    type: 'Machine Learning Web App',
    title: 'Student Performance Intelligence System',
    stack: 'Python · Scikit-learn · Flask · Streamlit · Plotly · Docker · pytest',
    link: 'https://github.com/Akshan-Ajay/student-performance-intelligence-system',
    points: [
      'Built an ML-powered application that analyses, predicts and helps improve student academic performance, with record management and trend analytics.',
      'Trained and compared four models: Linear Regression for final score, Logistic Regression for pass/fail, Random Forest for performance level and a Decision Tree for risk detection.',
      'Added at-risk student detection so patterns of struggle surface early, not after the exam.',
      'Structured the project as a modular pipeline — preprocessing, training, evaluation, saved models — with a Flask REST API, Streamlit dashboards, Docker deployment files and unit tests.',
    ],
    stats: [
      { value: '4', label: 'ML models compared' },
      { value: '~87%', label: 'Best accuracy (Random Forest)' },
    ],
    note: null,
  },
  {
    type: 'Full-Stack Team Project',
    title: 'TaskPulse — Kanban Task Manager',
    stack: 'React (Vite) · Node.js · Express · REST API · Postman · Git',
    link: 'https://github.com/Akshan-Ajay/taskpulse-fullstack',
    points: [
      'Built a Kanban-style task manager with four board columns, task cards, priorities, tags, assignees and create / view / edit task modals.',
      'My scope as Task Detail and Modal Lead: set up the repository and branch workflow, configured the Express server with CORS, and built the task CRUD REST endpoints with seed data.',
      'Tested every endpoint in Postman and connected them to the React frontend.',
      'Worked in a team using a feature-branch Git workflow, with each member owning a layer of the product.',
    ],
    stats: [
      { value: '4', label: 'Kanban columns' },
      { value: '4', label: 'CRUD endpoints' },
    ],
    note: 'Next sessions: MongoDB persistence, Socket.io real-time updates, Docker and CI tests.',
  },
  {
    type: 'Client Project · Live Website',
    title: 'Limat Care — Business Website',
    stack: 'TypeScript · Web Development · Client Delivery',
    link: 'https://limatcareservices.com/',
    points: [
      'Designed and built the official website for Limat Care, a personal support worker and accident benefit claims advisory business in Markham, Ontario, Canada.',
      'Delivered Home, PSW Services, Accident Benefit Claims, About Us, Testimonials and Contact pages with clear calls to action.',
      'Worked directly with the client to turn business needs and brand messaging into site features.',
      'Live today at limatcareservices.com.',
    ],
    stats: [{ value: '6', label: 'Pages delivered' }],
    note: null,
  },
  {
    type: 'Research Report · LLM Module',
    title: 'Bilingual Tamil-English RAG Assistant',
    stack: 'RAG · QLoRA · ChromaDB · Qwen2.5 · Llama 3.2 · Streamlit',
    link: 'https://github.com/Akshan-Ajay/llm-module-portfolio',
    points: [
      'Wrote a critical research report on an LLM assistant that answers Sri Lankan public-service questions in Tamil, English and code-switched Tanglish, recommending hybrid RAG with reranking, citations and refusal when evidence is missing.',
      'Compared prompt engineering, RAG, QLoRA and full fine-tuning, and designed an evaluation using chrF, BERTScore, Exact Match, MRR and native-speaker review.',
      'Lab 4: fine-tuned Qwen2.5-0.5B-Instruct with 4-bit QLoRA on a Tesla T4 (loss 2.83 to 1.64) and showed through error analysis that fluent answers can still be factually wrong.',
      'Lab 5: built a two-stage RAG pipeline — ChromaDB, cross-encoder reranking and Llama 3.2 at temperature 0 — returning page-level source citations.',
    ],
    stats: [
      { value: '2.83 → 1.64', label: 'QLoRA training loss' },
      { value: '220', label: 'Planned QA test items' },
    ],
    note: 'A research design: the full assistant was proposed, not deployed.',
  },
  {
    type: 'AR Web Application · Team of 5',
    title: 'AR Café Management System',
    stack: 'PHP · Microsoft SQL Server · JavaScript · Model Viewer · GLB / USDZ',
    link: 'https://github.com/Akshan-Ajay/Food_AR_App',
    points: [
      'Built with a five-person team: interactive menu management with real-time AR food visualisation for customers.',
      'Owned the AR module — 3D rendering, model integration and food customisation features.',
      'Integrated GLB and USDZ models for mobile AR support across devices.',
      'Delivered admin tooling for menu items, AR models and system configuration, backed by a SQL Server database.',
    ],
    stats: [],
    note: null,
  },
]

export const currentProject = {
  status: 'Building now — AI / ML module project',
  title: 'Lecture Engagement & Break Recommendation System',
  role: 'Facial expression recognition · PyTorch CNN on FER2013 · real-time OpenCV webcam demo',
  description:
    'A CNN trained on FER2013 classifies visible facial expressions from a live webcam feed, with a controlled ablation study of four or more improvements to the baseline. The planned extension looks only at aggregate expression trends across a lecture hall — never individual students — and suggests a break, quiz or discussion, alongside anonymous polls. It is a supportive tool, not a measure of emotion or attention.',
  stack: ['Python', 'PyTorch', 'CNN', 'OpenCV', 'FER2013', 'Ablation Study'],
}

export const research = {
  eyebrow: 'Final year project',
  title: 'AMPED — adaptive markdown pricing for perishable food',
  body: "Perishable food is usually discounted on a fixed schedule — 30% off three days before expiry — whatever the demand, stock or cost. That either gives margin away or leaves food unsold and wasted. AMPED is an adaptive pricing engine for multi-seller marketplaces: it forecasts demand, scores spoilage risk, picks the discount that maximises expected profit above a seller-defined floor price, and keeps learning from clicks and purchases.",
  pipeline: ['Sales & batch data', 'Demand forecast', 'Spoilage risk', 'Price optimiser', 'Margin guardrail', 'Feedback learning'],
  scopeNote:
    'PUSL3190 Computing Project, Oct 2026 – Apr 2027, supervised by Mr. Diluka Wijesinghe. Proposed targets: forecast WMAPE of 20% or lower, at least 20% less waste than a fixed discount in simulation, no profit loss, and 100% floor-price safety. Planned stack: XGBoost, FastAPI, React and Supabase.',
}

export const skillGroups = [
  { title: 'Programming', tags: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C#', 'PHP'] },
  { title: 'Data Science & ML', tags: ['EDA', 'Feature Engineering', 'Regression', 'Classification', 'Random Forest', 'Clustering', 'Model Evaluation'] },
  { title: 'Statistics & Time Series', tags: ['Hypothesis Testing', 'ANOVA', 't-Test', 'ADF / ACF / PACF', 'ARIMA / SARIMA'] },
  { title: 'Deep Learning & GenAI', tags: ['PyTorch', 'CNN', 'OpenCV', 'QLoRA', 'RAG', 'ChromaDB'] },
  { title: 'Libraries', tags: ['Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { title: 'Visualization', tags: ['Matplotlib', 'Seaborn', 'Power BI', 'Streamlit'] },
  { title: 'Databases', tags: ['SQL Server', 'MySQL', 'PostgreSQL', 'SQLite'] },
  { title: 'Web & APIs', tags: ['HTML', 'CSS', 'React', 'Node.js', 'Express', 'FastAPI', 'Flask', 'REST', 'Docker'] },
  { title: 'Tools', tags: ['Git', 'GitHub', 'Postman', 'VS Code', 'Jupyter', 'PyCharm', 'Excel'] },
]

export const timeline = [
  {
    date: 'Jan 2025 — Present',
    title: 'BSc (Hons) in Data Science',
    org: 'NSBM Green University, Homagama — affiliated with Plymouth University, UK',
    coursework: ['Python Programming', 'Statistics', 'Database Systems', 'Machine Learning', 'Deep Learning', 'Large Language Models & GenAI', 'Data Analysis', 'Web Development'],
  },
  {
    date: '2026',
    title: 'Freelance Web Developer — Limat Care',
    org: 'Client project · Markham, Ontario, Canada · limatcareservices.com',
    points: [
      'Designed and developed the official website for a personal support worker and accident benefit advisory business; it is live today.',
      'Built six pages with clear calls to action and worked directly with the client on requirements and feedback.',
    ],
  },
  {
    date: 'Jan 2024 — Dec 2024',
    title: 'Volunteer Science Teacher',
    org: 'Australian Education Development System · Thiriyaai Maha Vidyalaya, Trincomalee',
    points: [
      'Conducted science lessons for O-Level students, simplifying complex concepts for better comprehension.',
      'Organised interactive learning activities to lift engagement and academic performance.',
      'Assisted students in developing problem-solving skills.',
    ],
  },
]

export const certifications = [
  'Udemy Certified Python Developer',
  'Computer Applications Assistant — Zonal Computer Resource Center',
  'Machine Learning — SoloLearn',
]

export const learning = [
  { area: 'Python', focus: 'Advanced Python & Data Science' },
  { area: 'AI', focus: 'Machine Learning, Deep Learning & XGBoost' },
  { area: 'Deployment', focus: 'FastAPI & Docker' },
  { area: 'Database', focus: 'PostgreSQL & Supabase' },
  { area: 'BI', focus: 'Power BI & Dashboards' },
  { area: 'Development', focus: 'Advanced React & Full-Stack' },
]
