# Akshan Suthakaran — Data Science Portfolio

> **Reading the signal before the surge arrives.**

A modern, animated personal portfolio built to showcase my work across **Data Science, Machine Learning, Statistics, Time Series Forecasting, and Full-Stack Development**.

🌐 **Live Portfolio:** [https://dazzling-jalebi-e316d6.netlify.app/](https://dazzling-jalebi-e316d6.netlify.app/)

---

## 👨‍💻 About Me

I'm **Akshan Suthakaran**, a BSc (Hons) Data Science undergraduate at **NSBM Green University**, affiliated with **Plymouth University, UK**.

I'm particularly interested in using data to understand patterns, forecast what may happen next, and build systems that can turn analysis into practical decisions.

My current interests include:

- 📊 Data Science & Analytics
- 🤖 Machine Learning
- 🔮 Time Series Forecasting
- 🌧️ Flood Risk Prediction
- 🧠 Explainable Machine Learning
- 💻 Full-Stack Development
- 📈 Data Visualization

---

## 🚀 Featured Projects

### 🍔 Food Delivery Time Prediction

**Python · Pandas · NumPy · Matplotlib · Seaborn · Scikit-learn**

Data analysis project investigating the factors that influence food delivery time.

**Highlights:**

- Analysed and cleaned **43,607 delivery records**
- Performed missing-value handling and feature engineering
- Applied IQR-based outlier detection
- Used ANOVA, t-tests, and correlation analysis
- Investigated traffic, weather, festival conditions, and peak hours
- Identified important factors associated with delivery time

**Next step:** Random Forest / XGBoost prediction model and a Streamlit application.

---

### ✈️ SF Air Traffic Landings Forecast

**Python · Pandas · Statsmodels · Matplotlib · SARIMA**

A time-series forecasting project using monthly San Francisco airport landing data.

**Highlights:**

- Processed **195 monthly observations**
- Performed ADF stationarity testing
- Applied regular and seasonal differencing
- Analysed ACF/PACF plots
- Compared SARIMA candidates using AIC/BIC
- Selected `SARIMA(2,1,1)(1,1,1,12)`
- Performed residual diagnostics
- Validated the model against a held-out test period

**Results:**

| Metric | Result |
|---|---:|
| RMSE | 945.53 |
| MAE | 755.35 |
| Approx. forecast error | ~5% |

---

### 🍽️ AR Café Management System

**PHP · Microsoft SQL Server · JavaScript · Model Viewer · GLB / USDZ**

A team-built web application combining café management with interactive augmented-reality food visualisation.

**My contribution:**

- Developed the AR module
- Integrated 3D food models
- Implemented food customisation
- Integrated GLB and USDZ assets
- Worked on mobile AR support
- Contributed to menu and AR model management

**Team:** 5 members

---

### 📋 TaskPulse

**React · Node.js · Express · MongoDB · Mongoose · JWT · Socket.io · Docker**

A full-stack collaborative Kanban board developed as a team project.

**My scope:**

- Create Task page
- Task Detail page
- Task cards
- Modal interfaces
- Task-related state management

**Status:** In progress

---

## 🔬 Research Interest

### 🌧️ Flood-Risk Early Warning for Sri Lankan River Basins

I'm currently exploring a final-year project concept focused on **short-term flood-risk prediction for Sri Lankan river basins**.

The proposed system would combine rainfall, river-gauge, and terrain information with machine learning to provide an interpretable risk assessment.

```text
Rainfall + River Data
        ↓
     Cleaning
        ↓
Feature Engineering
        ↓
   ML Model
        ↓
   Risk Score
        ↓
    Dashboard
