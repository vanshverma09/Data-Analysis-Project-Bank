# VNexus Analytics Dashboard

VNexus is a comprehensive, modern analytics and management platform built to handle Data Analytics, Banking Credit Risk, Retail Management, and Enterprise Resource Planning (ERP). It features a highly aesthetic, responsive frontend and a robust FastAPI-powered backend designed for seamless data integration.

## 🚀 Features

- **Banking Credit Risk Analytics:** Monitor total customers, active loans, default rates, and visualize data such as default by state, age, and credit score distributions.
- **AI Risk Assessment:** An integrated AI prediction form to calculate approval probabilities, default probabilities, and generate risk scores based on user inputs.
- **Retail Management Portal:** Track revenue, profit, orders, and manage extensive inventory including fast-moving products and dead stock.
- **Sales Analytics:** Visualize daily, monthly, category, and regional sales via beautiful interactive charts.
- **Advanced Dashboard UI:** Developed using modern design paradigms (bento-grid, glassmorphism, responsive animated backgrounds).
- **Comprehensive Reporting:** Filter and generate portfolio/branch performance reports in PDF and Excel formats.
- **Admin Panel:** Manage users, monitor system logs, upload CSV datasets, and retrain ML models directly from the interface.

## 🛠️ Tech Stack

**Frontend:**
- HTML5, Vanilla CSS (Glassmorphism & Bento Grids)
- Vanilla JavaScript
- [Chart.js](https://www.chartjs.org/) for Interactive Data Visualization
- [FontAwesome](https://fontawesome.com/) for Icons

**Backend:**
- [FastAPI](https://fastapi.tiangolo.com/) for a high-performance REST API
- Python 3.x
- [SQLAlchemy](https://www.sqlalchemy.org/) as the ORM
- MySQL (with automatic fallback to SQLite for local development)

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/vanshverma09/Data-Analysis-Project-Bank.git
cd Data-Analysis-Project-Bank
```

### 2. Frontend Setup
The frontend requires no special build tools. You can run it via a simple live server.
If you have Python installed, you can start a local server:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000/login.html` or `http://localhost:8000/index.html` in your browser.

### 3. Backend Setup
Navigate into the backend directory and set up your Python environment:
```bash
cd backend
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies (ensure you install the requirements)
pip install fastapi uvicorn sqlalchemy pymysql
```

### 4. Database Configuration
By default, the application is configured to connect to a MySQL database named `banking_credit_risk`. 
If a MySQL instance is unavailable, it gracefully falls back to an SQLite database (`banking_credit_risk.db`) for development purposes.

You can configure your MySQL connection in `.env` or directly modify the connection string in `backend/database.py`:
```python
DATABASE_URL="mysql+pymysql://root:password@localhost:3306/banking_credit_risk"
```

### 5. Running the Backend Server
Start the FastAPI server using Uvicorn:
```bash
uvicorn main:app --reload
```
The API will be available at `http://127.0.0.1:8000`. You can access the interactive API documentation at `http://127.0.0.1:8000/docs`.

## 🎨 UI Showcase
The user interface implements a state-of-the-art "bento-box" modular layout, featuring soft gradients, glass-like frosted panels, and responsive micro-animations for an elevated user experience. 

## 📝 License
This project is proprietary and built for demonstration and internal use.
