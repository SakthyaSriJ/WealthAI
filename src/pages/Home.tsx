import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, TrendingUp, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen pt-16 bg-[#f9f9f9]">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-7xl font-sans font-bold leading-[0.9] tracking-tight text-black mb-8">
              INVESTMENT <br />
              <span className="text-gray-400">ADVISORY</span> <br />
              REIMAGINED.
            </h1>
            <p className="text-xl text-gray-500 mb-10 max-w-lg leading-relaxed">
              Harness the power of AI to build, optimize, and project your financial future with institutional-grade precision.
            </p>
            <div className="flex gap-4">
              <Link
                to="/risk"
                className="bg-black text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-gray-800 transition-all"
              >
                Get Started <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/market"
                className="bg-white text-black border border-gray-200 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all"
              >
                View Market
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 p-12">
              <div className="grid grid-cols-2 gap-6 h-full">
                <div className="bg-gray-50 rounded-3xl p-6 flex flex-col justify-between">
                  <Shield className="w-10 h-10 text-black" />
                  <div>
                    <div className="text-2xl font-bold">Safe</div>
                    <div className="text-sm text-gray-400">Risk Analysis</div>
                  </div>
                </div>
                <div className="bg-black rounded-3xl p-6 flex flex-col justify-between text-white">
                  <TrendingUp className="w-10 h-10" />
                  <div>
                    <div className="text-2xl font-bold">+12.4%</div>
                    <div className="text-sm text-gray-400">Avg. Return</div>
                  </div>
                </div>
                <div className="col-span-2 bg-gray-100 rounded-3xl p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold">AI Recommended</div>
                      <div className="text-xs text-gray-400">Portfolio Optimization</div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-2 h-8 bg-black rounded-full" style={{ height: `${i * 10}px` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Educational Insights Only</p>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto italic">
            "This system provides educational insights and not financial advice. All investments carry risk, and past performance is not indicative of future results."
          </p>
        </div>
      </section>
    </div>
  );
}
