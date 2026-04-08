import React from 'react';
import { Lightbulb, ArrowUpRight } from 'lucide-react';
import { Recommendation } from '../types';
import { motion } from 'motion/react';

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
}

export default function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-black group-hover:text-white transition-colors">
          <Lightbulb className="w-5 h-5" />
        </div>
        <span className="text-xs font-mono font-medium text-gray-400 uppercase tracking-widest">
          {recommendation.type}
        </span>
      </div>
      <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
        {recommendation.asset}
        <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-black transition-colors" />
      </h4>
      <p className="text-gray-500 text-sm leading-relaxed">
        {recommendation.reason}
      </p>
    </motion.div>
  );
}
