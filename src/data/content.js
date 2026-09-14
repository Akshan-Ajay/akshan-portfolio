export const profile = {
  name: 'Akshan Suthakaran',
  role: 'Data Science Undergraduate',
  location: 'Trincomalee, Sri Lanka',
  tagline: 'Reading the signal before the surge arrives.',
  summary:
    "I build models that forecast what's coming — flight traffic, delivery delays, river levels — so the people relying on that data have time to act. Currently a Data Science undergraduate at NSBM Green University, affiliated with Plymouth University, UK.",
  email: 'akshan.suthakaran.ds@gmail.com',
  phone: '+94 76 966 4541',
  linkedin: 'https://www.linkedin.com/in/akshan-suthakaran-34311b355/',
  github: 'https://github.com/Akshan-Ajay',
}

export const heroStats = [
  { value: '43.6K+', label: 'delivery records analysed' },
  { value: '195mo', label: 'time series forecasted' },
  { value: '~5%', label: 'SARIMA forecast error' },
  { value: '3', label: 'full projects shipped' },
]

export const aboutFacts = [
  { value: 'Python · SQL', label: 'Primary tools' },
  { value: 'NSBM / Plymouth', label: 'BSc (Hons) Data Science' },
  { value: 'SARIMA', label: 'Time-series specialty' },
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
      'Diagnosed residuals for leftover structure and validated the forecast against a held-out test period.',
    ],
    stats: [
      { value: '945.53', label: 'RMSE' },
      { value: '755.35', label: 'MAE' },
      { value: '~5%', label: 'Error rate' },
    ],
    note: null,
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
  status: 'Building now — team project',
  title: 'TaskPulse',
  role: 'Full-stack collaborative Kanban board · my scope: Create Task & Task Detail pages',
  description:
    'A five-session group build with a four-person team, each of us owning a layer of the product. Mine is task cards, modals and state — the "Create New Task" flow and the "Task Detail" view opened from the board.',
  stack: ['React', 'Node / Express', 'MongoDB + Mongoose', 'JWT Auth', 'Socket.io', 'Docker', 'CI Tests'],
}

export const research = {
  eyebrow: 'Research interest',
  title: 'Flood-risk early warning for Sri Lankan river basins',
  body: "I grew up near rivers that everyone watches nervously every monsoon season. I want to build a system that combines rainfall, river-gauge and terrain data with machine learning to give communities a genuine early warning — not just a red dot on a map, but a reason: which basin, how fast the risk is rising, and why the model thinks so.",
  pipeline: ['Rainfall + river data', 'Cleaning', 'Feature engineering', 'ML model', 'Risk score', 'Dashboard'],
  scopeNote:
    'Currently scoping this as a final-year candidate project: a Random Forest / XGBoost baseline with SHAP explanations for one river basin, with a spatiotemporal model (ConvLSTM / ST-GNN) as a stretch comparison rather than the core deliverable.',
}

export const skillGroups = [
  { title: 'Programming', tags: ['Python', 'SQL', 'C#', 'PHP', 'JavaScript'] },
  { title: 'Data Science & ML', tags: ['EDA', 'Feature Engineering', 'Regression', 'Classification', 'Clustering', 'Model Evaluation'] },
  { title: 'Statistics & Time Series', tags: ['Hypothesis Testing', 'ANOVA', 't-Test', 'ADF / ACF / PACF', 'ARIMA / SARIMA'] },
  { title: 'Libraries', tags: ['Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels', 'Matplotlib', 'Seaborn'] },
  { title: 'Visualization', tags: ['Matplotlib', 'Seaborn', 'Power BI', 'Streamlit'] },
  { title: 'Databases', tags: ['SQL Server', 'MySQL', 'PostgreSQL'] },
  { title: 'Web Development', tags: ['HTML', 'CSS', 'PHP', 'React', 'Node.js'] },
  { title: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'Jupyter', 'PyCharm', 'Excel'] },
  { title: 'Algorithms & DS', tags: ["Insertion Sort", "Selection Sort", "Bucket Sort", "Kruskal's", "Prim's"] },
]

export const timeline = [
  {
    date: 'Jan 2025 — Present',
    title: 'BSc (Hons) in Data Science',
    org: 'NSBM Green University, Homagama — affiliated with Plymouth University, UK',
    coursework: ['Python Programming', 'Statistics', 'Database Systems', 'Machine Learning', 'Data Analysis', 'Web Development'],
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
  { area: 'AI', focus: 'Machine Learning & AI Engineering' },
  { area: 'Database', focus: 'PostgreSQL' },
  { area: 'BI', focus: 'Power BI & Dashboards' },
  { area: 'Development', focus: 'Advanced React & Full-Stack' },
]
