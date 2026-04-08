import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ProjectionData } from '../types';

interface ProjectionChartProps {
  data: ProjectionData[];
}

export default function ProjectionChart({ data }: ProjectionChartProps) {
  return (
    <div className="h-[400px] w-full bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-6">Performance Projection</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="year" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
            label={{ value: 'Years', position: 'insideBottom', offset: -5, fontSize: 12, fill: '#9CA3AF' }}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            formatter={(value: number) => [`$${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`, 'Value']}
          />
          <Area 
            type="monotone" 
            dataKey="upper" 
            stroke="none" 
            fill="#f3f4f6" 
            fillOpacity={0.5} 
          />
          <Area 
            type="monotone" 
            dataKey="lower" 
            stroke="none" 
            fill="#f3f4f6" 
            fillOpacity={0.5} 
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#000000" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorValue)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
