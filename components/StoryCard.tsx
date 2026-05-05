import React from 'react';
import { StoryPick } from '../types';

interface StoryCardProps {
  story: StoryPick;
  onSelect: (story: StoryPick) => void;
  isSelected?: boolean;
  isDisabled?: boolean;
}

const StoryCard: React.FC<StoryCardProps> = ({ story, onSelect, isSelected, isDisabled }) => {
  return (
    <div 
      onClick={() => !isDisabled && onSelect(story)}
      className={`
        relative overflow-hidden rounded-sm border transition-all duration-300 flex flex-col h-full
        ${isDisabled ? 'opacity-30 cursor-not-allowed bg-black border-hesi-border' : 'cursor-pointer bg-hesi-surface'}
        ${isSelected 
          ? 'ring-2 ring-hesi-primary border-transparent shadow-glow scale-[1.01]' 
          : 'border-hesi-border hover:border-hesi-primary/50 hover:shadow-soft'}
      `}
    >
      <div className="p-6 flex flex-col h-full">
         {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-sm bg-black text-hesi-primary text-xs font-black border border-hesi-border">
                {story.rank}
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest text-hesi-secondary bg-hesi-secondary/10 px-2 py-1 rounded-sm border border-hesi-secondary/20">
                {story.timing_window}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-black bg-hesi-primary px-2 py-1 rounded-sm border border-hesi-primary">
                {story.category}
              </span>
            </div>
          </div>
          
          {/* Score */}
          <div className="flex flex-col items-end">
            <span className={`text-3xl font-black leading-none ${story.score.total > 15 ? 'text-hesi-primary' : 'text-white'}`}>
              {story.score.total}
            </span>
            <span className="text-[9px] font-black text-hesi-muted uppercase tracking-widest">HEAT</span>
          </div>
        </div>

        {/* Title & Hook */}
        <h3 className={`text-xl font-black mb-2 leading-tight uppercase tracking-tight ${isSelected ? 'text-hesi-primary' : 'text-white'}`}>
          {story.headline}
        </h3>
        
        <p className="text-sm text-hesi-muted italic mb-6 border-l-2 border-hesi-primary pl-3 font-serif">
          "{story.one_line_hook}"
        </p>

        <div className="mt-auto space-y-4">
           {/* Tags */}
           <div className="flex flex-wrap gap-2">
             {story.why_it_hits.map((hit, i) => (
               <span key={i} className="text-[10px] font-bold tracking-wider uppercase bg-black border border-hesi-border px-2 py-1 rounded-sm text-hesi-text">
                 {hit}
               </span>
             ))}
           </div>

           {/* Metadata Box */}
           <div className="bg-black rounded-sm p-3 text-xs border border-hesi-border space-y-2 font-mono">
             <div>
               <span className="block text-[10px] font-bold text-hesi-muted uppercase mb-1 tracking-widest">Aesthetic Style</span>
               <span className="text-hesi-primary">
                 {story.style && story.style !== 'Auto (Story Default)' ? story.style : story.aesthetic_style}
               </span>
             </div>
             <div>
               <span className="block text-[10px] font-bold text-hesi-muted uppercase mb-1 tracking-widest">Visual Concept</span>
               <span className="text-hesi-text">{story.visual_seed}</span>
             </div>
             <div>
                <span className="block text-[10px] font-bold text-hesi-muted uppercase mb-1 tracking-widest">Angle</span>
                <span className="text-hesi-text">{story.hesi_angle}</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;