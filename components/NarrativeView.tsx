import React from 'react';
import { NarrativePackage } from '../types';

interface NarrativeViewProps {
  narrative: NarrativePackage;
}

const NarrativeView: React.FC<NarrativeViewProps> = ({ narrative }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* LEFT: SCRIPT */}
      <div className="bg-black border border-hesi-border rounded-sm p-6 shadow-soft">
        <div className="flex justify-between items-center mb-4 border-b border-hesi-border pb-2">
          <h3 className="text-[10px] font-black tracking-widest text-hesi-muted uppercase">CAPTION / SCRIPT</h3>
          <button 
            onClick={() => navigator.clipboard.writeText(narrative.copy_final)}
            className="text-[10px] font-black tracking-widest uppercase bg-hesi-card hover:bg-hesi-primary hover:text-black text-white px-3 py-1.5 rounded-sm transition-colors"
          >
            COPY TEXT
          </button>
        </div>
        <div className="font-serif text-sm text-white whitespace-pre-wrap leading-relaxed italic">
          {narrative.copy_final}
        </div>
      </div>

      {/* RIGHT: METADATA & HOOKS */}
      <div className="space-y-6">
        
        {/* On Screen Text */}
        <div className="bg-black border border-hesi-border rounded-sm p-6">
           <h3 className="text-[10px] font-black tracking-widest text-hesi-muted uppercase mb-4">TEXT OVERLAYS</h3>
           <div className="grid grid-cols-2 gap-2">
              <div className="bg-hesi-surface p-3 rounded-sm text-center border border-hesi-border">
                <span className="block text-[9px] font-black tracking-widest text-hesi-muted uppercase mb-2">Frame 1 (Title)</span>
                <span className="text-hesi-primary font-black text-lg leading-tight">{narrative.on_screen_text.s1}</span>
              </div>
              <div className="bg-hesi-surface p-3 rounded-sm text-center border border-hesi-border">
                <span className="block text-[9px] font-black tracking-widest text-hesi-muted uppercase mb-2">Frame 2 (Infographic)</span>
                <span className="text-white font-mono text-xs">{narrative.on_screen_text.s2}</span>
              </div>
           </div>
        </div>

        {/* Hooks & Tags */}
        <div className="bg-black border border-hesi-border rounded-sm p-6">
          <div className="mb-4">
             <h3 className="text-[10px] font-black tracking-widest text-hesi-muted uppercase mb-2">ALTERNATE HOOKS</h3>
             <ul className="space-y-2">
               <li className="text-xs text-white font-serif italic bg-hesi-surface p-3 rounded-sm border border-hesi-border/50">{narrative.captions.A}</li>
               <li className="text-xs text-white font-serif italic bg-hesi-surface p-3 rounded-sm border border-hesi-border/50">{narrative.captions.B}</li>
             </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-black tracking-widest text-hesi-muted uppercase mb-2">HASHTAGS</h3>
            <div className="flex flex-wrap gap-1">
              {narrative.hashtags.map(tag => (
                <span key={tag} className="text-[10px] font-black tracking-widest uppercase text-black bg-hesi-primary px-2 py-1 rounded-sm border border-hesi-primary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NarrativeView;