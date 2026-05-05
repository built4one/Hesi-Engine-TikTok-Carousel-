export interface VisualStyle {
  id: string;
  name: string;
  category: 'Cinematic' | 'Artistic' | 'Retro' | 'Digital' | 'Illustration' | 'Specialty';
  description: string;
}

export const HESI_STYLE_LIBRARY: VisualStyle[] = [
  // CINEMATIC
  { id: 'cinematic-4k', name: 'Pro 4K Cinematic', category: 'Cinematic', description: 'High-end movie production look with shallow depth of field.' },
  { id: 'editorial-high', name: 'High-End Editorial', category: 'Cinematic', description: 'Sharp, professional magazine photography style.' },
  { id: 'gritty-street', name: 'Gritty Street Photography', category: 'Cinematic', description: 'Raw, high-contrast urban basketball aesthetic.' },
  { id: 'noir-shadows', name: 'Noir Shadows', category: 'Cinematic', description: 'Dramatic black and white with deep shadows and sharp highlights.' },
  { id: 'anamorphic-wide', name: 'Anamorphic Wide', category: 'Cinematic', description: 'Cinematic wide-screen look with horizontal lens flares.' },
  { id: 'imax-grandeur', name: 'IMAX Grandeur', category: 'Cinematic', description: 'Epic, large-scale perspective with immense detail.' },
  { id: 'documentary-raw', name: 'Documentary Raw', category: 'Cinematic', description: 'Handheld camera feel, natural lighting, authentic vibe.' },
  { id: 'technicolor-vibe', name: 'Technicolor Vibe', category: 'Cinematic', description: 'Vibrant, saturated colors reminiscent of classic 50s film.' },
  { id: 'moody-blue', name: 'Moody Blue Hour', category: 'Cinematic', description: 'Cool tones, soft lighting, atmospheric dusk feel.' },
  { id: 'golden-hour', name: 'Golden Hour Glow', category: 'Cinematic', description: 'Warm, directional sunlight with long shadows.' },

  // ARTISTIC
  { id: 'renaissance-oil', name: 'Renaissance Oil Painting', category: 'Artistic', description: 'Classic oil on canvas with dramatic chiaroscuro.' },
  { id: 'pop-art-warhol', name: 'Warhol Pop Art', category: 'Artistic', description: 'Bold colors, silk-screen texture, high contrast.' },
  { id: 'abstract-expressionism', name: 'Abstract Expressionism', category: 'Artistic', description: 'Dynamic brushstrokes, emotive color splashes.' },
  { id: 'surrealist-dream', name: 'Surrealist Dream', category: 'Artistic', description: 'Dream-like logic, impossible geometry, Dalí-esque.' },
  { id: 'minimalist-line', name: 'Minimalist Line Art', category: 'Artistic', description: 'Clean black lines on white background, very sparse.' },
  { id: 'charcoal-sketch', name: 'Charcoal Sketch', category: 'Artistic', description: 'Rough, textured charcoal on heavy paper.' },
  { id: 'watercolor-wash', name: 'Watercolor Wash', category: 'Artistic', description: 'Soft edges, bleeding colors, paper texture.' },
  { id: 'street-graffiti', name: 'Street Graffiti', category: 'Artistic', description: 'Spray paint textures, bold outlines, urban tags.' },
  { id: 'u-kiyo-e', name: 'Ukiyo-e Woodblock', category: 'Artistic', description: 'Traditional Japanese woodblock print style.' },
  { id: 'cubist-geometry', name: 'Cubist Geometry', category: 'Artistic', description: 'Fragmented subjects, multiple perspectives, geometric.' },

  // RETRO
  { id: '80s-grunge', name: '80s Grunge', category: 'Retro', description: 'Distorted, noisy, high-contrast 80s aesthetic.' },
  { id: '90s-vhs', name: '90s VHS Glitch', category: 'Retro', description: 'Tracking lines, color bleed, low-res analog feel.' },
  { id: 'vaporwave-pink', name: 'Vaporwave Pink', category: 'Retro', description: 'Neon pinks and cyans, 80s statues, digital nostalgia.' },
  { id: 'vintage-polaroid', name: 'Vintage Polaroid', category: 'Retro', description: 'Soft focus, square frame, faded colors.' },
  { id: 'kodachrome-64', name: 'Kodachrome 64', category: 'Retro', description: 'Rich reds and greens, classic 70s film stock.' },
  { id: 'retro-futurism', name: 'Retro Futurism', category: 'Retro', description: 'How the 50s imagined the future, sleek chrome.' },
  { id: 'pixel-art-16bit', name: '16-Bit Pixel Art', category: 'Retro', description: 'Classic SNES/Genesis era digital sprites.' },
  { id: 'lo-fi-hiphop', name: 'Lo-Fi Hip Hop', category: 'Retro', description: 'Muted colors, cozy atmosphere, anime-inspired.' },
  { id: 'sepia-archive', name: 'Sepia Archive', category: 'Retro', description: 'Turn-of-the-century aged photograph look.' },
  { id: 'daguerreotype', name: 'Daguerreotype', category: 'Retro', description: 'Earliest form of photography, metallic sheen, ghostly.' },

  // DIGITAL
  { id: 'cyberpunk-neon', name: 'Cyberpunk Neon', category: 'Digital', description: 'Rainy streets, neon signs, high-tech low-life.' },
  { id: 'synthwave-grid', name: 'Synthwave Grid', category: 'Digital', description: 'Wireframe horizons, sun-sets, 80s digital grid.' },
  { id: 'glitch-core', name: 'Glitch Core', category: 'Digital', description: 'Digital artifacts, datamoshing, broken pixels.' },
  { id: 'holographic-prism', name: 'Holographic Prism', category: 'Digital', description: 'Iridescent colors, translucent layers, light refraction.' },
  { id: 'matrix-digital', name: 'Matrix Digital', category: 'Digital', description: 'Green code rain, digital simulation aesthetic.' },
  { id: 'low-poly-3d', name: 'Low-Poly 3D', category: 'Digital', description: 'Early 3D graphics, visible polygons, flat shading.' },
  { id: 'unreal-engine-5', name: 'UE5 Render', category: 'Digital', description: 'Hyper-realistic digital lighting and textures.' },
  { id: 'isometric-voxel', name: 'Isometric Voxel', category: 'Digital', description: '3D pixel art, blocky structures, fixed perspective.' },
  { id: 'liquid-metal', name: 'Liquid Metal', category: 'Digital', description: 'Chrome textures, fluid shapes, high reflectivity.' },
  { id: 'data-visualization', name: 'Data Visualization', category: 'Digital', description: 'Abstract nodes, glowing lines, information flow.' },

  // ILLUSTRATION
  { id: '90s-anime', name: '90s Anime', category: 'Illustration', description: 'Classic hand-drawn cel animation style.' },
  { id: 'comic-book-ink', name: 'Comic Book Ink', category: 'Illustration', description: 'Heavy ink lines, Ben-Day dots, dynamic action.' },
  { id: 'claymation-stop', name: 'Claymation', category: 'Illustration', description: 'Tactile clay textures, stop-motion feel.' },
  { id: 'paper-cutout', name: 'Paper Cutout', category: 'Illustration', description: 'Layered paper textures, physical depth, shadows.' },
  { id: 'flat-vector', name: 'Flat Vector', category: 'Illustration', description: 'Clean shapes, no gradients, modern tech illustration.' },
  { id: 'childrens-book', name: 'Storybook Illustration', category: 'Illustration', description: 'Soft textures, whimsical characters, hand-painted.' },
  { id: 'woodcut-print', name: 'Woodcut Print', category: 'Illustration', description: 'Rough textures, bold black and white contrast.' },
  { id: 'ink-wash-sumi', name: 'Sumi-e Ink Wash', category: 'Illustration', description: 'Traditional brushwork, varying ink density.' },
  { id: 'etching-engraving', name: 'Etching & Engraving', category: 'Illustration', description: 'Fine cross-hatched lines, old book feel.' },
  { id: 'chalkboard-art', name: 'Chalkboard Art', category: 'Illustration', description: 'White chalk on black slate, dusty textures.' },

  // SPECIALTY
  { id: 'thermal-vision', name: 'Thermal Vision', category: 'Specialty', description: 'Heat-map colors (red, yellow, blue).' },
  { id: 'x-ray-look', name: 'X-Ray Look', category: 'Specialty', description: 'Translucent subjects, skeletal highlights.' },
  { id: 'blueprint-tech', name: 'Blueprint Tech', category: 'Specialty', description: 'White lines on blue background, technical specs.' },
  { id: 'microscopic-view', name: 'Microscopic View', category: 'Specialty', description: 'Extreme close-up, organic textures, shallow focus.' },
  { id: 'satellite-imagery', name: 'Satellite View', category: 'Specialty', description: 'Top-down perspective, high altitude, map-like.' },
  { id: 'fisheye-lens', name: 'Fisheye Lens', category: 'Specialty', description: 'Extreme barrel distortion, 90s skate video vibe.' },
  { id: 'double-exposure', name: 'Double Exposure', category: 'Specialty', description: 'Two images overlaid, ethereal and artistic.' },
  { id: 'kaleidoscope-pattern', name: 'Kaleidoscope', category: 'Specialty', description: 'Symmetrical patterns, mirrored geometry.' },
  { id: 'infrared-photography', name: 'Infrared Photo', category: 'Specialty', description: 'White foliage, dark skies, otherworldly colors.' },
  { id: 'tilt-shift-mini', name: 'Tilt-Shift Miniature', category: 'Specialty', description: 'Makes real scenes look like tiny models.' },
  
  // ADDITIONS TO REACH 100+
  { id: 'handheld-8mm', name: 'Handheld 8mm', category: 'Cinematic', description: 'Grainy, shaky home movie feel from the 60s.' },
  { id: 'technicolor-3strip', name: 'Technicolor 3-Strip', category: 'Cinematic', description: 'Vibrant, hyper-saturated colors of early color cinema.' },
  { id: 'noir-high-key', name: 'Noir High Key', category: 'Cinematic', description: 'Bright, blown-out highlights with deep black accents.' },
  { id: 'soft-focus-dream', name: 'Soft Focus Dream', category: 'Cinematic', description: 'Ethereal, glowing edges and hazy atmosphere.' },
  { id: 'cinematic-drone', name: 'Cinematic Drone', category: 'Cinematic', description: 'Sweeping aerial perspective with wide-angle clarity.' },
  { id: 'action-cam-pov', name: 'Action Cam POV', category: 'Cinematic', description: 'Wide-angle, immersive first-person perspective.' },
  
  { id: 'stained-glass', name: 'Stained Glass', category: 'Artistic', description: 'Backlit colored glass with heavy lead outlines.' },
  { id: 'mosaic-tile', name: 'Mosaic Tile', category: 'Artistic', description: 'Subject composed of thousands of tiny ceramic tiles.' },
  { id: 'pointillism-dot', name: 'Pointillism Dot', category: 'Artistic', description: 'Image created from millions of distinct small dots.' },
  { id: 'fauvism-wild', name: 'Fauvism Wild Color', category: 'Artistic', description: 'Non-naturalistic, vibrant colors and painterly surface.' },
  { id: 'gothic-dark', name: 'Gothic Dark Art', category: 'Artistic', description: 'Macabre, ornate, and deeply atmospheric dark fantasy.' },
  { id: 'art-nouveau', name: 'Art Nouveau Flow', category: 'Artistic', description: 'Organic, flowing lines and floral decorative elements.' },
  
  { id: '70s-disco', name: '70s Disco Glow', category: 'Retro', description: 'Glittering lights, warm flares, and dancefloor energy.' },
  { id: '60s-psychedelic', name: '60s Psychedelic', category: 'Retro', description: 'Swirling colors, melting shapes, and trippy patterns.' },
  { id: '50s-diner', name: '50s Diner Chrome', category: 'Retro', description: 'Neon signs, checkered floors, and polished chrome.' },
  { id: '40s-propaganda', name: '40s Propaganda', category: 'Retro', description: 'Bold, heroic illustration style with limited palette.' },
  { id: '30s-art-deco', name: '30s Art Deco', category: 'Retro', description: 'Geometric elegance, gold accents, and streamlined forms.' },
  { id: 'victorian-tintype', name: 'Victorian Tintype', category: 'Retro', description: 'Metallic, scratched, and aged 19th-century portrait.' },
  
  { id: 'voxel-world', name: 'Voxel World', category: 'Digital', description: 'Everything built from 3D cubes, Minecraft-esque.' },
  { id: 'ascii-art', name: 'ASCII Art', category: 'Digital', description: 'Image rendered entirely using text characters.' },
  { id: 'vector-wireframe', name: 'Vector Wireframe', category: 'Digital', description: 'Glowing green lines on black, early computer graphics.' },
  { id: 'ray-traced-glass', name: 'Ray-Traced Glass', category: 'Digital', description: 'Perfect reflections and refractions through glass.' },
  { id: 'generative-algo', name: 'Generative Algo', category: 'Digital', description: 'Abstract patterns created by mathematical algorithms.' },
  { id: 'neural-flow', name: 'Neural Network Flow', category: 'Digital', description: 'Deep-dream style swirling patterns and textures.' },
  
  { id: 'linocut-texture', name: 'Linocut Texture', category: 'Illustration', description: 'Bold, hand-carved block print aesthetic.' },
  { id: 'crayon-scribble', name: 'Crayon Scribble', category: 'Illustration', description: 'Raw, energetic wax crayon textures and lines.' },
  { id: 'felt-tip-marker', name: 'Felt Tip Marker', category: 'Illustration', description: 'Vibrant, bleeding ink with visible stroke overlaps.' },
  { id: 'stencil-spray', name: 'Stencil Spray', category: 'Illustration', description: 'Clean-edged spray paint with subtle overspray.' },
  { id: 'ukiyo-e-modern', name: 'Ukiyo-e Modern', category: 'Illustration', description: 'Traditional Japanese style with modern subjects.' },
  { id: 'manga-speed', name: 'Manga Speed Lines', category: 'Illustration', description: 'Dynamic action lines and screen-tone textures.' },
  
  { id: 'night-vision', name: 'Night Vision Green', category: 'Specialty', description: 'Monochrome green with digital noise and scanlines.' },
  { id: 'radar-scan', name: 'Radar Scan', category: 'Specialty', description: 'Circular sweep, glowing blips, and grid overlay.' },
  { id: 'heat-map-pro', name: 'Heat Map Pro', category: 'Specialty', description: 'Scientific thermal imaging with temperature scale.' },
  { id: 'sonar-echo', name: 'Sonar Echo', category: 'Specialty', description: 'Wave-like ripples and distorted underwater shapes.' },
  { id: 'microchip-circuit', name: 'Microchip Circuit', category: 'Specialty', description: 'Subject integrated into a complex gold circuit board.' },
  { id: 'cross-section', name: 'Cross-Section', category: 'Specialty', description: 'Cut-away view showing internal structures and layers.' }
];
