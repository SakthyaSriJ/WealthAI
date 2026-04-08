/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Market from './pages/Market';
import RiskPage from './pages/RiskPage';
import ProjectionPage from './pages/ProjectionPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f9f9f9] font-sans selection:bg-black selection:text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/risk" element={<RiskPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/market" element={<Market />} />
            <Route path="/projection" element={<ProjectionPage />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <span className="font-bold tracking-tight">WealthAI</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">© 2026 WealthAI Advisory. All rights reserved.</p>
            <div className="flex justify-center gap-8 text-xs font-mono text-gray-400 uppercase tracking-widest">
              <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-black transition-colors">Compliance</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

