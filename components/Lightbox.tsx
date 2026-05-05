import React, { useState } from 'react';
import { SceneFrame } from '../types';

interface LightboxProps {
  frame: SceneFrame | null;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ frame, onClose }) => {
  const [showSafeZones, setShowSafeZones] = useState(false);

  if (!frame || !frame.imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-xl" onClick={onClose}>
      <div className="max-w-5xl w-full flex flex-col gap-4 h-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center pb-2">
          <div className="flex items-center gap-4">
            <div className="text-white font-bold tracking-widest text-sm uppercase">
              FRAME 0{frame.id} <span className="text-hesi-muted mx-2">/</span> <span className="text-hesi-primary">{frame.type}</span>
            </div>
            <button
              onClick={() => setShowSafeZones(!showSafeZones)}
              className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${showSafeZones ? 'bg-hesi-secondary text-white border-hesi-secondary shadow-[0_0_10px_rgba(255,0,85,0.5)]' : 'bg-transparent text-hesi-muted border-hesi-border hover:border-white hover:text-white'}`}
            >
              {showSafeZones ? 'HIDE TIKTOK UI' : 'SHOW TIKTOK UI'}
            </button>
          </div>
          <button 
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="flex-grow flex items-center justify-center overflow-hidden relative">
          <div className="relative h-full aspect-[9/16] max-w-full rounded-lg overflow-hidden shadow-2xl border border-white/10">
            <img 
              src={frame.imageUrl} 
              alt="Full size render" 
              className="w-full h-full object-cover"
            />
            
            {/* TikTok Safe Zone Overlay */}
            {showSafeZones && (
              <div className="absolute inset-0 pointer-events-none z-10">
                {/* Top UI (Following/For You) */}
                <div className="absolute top-0 left-0 right-0 h-[10%] bg-gradient-to-b from-black/60 to-transparent flex justify-center items-start pt-8">
                  <div className="flex gap-4 text-white/80 font-bold text-sm">
                    <span>Following</span>
                    <span className="text-white border-b-2 border-white pb-1">For You</span>
                  </div>
                </div>

                {/* Right Side Buttons */}
                <div className="absolute right-2 bottom-[20%] flex flex-col items-center gap-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full border border-white/50"></div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </div>
                    <span className="text-white text-xs font-bold">1.2M</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18z"/></svg>
                    </div>
                    <span className="text-white text-xs font-bold">4.5K</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg>
                    </div>
                    <span className="text-white text-xs font-bold">89K</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/></svg>
                    </div>
                    <span className="text-white text-xs font-bold">12K</span>
                  </div>
                </div>

                {/* Bottom Caption Area */}
                <div className="absolute bottom-0 left-0 right-0 h-[25%] bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-4 pb-6">
                  <div className="text-white font-bold text-base mb-1">@hesitween</div>
                  <div className="text-white/90 text-sm line-clamp-2 mb-2">
                    This is where the caption goes. It can take up to two lines before the "See more" button appears. #nba #basketball
                  </div>
                  <div className="flex items-center gap-2 text-white/80 text-xs font-bold">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                    Original Sound - HesiTween
                  </div>
                </div>

                {/* Safe Zone Border Overlay */}
                <div className="absolute inset-0 border-[2px] border-dashed border-hesi-primary/50 m-4 mb-[25%] mr-[15%] pointer-events-none flex items-center justify-center">
                  <span className="text-hesi-primary/30 font-bold text-4xl tracking-widest uppercase -rotate-45">SAFE ZONE</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-hesi-surface rounded-lg p-4 border border-hesi-border shadow-soft">
          <p className="font-mono text-hesi-text text-xs leading-relaxed">
            <span className="text-hesi-primary font-bold uppercase mr-2">Prompt:</span>
            {frame.basePrompt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;