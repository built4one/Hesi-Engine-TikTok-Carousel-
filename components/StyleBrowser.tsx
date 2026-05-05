import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HESI_STYLE_LIBRARY, VisualStyle } from '../constants';

interface StyleBrowserProps {
  selectedStyle: string;
  onSelect: (styleName: string) => void;
  onClose: () => void;
}

const CATEGORIES = ['All', 'Cinematic', 'Artistic', 'Retro', 'Digital', 'Illustration', 'Specialty'] as const;

const StyleBrowser: React.FC<StyleBrowserProps> = ({ selectedStyle, onSelect, onClose }) => {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStyles = useMemo(() => {
    return HESI_STYLE_LIBRARY.filter(style => {
      const matchesCategory = activeCategory === 'All' || style.category === activeCategory;
      const matchesSearch = style.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           style.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
    >
      <div className="bg-hesi-bg border border-hesi-border w-full max-w-5xl h-[80vh] flex flex-col rounded-lg overflow-hidden shadow-2xl">
        
        {/* HEADER */}
        <div className="p-6 border-b border-hesi-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Style <span className="text-hesi-primary">Library</span></h2>
            <p className="text-hesi-muted text-[10px] font-mono uppercase tracking-widest mt-1">Browse 100+ Visual Intelligence Presets</p>
          </div>
          <button 
            onClick={onClose}
            className="text-hesi-muted hover:text-white transition-colors p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        {/* CONTROLS */}
        <div className="p-4 bg-hesi-surface border-b border-hesi-border flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search styles (e.g. 'Neon', 'Oil', 'Retro')..."
              className="w-full bg-black border border-hesi-border rounded-sm px-4 py-2 text-sm text-white focus:outline-none focus:border-hesi-primary font-mono placeholder:text-hesi-muted/50"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-sm text-[10px] font-black tracking-widest uppercase transition-all whitespace-nowrap ${
                  activeCategory === cat 
                  ? 'bg-hesi-primary text-black' 
                  : 'bg-black text-hesi-muted hover:text-white border border-hesi-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStyles.map((style) => (
              <button
                key={style.id}
                onClick={() => {
                  onSelect(style.name);
                  onClose();
                }}
                className={`group relative p-4 rounded-lg border transition-all text-left flex flex-col h-full ${
                  selectedStyle === style.name 
                  ? 'bg-hesi-primary/10 border-hesi-primary shadow-glow' 
                  : 'bg-black/40 border-hesi-border hover:border-hesi-muted'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest ${
                    style.category === 'Cinematic' ? 'bg-blue-500/20 text-blue-400' :
                    style.category === 'Artistic' ? 'bg-purple-500/20 text-purple-400' :
                    style.category === 'Retro' ? 'bg-orange-500/20 text-orange-400' :
                    style.category === 'Digital' ? 'bg-cyan-500/20 text-cyan-400' :
                    style.category === 'Illustration' ? 'bg-green-500/20 text-green-400' :
                    'bg-pink-500/20 text-pink-400'
                  }`}>
                    {style.category}
                  </span>
                  {selectedStyle === style.name && (
                    <div className="w-2 h-2 bg-hesi-primary rounded-full shadow-glow"></div>
                  )}
                </div>
                <h3 className="text-white font-black uppercase tracking-tighter text-sm group-hover:text-hesi-primary transition-colors">
                  {style.name}
                </h3>
                <p className="text-hesi-muted text-[10px] mt-2 line-clamp-2 leading-relaxed">
                  {style.description}
                </p>
                
                {/* HOVER EFFECT DECOR */}
                <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-hesi-primary"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </div>
              </button>
            ))}
          </div>
          
          {filteredStyles.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-hesi-muted space-y-4">
              <span className="text-4xl">🕵️‍♂️</span>
              <p className="font-mono text-xs uppercase tracking-widest">No styles found matching your search.</p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 bg-black border-t border-hesi-border flex justify-between items-center">
          <span className="text-[10px] text-hesi-muted font-mono uppercase tracking-widest">
            Showing {filteredStyles.length} of {HESI_STYLE_LIBRARY.length} Styles
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-hesi-muted font-mono uppercase tracking-widest mr-2">Selected:</span>
            <span className="text-hesi-primary font-black text-xs uppercase tracking-widest">{selectedStyle}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StyleBrowser;
