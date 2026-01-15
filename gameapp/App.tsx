
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import { encodeToCode, decodeFromCode } from './utils/codec';

type Mode = 'encode' | 'decode';

const App: React.FC = () => {
  const [mode, setMode] = useState<Mode>('encode');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (mode === 'encode') {
      setOutput(encodeToCode(input));
    } else {
      setOutput(decodeFromCode(input));
    }
  }, [input, mode]);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearAll = () => {
    setInput('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 md:py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            Transform Text into <span className="text-indigo-400">Digital Pulse</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Convert your messages into a sequence of numeric codes. A fun, simple way to share information or learn about digital character encoding.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex justify-center mb-8 p-1 bg-slate-800/50 rounded-xl w-fit mx-auto border border-slate-700">
          <button
            onClick={() => { setMode('encode'); setInput(''); }}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              mode === 'encode' 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Encode Text
          </button>
          <button
            onClick={() => { setMode('decode'); setInput(''); }}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              mode === 'decode' 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Decode Code
          </button>
        </div>

        {/* Input/Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {mode === 'encode' ? 'Original Message' : 'Digital Code'}
              </label>
              <button 
                onClick={clearAll}
                className="text-xs text-slate-500 hover:text-indigo-400 transition-colors"
              >
                Clear
              </button>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mode === 'encode' ? "Type your message here (Arabic or English)..." : "Paste numeric codes here (e.g., 72 101 108 108 111)..."}
              className={`w-full h-48 bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none ${mode === 'decode' ? 'mono-font text-sm tracking-widest' : 'text-lg'}`}
            />
          </div>

          {/* Output Panel */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {mode === 'encode' ? 'Generated Code' : 'Decoded Result'}
              </label>
              <button 
                onClick={handleCopy}
                disabled={!output}
                className={`flex items-center gap-2 px-3 py-1 rounded-md text-xs font-bold transition-all ${
                  copied 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 active:scale-95'
                } disabled:opacity-30 disabled:cursor-not-allowed`}
              >
                {copied ? (
                  <><svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> Copied!</>
                ) : (
                  <><svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg> Copy Result</>
                )}
              </button>
            </div>
            <div className={`w-full h-48 bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 overflow-auto break-words select-all whitespace-pre-wrap ${mode === 'encode' ? 'mono-font text-sm tracking-widest leading-relaxed' : 'text-lg'}`}>
              {output || (
                <span className="text-slate-600 italic">
                  {mode === 'encode' ? 'Code will appear here...' : 'Original text will appear here...'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Feature Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-slate-800 pt-12">
          <div>
            <div className="bg-indigo-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h4 className="text-white font-bold mb-2">Private Sharing</h4>
            <p className="text-slate-500 text-sm">Send messages that look like numbers. Only those with moucode can easily read them.</p>
          </div>
          <div>
            <div className="bg-indigo-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2 2 2 0 012 2v.657M16.5 7.605L18 4.5m-1 8.5h.5a2 2 0 012 2v.5a2 2 0 002 2 2 2 0 012 2v.1a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 012 19.5v-13A2.5 2.5 0 014.5 4h1a2 2 0 012 2v.605" />
              </svg>
            </div>
            <h4 className="text-white font-bold mb-2">Universal Support</h4>
            <p className="text-slate-500 text-sm">Full support for Arabic, English, symbols, and even emojis via Unicode mapping.</p>
          </div>
          <div>
            <div className="bg-indigo-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h4 className="text-white font-bold mb-2">Educational Tool</h4>
            <p className="text-slate-500 text-sm">Understand how computers store text as numerical data in a practical, fun way.</p>
          </div>
        </div>
      </main>

      <footer className="py-8 px-4 border-t border-slate-800 bg-slate-900 text-center">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} <span className="text-indigo-400 font-semibold">moucode</span>. 
          Built for the future of creative messaging.
        </p>
      </footer>
    </div>
  );
};

export default App;
