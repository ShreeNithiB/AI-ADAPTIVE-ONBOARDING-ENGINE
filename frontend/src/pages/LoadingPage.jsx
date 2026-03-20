import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function LoadingPage({ file, jdText, setResults }) {
  const navigate = useNavigate();
  const [loadingText, setLoadingText] = useState("Initializing neural array...");

  useEffect(() => {
    // Rotation of text to make it feel "active"
    const texts = [
      "Running multi-modal parser on Resume...",
      "Extracting latent semantic skills...",
      "Projecting candidate matrix onto Job Description...",
      "Calculating graph distances via Dijkstra...",
      "Optimizing adaptive roadmap..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % texts.length;
      setLoadingText(texts[i]);
    }, 1500);

    // Actual API Call
    const runAnalysis = async () => {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jd_text", jdText);

      try {
        const response = await fetch("http://localhost:8000/api/analyze", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        setResults(data);
        clearInterval(interval);
        
        // Slight delay so user sees "optimization"
        setTimeout(() => navigate('/dashboard'), 800);
      } catch (err) {
        console.error(err);
        clearInterval(interval);
        alert("API Error! Make sure FastAPI is running on port 8000.");
        navigate('/');
      }
    };

    runAnalysis();

    return () => clearInterval(interval);
  }, [file, jdText, navigate, setResults]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-[80vh] w-full"
    >
      <div className="relative w-40 h-40 mb-12 flex items-center justify-center">
        {/* Animated Rings */}
        <motion.div 
          className="absolute inset-0 border-t-2 border-r-2 border-blue-500 rounded-full glow-border"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-2 border-b-2 border-l-2 border-purple-500 rounded-full glow-border"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-4 border-t-2 border-l-2 border-cyan-400 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Core */}
        <motion.div 
          className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-full shadow-[0_0_20px_#fff]"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>

      {/* Dynamic Text */}
      <div className="h-8">
        <motion.p 
          key={loadingText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-xl font-medium text-blue-200 tracking-wide font-mono"
        >
          {loadingText}
        </motion.p>
      </div>

      {/* Progress Bar Visual (Fake) */}
      <div className="w-64 h-1 bg-gray-800 rounded-full mt-8 overflow-hidden">
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 7, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}
