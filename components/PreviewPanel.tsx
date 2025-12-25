import React from 'react';
import { GeneratedImage, GenerationStatus } from '../types';
import { Download, Share2, Maximize2, Loader2, ImageOff } from 'lucide-react';

interface PreviewPanelProps {
  image: GeneratedImage | null;
  status: GenerationStatus;
  onBack: () => void;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ image, status }) => {

  const handleDownload = () => {
    if (!image) return;
    const link = document.createElement('a');
    link.href = image.data;
    link.download = `novawall-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (!image) return;
    try {
      const blob = await (await fetch(image.data)).blob();
      const file = new File([blob], `novawall-${image.id}.png`, { type: blob.type });
      if (navigator.share) {
        await navigator.share({
          files: [file],
          title: 'Check out my AI Wallpaper!',
          text: `Created with NovaWall Gen: ${image.params.prompt}`,
        });
      }
    } catch (e) {
      console.error("Share failed", e);
    }
  };

  if (status === 'generating') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fade-in">
        <div className="relative">
          <div className="absolute inset-0 bg-brand-500 blur-xl opacity-20 animate-pulse"></div>
          <Loader2 className="w-16 h-16 text-brand-500 animate-spin relative z-10" />
        </div>
        <h2 className="mt-8 text-2xl font-bold text-white">Creating Masterpiece...</h2>
        <p className="mt-2 text-slate-400 max-w-md">
          The AI is dreaming up your wallpaper. This usually takes 5-10 seconds.
          <br/>
          <span className="text-xs opacity-50 mt-2 block">Tip: Higher quality modes take slightly longer.</span>
        </p>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-500 border-2 border-dashed border-slate-800 m-8 rounded-3xl bg-slate-900/20">
        <div className="p-6 bg-slate-900 rounded-full mb-6 shadow-inner">
          <ImageOff className="w-12 h-12 text-slate-600" />
        </div>
        <h3 className="text-xl font-semibold text-slate-300">No Wallpaper Generated Yet</h3>
        <p className="mt-2 max-w-sm">
          Use the controls on the left to describe and generate your first custom AI wallpaper.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950/50 backdrop-blur-sm relative animate-in fade-in duration-500">
      
      {/* Toolbar */}
      <div className="absolute top-0 inset-x-0 p-4 flex justify-between items-start z-20 bg-gradient-to-b from-slate-900/80 to-transparent pointer-events-none">
        <div className="pointer-events-auto flex gap-2 ml-auto">
          <button 
            onClick={handleShare}
            className="p-3 bg-slate-900/80 backdrop-blur text-white rounded-full hover:bg-brand-600 transition-colors shadow-lg border border-white/10"
            title="Share"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button 
            onClick={handleDownload}
            className="p-3 bg-brand-600 text-white rounded-full hover:bg-brand-500 transition-colors shadow-lg shadow-brand-900/50 border border-white/10"
            title="Download"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Image Container - centered and contained */}
      <div className="flex-1 overflow-hidden p-4 md:p-8 flex items-center justify-center">
        <img 
          src={image.data} 
          alt={image.params.prompt}
          className="max-h-full w-auto object-contain rounded-lg shadow-2xl ring-1 ring-white/10"
          style={{ 
            aspectRatio: image.params.aspectRatio.replace(':', '/')
          }}
        />
      </div>

      {/* Image Info Footer */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 z-10">
        <div className="flex justify-between items-end">
          <div className="max-w-[70%]">
            <h3 className="text-white font-medium truncate" title={image.params.prompt}>
              {image.params.prompt}
            </h3>
            <div className="flex gap-2 mt-1 text-xs text-slate-400">
              <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">{image.params.style}</span>
              <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">{image.params.aspectRatio}</span>
              <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">{image.params.quality}</span>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            {new Date(image.timestamp).toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};