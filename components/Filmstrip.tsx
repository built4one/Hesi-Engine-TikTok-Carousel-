import React from 'react';
import { SceneFrame } from '../types';

interface FilmstripProps {
  frames: SceneFrame[];
  onFrameClick: (frame: SceneFrame) => void;
}

const Filmstrip: React.FC<FilmstripProps> = ({ frames, onFrameClick }) => {
  return (
    <div className="w-full relative">
      <div className="flex gap-6 overflow-x-auto pb-8 pt-4 px-1 snap-x scrollbar-thin scrollbar-thumb-hesi-border scrollbar-track-hesi-bg">
        {frames.map((frame, index) => (
          <div 
            key={frame.id} 
            className="flex-shrink-0 relative group snap-center cursor-pointer transition-all duration-300 hover:-translate-y-1"
            style={{ width: 'clamp(220px, 18vw, 320px)' }}
            onClick={() => frame.status === 'COMPLETE' ? onFrameClick(frame) : null}
          >
            {/* Frame Label */}
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-[10px] font-black tracking-widest text-hesi-muted uppercase">Frame 0{frame.id}</span>
              <span className="text-[10px] font-black tracking-widest uppercase text-black bg-hesi-primary px-1.5 py-0.5 rounded-sm">{frame.type}</span>
            </div>

            {/* Main Content Area - 9:16 Aspect Ratio */}
            <div className={`
              aspect-[9/16] w-full rounded-sm overflow-hidden border 
              ${frame.status === 'PENDING' ? 'bg-black border-hesi-border border-dashed' : 
                frame.status === 'GENERATING' ? 'bg-hesi-surface border-hesi-primary' :
                'bg-black border-hesi-border hover:border-hesi-primary shadow-glow'}
              relative transition-all
            `}>
              
              {/* Image State */}
              {frame.status === 'COMPLETE' && frame.imageUrl ? (
                <img 
                  src={frame.imageUrl} 
                  alt={frame.fullPrompt} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                  {frame.status === 'GENERATING' ? (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-hesi-primary border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-[10px] font-black tracking-widest text-hesi-primary animate-pulse uppercase">RENDERING...</span>
                    </div>
                  ) : (
                    <span className="text-[10px] font-black tracking-widest text-hesi-muted uppercase opacity-50">
                      {frame.status === 'FAILED' ? 'Generation Failed' : 'Pending'}
                    </span>
                  )}
                </div>
              )}

              {/* Hover Overlay */}
              {frame.status === 'COMPLETE' && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                   <div className="bg-white/10 backdrop-blur-md rounded-full p-3 border border-white/20">
                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                   </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Filmstrip;