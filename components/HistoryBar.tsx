import React from 'react';
import { GeneratedImage } from '../types';
import { X, Clock, Trash2 } from 'lucide-react';

interface HistoryBarProps {
  history: GeneratedImage[];
  onSelect: (img: GeneratedImage) => void;
  onClose: () => void;
  currentId?: string;
}

export const HistoryBar: React.FC<HistoryBarProps> = ({ history, onSelect, onClose, currentId }) => {
  
  const handleClearHistory = () => {
    if (confirm('Clear all history?')) {
      localStorage.removeItem('nova_wall_history');
      window.location.reload();
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-100">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
        <div className="flex items-center gap-2 font-semibold">
          <Clock className="w-4 h-4 text-brand-400" />
          History
          <span className="text-xs font-normal text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
            {history.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {history.length > 0 && (
             <button 
             onClick={handleClearHistory}
             className="p-2 hover:bg-red-900/30 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
             title="Clear History"
           >
             <Trash2 className="w-4 h-4" />
           </button>
          )}
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {history.length === 0 ? (
          <div className="text-center text-slate-500 py-10">
            <p className="text-sm">No wallpapers yet.</p>
          </div>
        ) : (
          history.map((img) => (
            <div 
              key={img.id}
              onClick={() => onSelect(img)}
              className={`
                group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all
                ${currentId === img.id ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-transparent hover:border-slate-600'}
              `}
            >
              <img 
                src={img.data} 
                alt={img.params.prompt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                <p className="text-xs text-white line-clamp-2 font-medium">{img.params.prompt}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{img.params.style}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};