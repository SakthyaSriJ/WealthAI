import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import cors from 'cors';
import Database from 'better-sqlite3';
import * as math from 'mathjs';

const app = express();
const PORT = 3000;

// Database setup
const db = new Database('investment_advisor.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS risk_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_email TEXT,
    age INTEGER,
    income REAL,
    goals TEXT,
    risk_tolerance TEXT,
    profile_type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS portfolios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    profile_id INTEGER,
    allocation TEXT,
    expected_return REAL,
    variance REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(profile_id) REFERENCES risk_profiles(id)
  );
`);

app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/risk-profile', (req, res) => {
  const { age, income, goals, risk_tolerance, user_email } = req.body;
  
  // Simple logic for profile type
  let profile_type = 'Balanced';
  if (risk_tolerance === 'Low' || age > 60) profile_type = 'Conservative';
  if (risk_tolerance === 'High' && age < 40) profile_type = 'Aggressive';

  const stmt = db.prepare('INSERT INTO risk_profiles (user_email, age, income, goals, risk_tolerance, profile_type) VALUES (?, ?, ?, ?, ?, ?)');
  const info = stmt.run(user_email, age, income, goals, risk_tolerance, profile_type);
  
  res.json({ id: info.lastInsertRowid, profile_type });
});

app.get('/api/market-data', (req, res) => {
  // Simulated market data
  const data = [
    { name: 'S&P 500', price: 5100 + Math.random() * 100, change: '+1.2%' },
    { name: 'NASDAQ', price: 16000 + Math.random() * 200, change: '+0.8%' },
    { name: 'Gold', price: 2150 + Math.random() * 50, change: '-0.3%' },
    { name: 'Bitcoin', price: 65000 + Math.random() * 1000, change: '+2.5%' },
    { name: '10Y Treasury', price: 4.2 + Math.random() * 0.1, change: '+0.05%' },
  ];
  res.json(data);
});

app.post('/api/optimize', (req, res) => {
  const { assets } = req.body; // Array of asset names
  
  // Mock optimization logic (Mean-Variance)
  // In a real app, we'd use historical returns and covariance matrix
  const n = assets.length;
  const weights = Array(n).fill(1/n); // Equal weight as starting point
  
  // Simulate some optimization
  const optimizedWeights = weights.map(w => w + (Math.random() - 0.5) * 0.1);
  const sum = optimizedWeights.reduce((a, b) => a + b, 0);
  const normalizedWeights = optimizedWeights.map(w => w / sum);

  res.json({
    assets: assets.map((name: string, i: number) => ({
      name,
      weight: normalizedWeights[i]
    })),
    expected_return: 0.08 + Math.random() * 0.04,
    variance: 0.12 + Math.random() * 0.05
  });
});

app.post('/api/projection', (req, res) => {
  const { initial_investment, years, expected_return, volatility } = req.body;
  
  // Monte Carlo Simulation
  const simulations = 100;
  const results = [];
  
  for (let year = 0; year <= years; year++) {
    const dataPoint: any = { year };
    let sum = 0;
    
    for (let s = 0; s < simulations; s++) {
      // Geometric Brownian Motion simplified
      const drift = expected_return - 0.5 * Math.pow(volatility, 2);
      const shock = volatility * (Math.random() * 2 - 1); // Simple random walk
      const value = initial_investment * Math.exp(drift * year + shock * Math.sqrt(year));
      sum += value;
    }
    
    dataPoint.value = sum / simulations;
    dataPoint.upper = dataPoint.value * 1.2;
    dataPoint.lower = dataPoint.value * 0.8;
    results.push(dataPoint);
  }
  
  res.json(results);
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
