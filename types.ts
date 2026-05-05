export type FrameType = 'HOOK' | 'MOMENT';

export type FrameStatus = 'PENDING' | 'GENERATING' | 'COMPLETE' | 'FAILED';

export interface SceneFrame {
  id: number;
  type: FrameType;
  basePrompt: string;
  visualDirection: string;
  fullPrompt: string;
  bakedText: string;
  imageUrl: string | null;
  status: FrameStatus;
}

export interface StoryScore {
  V: number;  // Virality
  SP: number; // Spin Potential
  total: number;
}

export interface StoryPick {
  rank: number;
  headline: string;
  category: string;
  aesthetic_style: string;
  style?: string; // User selected style
  one_line_hook: string;
  hesi_angle: string;
  visual_seed: string;
  why_it_hits: string[];
  score: StoryScore;
  timing_window: string;
  sources: string[];
}

export interface NarrativeBeats {
  hook: string;
  moment: string;
}

export interface NarrativePackage {
  title: string;
  copy_final: string; // The long form script/caption
  captions: {
    A: string; // Curiosity
    B: string; // Bold Thesis
  };
  on_screen_text: {
    s1: string;
    s2: string;
  };
  hashtags: string[];
  cta: string;
  narrative_beats: NarrativeBeats;
}

export interface ViralCopy {
  title: string;
  caption_body: string;
  voiceover_script: string;
  hashtags: string[];
  cta: string;
  suggested_audio: string;
}

export type PipelinePhase = 'INPUT' | 'SCOUTING' | 'NARRATIVE' | 'VISUALS';

export interface AppState {
  topic: string;
  phase: PipelinePhase;
  stories: StoryPick[];
  selectedStory: StoryPick | null;
  narrative: NarrativePackage | null;
  frames: SceneFrame[];
  logs: string[];
  error: string | null;
  isAutoPilot: boolean;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}