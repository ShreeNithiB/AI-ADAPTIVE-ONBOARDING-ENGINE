import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ChevronLeft, Sparkles } from 'lucide-react';

export default function JDPage({ jdText, setJdText }) {
  const navigate = useNavigate();
  const [focus, setFocus] = useState(false);

  const onNext = () => {
    if (jdText.trim()) {
      navigate('/analyze');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-[80vh] px-4 w-full"
    >
      {/* Top Navigation */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8">
        <button onClick={() => navigate('/')} className="text-gray-400 hover:text-white flex items-center transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" /> Back
        </button>
      </div>

      <div className="text-center mb-8">
        <motion.div 
          initial={{ rotate: -10, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          className="inline-flex items-center justify-center p-3 mb-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-500/20"
        >
          <Briefcase className="w-8 h-8 text-cyan-400" />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">
          Enter Job Description
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          Paste the target role requirements to compute the semantic gap.
        </p>
      </div>

      <div className={`w-full max-w-4xl relative transition-all duration-300 rounded-3xl ${focus ? 'glow-border ring-2 ring-indigo-500/50' : ''}`}>
        <textarea
          className="w-full h-64 md:h-80 bg-[#0d1117]/80 backdrop-blur-md border border-gray-700/50 rounded-3xl p-8 text-lg text-gray-200 focus:outline-none resize-none placeholder-gray-600 transition-colors focus:border-indigo-500/50"
          placeholder="Paste requirements here... e.g., 'Looking for a Senior Next.js developer with Docker experience...'"
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        />
        
        {/* Subtle decorative elements */}
        <div className="absolute top-4 right-4 flex space-x-2">
           <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
           <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
           <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
        </div>
      </div>

      <motion.div 
         initial={{ opacity: 0, y: 10 }} 
         animate={{ opacity: jdText.trim().length > 10 ? 1 : 0, y: jdText.trim().length > 10 ? 0 : 10 }} 
         className="mt-10"
      >
        <button 
          onClick={onNext}
          disabled={jdText.trim().length <= 10}
          className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-r from-indigo-600 to-purple-600 border border-transparent rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] focus:outline-none disabled:opacity-50"
        >
          <Sparkles className="mr-2 w-5 h-5 text-yellow-300" />
          Initialize Analysis Engine
        </button>
      </motion.div>
    </motion.div>
  );
}
