import React, { useState } from 'react';

function App() {
  const [file, setFile] = useState(null);
  const [jdText, setJdText] = useState("We are looking for a developer experienced in React and Next.js, with strong JavaScript fundamentals.");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleAnalyze = async () => {
    if (!file || !jdText) {
      alert("Please provide both a Resume (PDF) and a Job Description.");
      return;
    }

    setLoading(true);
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
    } catch (error) {
      console.error("Error connecting to API", error);
      alert("Failed to connect to backend. Make sure it is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight">AI-Adaptive Onboarding</h1>
          <p className="mt-2 text-gray-500 text-lg">Upload a candidate's resume and job description to generate a dynamic learning path.</p>
        </div>

        {/* Inputs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-3">1. Upload Resume (PDF)</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition">
              <input type="file" accept="application/pdf" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-3">2. Job Description</h2>
            <textarea 
              className="w-full h-32 border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste JD text here..."
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button 
            onClick={handleAnalyze} 
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105 disabled:opacity-50"
          >
            {loading ? "Analyzing Context..." : "Generate Adaptive Roadmap"}
          </button>
        </div>

        {/* Results */}
        {results && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 animate-fade-in-up">
            <h2 className="text-2xl font-bold border-b pb-4 mb-6 text-gray-800">Analysis Results</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Skills Extracted */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3 hover:text-blue-600 transition">Candidate Skills Validated</h3>
                <div className="flex flex-wrap gap-2">
                  {results.extracted_resume_skills.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">✓ {s.skill}</span>
                  ))}
                  {results.extracted_resume_skills.length === 0 && <span className="text-gray-400">No matching skills found.</span>}
                </div>
              </div>

              {/* Skill Gaps */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-3 hover:text-red-500 transition">Skill Deficit Detected</h3>
                <div className="flex flex-wrap gap-2">
                  {results.skill_gaps.missing_skills.map((s, i) => (
                    <span key={i} className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">✗ {s}</span>
                  ))}
                  {results.skill_gaps.missing_skills.length === 0 && <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">100% Match! No gaps.</span>}
                </div>
                {results.skill_gaps.missing_skills.length > 0 && <p className="text-sm text-gray-500 mt-2">Severity: <span className="font-bold">{results.skill_gaps.severity}</span></p>}
              </div>
            </div>

            {/* Adaptive Roadmap */}
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                🛣️ Adaptive Learning Roadmap
              </h3>
              {results.learning_pathway.length > 0 ? (
                <div className="space-y-4">
                  {results.learning_pathway.map((step, i) => (
                    <div key={i} className="flex flex-col md:flex-row bg-blue-50/50 rounded-xl p-5 border border-blue-100 shadow-sm relative overflow-hidden group hover:bg-blue-50 transition">
                      
                      <div className="flex items-center gap-4 w-full md:w-1/3 mb-2 md:mb-0">
                         <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-md group-hover:scale-110 transition-transform">{step.step}</div>
                         <h4 className="text-xl font-bold text-blue-900">{step.skill}</h4>
                      </div>
                      
                      <div className="flex-1 md:pl-6 md:border-l-2 md:border-blue-200 flex flex-col justify-center">
                         <p className="text-sm text-gray-600 font-medium">
                           <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded text-xs mr-2 font-bold uppercase tracking-wide">AI Trace</span> 
                           {step.reasoning}
                         </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-green-50 text-green-800 p-6 rounded-xl border border-green-200 text-center">
                  <p className="font-bold text-lg">Candidate is fully equipped for this role. No learning path required!</p>
                </div>
              )}
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
