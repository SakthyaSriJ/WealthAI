import React, { useState } from 'react';
import RiskForm from '../components/RiskForm';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { RiskProfile } from '../types';

export default function RiskPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleRiskSubmit = async (profile: RiskProfile) => {
    setLoading(true);
    try {
      await axios.post('/api/risk-profile', profile);
      // In a real app, we'd store the ID in session/context
      navigate('/dashboard');
    } catch (error) {
      console.error("Error saving risk profile:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#f9f9f9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Define Your Strategy</h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            Our AI uses your personal data to construct a portfolio that matches your life goals and risk appetite.
          </p>
        </header>

        <RiskForm onSubmit={handleRiskSubmit} />
        
        {loading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="font-bold">Building your profile...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
