import React, { useState } from 'react';
import { Shield, Target, DollarSign, User } from 'lucide-react';
import { RiskProfile } from '../types';

interface RiskFormProps {
  onSubmit: (profile: RiskProfile) => void;
}

export default function RiskForm({ onSubmit }: RiskFormProps) {
  const [formData, setFormData] = useState<RiskProfile>({
    age: 30,
    income: 50000,
    goals: '',
    risk_tolerance: 'Medium',
    user_email: 'j.sakthi0613@gmail.com'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Risk Profiling</h2>
        <p className="text-gray-500 text-sm">Tell us about your financial situation and goals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <User className="w-4 h-4 text-gray-400" /> Age
          </label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-gray-400" /> Annual Income ($)
          </label>
          <input
            type="number"
            value={formData.income}
            onChange={(e) => setFormData({ ...formData, income: parseInt(e.target.value) })}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center gap-2">
          <Target className="w-4 h-4 text-gray-400" /> Investment Goals
        </label>
        <textarea
          value={formData.goals}
          onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
          placeholder="e.g., Retirement in 20 years, buying a house..."
          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition-all h-24 resize-none"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium flex items-center gap-2">
          <Shield className="w-4 h-4 text-gray-400" /> Risk Tolerance
        </label>
        <div className="grid grid-cols-3 gap-4">
          {(['Low', 'Medium', 'High'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setFormData({ ...formData, risk_tolerance: level })}
              className={`py-2 rounded-xl border transition-all text-sm font-medium ${
                formData.risk_tolerance === level
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-black'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-all transform active:scale-[0.98]"
      >
        Generate Profile
      </button>
    </form>
  );
}
