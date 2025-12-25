import React from 'react';
import { WallpaperParams, WALLPAPER_STYLES, Quality, AspectRatio } from '../types';
import { ASPECT_RATIOS } from '../constants';
import { Wand2, Download, Layers, Smartphone, Sparkles, Zap, Image as ImageIcon } from 'lucide-react';

interface ControlPanelProps {
  params: WallpaperParams;
  setParams: React.Dispatch<React.SetStateAction<WallpaperParams>>;
  onEnhance: () => void;
  isEnhancing: boolean;
  isGenerating: boolean;
  onGenerate: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  params,
  setParams,
  onEnhance,
  isEnhancing,
  isGenerating,
  onGenerate
}) => {

  const handleChange = (key: keyof WallpaperParams, value: any) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      
      {/* Prompt Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center justify-between">
          <span>Prompt</span>
          <button 
            onClick={onEnhance}
            disabled={isEnhancing || !params.prompt}
            className="text-xs flex items-center gap-1 text-brand-400 hover:text-brand-300 disabled:opacity-50 transition-colors"
          >
            <Sparkles className="w-3 h-3" />
            {isEnhancing ? 'Enhancing...' : 'Magic Enhance'}
          </button>
        </label>
        <div className="relative group">
          <textarea
            value={params.prompt}
            onChange={(e) => handleChange('prompt', e.target.value)}
            placeholder="Describe your wallpaper... e.g. A futuristic neon city in rain"
            className="w-full h-32 bg-slate-800 border-2 border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none resize-none transition-all shadow-sm"
          />
          <div className="absolute bottom-3 right-3 text-xs text-slate-500">
            {params.prompt.length} chars
          </div>
        </div>
      </div>

      {/* Style Section */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Layers className="w-4 h-4" /> Style
        </label>
        <div className="flex flex-wrap gap-2">
          {WALLPAPER_STYLES.map(style => (
            <button
              key={style}
              onClick={() => handleChange('style', style)}
              className={`
                px-3 py-1.5 rounded-full text-sm font-medium transition-all border
                ${params.style === style 
                  ? 'bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-900/50' 
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-750'}
              `}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Aspect Ratio */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Smartphone className="w-4 h-4" /> Ratio
          </label>
          <div className="grid grid-cols-2 gap-2">
            {ASPECT_RATIOS.map((ratio) => (
              <button
                key={ratio.value}
                onClick={() => handleChange('aspectRatio', ratio.value)}
                className={`
                  flex items-center justify-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all
                  ${params.aspectRatio === ratio.value
                    ? 'bg-brand-900/40 border-brand-500 text-brand-100'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}
                `}
              >
                <span>{ratio.icon}</span>
                <span>{ratio.value}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quality */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <ImageIcon className="w-4 h-4" /> Quality
          </label>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleChange('quality', 'Standard')}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg border text-sm transition-all text-left
                ${params.quality === 'Standard'
                  ? 'bg-brand-900/40 border-brand-500 text-brand-100'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}
              `}
            >
              <Zap className="w-4 h-4" />
              <div>
                <div className="font-medium">Standard (Fast)</div>
                <div className="text-[10px] opacity-70">Gemini 2.5 Flash</div>
              </div>
            </button>
            <button
              onClick={() => handleChange('quality', 'High (2K)')}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg border text-sm transition-all text-left
                ${params.quality === 'High (2K)'
                  ? 'bg-purple-900/40 border-purple-500 text-purple-100'
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'}
              `}
            >
              <Sparkles className="w-4 h-4" />
              <div>
                <div className="font-medium">Pro (2K HD)</div>
                <div className="text-[10px] opacity-70">Gemini 3 Pro</div>
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating || !params.prompt}
        className={`
          mt-4 w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all transform active:scale-95
          ${isGenerating 
            ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white shadow-brand-900/50'}
        `}
      >
        {isGenerating ? (
          <>
            <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="w-5 h-5" />
            Generate Wallpaper
          </>
        )}
      </button>

    </div>
  );
};