import React from 'react';
import { RefreshCcw, Scroll, Flame, Target, Sparkles, ChevronRight, Wand2, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard({ data, onReset }) {
  const { profile_insight, market_insight, readiness, skills, gap, roadmap, missions, progress, reasoning } = data;

  const getHouseColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'expert': return 'text-hufflepuff'; 
      case 'advanced': return 'text-slytherin';
      case 'intermediate': return 'text-ravenclaw';
      case 'beginner': return 'text-gryffindor';
      default: return 'text-slate-400';
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full flex justify-center py-6">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-8 lg:col-span-1">
          {/* Readiness Card */}
          <motion.div variants={item} className="glass-card flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-magic/5 group-hover:bg-magic/10 transition-colors" />
            <h3 className="text-3xl font-bold mb-6 text-magic serif tracking-wide">Triwizard Readiness</h3>
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-[0_0_15px_rgba(211,166,37,0.5)]" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-surface border-magic/20" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" className="text-magic drop-shadow-2xl" strokeDasharray={`${Math.max(0, readiness) * 2.82} 282`} strokeLinecap="round" />
              </svg>
              <span className="absolute text-5xl font-black text-slate-100 serif">{readiness}%</span>
            </div>
            <p className="text-base text-slate-300 font-medium">Match with the ancient prophecy</p>
          </motion.div>

          {/* Insights Card */}
          <motion.div variants={item} className="glass-card flex flex-col gap-5">
            <h3 className="text-2xl font-bold flex items-center gap-2 serif text-magic"><Sparkles size={24} /> The Sorting Hat</h3>
            <div className="bg-gradient-to-r from-ravenclaw/30 to-transparent border-l-4 border-ravenclaw rounded-r-xl p-5">
              <p className="text-base text-blue-100 font-medium leading-relaxed">{profile_insight}</p>
            </div>
            <div className="bg-gradient-to-r from-slytherin/30 to-transparent border-l-4 border-slytherin rounded-r-xl p-5">
              <p className="text-base text-green-100 font-medium leading-relaxed">{market_insight}</p>
            </div>
          </motion.div>

          {/* Extracted Skills */}
          <motion.div variants={item} className="glass-card">
            <h3 className="text-xl font-bold mb-5 serif text-magic flex items-center gap-2"><Scroll size={20}/> Unveiled Spells</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((s, i) => (
                <div key={i} className="bg-surface/80 border border-magic/20 hover:border-magic/50 transition-colors rounded-xl px-4 py-2 flex flex-col shadow-lg">
                  <span className="font-bold text-slate-200">{s.skill}</span>
                  <span className={`text-xs uppercase font-bold tracking-wider ${getHouseColor(s.level)} mt-1`}>{s.level}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-8 lg:col-span-2">
          
          <motion.div variants={item} className="glass-card flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-br from-surface to-ravenclaw/20">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-4 border-magic shadow-[0_0_20px_rgba(211,166,37,0.4)] flex items-center justify-center bg-surface">
                <span className="text-3xl font-black text-magic serif">L{progress.level}</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold serif text-slate-100 mb-1">Wizarding Journey</h3>
                <p className="text-magic font-bold flex items-center gap-2 text-lg"><Flame size={20} /> {progress.xp} House Points</p>
              </div>
            </div>
            <button onClick={onReset} className="group flex items-center gap-2 text-base font-bold text-slate-300 hover:text-white transition-all bg-surface/50 border border-white/10 hover:border-magic/50 px-6 py-3 rounded-full shadow-lg">
              <RefreshCcw size={18} className="group-hover:rotate-180 transition-transform duration-500" /> Cast New Spell
            </button>
          </motion.div>

          {/* Gap Analysis */}
          <motion.div variants={item} className="glass-card grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-3 md:border-r border-magic/10 md:pr-6">
              <h4 className="text-lg font-bold text-gryffindor flex items-center gap-2 serif"><ShieldAlert size={20} /> Missing Spells</h4>
              <div className="flex flex-wrap gap-2">
                {gap.missing.length > 0 ? gap.missing.map((s, i) => <span key={i} className="px-3 py-1.5 bg-gryffindor/20 text-gryffindor font-bold rounded-lg text-sm border border-gryffindor/30 shadow-inner">{s}</span>) : <span className="text-sm text-slate-500 italic">None</span>}
              </div>
            </div>
            <div className="flex flex-col gap-3 md:border-r border-magic/10 md:pr-6">
              <h4 className="text-lg font-bold text-hufflepuff flex items-center gap-2 serif"><Target size={20} /> Weak Charms</h4>
              <div className="flex flex-wrap gap-2">
                {gap.weak.length > 0 ? gap.weak.map((s, i) => <span key={i} className="px-3 py-1.5 bg-hufflepuff/20 text-hufflepuff font-bold rounded-lg text-sm border border-hufflepuff/30 shadow-inner">{s}</span>) : <span className="text-sm text-slate-500 italic">None</span>}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-lg font-bold text-slytherin flex items-center gap-2 serif"><Sparkles size={20} /> Mastered Magic</h4>
              <div className="flex flex-wrap gap-2">
                {gap.strong.length > 0 ? gap.strong.map((s, i) => <span key={i} className="px-3 py-1.5 bg-slytherin/20 text-slytherin font-bold rounded-lg text-sm border border-slytherin/30 shadow-inner">{s}</span>) : <span className="text-sm text-slate-500 italic">None</span>}
              </div>
            </div>
          </motion.div>

          {/* Adaptive Roadmap */}
          <motion.div variants={item} className="glass-card flex flex-col flex-1 relative overflow-hidden">
            <h3 className="text-4xl font-bold mb-8 flex items-center gap-3 serif text-magic"><Wand2 size={32} /> The Ancient Roadmap</h3>
            
            {roadmap.length > 0 ? (
              <div className="relative pl-10 flex flex-col gap-10 py-4">
                <div className="absolute left-4 top-8 bottom-8 w-1 bg-gradient-to-b from-magic via-accent to-surface rounded-full shadow-[0_0_10px_rgba(211,166,37,0.5)]"></div>
                {roadmap.map((skill, idx) => {
                  const mission = missions.find(m => m.skill === skill);
                  const reason = reasoning[idx];
                  const isUnlocked = mission?.status === 'unlocked';
                  
                  return (
                    <div key={skill} className="relative group">
                      <div className={`absolute -left-[45px] top-6 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${isUnlocked ? 'bg-magic' : 'bg-surface'}`}>
                         <span className="text-[10px] font-black text-background">{idx + 1}</span>
                      </div>
                      
                      <div className={`p-6 rounded-3xl border-2 ${isUnlocked ? 'bg-gradient-to-br from-surface to-magic/10 border-magic/40 shadow-[0_0_30px_rgba(211,166,37,0.15)]' : 'bg-surface/40 border-white/5 opacity-60'} transition-all`}>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 gap-6">
                          <div>
                            <h4 className={`text-3xl font-bold flex items-center gap-3 serif mb-2 ${isUnlocked ? 'text-magic' : 'text-slate-400'}`}>
                              {skill}
                              {!isUnlocked && <span className="text-xs px-3 py-1 rounded-full bg-surface text-slate-400 border border-white/10 uppercase tracking-widest font-sans">Locked Spell</span>}
                            </h4>
                            <p className="text-lg text-slate-300 mt-2 font-medium leading-relaxed">{reason}</p>
                          </div>
                          
                          <div className={`flex flex-col items-center px-4 py-3 rounded-2xl whitespace-nowrap shadow-inner border border-white/5 ${isUnlocked ? 'bg-magic/20 text-magic' : 'bg-surface text-slate-600'}`}>
                            <span className="text-xs font-bold uppercase tracking-wider mb-1">Bounty</span>
                            <span className="font-black text-xl flex items-center gap-1">+{mission?.xp_reward || 0} HP</span>
                          </div>
                        </div>
                        
                        {isUnlocked && (
                          <button className="mt-6 w-full py-4 bg-gradient-to-r from-magic to-accent hover:from-accent hover:to-magic transition-all duration-500 rounded-2xl text-white font-bold flex items-center justify-center gap-2 text-xl shadow-[0_0_20px_rgba(211,166,37,0.4)] hover:shadow-[0_0_30px_rgba(155,89,182,0.6)] group/btn serif">
                            Commence Training <ChevronRight size={24} className="group-hover/btn:translate-x-2 transition-transform" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 flex flex-col items-center text-center text-slate-400">
                <Sparkles size={64} className="text-magic mb-6 animate-pulse" />
                <p className="text-3xl text-slate-200 font-bold serif mb-4">The Prophecy is Fulfilled!</p>
                <p className="text-xl">You possess all the requirements. Go claim the magic!</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
