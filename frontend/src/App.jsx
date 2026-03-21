import React, { useState } from 'react';
import UploadScreen from './components/UploadScreen';
import Dashboard from './components/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2 } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState('upload');
  const [data, setData] = useState(null);

  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col items-center bg-[#07090e]">
      {/* Hogwarts / Magical Background decorations */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-30%] left-[-20%] w-[80vw] h-[80vw] bg-ravenclaw/40 rounded-full blur-[150px] pointer-events-none" 
      />
      <motion.div 
        animate={{ rotate: -360, scale: [1, 1.2, 1] }} 
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-30%] right-[-20%] w-[70vw] h-[70vw] bg-slytherin/30 rounded-full blur-[150px] pointer-events-none" 
      />
      <div className="absolute top-[20%] left-[60%] w-[30vw] h-[30vw] bg-magic/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      
      {/* Starry overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none mix-blend-overlay"></div>
      
      <main className="w-full max-w-7xl px-4 py-12 z-10 flex flex-col items-center justify-center min-h-screen">
        <AnimatePresence mode="wait">
          {appState === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "backOut" }}
              className="w-full flex justify-center"
            >
              <UploadScreen setAppState={setAppState} setData={setData} />
            </motion.div>
          )}

          {appState === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.2 }}
              className="flex flex-col items-center gap-10 bg-surface/80 p-16 rounded-3xl backdrop-blur-2xl border border-magic/30 shadow-[0_0_80px_rgba(211,166,37,0.2)]"
            >
              <div className="relative flex items-center justify-center">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute w-32 h-32 border-4 border-dashed border-magic/40 rounded-full" 
                />
                <motion.div 
                  animate={{ rotate: -360 }} 
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute w-24 h-24 border-4 border-accent/40 rounded-full" 
                />
                <Wand2 size={40} className="text-magic animate-pulse" />
                <Sparkles size={20} className="absolute top-0 right-0 text-magic animate-bounce" />
              </div>
              <div className="text-center mt-8">
                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-magic to-accent animate-pulse mb-3 serif">
                  The Sorting Hat is Deliberating...
                </h2>
                <p className="text-slate-300 text-lg">Analyzing your magical aura and comparing it to the prophecy.</p>
              </div>
            </motion.div>
          )}

          {appState === 'dashboard' && data && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "backOut" }}
              className="w-full"
            >
              <Dashboard data={data} onReset={() => {
                setData(null);
                setAppState('upload');
              }} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
