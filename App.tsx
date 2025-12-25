import React, { useState, useEffect } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { HistoryBar } from './components/HistoryBar';
import { WallpaperParams, GeneratedImage, GenerationStatus } from './types';
import { generateWallpaper, enhancePrompt } from './services/gemini';
import { Download, Sparkles, Layout, History as HistoryIcon, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<WallpaperParams>({
    prompt: '',
    style: 'Realistic',
    aspectRatio: '9:16',
    quality: 'Standard',
  });

  const [status, setStatus] = useState<GenerationStatus>('idle');
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load history from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('nova_wall_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load history", e);
    }
  }, []);

  // Save history when updated
  useEffect(() => {
    localStorage.setItem('nova_wall_history', JSON.stringify(history));
  }, [history]);

  const handleGenerate = async () => {
    if (!params.prompt.trim()) {
      setErrorMsg("Please enter a prompt description.");
      return;
    }

    setStatus('generating');
    setErrorMsg(null);
    setShowHistory(false); // Close history on mobile to show preview

    try {
      const base64Image = await generateWallpaper(params);
      
      const newImage: GeneratedImage = {
        id: crypto.randomUUID(),
        data: base64Image,
        params: { ...params },
        timestamp: Date.now(),
      };

      setCurrentImage(newImage);
      setHistory(prev => [newImage, ...prev].slice(0, 20)); // Keep last 20
      setStatus('success');
    } catch (error: any) {
      console.error("Generation failed:", error);
      setStatus('error');
      setErrorMsg(error.message || "Failed to generate wallpaper. Please try again.");
    }
  };

  const handleEnhancePrompt = async () => {
    if (!params.prompt.trim()) return;
    setStatus('enhancing');
    try {
      const enhanced = await enhancePrompt(params.prompt, params.style);
      setParams(prev => ({ ...prev, prompt: enhanced }));
      setStatus('idle');
    } catch (e) {
      console.error(e);
      setStatus('idle'); // Fail silently for enhancement
    }
  };

  const handleSelectHistory = (img: GeneratedImage) => {
    setCurrentImage(img);
    setParams(img.params);
    setShowHistory(false);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 backdrop-blur flex items-center justify-between px-4 sm:px-6 shrink-0 z-20">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-brand-600 rounded-lg">
            <Layout className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            NovaWall
          </h1>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors relative"
          aria-label="Toggle History"
        >
          <HistoryIcon className="w-6 h-6 text-slate-400" />
          {history.length > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-500 rounded-full border-2 border-slate-900"></span>
          )}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative">
        
        {/* Left Panel: Controls */}
        <div className="w-full md:w-[400px] flex-shrink-0 border-r border-slate-800 bg-slate-900/30 flex flex-col overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-8">
            <ControlPanel 
              params={params} 
              setParams={setParams} 
              onEnhance={handleEnhancePrompt}
              isEnhancing={status === 'enhancing'}
              isGenerating={status === 'generating'}
              onGenerate={handleGenerate}
            />
            
            {errorMsg && (
              <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-start gap-3 text-red-200 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className={`
          absolute inset-0 md:static md:flex-1 bg-slate-950 transition-transform duration-300 z-10
          ${showHistory ? 'md:translate-x-0' : ''} 
          flex flex-col
        `}>
          <PreviewPanel 
            image={currentImage} 
            status={status}
            onBack={() => {}} // Not needed in split view, maybe for mobile overlay if implemented differently
          />
        </div>

        {/* History Overlay / Drawer */}
        <div className={`
          absolute inset-y-0 right-0 w-full sm:w-80 bg-slate-900 border-l border-slate-800 shadow-2xl transform transition-transform duration-300 z-30
          ${showHistory ? 'translate-x-0' : 'translate-x-full'}
        `}>
           <HistoryBar 
             history={history} 
             onSelect={handleSelectHistory} 
             onClose={() => setShowHistory(false)}
             currentId={currentImage?.id}
           />
        </div>
      </main>
    </div>
  );
};

export default App;