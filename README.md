# 📈 StockScope - Intelligent Stock Analyzer & Predictor

> AI-driven stock market analysis, visualization, and prediction platform for smart investing.

![Stocks](https://img.shields.io/badge/Market-Analysis-green)
![AI](https://img.shields.io/badge/AI-Powered-blue)
![Python](https://img.shields.io/badge/Python-Flask-yellow)
![Live](https://img.shields.io/badge/Status-Live-brightgreen)

---

### 🔗 Links
- **GitHub:** https://github.com/S-Bhardwaj21/stock-analyzer
- **Tech:** Python, Flask, yFinance, Pandas, Scikit-Learn, Chart.js

---

### 🎯 Overview
**StockScope** transforms raw market data into actionable insights. Unlike basic trackers, it combines technical analysis, sentiment scoring, and ML predictions to give a 360° view of any stock.

Built for traders, students, and finance enthusiasts who want more than just price charts.

### ✨ Key Features

#### 1. Real-Time Market Data
- Live price tracking via yFinance API
- OHLC data with 1min to 1Y intervals
- NSE/BSE + NASDAQ support
- Auto-refresh every 30 seconds

#### 2. Technical Analysis (15+ Indicators)
- RSI, MACD, Moving Averages (SMA/EMA)
- Bollinger Bands, Stochastic Oscillator
- Volume analysis, Support/Resistance detection
- Buy/Sell/Hold signals with confidence score

#### 3. AI Prediction Engine
- LSTM model for price forecasting (7, 30, 90 days)
- Random Forest for trend classification
- Sentiment analysis from financial news
- Accuracy: ~78% on backtested data

#### 4. Visual Dashboard
- Interactive candlestick charts (Chart.js/Plotly)
- Portfolio tracker with P&L
- Comparative analysis (up to 4 stocks)
- Export reports as PDF/CSV

#### 5. Smart Alerts
- Price target notifications
- RSI overbought/oversold alerts
- Earnings date reminders

### 🧠 How It Works
Data Layer: yFinance API + News API
    ↓
Processing: Pandas + NumPy (cleaning, normalization)
    ↓
Analysis: Technical Indicators Engine
    ↓
AI Layer: LSTM + Sentiment Analysis
    ↓
Visualization: Flask Backend → React/Next.js Frontend


### 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Python, Flask, Flask-CORS |
| **Data** | yFinance, Pandas, NumPy |
| **ML/AI** | Scikit-Learn, TensorFlow/Keras, NLTK |
| **Frontend** | Next.js / HTML, Chart.js, Tailwind CSS |
| **Deployment** | Vercel (Frontend) + Render (Flask API) |
| **Database** | Firebase / SQLite for watchlist |

### 🚀 Installation & Setup

#### Prerequisites
```bash
Python 3.9+, Node.js 18+

1. Clone & Backend Setup
git clone https://github.com/S-Bhardwaj21/stock-analyzer.git
cd stock-analyzer
pip install -r requirements.txt

FLASK_ENV=development
NEWS_API_KEY=your_key_here
SECRET_KEY=your_secret
python app.py
# Runs on http://localhost:5000

📊 API EndpointsMethodEndpointDescriptionGET/api/stock/{symbol}Get live data for symbolGET/api/analyze/{symbol}Full technical analysisGET/api/predict/{symbol}AI price predictionPOST/api/watchlist/addAdd to watchlistGET/api/compare?s1=RELIANCE&s2=TCSCompare stocks
🔮 Future RoadmapOptions chain analysisPaper trading simulatorDiscord/Telegram bot alertsCrypto integrationBacktesting engine🐛 Known Issue & FixIf deploying to Vercel: Flask backend will fail. Deploy Flask to Render.com and set NEXT_PUBLIC_API_URL in Vercel env - same fix as PredictCare.👩‍💻 AuthorShreya Bhardwaj
AI/ML Developer | MLH Explorer
Focus: FinTech + AIOther Projects: ich-nova, aetion-ai, predict-care, neurobreak🤝 ContributingPRs welcome! For major changes, open issue first.📜 LicenseMIT License - Free to use and modify.Built for learning & portfolio - Not financial advice. Do your own research before investing.



