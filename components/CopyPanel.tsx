import React, { useState } from 'react';
import { ViralCopy } from '../types';

interface CopyPanelProps {
  copy: ViralCopy;
}

const CopyPanel: React.FC<CopyPanelProps> = ({ copy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `${copy.title}\n\n${copy.caption_body}\n\n${copy.hashtags.join(' ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-hesi-teal/30 border border-hesi-teal p-6 rounded-sm mt-8 relative group">
      <div className="absolute -top-3 left-4 bg-hesi-bg border border-hesi-teal px-2 text-xs font-mono text-hesi-accent flex items-center gap-2">
        <span>TIKTOK_OPTIMIZED // COPY_ENGINE</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-hesi-cream">{copy.title}</h3>
            <button 
              onClick={handleCopy}
              className="bg-hesi-teal hover:bg-hesi-accent/20 border border-hesi-teal text-xs font-mono px-3 py-1 rounded text-hesi-accent transition-colors"
            >
              {copied ? 'COPIED!' : '[COPY_CAPTION]'}
            </button>
          </div>
          
          <p className="whitespace-pre-wrap text-sm text-hesi-cream/70 font-sans leading-relaxed mb-4">
            {copy.caption_body}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {copy.hashtags.map(tag => (
              <span key={tag} className="text-hesi-accent text-xs font-mono">{tag}</span>
            ))}
          </div>
          <div className="flex gap-2 items-center">
            <div className="p-2 bg-hesi-bg/50 border border-hesi-teal/50 rounded text-xs font-mono text-hesi-cream/60 flex-grow">
              CTA: {copy.cta}
            </div>
             <div className="p-2 bg-pink-500/10 border border-pink-500/30 rounded text-xs font-mono text-pink-400 flex items-center gap-2">
              <span>🎵 {copy.suggested_audio}</span>
            </div>
          </div>
        </div>

        <div className="border-l border-hesi-teal/30 pl-8 flex flex-col justify-between">
           <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <h4 className="font-mono text-xs text-hesi-accent tracking-widest">VOICEOVER SCRIPT (15-30s)</h4>
              </div>
              <p className="font-mono text-sm text-hesi-cream leading-loose bg-black/20 p-4 rounded border border-hesi-teal/20">
                "{copy.voiceover_script}"
              </p>
           </div>
           
           <div className="mt-4 text-[10px] font-mono text-hesi-cream/30 text-right">
             EST_DURATION: ~22s
           </div>
        </div>
      </div>
    </div>
  );
};

export default CopyPanel;