import React, { useState, useEffect } from 'react';
import { SceneFrame, AppState, StoryPick } from './types';
import StoryCard from './components/StoryCard';
import NarrativeView from './components/NarrativeView';
import Filmstrip from './components/Filmstrip';
import Lightbox from './components/Lightbox';
import TerminalLog from './components/TerminalLog';
import { scoutViralStories, runCopyEngine } from './services/directorService';
import { generateHesiVisual } from './services/imageService';

import StyleBrowser from './components/StyleBrowser';
import { AnimatePresence } from 'motion/react';

const INITIAL_FRAMES: SceneFrame[] = [
  { id: 1, type: 'HOOK', basePrompt: '', visualDirection: '', fullPrompt: '', bakedText: '', imageUrl: null, status: 'PENDING' },
  { id: 2, type: 'MOMENT', basePrompt: '', visualDirection: '', fullPrompt: '', bakedText: '', imageUrl: null, status: 'PENDING' },
];

type ScoutType = 'MAINSTREAM' | 'LESSER_KNOWN' | 'OFF_COURT' | 'CUSTOM';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [showStyleBrowser, setShowStyleBrowser] = useState(false);
  const [globalStyle, setGlobalStyle] = useState('Auto (Story Default)');
  const [state, setState] = useState<AppState>({
    topic: '',
    phase: 'INPUT',
    stories: [],
    selectedStory: null,
    narrative: null,
    frames: INITIAL_FRAMES,
    logs: ['System ready.', 'Waiting for input...'],
    error: null,
    isAutoPilot: false,
  });
  const [lightboxFrame, setLightboxFrame] = useState<SceneFrame | null>(null);

  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(hasKey);
      } else {
        setHasApiKey(true); // Fallback if not in AI Studio environment
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true); // Assume success to avoid race condition
    }
  };

  const addLog = (msg: string) => {
    setState(prev => ({ ...prev, logs: [msg, ...prev.logs].slice(0, 50) }));
  };

  // --- ENGINE CORE ---

  const executeScout = async (type: ScoutType, searchTopic: string = "", autoPick: boolean = false) => {
    setState(prev => ({ ...prev, phase: 'SCOUTING', topic: searchTopic, error: null, stories: [], isAutoPilot: autoPick }));
    addLog(`Running Scout: [${type}] ${searchTopic || ''}...`);
    addLog("Searching the web for the latest stories...");

    try {
      const stories = await scoutViralStories(type, searchTopic, autoPick);
      if (stories.length === 0) throw new Error("No stories found.");
      
      setState(prev => ({ ...prev, stories }));
      addLog(`Scout returned ${stories.length} stor${stories.length === 1 ? 'y' : 'ies'}.`);

      if (autoPick) {
        // Auto-Pilot: Pick the #1 Ranked Story immediately
        const topStory = stories[0];
        addLog(`Auto-Pilot: Selecting #1 Story "${topStory.headline}"`);
        handleStorySelect(topStory, true);
      }

    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, phase: 'INPUT', error: err.message, isAutoPilot: false }));
      addLog(`Error: ${err.message}`);
    }
  };

  const handleStorySelect = async (story: StoryPick, autoContinue: boolean = false) => {
    setState(prev => ({ ...prev, selectedStory: story, phase: 'NARRATIVE', error: null }));
    addLog(`Generating Narrative Package for: ${story.headline}`);

    try {
      const narrative = await runCopyEngine(story);
      setState(prev => ({ ...prev, narrative }));
      addLog("Narrative Locked.");

      if (autoContinue) {
        addLog("Auto-Pilot: Initiating Visual Render...");
        // Small delay to let state update
        setTimeout(() => handleGenerateVisuals(narrative, story), 100);
      }

    } catch (err: any) {
      console.error(err);
      setState(prev => ({ ...prev, error: `Copy Error: ${err.message}` }));
    }
  };

  const handleGenerateVisuals = async (narrative = state.narrative, story = state.selectedStory) => {
    if (!narrative || !story) return;
    
    setState(prev => ({ ...prev, phase: 'VISUALS' }));
    addLog("Rendering 2 Frames (Hesi Style)...");
    addLog("Note: Pro 4K image generation can take 30-60 seconds per frame.");

    const activeStyle = globalStyle !== 'Auto (Story Default)' 
      ? globalStyle 
      : (story.style && story.style !== 'Auto (Story Default)' ? story.style : story.aesthetic_style);

    const newFrames: SceneFrame[] = [
      { id: 1, type: 'HOOK', basePrompt: narrative.narrative_beats.hook, visualDirection: story.visual_seed, fullPrompt: '', bakedText: narrative.on_screen_text.s1, imageUrl: null, status: 'PENDING' },
      { id: 2, type: 'MOMENT', basePrompt: narrative.narrative_beats.moment, visualDirection: "Core action shot", fullPrompt: '', bakedText: narrative.on_screen_text.s2, imageUrl: null, status: 'PENDING' }
    ];

    setState(prev => ({ ...prev, frames: newFrames }));

    // Execute in parallel
    await Promise.all(newFrames.map(async (frame) => {
      setState(prev => ({
        ...prev,
        frames: prev.frames.map(f => f.id === frame.id ? { ...f, status: 'GENERATING' } : f)
      }));

      try {
        const imageUrl = await generateHesiVisual({
          role: frame.type,
          visualDescription: `${frame.visualDirection}. ${frame.basePrompt}`,
          bakedText: frame.bakedText,
          aestheticStyle: activeStyle
        });

        setState(prev => ({
          ...prev,
          frames: prev.frames.map(f => f.id === frame.id ? { ...f, imageUrl, status: 'COMPLETE' } : f)
        }));
        addLog(`Frame ${frame.id} Complete.`);
      } catch (e: any) {
        const errorMessage = e.message || String(e);
        if (errorMessage.includes("PERMISSION_DENIED") || errorMessage.includes("Requested entity was not found")) {
          setHasApiKey(false);
        }
        setState(prev => ({
          ...prev,
          frames: prev.frames.map(f => f.id === frame.id ? { ...f, status: 'FAILED' } : f)
        }));
        addLog(`Frame ${frame.id} Failed: ${errorMessage}`);
      }
    }));
    
    addLog("Job Complete. Ready to post.");
  };

  const handleDownloadAll = () => {
    state.frames.forEach((frame) => {
      if (frame.imageUrl) {
        const link = document.createElement('a');
        link.href = frame.imageUrl;
        link.download = `HESI_${state.narrative?.title.slice(0,5)}_0${frame.id}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
  };

  // --- UI ACTIONS ---
  const handleAutoPilot = (type: ScoutType) => executeScout(type, "", true);

  if (hasApiKey === null) {
    return <div className="min-h-screen bg-hesi-bg flex items-center justify-center text-white font-mono uppercase tracking-widest">Loading...</div>;
  }

  if (!hasApiKey) {
    return (
      <div className="min-h-screen bg-hesi-bg flex flex-col items-center justify-center text-white p-6">
        <div className="max-w-md w-full bg-black border border-hesi-border p-8 rounded-lg text-center space-y-6">
          <div className="w-12 h-12 bg-hesi-primary rounded-sm flex items-center justify-center shadow-glow mx-auto mb-4">
            <span className="font-black text-black text-2xl">H</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tighter">API Key Required</h1>
          <p className="text-hesi-muted text-sm font-mono">
            HesiTween uses high-quality image generation models that require a paid Google Cloud API key.
          </p>
          <button 
            onClick={handleSelectKey}
            className="w-full bg-hesi-primary hover:bg-hesi-primaryHover text-black font-black py-3 rounded-sm uppercase tracking-widest transition-colors shadow-glow"
          >
            Select API Key
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-hesi-bg text-hesi-text font-sans pb-32 selection:bg-hesi-primary selection:text-white">
      
      {/* HEADER */}
      <header className="bg-hesi-bg border-b border-hesi-border sticky top-0 z-50 shadow-md">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-hesi-primary rounded-sm flex items-center justify-center shadow-glow">
              <span className="font-black text-black text-lg">H</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-white uppercase">HesiTween<span className="text-hesi-primary font-mono text-sm ml-1">.AUTO</span></h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <div className="hidden md:flex gap-1 bg-black p-1 rounded-sm border border-hesi-border">
                {['SCOUT', 'NARRATIVE', 'VISUALS'].map((p, i) => (
                  <div key={p} className={`px-3 py-1 rounded-sm text-[10px] font-black tracking-widest uppercase ${
                    (state.phase === 'INPUT' && i === 0) || (state.phase === p) 
                    ? 'bg-hesi-card text-hesi-primary' 
                    : 'text-hesi-muted'
                  }`}>
                    {p}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1600px] mx-auto w-full p-6 md:p-8 space-y-12">
        
        {/* COMMAND CENTER */}
        <section>
          {state.phase === 'INPUT' && (
             <div className="text-center mb-12 max-w-3xl mx-auto">
               <h2 className="text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase">Content <span className="text-hesi-primary">Factory</span></h2>
               <p className="text-hesi-muted font-mono text-sm uppercase tracking-widest mb-8">Select a story type for a Quick Hit or manually search.</p>
               
               {/* GLOBAL STYLE SELECTOR */}
               <div className="flex flex-col items-center gap-4 p-6 bg-hesi-surface border border-hesi-border rounded-lg shadow-glow-white/5">
                 <div className="flex items-center gap-3">
                   <div className="w-2 h-2 bg-hesi-primary rounded-full animate-pulse shadow-glow"></div>
                   <span className="text-[10px] font-black text-white tracking-widest uppercase">Visual Intelligence Preset</span>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="text-left">
                     <span className="text-hesi-muted text-[10px] font-mono uppercase block mb-1">Active Style:</span>
                     <span className="text-white font-black text-xl uppercase tracking-tighter">{globalStyle}</span>
                   </div>
                   <button 
                     onClick={() => setShowStyleBrowser(true)}
                     className="bg-white text-black px-6 py-2 rounded-sm font-black text-xs uppercase tracking-widest hover:bg-hesi-primary transition-colors shadow-soft"
                   >
                     Browse 100+ Styles
                   </button>
                 </div>
               </div>
             </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input / Log Column */}
            <div className={`lg:col-span-3 space-y-6 ${state.phase === 'INPUT' ? 'lg:col-start-4 lg:col-span-6' : ''}`}>
              
              {state.phase === 'INPUT' && (
                <div className="grid grid-cols-1 gap-4 mb-8">
                  <button 
                    onClick={() => handleAutoPilot('MAINSTREAM')}
                    className="group relative overflow-hidden bg-hesi-surface border border-hesi-border p-6 rounded-lg text-left transition-all hover:border-hesi-primary hover:shadow-glow"
                  >
                    <div className="relative z-10">
                      <span className="text-[10px] font-black text-hesi-primary tracking-widest uppercase mb-2 block">Quick Hit 01</span>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter">NBA Mainstream</h3>
                      <p className="text-xs text-hesi-muted mt-1">Trending stars, big games, and major headlines.</p>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                      <span className="text-4xl">🔥</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleAutoPilot('LESSER_KNOWN')}
                    className="group relative overflow-hidden bg-hesi-surface border border-hesi-border p-6 rounded-lg text-left transition-all hover:border-hesi-secondary hover:shadow-glow-secondary"
                  >
                    <div className="relative z-10">
                      <span className="text-[10px] font-black text-hesi-secondary tracking-widest uppercase mb-2 block">Quick Hit 02</span>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter">Lesser Known</h3>
                      <p className="text-xs text-hesi-muted mt-1">Deep cuts, role players, and stats anomalies.</p>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                      <span className="text-4xl">🔍</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleAutoPilot('OFF_COURT')}
                    className="group relative overflow-hidden bg-hesi-surface border border-hesi-border p-6 rounded-lg text-left transition-all hover:border-white hover:shadow-glow-white"
                  >
                    <div className="relative z-10">
                      <span className="text-[10px] font-black text-white tracking-widest uppercase mb-2 block">Quick Hit 03</span>
                      <h3 className="text-xl font-black text-white uppercase tracking-tighter">Off The Court</h3>
                      <p className="text-xs text-hesi-muted mt-1">Lifestyle, sneakers, tunnel fits, and drama.</p>
                    </div>
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                      <span className="text-4xl">👟</span>
                    </div>
                  </button>
                </div>
              )}

              <div className="bg-hesi-surface p-1 rounded-lg shadow-soft border border-hesi-border">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Manual Topic (e.g. 'Wemby blocks')..."
                  className="w-full bg-black text-white px-4 py-3 rounded-md focus:outline-none min-h-[100px] resize-none text-sm border border-transparent focus:border-hesi-primary/50 placeholder:text-hesi-muted/50 font-mono"
                  disabled={state.phase !== 'INPUT'}
                />
                {state.phase === 'INPUT' && (
                  <div className="px-2 pb-2 flex justify-between items-center mt-2">
                     <span className="text-[10px] text-hesi-muted font-mono tracking-widest uppercase">MANUAL MODE</span>
                     <button 
                      onClick={() => executeScout('CUSTOM', prompt, false)}
                      disabled={!prompt}
                      className="bg-hesi-card hover:bg-hesi-primary hover:text-black text-white px-4 py-2 rounded-sm text-xs font-black tracking-widest uppercase transition-colors disabled:opacity-50"
                    >
                      SEARCH
                    </button>
                  </div>
                )}
              </div>

              {state.error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded text-xs font-mono">
                  {state.error}
                </div>
              )}

              {state.phase !== 'INPUT' && <TerminalLog logs={state.logs} />}
            </div>

            {/* Stories Grid */}
            {state.stories.length > 0 && (
              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-right-4">
                {state.stories.map((story) => (
                  <StoryCard 
                    key={story.rank} 
                    story={story} 
                    onSelect={(s) => handleStorySelect(s, false)} 
                    isSelected={state.selectedStory?.headline === story.headline}
                    isDisabled={state.phase !== 'SCOUTING' && state.selectedStory?.headline !== story.headline}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* WORKSPACE (NARRATIVE + VISUALS) */}
        {(state.phase === 'NARRATIVE' || state.phase === 'VISUALS') && state.narrative && (
          <div className="animate-in fade-in duration-700 space-y-12">
            
            {/* 1. VISUALS STRIP (Top Priority) */}
            <section className="border-t border-hesi-border pt-8">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
                   <span className="w-3 h-8 bg-hesi-primary rounded-sm"></span>
                   Visual <span className="text-hesi-primary">Assets</span>
                 </h2>
                 <div className="flex gap-4 items-center">
                   {(state.phase === 'NARRATIVE' || state.phase === 'VISUALS') && (
                     <div className="flex items-center gap-3">
                       <div className="flex flex-col items-end mr-2">
                         <span className="text-[8px] text-hesi-muted font-mono uppercase">Active Style</span>
                         <span className="text-white text-[10px] font-black uppercase tracking-widest">{globalStyle !== 'Auto (Story Default)' ? globalStyle : (state.selectedStory?.style || state.selectedStory?.aesthetic_style)}</span>
                       </div>
                       <button 
                         onClick={() => setShowStyleBrowser(true)}
                         className="bg-black border border-hesi-border text-white text-[10px] font-black tracking-widest uppercase px-3 py-2 rounded-sm hover:border-hesi-primary transition-colors"
                       >
                         CHANGE STYLE
                       </button>
                       <button 
                         onClick={() => handleGenerateVisuals()}
                         disabled={state.frames.some(f => f.status === 'GENERATING')}
                         className="bg-hesi-primary text-black font-black px-6 py-2 rounded-sm shadow-glow hover:bg-hesi-primaryHover transition-colors uppercase tracking-widest text-sm disabled:opacity-50"
                       >
                         {state.phase === 'VISUALS' ? 'RE-GENERATE' : 'GENERATE VISUALS'}
                       </button>
                     </div>
                   )}
                   {state.phase === 'VISUALS' && state.frames.every(f => f.status === 'COMPLETE') && (
                      <button onClick={handleDownloadAll} className="bg-white text-black font-black px-4 py-2 rounded-sm text-xs hover:bg-gray-200 uppercase tracking-widest">
                        DOWNLOAD ALL
                      </button>
                   )}
                 </div>
               </div>
               
               <Filmstrip frames={state.frames} onFrameClick={setLightboxFrame} />
            </section>

            {/* 2. NARRATIVE DATA */}
            <section className="border-t border-hesi-border pt-8">
              <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3 uppercase tracking-tighter">
                 <span className="w-3 h-8 bg-hesi-secondary rounded-sm"></span>
                 Copy & <span className="text-hesi-secondary">Data</span>
              </h2>
              <NarrativeView narrative={state.narrative} />
            </section>
          </div>
        )}

      </main>

      <Lightbox frame={lightboxFrame} onClose={() => setLightboxFrame(null)} />

      <AnimatePresence>
        {showStyleBrowser && (
          <StyleBrowser 
            selectedStyle={globalStyle} 
            onSelect={setGlobalStyle} 
            onClose={() => setShowStyleBrowser(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;