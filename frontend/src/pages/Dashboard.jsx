import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Target, Zap, AlertTriangle, ArrowRight, BookOpen, CheckCircle } from 'lucide-react';

export default function Dashboard({ results }) {
  const navigate = useNavigate();

  if (!results) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white">
        <h2>No data found!</h2>
        <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-purple-600 rounded">Go Home</button>
      </div>
    );
  }

  const { extracted_resume_skills, extracted_jd_skills, skill_gaps, learning_pathway } = results;

  // Derive Readiness Score (simple match count metric)
  const totalRequired = extracted_jd_skills.length || 1;
  const missingCount = skill_gaps.missing_skills.length;
  const matchCount = totalRequired - missingCount;
  const readinessRaw = (matchCount / totalRequired) * 100;
  const readiness = Math.min(Math.max(readinessRaw, 0), 100).toFixed(0);

  // Animations
  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="p-4 md:p-8 w-full max-w-7xl mx-auto min-h-[90vh]"
      variants={containerVars} initial="hidden" animate="show"
    >
      <div className="flex justify-between items-end mb-10 pb-6 border-b border-gray-800">
        <div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Analysis Complete</h1>
          <p className="text-gray-400 mt-2">Semantic matching and pathway generated successfully.</p>
        </div>
        <button className="px-5 py-2 glass-panel hover:bg-white/10 text-white rounded-lg transition" onClick={() => navigate('/')}>
          Start Over
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Data Review */}
        <div className="col-span-1 flex flex-col gap-6">
          
          {/* Readiness Score */}
          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent pointer-events-none" />
            <h3 className="text-gray-400 font-semibold mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-indigo-400" /> Role Readiness</h3>
            <div className="flex items-center space-x-4">
              <div className="text-6xl font-black text-white">{readiness}%</div>
              {readiness > 70 ? (
                <span className="text-green-400 text-sm font-semibold bg-green-400/10 px-3 py-1 rounded-full">Strong Fit</span>
              ) : (
                <span className="text-yellow-400 text-sm font-semibold bg-yellow-400/10 px-3 py-1 rounded-full">Gap Detected</span>
              )}
            </div>
            <div className="w-full bg-gray-800 h-2 rounded-full mt-6">
               <motion.div 
                  className="h-2 bg-indigo-500 rounded-full" 
                  initial={{ width: 0 }} 
                  animate={{ width: `${readiness}%` }} 
                  transition={{ duration: 1.5, ease: "easeOut" }} 
               />
            </div>
          </motion.div>

          {/* Validated Skills */}
          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-gray-400 font-semibold mb-4 flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-green-400" /> Validated Skills</h3>
            <div className="flex flex-wrap gap-2">
              {extracted_resume_skills.map((s, i) => (
                <div key={i} className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-300 rounded-lg text-sm transition hover:bg-green-500/20">
                  {s.skill}
                </div>
              ))}
              {extracted_resume_skills.length === 0 && <span className="text-gray-600">No core skills parsed.</span>}
            </div>
          </motion.div>

          {/* Missing Skills */}
          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-gray-400 font-semibold mb-4 flex items-center"><AlertTriangle className="w-5 h-5 mr-2 text-red-400" /> Missing Concepts</h3>
            <div className="flex flex-wrap gap-2">
              {skill_gaps.missing_skills.map((s, i) => (
                <div key={i} className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-300 rounded-lg text-sm transition hover:bg-red-500/20">
                  {s}
                </div>
              ))}
              {skill_gaps.missing_skills.length === 0 && <span className="text-green-500 font-bold">100% Match!</span>}
            </div>
          </motion.div>

        </div>

        {/* Right Column: Roadmap */}
        <div className="col-span-1 lg:col-span-2">
          <motion.div variants={itemVars} className="glass-panel p-8 rounded-2xl h-full backdrop-blur-xl border border-gray-700/50">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center"><Zap className="text-yellow-400 mr-2" /> Topo-Sorted Learning Path</h2>
              {learning_pathway.length > 0 && <span className="text-xs font-mono bg-blue-500/20 text-blue-300 px-3 py-1 rounded border border-blue-500/30 glow-border">AI GENERATED</span>}
            </div>

            {learning_pathway.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 opacity-50 mb-4" />
                <h3 className="text-xl text-gray-300 font-bold">Candidate is fully equipped!</h3>
                <p className="text-gray-500 mt-2">No learning path required for this role.</p>
              </div>
            ) : (
              <div className="space-y-6 relative border-l border-gray-700/50 ml-4 pl-8 py-2">
                {learning_pathway.map((step, i) => (
                  <motion.div 
                    key={i} 
                    variants={itemVars}
                    className="relative p-6 bg-gray-900/40 hover:bg-gray-800/60 rounded-xl border border-gray-800 hover:border-indigo-500/30 transition-all duration-300 group"
                  >
                    {/* Graph Node Dot */}
                    <div className="absolute -left-[45px] top-6 w-6 h-6 rounded-full bg-gray-900 border-4 border-indigo-500 group-hover:bg-indigo-400 group-hover:shadow-[0_0_15px_#818cf8] transition-all z-10" />
                    
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-bold text-white tracking-wide">{step.skill}</h4>
                      <div className="flex items-center text-xs font-mono text-gray-400 bg-black/40 px-2 py-1 rounded">
                        <BookOpen className="w-3 h-3 mr-1" /> Difficulty: {step.estimated_difficulty}
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-indigo-500/5 border border-indigo-500/20 rounded-lg group-hover:bg-indigo-500/10 transition-colors">
                      <div className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase mb-1">AI Context Trace</div>
                      <p className="text-sm text-gray-300 leading-relaxed font-mono">
                        {step.reasoning}
                      </p>
                    </div>

                  </motion.div>
                ))}
              </div>
            )}
            
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
