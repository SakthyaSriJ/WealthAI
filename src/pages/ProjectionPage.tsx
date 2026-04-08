import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectionChart from '../components/PortfolioChart'; // Reusing chart logic or making a specific one
import { ProjectionData } from '../types';
import { Calculator, Info } from 'lucide-react';
import ProjectionChartComponent from '../components/ProjectionChart';

export default function ProjectionPage() {
  const [investment, setInvestment] = useState(10000);
  const [years, setYears] = useState(10);
  const [returns, setReturns] = useState(8);
  const [volatility, setVolatility] = useState(12);
  const [data, setData] = useState<ProjectionData[]>([]);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await axios.post('/api/projection', {
        initial_investment: investment,
        years,
        expected_return: returns / 100,
        volatility: volatility / 100
      });
      setData(res.data);
    } catch (error) {
      console.error("Error running projection:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation();
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Future Projection</h1>
          <p className="text-gray-500">Simulate your portfolio performance using Monte Carlo methods.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm h-fit">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5" />
              <h3 className="font-bold">Simulation Parameters</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Initial Investment ($)</label>
                <input 
                  type="number" 
                  value={investment}
                  onChange={(e) => setInvestment(parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Time Horizon (Years)</label>
                <input 
                  type="range" min="1" max="50"
                  value={years}
                  onChange={(e) => setYears(parseInt(e.target.value))}
                  className="w-full accent-black"
                />
                <div className="text-right text-sm font-bold">{years} Years</div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Expected Annual Return (%)</label>
                <input 
                  type="number" 
                  value={returns}
                  onChange={(e) => setReturns(parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-500">Estimated Volatility (%)</label>
                <input 
                  type="number" 
                  value={volatility}
                  onChange={(e) => setVolatility(parseInt(e.target.value))}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none"
                />
              </div>
              
              <button 
                onClick={runSimulation}
                disabled={loading}
                className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all"
              >
                {loading ? 'Simulating...' : 'Run Simulation'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <ProjectionChartComponent data={data} />
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 flex gap-4 items-start">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold mb-1">About Monte Carlo Simulation</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  This model runs 100 random market scenarios based on your return and volatility inputs. 
                  The center line represents the average outcome, while the shaded area shows the 80% confidence interval (upper and lower bounds).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
