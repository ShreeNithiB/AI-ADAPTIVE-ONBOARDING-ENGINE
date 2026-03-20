import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import ParticleBackground from './components/ParticleBackground';
import UploadPage from './pages/UploadPage';
import JDPage from './pages/JDPage';
import LoadingPage from './pages/LoadingPage';
import Dashboard from './pages/Dashboard';

function AppLayout() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("");
  const [results, setResults] = useState(null);

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col pt-12">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<UploadPage setFileState={setFile} setJdText={setJdText} setResults={setResults} />} />
          <Route path="/jd" element={file ? <JDPage jdText={jdText} setJdText={setJdText} /> : <Navigate to="/" />} />
          <Route path="/analyze" element={(file && jdText) ? <LoadingPage file={file} jdText={jdText} setResults={setResults} /> : <Navigate to="/" />} />
          <Route path="/dashboard" element={results ? <Dashboard results={results} /> : <Navigate to="/" />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ParticleBackground />
      <AppLayout />
    </Router>
  );
}

export default App;
