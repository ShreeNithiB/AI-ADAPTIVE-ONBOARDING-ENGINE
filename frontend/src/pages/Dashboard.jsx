import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Target, Zap, AlertTriangle, ArrowRight, BookOpen, CheckCircle, Clock, Youtube, Link as LinkIcon, Code, Gauge, Flame, ChevronDown, ChevronUp, CheckSquare, Square } from 'lucide-react';

export default function Dashboard({ results }) {
  const navigate = useNavigate();

  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [expandedReasoning, setExpandedReasoning] = useState(new Set());

  if (!results) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-white bg-slate-900">
        <h2>No data found!</h2>
        <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-purple-600 rounded">Go Home</button>
      </div>
    );
  }

  const { extracted_jd_skills, skill_gaps, adaptive_roadmap } = results;
  const learning_pathway = adaptive_roadmap?.learning_path || [];
  const readiness = adaptive_roadmap?.readiness_score || 0;
  
  const user_profile = adaptive_roadmap?.user_skill_profile || [];
  const total_time = adaptive_roadmap?.total_time || "0 hrs";
  const optimized_time = adaptive_roadmap?.optimized_time || "0 hrs";
  const time_saved = adaptive_roadmap?.time_saved || "0%";

  const totalSteps = learning_pathway.length;
  const completedCount = completedSteps.size;
  const progressPercent = totalSteps === 0 ? 100 : Math.round((completedCount / totalSteps) * 100);

  const toggleStep = (stepId) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepId)) newCompleted.delete(stepId);
    else newCompleted.add(stepId);
    setCompletedSteps(newCompleted);
  };

  const toggleReasoning = (stepId) => {
    const newExpanded = new Set(expandedReasoning);
    if (newExpanded.has(stepId)) newExpanded.delete(stepId);
    else newExpanded.add(stepId);
    setExpandedReasoning(newExpanded);
  };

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
      className="p-4 md:p-8 w-full max-w-7xl mx-auto min-h-screen pt-24"
      variants={containerVars} initial="hidden" animate="show"
    >
      {/* Sticky Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 text-white font-bold">
            <Zap className="w-5 h-5 text-indigo-400" />
            <span>Curriculum Progress</span>
          </div>
          <div className="flex items-center space-x-4 flex-1 max-w-xl mx-4">
            <div className="flex-1 bg-gray-800 h-2.5 rounded-full overflow-hidden">
               <motion.div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5 }}
               />
            </div>
            <span className="text-sm font-mono text-gray-300 font-bold">{progressPercent}%</span>
          </div>
          <button className="px-4 py-1.5 text-sm glass-panel hover:bg-white/10 text-white rounded-lg transition" onClick={() => navigate('/')}>
            Restart
          </button>
        </div>
      </div>

      <div className="mb-10 pb-6 border-b border-gray-800">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Adaptive AI Roadmap</h1>
        <p className="text-gray-400 mt-2">Highly personalized graph-based curriculum generated from your profile.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Data Review */}
        <div className="col-span-1 flex flex-col gap-6">
          
          {/* Time Optimization Banner */}
          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl relative overflow-hidden group border border-teal-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent pointer-events-none" />
            <h3 className="text-gray-400 font-semibold mb-6 flex items-center"><Flame className="w-5 h-5 mr-2 text-teal-400" /> Time Optimization</h3>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                 <div className="text-xs text-gray-500 font-mono tracking-wider">ESTIMATED</div>
                 <div className="text-2xl text-gray-400 font-bold line-through drop-shadow-md">{total_time}</div>
               </div>
               <div>
                 <div className="text-xs text-green-400 font-mono font-bold tracking-wider">OPTIMIZED</div>
                 <div className="text-3xl text-green-400 font-black drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">{optimized_time}</div>
               </div>
            </div>
            {time_saved !== "0%" && (
               <div className="mt-4 w-full bg-green-500/20 border border-green-500/30 text-green-300 font-bold text-center py-2 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(74,222,128,0.1)]">
                 <Clock className="w-4 h-4 mr-2" /> Time Reduced by {time_saved}
               </div>
            )}
          </motion.div>

          {/* User Skill Profile Panel */}
          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl border border-blue-500/10">
            <h3 className="text-gray-400 font-semibold mb-4 flex items-center"><Gauge className="w-5 h-5 mr-2 text-blue-400" /> User Skill Profile</h3>
            <div className="flex flex-col gap-4">
              {user_profile.map((s, i) => {
                const confPercent = Math.round(s.confidence * 100);
                const colorTheme = s.level === 'Strong' ? 'green' : s.level === 'Moderate' ? 'yellow' : 'red';
                const bgColors = {
                  green: 'bg-green-500',
                  yellow: 'bg-yellow-500',
                  red: 'bg-red-500'
                };
                const textColors = {
                  green: 'text-green-400',
                  yellow: 'text-yellow-400',
                  red: 'text-red-400'
                };
                
                return (
                  <div key={i} className="flex flex-col p-3 bg-gray-800/40 border border-gray-700/50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-200 font-medium">{s.skill}</span>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-${colorTheme}-500/10 border border-${colorTheme}-500/20 ${textColors[colorTheme]}`}>
                        {s.level}
                      </span>
                    </div>
                    <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                       <motion.div 
                          className={`h-full ${bgColors[colorTheme]}`} 
                          initial={{ width: 0 }} 
                          animate={{ width: `${confPercent}%` }} 
                          transition={{ duration: 1 }} 
                       />
                    </div>
                    <div className="text-right text-[10px] text-gray-500 mt-1 font-mono">{confPercent}% Confident</div>
                  </div>
                );
              })}
              {user_profile.length === 0 && <span className="text-gray-600 italic">No profile data extracted.</span>}
            </div>
          </motion.div>

          <motion.div variants={itemVars} className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
            <h3 className="text-gray-400 font-semibold mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-indigo-400" /> Job Readiness</h3>
            <div className="flex items-center space-x-4">
              <div className="text-5xl font-black text-white">{readiness}%</div>
              {readiness > 70 ? (
                <span className="text-indigo-400 text-sm font-semibold bg-indigo-400/10 px-3 py-1 rounded-full">Strong Fit</span>
              ) : (
                <span className="text-pink-400 text-sm font-semibold bg-pink-400/10 px-3 py-1 rounded-full">Gap Detected</span>
              )}
            </div>
          </motion.div>

        </div>

        {/* Right Column: Roadmap */}
        <div className="col-span-1 lg:col-span-2">
          <motion.div variants={itemVars} className="p-2 h-full">
            <div className="flex items-center justify-between mb-8 px-2">
              <h2 className="text-2xl font-bold text-white flex items-center"><Zap className="text-indigo-400 mr-2" /> Topo-Sorted Roadmap</h2>
              {learning_pathway.length > 0 && <span className="text-xs font-mono bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded border border-indigo-500/40 glow-border">AI GENERATED</span>}
            </div>

            {learning_pathway.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center glass-panel rounded-2xl">
                <CheckCircle className="w-16 h-16 text-green-500 opacity-50 mb-4" />
                <h3 className="text-xl text-gray-300 font-bold">Candidate is fully equipped!</h3>
                <p className="text-gray-500 mt-2">No learning path required for this role.</p>
              </div>
            ) : (
              <div className="space-y-6 relative border-l-2 border-slate-800 ml-4 pl-8 py-2">
                {learning_pathway.map((step, i) => {
                  const isCompleted = completedSteps.has(step.step);
                  const isExpanded = expandedReasoning.has(step.step);
                  
                  return (
                  <motion.div 
                    key={i} 
                    variants={itemVars}
                    className={`relative p-6 rounded-2xl border transition-all duration-300 group ${isCompleted ? 'bg-green-900/10 border-green-500/30' : 'bg-slate-800/40 hover:bg-slate-800/60 border-slate-700 hover:border-indigo-500/40 shadow-lg'}`}
                  >
                    {/* Graph Node Dot */}
                    <div className={`absolute -left-[45px] top-8 w-6 h-6 rounded-full border-4 transition-all z-10 flex items-center justify-center ${isCompleted ? 'bg-green-500 border-green-800 shadow-[0_0_15px_#22c55e]' : 'bg-slate-900 border-indigo-500 group-hover:bg-indigo-400 group-hover:shadow-[0_0_15px_#818cf8]'}`}>
                       <span className="text-[10px] font-bold text-white tracking-tighter">{step.step}</span>
                    </div>
                    
                    {/* Header Row */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start">
                        <button onClick={() => toggleStep(step.step)} className="mr-4 mt-1 focus:outline-none transition group-hover:scale-110">
                          {isCompleted ? <CheckSquare className="w-6 h-6 text-green-400" /> : <Square className="w-6 h-6 text-slate-500 group-hover:text-indigo-400" />}
                        </button>
                        <div>
                          <h4 className={`text-xl font-bold tracking-wide transition-colors ${isCompleted ? 'text-gray-400 line-through' : 'text-white'}`}>
                            {step.skill} 
                          </h4>
                          <p className="text-sm text-indigo-300 mt-1 flex items-center">
                            {step.level}
                            {step.fast_track && <span className="ml-3 text-[10px] bg-green-500/20 text-green-400 border border-green-500/40 px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center shadow-[0_0_8px_rgba(74,222,128,0.2)]"><Zap className="w-3 h-3 mr-1" /> Fast-Tracked</span>}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 items-end">
                        <div className="flex items-center text-xs font-mono text-gray-300 bg-slate-900/60 px-2.5 py-1.5 rounded-lg border border-slate-700/50">
                          <Clock className="w-3.5 h-3.5 mr-1.5 text-teal-400" /> 
                          {step.fast_track ? (
                             <span><span className="line-through text-gray-500 mr-2">{step.estimated_hours}h</span><span className="text-teal-300 font-bold">{step.optimized_hours}h</span></span>
                          ) : (
                             <span>{step.estimated_hours}h</span>
                          )}
                        </div>
                        <div className="flex items-center text-xs font-mono text-gray-400">
                          Priority: <span className="text-white ml-1 font-bold">{step.reasoning.priority}</span>
                        </div>
                      </div>
                    </div>

                    <p className={`text-sm mb-5 ${isCompleted ? 'text-gray-500' : 'text-gray-300'}`}>{step.why_this_skill}</p>

                    {/* Middle Row: Objectives & Resources */}
                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-all ${isCompleted ? 'opacity-50' : 'opacity-100'}`}>
                      <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <h5 className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase mb-3 lg:mb-4 flex items-center">Key Objectives</h5>
                        <ul className="text-sm text-gray-300 space-y-2">
                           {step.learning_objectives?.map((obj, idx) => (
                             <li key={idx} className="flex items-start"><ArrowRight className="w-4 h-4 mr-2 text-slate-500 flex-shrink-0 mt-0.5" /><span>{obj}</span></li>
                           ))}
                        </ul>
                      </div>

                      <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-700/50">
                        <h5 className="text-[10px] font-bold tracking-widest text-purple-400 uppercase mb-3 lg:mb-4 flex items-center">Curated Resources</h5>
                        <div className="flex flex-col space-y-3 pl-1">
                           {step.resources?.youtube && (
                             <a href={step.resources.youtube} target="_blank" rel="noreferrer" className="flex items-center text-sm text-gray-300 hover:text-white transition group/link">
                               <div className="p-1.5 rounded-md bg-red-500/10 text-red-400 mr-3 group-hover/link:bg-red-500/20"><Youtube className="w-4 h-4" /></div>
                               High-Yield Video
                             </a>
                           )}
                           {step.resources?.documentation && (
                             <a href={step.resources.documentation} target="_blank" rel="noreferrer" className="flex items-center text-sm text-gray-300 hover:text-white transition group/link">
                               <div className="p-1.5 rounded-md bg-blue-500/10 text-blue-400 mr-3 group-hover/link:bg-blue-500/20"><LinkIcon className="w-4 h-4" /></div>
                               Core Documentation
                             </a>
                           )}
                           {step.resources?.practice && (
                             <a href={step.resources.practice} target="_blank" rel="noreferrer" className="flex items-center text-sm text-gray-300 hover:text-white transition group/link">
                               <div className="p-1.5 rounded-md bg-green-500/10 text-green-400 mr-3 group-hover/link:bg-green-500/20"><Code className="w-4 h-4" /></div>
                               Practice Sandbox
                             </a>
                           )}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Reasoning Panel */}
                    <div className="mt-4">
                      <button 
                        onClick={() => toggleReasoning(step.step)}
                        className="w-full flex items-center justify-between p-3 bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700/30 rounded-lg transition-colors"
                      >
                        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">AI Reasoning Context</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </button>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }} 
                            animate={{ height: "auto", opacity: 1 }} 
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="p-4 bg-slate-900/80 border border-slate-700/50 rounded-b-lg mt-1">
                              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                                 Dependency Edge: <span className="text-indigo-300">{step.reasoning?.dependency?.length ? step.reasoning.dependency.join(" → ") : "None"}</span> <br/>
                                 Missing in User Profile: <span className="text-yellow-300">{step.reasoning?.missing ? "True" : "False"}</span> <br/>
                                 JD Requirement: <span className="text-teal-300">{step.reasoning?.required_in_jd ? "True" : "False"}</span> <br/>
                                 Impact Matrix: <span className="text-purple-300">{step.reasoning.learning_impact}</span>
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Step Checkpoints & Projects Interleaves */}
                    {step.checkpoint && (
                        <div className="mt-6 -mx-2 sm:-mx-6 px-4 sm:px-8 py-5 bg-gradient-to-r from-teal-900/30 to-blue-900/10 border-y border-teal-500/20 shadow-inner">
                           <h5 className="text-[11px] font-bold tracking-widest text-teal-400 uppercase mb-3 flex items-center"><CheckCircle className="w-4 h-4 mr-2"/> Validation Checkpoint</h5>
                           <div className="space-y-2">
                              {step.checkpoint.map((cp, idx) => (
                                <div key={idx} className="flex flex-col bg-slate-900/50 p-3 rounded border border-slate-800">
                                   <div className="text-xs text-gray-400 font-mono mb-1">Question {idx+1}</div>
                                   <div className="text-sm text-gray-200">{cp}</div>
                                </div>
                              ))}
                           </div>
                        </div>
                    )}
                    
                    {step.project && (
                        <div className="mt-6 -mx-2 sm:-mx-6 px-4 sm:px-8 py-6 bg-gradient-to-r from-purple-900/30 to-indigo-900/10 border-y border-purple-500/30 shadow-[inset_0_4px_20px_rgba(0,0,0,0.2)]">
                           <h5 className="text-[11px] font-bold tracking-widest text-purple-400 uppercase mb-2 flex items-center"><Code className="w-4 h-4 mr-2"/> Integration Mini-Project</h5>
                           <div className="mt-3 bg-slate-900/80 p-4 rounded-xl border border-purple-500/20 flex items-center">
                              <div>
                                 <p className="text-base text-gray-200 font-bold mb-1">"{step.project.project}"</p>
                                 <p className="text-xs font-mono text-purple-300">Level: {step.project.difficulty}</p>
                              </div>
                           </div>
                        </div>
                    )}
                  </motion.div>
                );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
