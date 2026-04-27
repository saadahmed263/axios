'use client';

import React, { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Upload, AlertTriangle, Cpu, ChevronRight } from 'lucide-react';

export default function AxiosApp() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [image, setImage] = useState<string | null>(null);
  const [contextInput, setContextInput] = useState('');
  const [critique, setCritique] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setCritique(null);
      };
      reader.readAsDataURL(file);
    } else {
      setError('INVALID FORMAT. JPG OR PNG REQUIRED.');
    }
  };

  const executeCritique = async () => {
    if (!image) return;
    setIsLoading(true);
    setError(null);
    setCritique(null);

    try {
      const response = await fetch('/api/critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: image, context: contextInput }),
      });

      if (!response.ok) throw new Error('SYSTEM FAILURE. CHECK LOGS.');

      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setCritique(data.critique);
    } catch (err: any) {
      setError(err.message || 'AN UNKNOWN ERROR OCCURRED.');
    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // SCREEN 1: THE WELCOME TERMINAL
  // ==========================================
  if (showWelcome) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-zinc-300 font-mono selection:bg-orange-600 selection:text-white">
        <div className="max-w-2xl w-full border-2 border-zinc-800 bg-black p-10 md:p-16 relative">
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-orange-600"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange-600"></div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4 border-b border-zinc-800 pb-6">
              <Cpu className="w-10 h-10 text-orange-600" />
              <div>
                <h1 className="text-3xl font-bold tracking-tighter text-white uppercase">Axios Engine</h1>
                <p className="text-xs tracking-widest text-orange-600 uppercase">Visual Logic & Crit System v2.0</p>
              </div>
            </div>
            
            <div className="space-y-4 text-sm md:text-base text-zinc-400 font-sans">
              <p>
                <strong>This is a reality check for your 3D renders.</strong> 
              </p>
              <p>
                Upload your design concept and specify where it will be used. The engine will strip away the aesthetic polish and analyze the design purely for manufacturing viability, physical affordances, and contextual logic.
              </p>
            </div>

            <button 
              onClick={() => setShowWelcome(false)}
              className="mt-8 flex items-center justify-between w-full bg-zinc-100 text-zinc-950 font-bold py-4 px-6 uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-colors"
            >
              <span>Initialize Terminal</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // SCREEN 2: THE DIAGNOSTIC INTERFACE
  // ==========================================
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-mono p-4 md:p-8 flex flex-col md:flex-row gap-8 selection:bg-orange-600 selection:text-white">
      
      {/* LEFT PANEL: INPUT */}
      <div className="w-full md:w-1/3 flex flex-col gap-6">
        <div className="flex items-end justify-between border-b-2 border-zinc-800 pb-2 mb-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tighter text-white uppercase flex items-center gap-2">
              <Cpu className="w-6 h-6 text-orange-600" />
              AXIOS //
            </h1>
          </div>
          <button onClick={() => setShowWelcome(true)} className="text-xs text-zinc-500 hover:text-orange-500 uppercase tracking-widest transition-colors pb-1">
            [ EXIT ]
          </button>
        </div>

        {/* Drop Zone */}
        <div 
          className="border-2 border-dashed border-zinc-700 bg-zinc-900/50 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-orange-600 transition-colors relative h-64"
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/jpeg, image/png" 
            className="hidden" 
          />
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="Target" className="absolute inset-0 w-full h-full object-contain p-2 grayscale hover:grayscale-0 transition-all bg-black" />
          ) : (
            <div className="flex flex-col items-center text-center gap-2">
              <Upload className="w-8 h-8 text-zinc-600" />
              <span className="text-sm font-sans">Click or Drop Render Here<br/><span className="text-xs font-mono text-zinc-500">[ JPG / PNG ]</span></span>
            </div>
          )}
        </div>

        {/* Context Input */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Intended Environment</label>
          <input 
            type="text" 
            placeholder="e.g., Construction Site, Surgical Ward..." 
            value={contextInput}
            onChange={(e) => setContextInput(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 p-4 text-sm font-sans focus:outline-none focus:border-orange-600 text-white placeholder-zinc-700 rounded-none"
          />
        </div>

        {/* Action Button */}
        <button 
          onClick={executeCritique}
          disabled={!image || isLoading}
          className="w-full bg-zinc-100 text-zinc-950 font-bold py-4 uppercase tracking-widest hover:bg-orange-600 hover:text-white disabled:opacity-30 disabled:hover:bg-zinc-100 disabled:hover:text-zinc-950 transition-colors rounded-none"
        >
          {isLoading ? 'ANALYZING...' : 'RUN DIAGNOSTICS'}
        </button>

        {error && (
          <div className="text-orange-500 text-xs flex items-center gap-2 border border-orange-900/50 bg-orange-950/20 p-4 font-sans">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            {error}
          </div>
        )}
      </div>

      {/* RIGHT PANEL: OUTPUT */}
      <div className="w-full md:w-2/3 border border-zinc-800 bg-black p-6 md:p-10 min-h-[500px] overflow-y-auto relative">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10">
            <div className="w-48 h-1 bg-zinc-800 overflow-hidden mb-4">
              <div className="w-full h-full bg-orange-600 animate-pulse origin-left scale-x-0 animate-[loading_1.5s_ease-in-out_infinite]"></div>
            </div>
            <p className="text-orange-500 text-sm tracking-[0.2em] animate-pulse">EXTRACTING GEOMETRY...</p>
          </div>
     ) : critique ? (
          <div className="axios-markdown-override text-lg leading-relaxed text-zinc-300 font-sans">
            <ReactMarkdown>{critique}</ReactMarkdown>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-zinc-700 text-sm uppercase tracking-widest gap-4">
            <div className="w-16 h-16 border border-zinc-800 flex items-center justify-center">
              <Cpu className="w-6 h-6 opacity-20" />
            </div>
            Awaiting Image Data
          </div>
        )}
      </div>

<style dangerouslySetInnerHTML={{__html: `
        @keyframes loading {
          0% { transform: scaleX(0); transform-origin: left; }
          50% { transform: scaleX(1); transform-origin: left; }
          51% { transform: scaleX(1); transform-origin: right; }
          100% { transform: scaleX(0); transform-origin: right; }
        }

        /* BRUTE FORCE ORANGE HEADINGS */
        .axios-markdown-override h3 {
          color: #ea580c !important; 
          font-weight: 700 !important;
          text-transform: uppercase !important;
          font-size: 1.5rem !important;
          margin-top: 2.5rem !important;
          margin-bottom: 1rem !important;
          border-left: 4px solid #ea580c !important;
          padding-left: 1rem !important;
        }

        /* BRUTE FORCE ORANGE LABELS */
        .axios-markdown-override strong {
          color: #f97316 !important;
          font-weight: 700 !important;
          text-transform: uppercase !important;
          font-size: 0.75rem !important;
          letter-spacing: 0.1em !important;
          display: block !important;
          margin-bottom: 0.25rem !important;
        }

        /* CLEAN LIST SPACING */
        .axios-markdown-override ul {
          list-style-type: none !important;
          padding-left: 0 !important;
        }

        .axios-markdown-override li {
          margin-bottom: 1.5rem !important;
          border-bottom: 1px solid #27272a !important;
          padding-bottom: 1rem !important;
        }
      `}} />
    </div>
  );
}