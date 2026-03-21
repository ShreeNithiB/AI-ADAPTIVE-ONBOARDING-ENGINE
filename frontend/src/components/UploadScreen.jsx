import React, { useState } from 'react';
import { Scroll, Wand2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function UploadScreen({ setAppState, setData }) {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResume(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!resume || !jd.trim()) {
      setError('You must provide both the sacred Resume (PDF) and the required Spells (Job Description).');
      return;
    }
    
    setError('');
    setAppState('analyzing');

    try {
      const formData = new FormData();
      formData.append('resume', resume);
      formData.append('jd', jd);

      const response = await axios.post('http://127.0.0.1:8000/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setData(response.data);
      setAppState('dashboard');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.detail) {
        setError(err.response.data.detail);
      } else {
        setError('A dark curse disrupted the analysis! Is the backend running?');
      }
      setAppState('upload');
    }
  };

  return (
    <div className="w-full max-w-4xl glass-card flex flex-col items-center p-12 gap-8 relative overflow-hidden group border-magic/30">
      
      <div className="text-center z-10 relative">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-magic/10 border border-magic/30 text-magic text-sm font-bold mb-6 italic">
          <Sparkles size={16} /> Discover Your Magical Path
        </motion.div>
        <h1 className="text-6xl font-extrabold gradient-text mb-6 pb-2 serif tracking-wide">Sorting Hat Analytics</h1>
        <p className="text-slate-300 text-xl font-light">Surrender your resume and the target incantations (Job Description) to the Sorting Hat. It shall reveal your destiny and the trials ahead! ⚡️</p>
      </div>

      <div className="w-full space-y-6 z-10 relative mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Box */}
          <div className="w-full flex-col flex h-full">
            <label className="w-full h-full flex flex-col items-center justify-center p-10 bg-surface/50 text-magic rounded-3xl border-2 border-dashed border-magic/40 cursor-pointer hover:bg-magic/10 hover:border-magic/80 transition-all duration-300 shadow-[0_0_30px_rgba(211,166,37,0.1)]">
              <Scroll size={64} className="mb-4 text-magic/80" strokeWidth={1.5} />
              <span className="text-xl font-bold text-center mb-2 text-slate-100 serif">
                {resume ? resume.name : "Place your magical parchment here"}
              </span>
              <span className="text-sm text-slate-400 font-medium">PDF formats only, Muggle</span>
              <input type='file' className="hidden" accept=".pdf" onChange={handleFileChange} />
            </label>
          </div>

          {/* JD Input */}
          <div className="w-full h-full flex flex-col">
            <label className="text-magic font-bold mb-2 ml-2 serif text-lg">Target Prophecy (Requirements)</label>
            <div className="relative h-full">
              <textarea
                className="w-full h-48 bg-surface/50 border-2 border-magic/20 rounded-3xl p-6 text-slate-200 focus:outline-none focus:border-magic/60 transition-all resize-none shadow-inner placeholder-slate-600 font-medium"
                placeholder="Paste the sacred job description here..."
                value={jd}
                onChange={(e) => setJd(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-gryffindor font-bold z-10 bg-gryffindor/10 px-6 py-3 rounded-xl border border-gryffindor/30 text-lg">
          {error}
        </motion.p>
      )}

      <button
        onClick={handleAnalyze}
        className="z-10 mt-4 group relative w-full sm:w-auto overflow-hidden rounded-full bg-gradient-to-r from-magic to-accent px-12 py-5 font-bold text-white transition-all hover:scale-[1.05] active:scale-[0.95] flex justify-center shadow-[0_0_40px_rgba(211,166,37,0.6)]"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
        <span className="relative flex items-center justify-center gap-3 text-xl serif tracking-wider">
          <Wand2 size={24} /> Reveal My Destiny
        </span>
      </button>
    </div>
  );
}
