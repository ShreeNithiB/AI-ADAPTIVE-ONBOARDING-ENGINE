import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, ArrowRight, BrainCircuit, Network, Zap } from 'lucide-react';

export default function UploadPage({ setFileState, setJdText, setResults }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    // Wipe previous session when landing on home page
    setFileState(null);
    if (setJdText) setJdText("");
    if (setResults) setResults(null);
  }, [setFileState, setJdText, setResults]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const onNext = () => {
    if (file) {
      setFileState(file);
      navigate('/jd');
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-start min-h-screen pt-12 pb-24 px-4 w-full"
    >
      {/* Hero Section */}
      <motion.div variants={fadeUp} initial="hidden" animate="show" className="text-center mb-12 max-w-3xl mx-auto">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-purple-500/20"
        >
          <BrainCircuit className="w-10 h-10 text-purple-400" />
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 pb-2">
          CogniRoute AI
        </h1>
        <p className="text-gray-300 text-lg md:text-xl font-medium leading-relaxed">
          The ultimate AI-Adaptive Onboarding Engine. We replace static, one-size-fits-all training modules by mathematically calculating the shortest learning pathway between what you know, and what the role demands.
        </p>
      </motion.div>

      {/* Upload Box */}
      <motion.div 
        variants={fadeUp} initial="hidden" animate="show"
        className={`relative w-full max-w-2xl p-10 md:p-14 rounded-3xl transition-all duration-300 glass-panel border-2 border-dashed z-10 ${dragActive ? 'border-purple-500 glow-border bg-purple-500/10' : 'border-gray-700 hover:border-indigo-500/50 hover:bg-white/[0.02]'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" className="hidden" accept=".pdf" onChange={handleChange} />
        <div className="flex flex-col items-center justify-center text-center cursor-pointer">
          {file ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
              <FileText className="w-16 h-16 text-indigo-400 mb-4" />
              <p className="text-2xl font-bold text-white tracking-wide">{file.name}</p>
              <p className="text-md text-indigo-300 mt-2">Resume secured. Ready for semantic parsing.</p>
            </motion.div>
          ) : (
            <>
              <motion.div 
                animate={{ y: [0, -10, 0] }} 
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <UploadCloud className="w-20 h-20 text-gray-500 mb-6 drop-shadow-lg" />
              </motion.div>
              <h3 className="text-3xl font-extrabold text-white mb-3 tracking-tight">Upload Your Resume</h3>
              <p className="text-gray-400 text-lg">Drag & Drop a PDF, or click to browse files</p>
            </>
          )}
        </div>
      </motion.div>

      {/* Proceed Button */}
      <motion.div 
         initial={{ opacity: 0, y: 20 }} 
         animate={{ opacity: file ? 1 : 0, y: file ? 0 : 20 }} 
         className="mt-12 z-10"
      >
        <button 
          onClick={onNext}
          disabled={!file}
          className="group relative flex items-center justify-center px-10 py-5 text-lg font-black tracking-wide text-white transition-all duration-300 bg-indigo-600 rounded-full hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:shadow-[0_0_35px_rgba(79,70,229,0.7)] disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
        >
          Define Job Requirements
          <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </button>
      </motion.div>

      {/* Description / Features Section */}
      <div className="mt-24 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 w-full">
        {/* Card 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass-panel p-8 rounded-2xl hover:bg-gray-800/50 transition-colors border border-gray-800"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
            <BrainCircuit className="w-6 h-6 text-blue-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Multi-Modal Parsing</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            We don't search for strict keywords. Our AI extracts explicit and <i>implicit</i> semantic knowledge variables from your unstructured CV data.
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-panel p-8 rounded-2xl hover:bg-gray-800/50 transition-colors border border-gray-800 group"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
            <Network className="w-6 h-6 text-purple-400 group-hover:rotate-180 transition-transform duration-700" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Graph-RAG Theory</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            Skills are mapped as Directed Acyclic Graphs (DAGs). We calculate the exact mathematical delta between your current capabilities and the targeted role.
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="glass-panel p-8 rounded-2xl hover:bg-gray-800/50 transition-colors border border-gray-800"
        >
          <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-6">
            <Zap className="w-6 h-6 text-green-400" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Dijkstra's Optimization</h3>
          <p className="text-gray-400 leading-relaxed text-sm">
            If a required skill depends on a technology you already mastered, edge weights drop. We bypass redundant tutorials, maximizing your time-to-productivity.
          </p>
        </motion.div>
      </div>

    </motion.div>
  );
}
