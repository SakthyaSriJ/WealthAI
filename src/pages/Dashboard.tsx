import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RiskProfile, Recommendation, Allocation, ProjectionData } from '../types';
import PortfolioChart from '../components/PortfolioChart';
import RecommendationCard from '../components/RecommendationCard';
import ProjectionChart from '../components/ProjectionChart';
import { getInvestmentRecommendations } from '../services/geminiService';
import { Loader2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [profile, setProfile] = useState<RiskProfile | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [allocation, setAllocation] = useState<Allocation[]>([]);
  const [projection, setProjection] = useState<ProjectionData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // In a real app, we'd fetch the latest profile from DB
        const mockProfile: RiskProfile = {
          age: 30,
          income: 75000,
          goals: "Retirement and wealth growth",
          risk_tolerance: "Medium",
          user_email: "j.sakthi0613@gmail.com"
        };
        setProfile(mockProfile);

        // Get AI Recommendations
        const recs = await getInvestmentRecommendations(mockProfile);
        setRecommendations(recs);

        // Get Optimization
        const optRes = await axios.post('/api/optimize', { 
          assets: recs.map(r => r.asset) 
        });
        setAllocation(optRes.data.assets);

        // Get Projection
        const projRes = await axios.post('/api/projection', {
          initial_investment: 10000,
          years: 10,
          expected_return: optRes.data.expected_return,
          volatility: optRes.data.variance
        });
        setProjection(projRes.data);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f9f9f9]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-black" />
          <p className="text-sm font-medium text-gray-500">Analyzing market data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight mb-2">Investment Dashboard</h1>
          <p className="text-gray-500">Personalized strategy based on your {profile?.risk_tolerance} risk profile.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map((rec, i) => (
                <RecommendationCard key={i} recommendation={rec} index={i} />
              ))}
            </div>
            <ProjectionChart data={projection} />
          </div>

          <div className="space-y-8">
            <PortfolioChart data={allocation} />
            
            <div className="bg-black text-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-gray-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Risk Summary</span>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-400">Expected Annual Return</div>
                  <div className="text-2xl font-bold">~8.4%</div>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Portfolio Volatility</div>
                  <div className="text-2xl font-bold">12.2%</div>
                </div>
                <div className="pt-4 border-t border-gray-800">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Your portfolio is optimized for a balanced approach, favoring long-term growth while maintaining moderate stability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
