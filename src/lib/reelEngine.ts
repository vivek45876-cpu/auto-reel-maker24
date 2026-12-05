import { ArrayBufferTarget, Muxer } from 'mp4-muxer';

export type TransitionCategory = 'basic' | 'camera' | 'overlay' | 'slide' | 'glitch';

export type TransitionType =
  | 'none'
  | 'crossfade'
  | 'blackFade'
  | 'flash'
  | 'dissolve'
  | 'blurCut'
  | 'zoomPunch'
  | 'pullOut'
  | 'zoomSwitch'
  | 'camShake'
  | 'whipPan'
  | 'blackSmoke'
  | 'filmBurn'
  | 'heatwaveFlash'
  | 'flashBlast'
  | 'slide'
  | 'slideRight'
  | 'wipeDown'
  | 'screenSwap'
  | 'colorGlitch'
  | 'chromaticCut'
  | 'distortionCut';

export type VideoFxCategory = 'trending' | 'openClose' | 'lens' | 'retro' | 'light' | 'glitch' | 'shake';

export type CineFxStyle =
  | 'none'
  | 'prismSplit'
  | 'cyberScan'
  | 'beatFlash'
  | 'curtainOpen'
  | 'blurFocusIn'
  | 'zoomLens'
  | 'bloom'
  | 'edgeGlow'
  | 'tvLines'
  | 'filmGrain'
  | 'vhs'
  | 'camcorder'
  | 'nostalgicLight'
  | 'luminance'
  | 'sparkle'
  | 'duotone'
  | 'glitch'
  | 'pixelGlitch'
  | 'shake';

export type BodyEffectStyle = 'none' | 'superpowers' | 'aura' | 'clones' | 'headwear' | 'outline';

export type PhotoEffectStyle = 'none' | 'zoom3d' | 'aiPainting' | 'dollyParallax' | 'swing3d' | 'kenBurnsOrbit';

export type FitMode = 'cover' | 'blurFit';
export type CaptionPosition = 'bottom' | 'center' | 'top';
export type CaptionStyle = 'box' | 'neon' | 'outline' | 'gradient';
export type CaptionMotion = 'static' | 'wordPop' | 'typewriter' | 'slideUp';
export type FrameStyle = 'none' | 'vignette' | 'gold' | 'cinemaBars';
export type VisualizerStyle = 'none';
export type LayoutMode = 'single' | 'splitVertical' | 'polaroid';
export type AspectRatioMode = '9:16' | '4:5' | '1:1' | '16:9';
export type StickerPosition = 'topLeft' | 'topRight' | 'centerTop' | 'bottomCorner';
export type BeatCutSpeed = 'every' | 'balanced' | 'chill';
export type SpeedRampMode = 'none' | 'velocity' | 'heroDrop' | 'smoothFast';
export type ColorGradePreset =
  | 'none'
  | 'tealOrange'
  | 'moodyDark'
  | 'goldenHour'
  | 'vividPop'
  | 'kodakFilm'
  | 'cyberNeon'
  | 'bwDrama';

export interface ColorAdjustments {
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
}

export type BuiltInBeatId =
  | 'none'
  | 'phonkBass'
  | 'lofiLove'
  | 'desiDhol'
  | 'bhaktiFlute'
  | 'partyPop'
  | 'noirPiano'
  | 'sadRain'
  | 'gymTrap';

export const BEAT_CUT_SPEEDS: Array<{
  id: BeatCutSpeed;
  label: string;
  hint: string;
}> = [
  { id: 'every', label: 'Every Beat', hint: '0.45s+ fast scene cut' },
  { id: 'balanced', label: '2-Beat Groove', hint: '0.9s+ rhythm cut' },
  { id: 'chill', label: '4-Beat Chill', hint: '1.8s+ slow drop' },
];

export const SPEED_RAMP_CATALOG: Array<{
  id: SpeedRampMode;
  label: string;
  hint: string;
}> = [
  { id: 'none', label: 'Normal Flow', hint: 'Uniform speed' },
  { id: 'velocity', label: 'Velocity Pro', hint: 'Fast · Slow-Mo · Snap' },
  { id: 'heroDrop', label: 'Beat Slow-Mo', hint: 'Snap in · 0.4x freeze' },
  { id: 'smoothFast', label: 'Turbo Build', hint: 'Accelerate to beat' },
];

export const BUILT_IN_BEAT_PACKS: Array<{
  id: Exclude<BuiltInBeatId, 'none'>;
  label: string;
  bpm: number;
  vibe: string;
  baseFreq: number;
  scale: number[];
}> = [
  {
    id: 'phonkBass',
    label: 'Phonk Attitude Drop',
    bpm: 132,
    vibe: '808 Sub + Cowbell',
    baseFreq: 55,
    scale: [0, 3, 5, 6, 7, 10],
  },
  {
    id: 'lofiLove',
    label: 'Lofi Romantic Chill',
    bpm: 88,
    vibe: 'Warm Rhodes + Groove',
    baseFreq: 110,
    scale: [0, 2, 4, 7, 9, 12],
  },
  {
    id: 'desiDhol',
    label: 'Festival Drum Blast',
    bpm: 126,
    vibe: 'Percussion Punch + Clap',
    baseFreq: 73.42,
    scale: [0, 1, 4, 5, 7, 8, 10],
  },
  {
    id: 'bhaktiFlute',
    label: 'Spiritual Chime & Flute',
    bpm: 92,
    vibe: 'Bell Chimes + Drone',
    baseFreq: 130.81,
    scale: [0, 2, 4, 7, 9, 12],
  },
  {
    id: 'partyPop',
    label: 'Party / Birthday Pop',
    bpm: 122,
    vibe: 'Bright Synth + Clap',
    baseFreq: 146.83,
    scale: [0, 2, 4, 7, 9, 11, 12],
  },
  {
    id: 'noirPiano',
    label: 'Cinematic Dark Noir',
    bpm: 78,
    vibe: 'Deep Sub + Piano',
    baseFreq: 82.41,
    scale: [0, 2, 3, 7, 8, 12],
  },
  {
    id: 'sadRain',
    label: 'Sad Emotional Lo-Fi',
    bpm: 82,
    vibe: 'Minor Pluck + Pad',
    baseFreq: 98,
    scale: [0, 2, 3, 5, 7, 8, 10],
  },
  {
    id: 'gymTrap',
    label: 'Beast Gym Trap',
    bpm: 138,
    vibe: 'Heavy 808 + Hi-Hats',
    baseFreq: 49,
    scale: [0, 1, 5, 7, 8, 11],
  },
];

export interface TrendingRecipe {
  id: string;
  title: string;
  subtitle: string;
  recommendedClips: string;
  durationSeconds: number;
  templateId: ReelTemplate['id'];
  beatPackId: Exclude<BuiltInBeatId, 'none'>;
  beatCutSpeed: BeatCutSpeed;
  autoBeatRecipe: boolean;
  speedRamp: SpeedRampMode;
  photoEffect: PhotoEffectStyle;
  bodyEffect: BodyEffectStyle;
  cineFx: CineFxStyle;
  defaultHookCaption: string;
  defaultHookCaptionEn: string;
  swatch: string;
}

export const TRENDING_REEL_RECIPES: TrendingRecipe[] = [
  {
    id: 'viralPhonk',
    title: 'Phonk Beat Drop',
    subtitle: 'Smooth Velocity + Clean Beat Cut + HD Zoom',
    recommendedClips: '3-8 Photos/Videos',
    durationSeconds: 18,
    templateId: 'attitude',
    beatPackId: 'phonkBass',
    beatCutSpeed: 'balanced',
    autoBeatRecipe: false,
    speedRamp: 'velocity',
    photoEffect: 'zoom3d',
    bodyEffect: 'none',
    cineFx: 'none',
    defaultHookCaption: 'Make Every Second Count',
    defaultHookCaptionEn: 'Make Every Second Count',
    swatch: 'linear-gradient(135deg, #06b6d4, #6366f1)',
  },
  {
    id: 'lofiStory',
    title: 'Lofi Aesthetic Reel',
    subtitle: 'Warm Film Light + 3D Parallax + Chill Drops',
    recommendedClips: '3-6 Photos',
    durationSeconds: 20,
    templateId: 'love',
    beatPackId: 'lofiLove',
    beatCutSpeed: 'balanced',
    autoBeatRecipe: true,
    speedRamp: 'heroDrop',
    photoEffect: 'dollyParallax',
    bodyEffect: 'none',
    cineFx: 'none',
    defaultHookCaption: 'Pure Golden Hour Vibes',
    defaultHookCaptionEn: 'Pure Golden Hour Vibes',
    swatch: 'linear-gradient(135deg, #ec4899, #be123c)',
  },
  {
    id: 'desiSwagger',
    title: 'Festive Beat Blast',
    subtitle: 'High-Energy Rhythm + Whip Pan + Edge Glow',
    recommendedClips: '4-10 Clips',
    durationSeconds: 20,
    templateId: 'desi',
    beatPackId: 'desiDhol',
    beatCutSpeed: 'balanced',
    autoBeatRecipe: true,
    speedRamp: 'velocity',
    photoEffect: 'swing3d',
    bodyEffect: 'none',
    cineFx: 'edgeGlow',
    defaultHookCaption: 'Turn Up The Weekend Energy',
    defaultHookCaptionEn: 'Turn Up The Weekend Energy',
    swatch: 'linear-gradient(135deg, #10b981, #eab308)',
  },
  {
    id: 'bhaktiAura',
    title: 'Golden Spiritual Aura',
    subtitle: 'Warm Bells + Soft Golden Glow + Dissolve',
    recommendedClips: '2-5 Photos',
    durationSeconds: 22,
    templateId: 'bhakti',
    beatPackId: 'bhaktiFlute',
    beatCutSpeed: 'chill',
    autoBeatRecipe: true,
    speedRamp: 'heroDrop',
    photoEffect: 'kenBurnsOrbit',
    bodyEffect: 'none',
    cineFx: 'bloom',
    defaultHookCaption: 'Peace, Light & Gratitude',
    defaultHookCaptionEn: 'Peace, Light & Gratitude',
    swatch: 'linear-gradient(135deg, #f59e0b, #ea580c)',
  },
  {
    id: 'bdayPop',
    title: 'Birthday 3D Celebration',
    subtitle: 'Party Groove + Sparkle Glow + Pop Zoom',
    recommendedClips: '4-8 Photos',
    durationSeconds: 20,
    templateId: 'birthday',
    beatPackId: 'partyPop',
    beatCutSpeed: 'balanced',
    autoBeatRecipe: true,
    speedRamp: 'velocity',
    photoEffect: 'zoom3d',
    bodyEffect: 'none',
    cineFx: 'sparkle',
    defaultHookCaption: 'Happy Birthday',
    defaultHookCaptionEn: 'Happy Birthday!',
    swatch: 'linear-gradient(135deg, #a855f7, #f43f5e)',
  },
  {
    id: 'gymVelocity',
    title: 'Gym Hustle Velocity',
    subtitle: '138 BPM Trap + Clean Punch + Velocity Ramp',
    recommendedClips: '3-8 Videos',
    durationSeconds: 16,
    templateId: 'gym',
    beatPackId: 'gymTrap',
    beatCutSpeed: 'balanced',
    autoBeatRecipe: false,
    speedRamp: 'velocity',
    photoEffect: 'zoom3d',
    bodyEffect: 'none',
    cineFx: 'none',
    defaultHookCaption: 'Work Hard In Silence',
    defaultHookCaptionEn: 'Work Hard In Silence',
    swatch: 'linear-gradient(135deg, #ef4444, #18181b)',
  },
  {
    id: 'noirCinema',
    title: 'Cinematic Noir Story',
    subtitle: 'Dark Piano + Clean Cinema + Typewriter Story',
    recommendedClips: '2-5 Clips',
    durationSeconds: 20,
    templateId: 'noir',
    beatPackId: 'noirPiano',
    beatCutSpeed: 'chill',
    autoBeatRecipe: true,
    speedRamp: 'heroDrop',
    photoEffect: 'dollyParallax',
    bodyEffect: 'none',
    cineFx: 'none',
    defaultHookCaption: 'Main Character Energy',
    defaultHookCaptionEn: 'Main Character Energy',
    swatch: 'linear-gradient(135deg, #475569, #090b10)',
  },
  {
    id: 'sadShayari',
    title: 'Moody Rain Aesthetic',
    subtitle: 'Emotional Lo-Fi + Clean Smooth Slide Up',
    recommendedClips: '2-5 Photos',
    durationSeconds: 22,
    templateId: 'sad',
    beatPackId: 'sadRain',
    beatCutSpeed: 'chill',
    autoBeatRecipe: true,
    speedRamp: 'none',
    photoEffect: 'dollyParallax',
    bodyEffect: 'none',
    cineFx: 'none',
    defaultHookCaption: 'Memories Never Fade Away',
    defaultHookCaptionEn: 'Memories Never Fade Away',
    swatch: 'linear-gradient(135deg, #1d4ed8, #0f172a)',
  },
];

export const TRANSITION_CATEGORIES: Array<{ id: TransitionCategory; label: string }> = [
  { id: 'basic', label: 'Basic' },
  { id: 'camera', label: 'Camera' },
  { id: 'overlay', label: 'Overlay & Light' },
  { id: 'slide', label: 'Slide & Wipe' },
  { id: 'glitch', label: 'Glitch & Effect' },
];

export const TRANSITION_CATALOG: Array<{
  id: TransitionType;
  label: string;
  category: TransitionCategory;
  hint: string;
}> = [
  { id: 'crossfade', label: 'Mix', category: 'basic', hint: 'Smooth blend' },
  { id: 'blackFade', label: 'Black Fade', category: 'basic', hint: 'Cinema fade out/in' },
  { id: 'flash', label: 'White Flash', category: 'basic', hint: 'Clean flash pop' },
  { id: 'dissolve', label: 'Dissolve', category: 'basic', hint: 'Soft mist dissolve' },
  { id: 'blurCut', label: 'Blur Cut', category: 'basic', hint: 'Soft focus transition' },
  { id: 'none', label: 'Hard Cut', category: 'basic', hint: 'Direct clean cut' },

  { id: 'zoomPunch', label: 'Pull In', category: 'camera', hint: 'Forward zoom punch' },
  { id: 'pullOut', label: 'Pull Out', category: 'camera', hint: 'Wide zoom pull out' },
  { id: 'zoomSwitch', label: 'Zoom Switch', category: 'camera', hint: 'Snap scale swap' },
  { id: 'camShake', label: 'Camera Shake', category: 'camera', hint: 'Handheld jolt cut' },
  { id: 'whipPan', label: 'Whip Pan', category: 'camera', hint: 'Fast motion pan' },

  { id: 'blackSmoke', label: 'Black Smoke', category: 'overlay', hint: 'Dark atmospheric smoke' },
  { id: 'filmBurn', label: 'Film Burn', category: 'overlay', hint: 'Analog orange burn' },
  { id: 'heatwaveFlash', label: 'Heatwave Flash', category: 'overlay', hint: 'Golden shimmer flare' },
  { id: 'flashBlast', label: 'Flash Blast', category: 'overlay', hint: 'Radial strobe burst' },

  { id: 'slide', label: 'Wipe Left', category: 'slide', hint: 'Slide left reveal' },
  { id: 'slideRight', label: 'Wipe Right', category: 'slide', hint: 'Slide right reveal' },
  { id: 'wipeDown', label: 'Wipe Down', category: 'slide', hint: 'Top-to-bottom curtain' },
  { id: 'screenSwap', label: 'Screen Swap', category: 'slide', hint: 'Split card flip' },

  { id: 'colorGlitch', label: 'Color Glitch', category: 'glitch', hint: 'RGB slice tear' },
  { id: 'chromaticCut', label: 'Chromatic', category: 'glitch', hint: 'Prism channel split' },
  { id: 'distortionCut', label: 'Distortion', category: 'glitch', hint: 'Wave warp rip' },
];

export const VIDEO_FX_CATEGORIES: Array<{ id: VideoFxCategory; label: string }> = [
  { id: 'trending', label: 'Trending' },
  { id: 'openClose', label: 'Open & Close' },
  { id: 'lens', label: 'Lens' },
  { id: 'retro', label: 'Retro / DV' },
  { id: 'light', label: 'Light' },
  { id: 'glitch', label: 'Glitch' },
  { id: 'shake', label: 'Shake' },
];

export const VIDEO_EFFECT_CATALOG: Array<{
  id: CineFxStyle;
  label: string;
  category: VideoFxCategory | 'all';
  hint: string;
}> = [
  { id: 'prismSplit', label: 'Prism Split', category: 'trending', hint: 'RGB triple prism' },
  { id: 'cyberScan', label: 'Cyber Scan', category: 'trending', hint: 'Neon laser sweep' },
  { id: 'beatFlash', label: 'Beat Strobe', category: 'trending', hint: 'Bass-reactive pulse' },

  { id: 'curtainOpen', label: 'Cinema Open', category: 'openClose', hint: 'Shutter reveal' },
  { id: 'blurFocusIn', label: 'Focus Pull In', category: 'openClose', hint: 'Blur-to-sharp intro' },

  { id: 'zoomLens', label: 'Zoom Lens', category: 'lens', hint: 'Magnifier glass ring' },
  { id: 'bloom', label: 'Dream Bloom', category: 'lens', hint: 'Soft lens blur glow' },
  { id: 'edgeGlow', label: 'Edge Glow', category: 'lens', hint: 'Neon rim halo' },

  { id: 'tvLines', label: 'TV Lines', category: 'retro', hint: 'CRT phosphor lines' },
  { id: 'filmGrain', label: 'Film Grain', category: 'retro', hint: '16mm scratches & grain' },
  { id: 'vhs', label: 'VHS Retro', category: 'retro', hint: '90s PLAY ▶ tracking' },
  { id: 'camcorder', label: 'DV Camcorder', category: 'retro', hint: 'REC ● viewfinder' },

  { id: 'nostalgicLight', label: 'Nostalgic Light', category: 'light', hint: 'Warm sunset leak' },
  { id: 'luminance', label: 'Luminance', category: 'light', hint: 'Pulsing HDR glow' },
  { id: 'sparkle', label: 'Twinkle Stars', category: 'light', hint: 'Shining star flares' },
  { id: 'duotone', label: 'Cyber Duotone', category: 'light', hint: 'Club color wash' },

  { id: 'glitch', label: 'RGB Glitch', category: 'glitch', hint: 'Beat slice tear' },
  { id: 'pixelGlitch', label: 'Digital Block', category: 'glitch', hint: 'Cyber pixel scramble' },

  { id: 'shake', label: 'Dynamic Shake', category: 'shake', hint: 'Hand-held beat shake' },
];

export const BODY_EFFECT_CATALOG: Array<{
  id: BodyEffectStyle;
  label: string;
  hint: string;
}> = [
  { id: 'none', label: 'None', hint: 'Normal frame' },
  { id: 'superpowers', label: 'Superpowers', hint: 'Lightning & energy orbs' },
  { id: 'aura', label: 'Power Aura', hint: 'Golden body halo' },
  { id: 'clones', label: 'Shadow Clones', hint: 'Multi-echo body copies' },
  { id: 'headwear', label: 'Crown Headwear', hint: 'Auto head-tracked crown' },
  { id: 'outline', label: 'Neon Outline', hint: 'Glowing edge contour' },
];

export const PHOTO_EFFECT_CATALOG: Array<{
  id: PhotoEffectStyle;
  label: string;
  hint: string;
}> = [
  { id: 'none', label: 'Standard Motion', hint: 'Smooth Ken Burns' },
  { id: 'zoom3d', label: '3D Depth Zoom', hint: 'FG/BG parallax pop' },
  { id: 'aiPainting', label: 'AI Painting', hint: 'Anime / oil paint look' },
  { id: 'dollyParallax', label: 'Dolly 3D', hint: 'Split depth glide' },
  { id: 'swing3d', label: '3D Swing', hint: 'Gentle pendulum tilt' },
  { id: 'kenBurnsOrbit', label: 'Orbit Drift', hint: 'Circular lens sweep' },
];

export const STICKER_PRESETS: Array<{ id: string; label: string }> = [
  { id: '', label: 'None (Clean)' },
  { id: '🔥 TRENDING', label: '🔥 TRENDING' },
  { id: '❤️ LOVE', label: '❤️ LOVE' },
  { id: '✨ AESTHETIC', label: '✨ AESTHETIC' },
  { id: '🎂 HAPPY BDAY', label: '🎂 HAPPY BDAY' },
  { id: '⚡ VIP STATUS', label: '⚡ VIP STATUS' },
  { id: '💪 BEAST MODE', label: '💪 BEAST MODE' },
  { id: '👑 ROYAL', label: '👑 ROYAL' },
  { id: '🎬 PRO REEL', label: '🎬 PRO REEL' },
];

export const DEFAULT_COLOR_ADJUSTMENTS: ColorAdjustments = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
};

export const COLOR_GRADE_PRESETS: Array<{
  id: ColorGradePreset;
  label: string;
  hint: string;
  filter: string;
  warmTint: number;
  swatch: string;
}> = [
  { id: 'none', label: 'Natural LUT', hint: 'Template base', filter: '', warmTint: 0, swatch: 'linear-gradient(135deg, #64748b, #334155)' },
  { id: 'tealOrange', label: 'Teal & Orange', hint: 'Cinema blockbuster', filter: 'contrast(1.14) saturate(1.22)', warmTint: 14, swatch: 'linear-gradient(135deg, #0ea5e9, #f97316)' },
  { id: 'moodyDark', label: 'Moody Dark', hint: 'Rich matte shadows', filter: 'brightness(0.92) contrast(1.26) saturate(0.86)', warmTint: -10, swatch: 'linear-gradient(135deg, #1e293b, #020617)' },
  { id: 'goldenHour', label: 'Golden Hour', hint: 'Warm sunset glow', filter: 'brightness(1.06) saturate(1.28) sepia(0.16)', warmTint: 24, swatch: 'linear-gradient(135deg, #f59e0b, #fbbf24)' },
  { id: 'vividPop', label: 'Vivid HDR Pop', hint: 'Punchy Reels color', filter: 'contrast(1.16) saturate(1.42) brightness(1.04)', warmTint: 4, swatch: 'linear-gradient(135deg, #10b981, #ec4899)' },
  { id: 'kodakFilm', label: 'Kodak Film', hint: '35mm warm contrast', filter: 'sepia(0.14) contrast(1.12) brightness(1.02) saturate(1.12)', warmTint: 12, swatch: 'linear-gradient(135deg, #d97706, #78350f)' },
  { id: 'cyberNeon', label: 'Cyber Neon', hint: 'Cool electric vibe', filter: 'contrast(1.24) saturate(1.36) hue-rotate(-8deg)', warmTint: -18, swatch: 'linear-gradient(135deg, #06b6d4, #a855f7)' },
  { id: 'bwDrama', label: 'B&W Drama', hint: 'Deep monochrome', filter: 'grayscale(1) contrast(1.38) brightness(0.98)', warmTint: 0, swatch: 'linear-gradient(135deg, #e2e8f0, #111827)' },
];

export const FONT_FAMILY_CATALOG: Array<{ id: string; label: string; hint: string }> = [
  { id: 'Kalam', label: 'Kalam', hint: 'Handwritten Script' },
  { id: 'Rozha One', label: 'Rozha One', hint: 'Royal Bold Serif' },
  { id: 'Yatra One', label: 'Yatra One', hint: 'Artistic Display' },
  { id: 'Tillana', label: 'Tillana', hint: 'Stylish Brush' },
  { id: 'Poppins', label: 'Poppins', hint: 'Modern Reels' },
  { id: 'Dancing Script', label: 'Dancing Script', hint: 'Romantic Script' },
  { id: 'DM Sans', label: 'DM Sans', hint: 'Clean Pro' },
];

export function buildCompositeFilter(
  baseFilter: string,
  colorPreset?: ColorGradePreset,
  colorAdjust?: ColorAdjustments,
  extraFilter?: string,
): string {
  const parts: string[] = [];
  if (baseFilter && baseFilter !== 'none') parts.push(baseFilter);
  if (colorPreset && colorPreset !== 'none') {
    const lut = COLOR_GRADE_PRESETS.find((c) => c.id === colorPreset);
    if (lut?.filter) parts.push(lut.filter);
  }
  if (colorAdjust) {
    if (colorAdjust.brightness !== 0) {
      parts.push(`brightness(${Math.max(0.4, Math.min(1.6, 1 + colorAdjust.brightness / 100)).toFixed(2)})`);
    }
    if (colorAdjust.contrast !== 0) {
      parts.push(`contrast(${Math.max(0.5, Math.min(1.7, 1 + colorAdjust.contrast / 100)).toFixed(2)})`);
    }
    if (colorAdjust.saturation !== 0) {
      parts.push(`saturate(${Math.max(0.1, Math.min(2.0, 1 + colorAdjust.saturation / 100)).toFixed(2)})`);
    }
  }
  if (extraFilter) parts.push(extraFilter);
  return parts.join(' ').trim() || 'none';
}

export function buildCanvasFontString(fontFamily: string | undefined, px: number): string {
  const f = fontFamily || 'DM Sans';
  if (f === 'Rozha One') return `400 ${px}px "Rozha One", "Noto Sans Devanagari", serif`;
  if (f === 'Yatra One') return `400 ${px}px "Yatra One", "Noto Sans Devanagari", sans-serif`;
  if (f === 'Dancing Script') return `700 ${px}px "Dancing Script", "Kalam", cursive`;
  if (f === 'Kalam') return `700 ${px}px "Kalam", "Noto Sans Devanagari", cursive`;
  if (f === 'Tillana') return `700 ${px}px "Tillana", "Noto Sans Devanagari", cursive`;
  if (f === 'Poppins') return `700 ${px}px "Poppins", "Noto Sans Devanagari", sans-serif`;
  return `700 ${px}px "DM Sans", "Noto Sans Devanagari", Arial, sans-serif`;
}

export function resolveCanvasDimensions(
  resolution: '540x960' | '720x1280' | '1080x1920',
  aspectRatio: AspectRatioMode = '9:16',
): [number, number] {
  const shortSide = resolution === '1080x1920' ? 1080 : resolution === '720x1280' ? 720 : 540;
  const makeEven = (n: number) => Math.max(2, Math.round(n / 2) * 2);
  if (aspectRatio === '1:1') return [shortSide, shortSide];
  if (aspectRatio === '4:5') return [shortSide, makeEven(shortSide * 1.25)];
  if (aspectRatio === '16:9') return [makeEven((shortSide * 16) / 9), shortSide];
  return [shortSide, makeEven((shortSide * 16) / 9)];
}

export function resolveSceneCaption(
  globalCaption: string,
  clipCaption?: string,
  cutIndex = 0,
): string {
  if (clipCaption && clipCaption.trim()) {
    return clipCaption.trim();
  }
  const raw = globalCaption.trim();
  if (!raw) return '';
  if (raw.includes('|')) {
    const parts = raw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      return parts[cutIndex % parts.length];
    }
  }
  return raw;
}

export interface ReelTemplate {
  id: string;
  label: string;
  filter: string;
  cutSeconds: number;
  accentHint: string;
  swatchGradient: string;
  signatureTag: string;
  defaultTransition: TransitionType;
  defaultFrameStyle: FrameStyle;
  defaultVisualizer: VisualizerStyle;
  defaultLayout: LayoutMode;
  defaultCaptionStyle: CaptionStyle;
  defaultCaptionMotion: CaptionMotion;
  defaultCaptionColor: string;
}

export const REEL_TEMPLATES: ReelTemplate[] = [
  {
    id: 'bhakti',
    label: 'Golden Spiritual',
    filter: 'saturate(1.42) contrast(1.16) sepia(0.14)',
    cutSeconds: 3,
    accentHint: 'Warm glow · 3.0s',
    swatchGradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
    signatureTag: 'Golden Aura + Gold Frame',
    defaultTransition: 'crossfade',
    defaultFrameStyle: 'gold',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'gradient',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#FACC15',
  },
  {
    id: 'love',
    label: 'Love Beat',
    filter: 'sepia(0.24) saturate(1.38) brightness(1.03)',
    cutSeconds: 3.5,
    accentHint: 'Floating hearts · 3.5s',
    swatchGradient: 'linear-gradient(135deg, #ec4899, #be123c)',
    signatureTag: 'Rose Polaroid + Hearts',
    defaultTransition: 'crossfade',
    defaultFrameStyle: 'vignette',
    defaultVisualizer: 'none',
    defaultLayout: 'polaroid',
    defaultCaptionStyle: 'box',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#FB7185',
  },
  {
    id: 'attitude',
    label: 'Attitude Cut',
    filter: 'contrast(1.42) saturate(1.22)',
    cutSeconds: 2,
    accentHint: 'Cyber HUD · 2.0s',
    swatchGradient: 'linear-gradient(135deg, #06b6d4, #6366f1)',
    signatureTag: 'Neon HUD + Zoom Punch',
    defaultTransition: 'zoomPunch',
    defaultFrameStyle: 'vignette',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'neon',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#38BDF8',
  },
  {
    id: 'birthday',
    label: 'Birthday Reel',
    filter: 'saturate(1.55) brightness(1.08)',
    cutSeconds: 2.5,
    accentHint: 'Party confetti · 2.5s',
    swatchGradient: 'linear-gradient(135deg, #a855f7, #f43f5e)',
    signatureTag: 'Confetti + Dual Split',
    defaultTransition: 'flash',
    defaultFrameStyle: 'gold',
    defaultVisualizer: 'none',
    defaultLayout: 'splitVertical',
    defaultCaptionStyle: 'gradient',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#FACC15',
  },
  {
    id: 'noir',
    label: 'Cinematic Noir',
    filter: 'grayscale(1) contrast(1.42) brightness(0.95)',
    cutSeconds: 3,
    accentHint: '24fps film · 3.0s',
    swatchGradient: 'linear-gradient(135deg, #475569, #090b10)',
    signatureTag: 'B&W REC + Cinema Bars',
    defaultTransition: 'crossfade',
    defaultFrameStyle: 'cinemaBars',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'outline',
    defaultCaptionMotion: 'typewriter',
    defaultCaptionColor: '#FFFFFF',
  },
  {
    id: 'sad',
    label: 'Moody Quotes',
    filter: 'saturate(0.72) contrast(1.18) brightness(0.92)',
    cutSeconds: 4,
    accentHint: 'Rain streaks · 4.0s',
    swatchGradient: 'linear-gradient(135deg, #1d4ed8, #0f172a)',
    signatureTag: 'Rain Streaks + Slide Up',
    defaultTransition: 'crossfade',
    defaultFrameStyle: 'cinemaBars',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'box',
    defaultCaptionMotion: 'slideUp',
    defaultCaptionColor: '#FFFFFF',
  },
  {
    id: 'travel',
    label: 'Travel Vlog',
    filter: 'saturate(1.4) contrast(1.14) brightness(1.06)',
    cutSeconds: 2.2,
    accentHint: 'Sun flare · 2.2s',
    swatchGradient: 'linear-gradient(135deg, #0ea5e9, #10b981)',
    signatureTag: 'Sun Flare + Slide Cut',
    defaultTransition: 'slide',
    defaultFrameStyle: 'none',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'outline',
    defaultCaptionMotion: 'slideUp',
    defaultCaptionColor: '#FFFFFF',
  },
  {
    id: 'desi',
    label: 'Festival Beats',
    filter: 'saturate(1.7) contrast(1.26)',
    cutSeconds: 1.8,
    accentHint: 'Club laser · 1.8s',
    swatchGradient: 'linear-gradient(135deg, #10b981, #eab308)',
    signatureTag: 'Neon Bokeh + Flash Beat',
    defaultTransition: 'flash',
    defaultFrameStyle: 'vignette',
    defaultVisualizer: 'none',
    defaultLayout: 'single',
    defaultCaptionStyle: 'neon',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#00E676',
  },
  {
    id: 'wedding',
    label: 'Royal Wedding',
    filter: 'sepia(0.22) saturate(1.45) contrast(1.12) brightness(1.04)',
    cutSeconds: 2.8,
    accentHint: 'Royal gold · 2.8s',
    swatchGradient: 'linear-gradient(135deg, #991b1b, #d97706)',
    signatureTag: 'Ornate Gold + Polaroid',
    defaultTransition: 'crossfade',
    defaultFrameStyle: 'gold',
    defaultVisualizer: 'none',
    defaultLayout: 'polaroid',
    defaultCaptionStyle: 'gradient',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#FACC15',
  },
  {
    id: 'gym',
    label: 'Gym / Hustle',
    filter: 'contrast(1.48) saturate(1.12) brightness(0.96)',
    cutSeconds: 1.6,
    accentHint: 'Heat strobe · 1.6s',
    swatchGradient: 'linear-gradient(135deg, #ef4444, #18181b)',
    signatureTag: 'Fire Pulse + Hard Beat',
    defaultTransition: 'zoomPunch',
    defaultFrameStyle: 'vignette',
    defaultVisualizer: 'none',
    defaultLayout: 'splitVertical',
    defaultCaptionStyle: 'outline',
    defaultCaptionMotion: 'wordPop',
    defaultCaptionColor: '#FFFFFF',
  },
];

export const GLOBAL_CAPTION_PRESETS: string[] = [
  'Make Every Second Count',
  'Pure Golden Hour Vibes',
  'Chasing Dreams Worldwide',
  'Work Hard In Silence',
  'Happy Birthday!',
  'Unforgettable Moments',
  'Main Character Energy',
  'Good Vibes Only',
];

export const SHAYARI_PRESETS: string[] = GLOBAL_CAPTION_PRESETS;

export interface MediaClip {
  id: string;
  file: File;
  url: string;
  kind: 'image' | 'video';
  name: string;
  durationSec?: number;
  trimStart?: number;
  trimEnd?: number;
  speed?: number;
  sceneCaption?: string;
  rotateDeg?: 0 | 90 | 180 | 270;
  flipH?: boolean;
  muteAudio?: boolean;
  colorPreset?: ColorGradePreset;
}

export function getClipSceneSpan(clip: MediaClip, fallbackImageSec: number): number {
  if (clip.kind === 'image') {
    if (clip.trimEnd && clip.trimEnd > (clip.trimStart ?? 0) + 0.3) {
      return Math.max(0.5, clip.trimEnd - (clip.trimStart ?? 0));
    }
    return Math.max(1, fallbackImageSec);
  }
  const start = Math.max(0, clip.trimStart ?? 0);
  const end =
    clip.trimEnd && clip.trimEnd > start + 0.3
      ? clip.trimEnd
      : clip.durationSec && clip.durationSec > start + 0.3
        ? clip.durationSec
        : fallbackImageSec;
  const speed = Math.max(0.25, clip.speed ?? 1);
  return Math.max(0.5, (end - start) / speed);
}

export function computeJoinedClipsDuration(clips: MediaClip[], fallbackImageSec: number): number {
  if (!clips.length) return fallbackImageSec;
  const total = clips.reduce((acc, c) => acc + getClipSceneSpan(c, fallbackImageSec), 0);
  return Math.min(120, Math.max(2, Math.round(total * 10) / 10));
}

export interface RenderedReel {
  blob: Blob;
  url: string;
  serverDownloadUrl?: string;
  shareWatchUrl?: string;
  fileName: string;
  mimeType: string;
  ext: 'mp4' | 'webm';
  sizeBytes: number;
  fastStartMp4?: boolean;
  durationSeconds?: number;
}

export interface SupportedCodec {
  mimeType?: string;
  ext: 'mp4' | 'webm';
  blobType: string;
}

export interface AudioWaveformSummary {
  duration: number;
  waveform: number[];
  beatCount: number;
  bpmEstimate: number;
  beatTimes: number[];
}

interface TimelineAudioEnvelope {
  beatTimes: number[];
  cutStarts: number[];
  bandsPerFrame: number[][];
  bassPerFrame: number[];
  bpmEstimate: number;
}

export function pickSupportedVideoMime(): SupportedCodec {
  const candidates: Array<{ mime: string; ext: 'mp4' | 'webm'; blobType: string }> = [
    { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=avc1.4D401E,mp4a.40.2', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=avc1,mp4a.40.2', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=h264,aac', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=avc1,opus', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=avc1', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4;codecs=h264', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/mp4', ext: 'mp4', blobType: 'video/mp4' },
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm', blobType: 'video/webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm', blobType: 'video/webm' },
    { mime: 'video/webm;codecs=h264', ext: 'webm', blobType: 'video/webm' },
    { mime: 'video/webm', ext: 'webm', blobType: 'video/webm' },
  ];

  if (typeof MediaRecorder !== 'undefined' && typeof MediaRecorder.isTypeSupported === 'function') {
    for (const c of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(c.mime)) {
          return { mimeType: c.mime, ext: c.ext, blobType: c.blobType };
        }
      } catch {
        // Ignore unsupported query errors
      }
    }
  }

  return { ext: 'webm', blobType: 'video/webm' };
}

export function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export function isEmbeddedWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const win = typeof window !== 'undefined' ? (window as unknown as AndroidBridgeWindow) : null;
  if (win && (win.median || win.gonative)) {
    return true;
  }
  return /gonative|median|fban|fbav|instagram|; wv\)/i.test(ua);
}

export function getExternalChromeLink(): string {
  if (typeof window === 'undefined') return '';
  const clean = window.location.href.split('?')[0];
  const ua = navigator.userAgent || '';
  const win = window as unknown as AndroidBridgeWindow;
  if (/gonative|median/i.test(ua) || Boolean(win.median || win.gonative)) {
    return `${clean}?openExternalBrowser=1`;
  }
  const stripped = clean.replace(/^https?:\/\//, '');
  const scheme = clean.startsWith('http://') ? 'http' : 'https';
  return `intent://${stripped}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(clean)};end`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// Real PCM Audio Waveform & Beat Estimator for UI Trimmer
export async function analyzeAudioFileWaveform(audioFile: File): Promise<AudioWaveformSummary | null> {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    const raw = await audioFile.arrayBuffer();
    const ctx = new AudioContextCtor();
    let buffer: AudioBuffer;
    try {
      buffer = await ctx.decodeAudioData(raw);
    } finally {
      await ctx.close().catch(() => {});
    }

    const ch = buffer.getChannelData(0);
    const bars = 96;
    const step = Math.max(1, Math.floor(ch.length / bars));
    const peaks: number[] = [];
    let maxPeak = 0.001;
    for (let i = 0; i < bars; i++) {
      const start = i * step;
      const end = Math.min(ch.length, start + step);
      let sumSq = 0;
      const stride = Math.max(1, Math.floor((end - start) / 48));
      let count = 0;
      for (let j = start; j < end; j += stride) {
        sumSq += ch[j] * ch[j];
        count++;
      }
      const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
      peaks.push(rms);
      if (rms > maxPeak) maxPeak = rms;
    }
    const waveform = peaks.map((v) => Math.max(0.08, Math.min(1, v / maxPeak)));

    // Estimate beats in 50ms windows
    const winSamples = Math.max(256, Math.floor(buffer.sampleRate * 0.05));
    const energies: number[] = [];
    for (let pos = 0; pos < ch.length; pos += winSamples) {
      const end = Math.min(ch.length, pos + winSamples);
      let e = 0;
      const stride = Math.max(1, Math.floor((end - pos) / 32));
      let n = 0;
      for (let j = pos; j < end; j += stride) {
        e += ch[j] * ch[j];
        n++;
      }
      energies.push(n > 0 ? Math.sqrt(e / n) : 0);
    }

    const beatTimes: number[] = [];
    let lastBeatTime = -1;
    for (let i = 2; i < energies.length - 1; i++) {
      let localAvg = 0;
      const lo = Math.max(0, i - 10);
      const hi = Math.min(energies.length - 1, i + 10);
      for (let k = lo; k <= hi; k++) localAvg += energies[k];
      localAvg /= hi - lo + 1;
      const tBeat = i * 0.05;
      if (
        energies[i] > localAvg * 1.24 &&
        energies[i] >= energies[i - 1] &&
        energies[i] > energies[i + 1] &&
        tBeat - lastBeatTime >= 0.32
      ) {
        beatTimes.push(tBeat);
        lastBeatTime = tBeat;
      }
    }

    const dur = Math.max(1, buffer.duration);
    const rawBpm = Math.round((beatTimes.length / dur) * 60);
    const bpmEstimate = rawBpm > 50 && rawBpm < 190 ? rawBpm : 112;

    return {
      duration: buffer.duration,
      waveform,
      beatCount: Math.max(1, beatTimes.length),
      bpmEstimate,
      beatTimes,
    };
  } catch {
    return null;
  }
}

export function computeVelocityWarpProgress(tNorm: number, mode: SpeedRampMode = 'none'): number {
  const t = Math.max(0, Math.min(1, tNorm));
  if (mode === 'velocity') {
    return Math.max(0, Math.min(1, t + 0.14 * Math.sin(2 * Math.PI * t)));
  }
  if (mode === 'heroDrop') {
    return Math.pow(t, 0.45);
  }
  if (mode === 'smoothFast') {
    return Math.pow(t, 1.65);
  }
  return t;
}

export function resolveSceneAutoCombo(
  autoRecipe: boolean,
  templateId: ReelTemplate['id'],
  cutIdx: number,
  fallbackTransition: TransitionType,
  fallbackCineFx: CineFxStyle,
): { transition: TransitionType; cineFx: CineFxStyle } {
  if (!autoRecipe) {
    return { transition: fallbackTransition, cineFx: fallbackCineFx };
  }
  const phase = cutIdx % 4;
  // Respect user's explicit 'none' choice — never force flashing/blinking FX over clean video
  const cleanFx = (opts: CineFxStyle[]) =>
    fallbackCineFx === 'none' ? 'none' : opts[phase];

  if (templateId === 'attitude' || templateId === 'desi' || templateId === 'gym') {
    const trCycle: TransitionType[] = ['zoomPunch', 'crossfade', 'whipPan', 'pullOut'];
    return {
      transition: cutIdx === 0 ? fallbackTransition : trCycle[phase],
      cineFx: cleanFx([fallbackCineFx, 'edgeGlow', fallbackCineFx, 'luminance']),
    };
  }
  if (templateId === 'bhakti' || templateId === 'wedding' || templateId === 'love' || templateId === 'sad') {
    const trCycle: TransitionType[] = ['crossfade', 'dissolve', 'blurCut', 'crossfade'];
    return {
      transition: cutIdx === 0 ? fallbackTransition : trCycle[phase],
      cineFx: cleanFx([fallbackCineFx, 'nostalgicLight', 'bloom', 'sparkle']),
    };
  }
  const trCycle: TransitionType[] = ['crossfade', 'pullOut', 'slideRight', 'dissolve'];
  return {
    transition: cutIdx === 0 ? fallbackTransition : trCycle[phase],
    cineFx: cleanFx([fallbackCineFx, 'luminance', 'edgeGlow', fallbackCineFx]),
  };
}

export function generateBuiltInBeatFile(
  beatId: Exclude<BuiltInBeatId, 'none'>,
  durationSeconds = 30,
): File {
  const pack = BUILT_IN_BEAT_PACKS.find((p) => p.id === beatId) || BUILT_IN_BEAT_PACKS[0];
  const sampleRate = 22050;
  const dur = Math.max(8, Math.min(60, Math.round(durationSeconds)));
  const totalSamples = dur * sampleRate;
  const pcm = new Float32Array(totalSamples);

  const beatSec = 60 / pack.bpm;
  const stepSec = beatSec / 2; // eighth-note grid
  const totalSteps = Math.ceil(dur / stepSec);
  const isHard = beatId === 'phonkBass' || beatId === 'gymTrap' || beatId === 'desiDhol';
  const isChill = beatId === 'bhaktiFlute' || beatId === 'noirPiano' || beatId === 'sadRain' || beatId === 'lofiLove';

  for (let step = 0; step < totalSteps; step++) {
    const t0 = step * stepSec;
    const s0 = Math.floor(t0 * sampleRate);
    const barPos = step % 8; // 8 eighth notes per 4/4 bar

    // 1. Kick drum on strong beats (0, 3, 4 or 0, 4)
    const hasKick =
      barPos === 0 ||
      barPos === 4 ||
      (isHard && (barPos === 3 || barPos === 6)) ||
      (beatId === 'partyPop' && barPos === 2);
    if (hasKick) {
      const kLen = Math.floor(sampleRate * (isHard ? 0.28 : 0.22));
      for (let i = 0; i < kLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.exp(-lt * (isHard ? 11 : 14));
        const freq = 42 + (isHard ? 115 : 85) * Math.exp(-lt * 28);
        pcm[s0 + i] += Math.sin(2 * Math.PI * freq * lt) * env * (isHard ? 0.78 : 0.62);
      }
    }

    // 2. Snare / Clap on backbeats (2, 6)
    const hasSnare = barPos === 2 || barPos === 6 || (beatId === 'desiDhol' && barPos === 5);
    if (hasSnare && !isChill) {
      const snLen = Math.floor(sampleRate * 0.14);
      for (let i = 0; i < snLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.exp(-lt * 26);
        const noise = Math.sin(i * 12.9898) * 43758.5453;
        const nVal = (noise - Math.floor(noise)) * 2 - 1;
        const tone = Math.sin(2 * Math.PI * 195 * lt) * Math.exp(-lt * 34);
        pcm[s0 + i] += (nVal * 0.34 + tone * 0.3) * env;
      }
    } else if (hasSnare && beatId === 'lofiLove') {
      const snLen = Math.floor(sampleRate * 0.11);
      for (let i = 0; i < snLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.exp(-lt * 32);
        const tone = Math.sin(2 * Math.PI * 170 * lt);
        pcm[s0 + i] += tone * env * 0.25;
      }
    }

    // 3. Hi-hat pulse
    if (isHard || beatId === 'partyPop' || (beatId === 'lofiLove' && step % 2 === 1)) {
      const hLen = Math.floor(sampleRate * 0.045);
      for (let i = 0; i < hLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.exp(-lt * 65);
        const raw = Math.sin((s0 + i) * 78.233) * 43758.5453;
        const nVal = (raw - Math.floor(raw)) * 2 - 1;
        pcm[s0 + i] += nVal * env * (isHard ? 0.14 : 0.08);
      }
    }

    // 4. Bassline & Harmonic Melody / Chimes
    const rootMidi = pack.scale[(Math.floor(step / 8) + (barPos >= 4 ? 2 : 0)) % pack.scale.length];
    const bassFreq = pack.baseFreq * Math.pow(2, rootMidi / 12);
    if (barPos === 0 || barPos === 4 || (isHard && barPos === 6)) {
      const bLen = Math.floor(sampleRate * stepSec * 1.8);
      for (let i = 0; i < bLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.min(1, lt * 60) * Math.exp(-lt * (isHard ? 4.2 : 2.8));
        const sub = Math.sin(2 * Math.PI * bassFreq * lt);
        const harm = isHard ? Math.sin(2 * Math.PI * bassFreq * 2 * lt) * 0.35 : 0;
        pcm[s0 + i] += (sub + harm) * env * 0.32;
      }
    }

    // 5. Melodic hook note / chime / chord
    const playLead =
      beatId === 'phonkBass'
        ? barPos === 0 || barPos === 1 || barPos === 3 || barPos === 4 || barPos === 6
        : beatId === 'bhaktiFlute' || beatId === 'noirPiano' || beatId === 'sadRain'
          ? barPos === 0 || barPos === 3 || barPos === 6
          : barPos % 2 === 0 || barPos === 5;
    if (playLead) {
      const semi = pack.scale[(step * 3 + Math.floor(step / 4)) % pack.scale.length];
      const noteFreq = pack.baseFreq * (isHard ? 4 : 2) * Math.pow(2, semi / 12);
      const mLen = Math.floor(sampleRate * (isChill ? stepSec * 2.6 : stepSec * 1.1));
      for (let i = 0; i < mLen && s0 + i < totalSamples; i++) {
        const lt = i / sampleRate;
        const env = Math.min(1, lt * 45) * Math.exp(-lt * (isChill ? 2.4 : 6.5));
        let wave = Math.sin(2 * Math.PI * noteFreq * lt);
        if (beatId === 'phonkBass') {
          // Classic cowbell FM metallic timbre
          wave = Math.sin(2 * Math.PI * noteFreq * lt) * 0.65 + Math.sin(2 * Math.PI * noteFreq * 1.48 * lt) * 0.35;
        } else if (beatId === 'bhaktiFlute') {
          wave += Math.sin(2 * Math.PI * noteFreq * 2.0 * lt) * 0.25;
        } else if (beatId === 'partyPop' || beatId === 'gymTrap') {
          wave = Math.tanh(wave * 1.7 + Math.sin(2 * Math.PI * noteFreq * 1.5 * lt) * 0.35);
        }
        pcm[s0 + i] += wave * env * (isChill ? 0.2 : 0.22);
      }
    }
  }

  // Soft limiter + 16-bit PCM WAV encoding
  const dataBytes = totalSamples * 2;
  const buf = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buf);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  for (let i = 0; i < totalSamples; i++) {
    const s = Math.max(-0.98, Math.min(0.98, Math.tanh(pcm[i])));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  return new File([buf], `autoreel-${beatId}.wav`, { type: 'audio/wav' });
}

export function getBeatCutWindowParams(
  speed: BeatCutSpeed,
  fallbackCutSeconds: number,
): { minGap: number; maxGap: number; minTail: number } {
  if (speed === 'every') {
    return {
      minGap: 0.45,
      maxGap: Math.max(1.8, fallbackCutSeconds),
      minTail: 0.38,
    };
  }
  if (speed === 'chill') {
    return {
      minGap: Math.max(1.75, Math.min(2.6, fallbackCutSeconds * 0.85)),
      maxGap: Math.max(4.4, fallbackCutSeconds * 1.6),
      minTail: 0.9,
    };
  }
  return {
    minGap: Math.max(0.85, Math.min(1.4, fallbackCutSeconds * 0.48)),
    maxGap: Math.max(3.2, fallbackCutSeconds * 1.3),
    minTail: 0.65,
  };
}

export function buildBeatCutStarts(
  beatTimes: number[],
  audioStartOffset: number,
  audioEndOffset: number | undefined,
  durationSeconds: number,
  fallbackCutSeconds: number,
  speed: BeatCutSpeed = 'every',
): number[] {
  const { minGap, maxGap, minTail } = getBeatCutWindowParams(speed, fallbackCutSeconds);
  const segStart = Math.max(0, audioStartOffset || 0);
  const segEnd = audioEndOffset && audioEndOffset > segStart + 0.5 ? audioEndOffset : segStart + durationSeconds;
  const segSpan = Math.max(1, segEnd - segStart);

  // Map song beat times into the [0, durationSeconds] timeline (looping trimmed window if needed)
  const mappedBeats: number[] = [];
  if (beatTimes.length > 0) {
    const loops = Math.max(1, Math.ceil(durationSeconds / segSpan));
    for (let lp = 0; lp < loops; lp++) {
      const lpBase = lp * segSpan;
      for (const bt of beatTimes) {
        if (bt >= segStart && bt <= segEnd) {
          const tOut = lpBase + (bt - segStart);
          if (tOut > 0.15 && tOut < durationSeconds - minTail) {
            mappedBeats.push(tOut);
          }
        }
      }
    }
  }

  const rawCuts: number[] = [0];
  let lastCut = 0;
  for (const bt of mappedBeats) {
    if (bt - lastCut >= minGap && durationSeconds - bt >= minTail) {
      rawCuts.push(bt);
      lastCut = bt;
    }
  }

  const denseCuts: number[] = [0];
  const stepFill = Math.max(minGap, Math.min(fallbackCutSeconds, maxGap * 0.75));
  for (let i = 1; i < rawCuts.length; i++) {
    let cur = denseCuts[denseCuts.length - 1];
    while (rawCuts[i] - cur > maxGap) {
      cur += stepFill;
      if (durationSeconds - cur >= minTail) {
        denseCuts.push(cur);
      } else {
        break;
      }
    }
    if (rawCuts[i] - denseCuts[denseCuts.length - 1] >= minGap) {
      denseCuts.push(rawCuts[i]);
    }
  }
  while (durationSeconds - denseCuts[denseCuts.length - 1] > maxGap) {
    const nextT = denseCuts[denseCuts.length - 1] + stepFill;
    if (durationSeconds - nextT >= minTail) {
      denseCuts.push(nextT);
    } else {
      break;
    }
  }
  return denseCuts;
}

export interface TimelineCutSegment {
  cutStart: number;
  dur: number;
  clip: MediaClip;
  clipIndexInList: number;
  nextClip: MediaClip;
  sourceOffsetStart: number;
  allowRepeat: boolean;
}

export function buildTimelineCuts(params: {
  clips: MediaClip[];
  durationSeconds: number;
  fallbackCutSeconds: number;
  exactSceneJoin: boolean;
  beatSync: boolean;
  beatTimes: number[];
  audioStartOffset: number;
  audioEndOffset?: number;
  beatCutSpeed: BeatCutSpeed;
}): TimelineCutSegment[] {
  const {
    clips,
    durationSeconds,
    fallbackCutSeconds,
    exactSceneJoin,
    beatSync,
    beatTimes,
    audioStartOffset,
    audioEndOffset,
    beatCutSpeed,
  } = params;

  if (!clips.length) return [];

  if (exactSceneJoin) {
    const segments: TimelineCutSegment[] = [];
    const mappedAll =
      beatSync && beatTimes.length > 0
        ? buildBeatCutStarts(
            beatTimes,
            audioStartOffset,
            audioEndOffset,
            durationSeconds,
            fallbackCutSeconds,
            beatCutSpeed,
          )
        : [];
    const { minGap, minTail } = getBeatCutWindowParams(beatCutSpeed, fallbackCutSeconds);

    let acc = 0;
    for (let ci = 0; ci < clips.length && acc < durationSeconds - 0.12; ci++) {
      const clip = clips[ci];
      const nextClip = clips[(ci + 1) % clips.length];
      const clipSpan = Math.min(
        durationSeconds - acc,
        Math.max(0.45, getClipSceneSpan(clip, fallbackCutSeconds)),
      );
      const winEnd = acc + clipSpan;
      const speedMult = Math.max(0.25, clip.speed ?? 1);

      // Keep video clips as smooth continuous playback so original video never blinks on micro-cuts;
      // only subdivide photo clips across beat drops.
      if (clip.kind === 'image' && beatSync && mappedAll.length > 1 && clipSpan > 1.8) {
        const subStarts = [acc];
        let lastSub = acc;
        for (const bt of mappedAll) {
          if (bt - lastSub >= minGap && winEnd - bt >= minTail) {
            subStarts.push(bt);
            lastSub = bt;
          }
        }
        let localSourceConsumed = 0;
        for (let si = 0; si < subStarts.length; si++) {
          const st = subStarts[si];
          const en = si + 1 < subStarts.length ? subStarts[si + 1] : winEnd;
          const dur = Math.max(0.3, en - st);
          segments.push({
            cutStart: st,
            dur,
            clip,
            clipIndexInList: ci,
            nextClip,
            sourceOffsetStart: localSourceConsumed,
            allowRepeat: false,
          });
          localSourceConsumed += dur * speedMult;
        }
      } else {
        segments.push({
          cutStart: acc,
          dur: clipSpan,
          clip,
          clipIndexInList: ci,
          nextClip,
          sourceOffsetStart: 0,
          allowRepeat: false,
        });
      }
      acc = winEnd;
    }

    return segments.length
      ? segments
      : [
          {
            cutStart: 0,
            dur: durationSeconds,
            clip: clips[0],
            clipIndexInList: 0,
            nextClip: clips[0],
            sourceOffsetStart: 0,
            allowRepeat: false,
          },
        ];
  }

  const cutStarts =
    beatSync && beatTimes.length > 0
      ? buildBeatCutStarts(
          beatTimes,
          audioStartOffset,
          audioEndOffset,
          durationSeconds,
          fallbackCutSeconds,
          beatCutSpeed,
        )
      : Array.from(
          { length: Math.max(1, Math.ceil(durationSeconds / fallbackCutSeconds)) },
          (_, i) => i * fallbackCutSeconds,
        );

  // Track sequential consumed playhead per clip so beat cuts advance smoothly instead of looping 0..4s!
  const clipCursorMap = new Map<string, number>();
  return cutStarts.map((cutStart, idx) => {
    const nextStart = idx + 1 < cutStarts.length ? cutStarts[idx + 1] : durationSeconds;
    const dur = Math.max(0.35, nextStart - cutStart);
    const clipIndexInList = idx % clips.length;
    const clip = clips[clipIndexInList];
    const nextClip = clips[(idx + 1) % clips.length];
    const speedMult = Math.max(0.25, clip.speed ?? 1);
    const rawTrimStart = Math.max(0, clip.trimStart ?? 0);
    const rawTrimEnd =
      clip.trimEnd && clip.trimEnd > rawTrimStart + 0.2
        ? clip.trimEnd
        : clip.durationSec && clip.durationSec > rawTrimStart + 0.2
          ? clip.durationSec
          : 120;
    const clipSourceLen = Math.max(0.4, rawTrimEnd - rawTrimStart);
    const prevCursor = clipCursorMap.get(clip.id) ?? 0;
    const sourceOffsetStart = clip.kind === 'video' ? prevCursor % clipSourceLen : 0;
    clipCursorMap.set(clip.id, prevCursor + dur * speedMult);
    return {
      cutStart,
      dur,
      clip,
      clipIndexInList,
      nextClip,
      sourceOffsetStart,
      allowRepeat: true,
    };
  });
}

function computeTimelineAudioEnvelope(
  renderedAudio: AudioBuffer | null,
  durationSeconds: number,
  fps: number,
  fallbackCutSeconds: number,
  beatCutSpeed: BeatCutSpeed = 'every',
): TimelineAudioEnvelope {
  const totalFrames = Math.max(1, Math.round(durationSeconds * fps));
  const numBands = 16;

  if (!renderedAudio) {
    const step = Math.max(1.2, fallbackCutSeconds);
    const cutStarts: number[] = [];
    for (let t = 0; t < durationSeconds - 0.5; t += step) {
      cutStarts.push(t);
    }
    if (cutStarts.length === 0) cutStarts.push(0);
    return {
      beatTimes: [],
      cutStarts,
      bandsPerFrame: Array.from({ length: totalFrames }, () => new Array(numBands).fill(0)),
      bassPerFrame: new Array(totalFrames).fill(0),
      bpmEstimate: 100,
    };
  }

  const ch0 = renderedAudio.getChannelData(0);
  const ch1 = renderedAudio.numberOfChannels > 1 ? renderedAudio.getChannelData(1) : ch0;
  const sr = renderedAudio.sampleRate;
  const bandsPerFrame: number[][] = [];
  const rawEnergies: number[] = [];

  for (let f = 0; f < totalFrames; f++) {
    const startSample = Math.floor((f / fps) * sr);
    const endSample = Math.min(ch0.length, Math.floor(((f + 1) / fps) * sr));
    const span = Math.max(1, endSample - startSample);
    const subLen = Math.max(1, Math.floor(span / numBands));

    const bands = new Array<number>(numBands).fill(0);
    let totalRms = 0;

    // Multi-filter time-domain energy + spectral variation across 16 slices
    for (let b = 0; b < numBands; b++) {
      const s0 = startSample + b * subLen;
      const s1 = Math.min(endSample, s0 + subLen);
      let acc = 0;
      let diffAcc = 0;
      let prev = 0;
      const stride = Math.max(1, Math.floor((s1 - s0) / 16));
      let count = 0;
      for (let j = s0; j < s1; j += stride) {
        const val = (ch0[j] + ch1[j]) * 0.5;
        acc += val * val;
        diffAcc += Math.abs(val - prev);
        prev = val;
        count++;
      }
      const rms = count > 0 ? Math.sqrt(acc / count) : 0;
      const flux = count > 0 ? diffAcc / count : 0;
      // Blend low-frequency energy and transient sharpness cleanly across bars
      const weight = b < 4 ? rms * 1.45 : b < 10 ? rms * 1.15 + flux * 0.35 : flux * 0.95 + rms * 0.65;
      bands[b] = weight;
      totalRms += rms;
    }

    bandsPerFrame.push(bands);
    rawEnergies.push(totalRms / numBands);
  }

  // Normalize spectrum bands and compute smooth beat-reactive bass envelope
  let peakVal = 0.001;
  for (const e of rawEnergies) {
    if (e > peakVal) peakVal = e;
  }

  const bassPerFrame = new Array<number>(totalFrames).fill(0);
  const beatTimes: number[] = [];
  let lastBeatTime = -1;
  let decay = 0;

  for (let f = 0; f < totalFrames; f++) {
    const t = f / fps;
    const normE = Math.min(1, rawEnergies[f] / peakVal);
    let localAvg = 0;
    const lo = Math.max(0, f - Math.round(fps * 0.4));
    const hi = Math.min(totalFrames - 1, f + Math.round(fps * 0.4));
    for (let k = lo; k <= hi; k++) localAvg += rawEnergies[k] / peakVal;
    localAvg /= hi - lo + 1;

    const isBeatPeak =
      f >= 2 &&
      f < totalFrames - 1 &&
      normE > localAvg * 1.24 &&
      rawEnergies[f] >= rawEnergies[f - 1] &&
      t - lastBeatTime >= 0.34;

    if (isBeatPeak) {
      beatTimes.push(t);
      lastBeatTime = t;
      decay = Math.max(decay, 0.85);
    } else {
      decay = Math.max(normE * 0.35, decay * 0.91);
    }
    const prevBass = f > 0 ? bassPerFrame[f - 1] : 0.15;
    bassPerFrame[f] = Math.min(1, prevBass * 0.55 + Math.min(1, decay) * 0.45);

    // Smooth spectrum bars temporally
    for (let b = 0; b < numBands; b++) {
      const target = Math.min(1, (bandsPerFrame[f][b] / peakVal) * 1.4);
      const prevBar = f > 0 ? bandsPerFrame[f - 1][b] : 0;
      bandsPerFrame[f][b] = Math.max(target, prevBar * 0.72);
    }
  }

  // Build musical beat-synced cut boundaries according to BeatCutSpeed
  const { minGap: minCutGap, maxGap: maxCutGap, minTail } = getBeatCutWindowParams(
    beatCutSpeed,
    fallbackCutSeconds,
  );
  const cutStarts: number[] = [0];
  let lastCut = 0;

  for (const bt of beatTimes) {
    if (bt - lastCut >= minCutGap && durationSeconds - bt >= minTail) {
      cutStarts.push(bt);
      lastCut = bt;
    }
  }

  // Fill any long quiet sections so no single photo lingers too long
  const denseCuts: number[] = [0];
  const stepFill = Math.max(minCutGap, Math.min(fallbackCutSeconds, maxCutGap * 0.75));
  for (let i = 1; i < cutStarts.length; i++) {
    let cur = denseCuts[denseCuts.length - 1];
    while (cutStarts[i] - cur > maxCutGap) {
      cur += stepFill;
      if (durationSeconds - cur >= minTail) {
        denseCuts.push(cur);
      } else {
        break;
      }
    }
    if (cutStarts[i] - denseCuts[denseCuts.length - 1] >= minCutGap) {
      denseCuts.push(cutStarts[i]);
    }
  }
  while (durationSeconds - denseCuts[denseCuts.length - 1] > maxCutGap) {
    const nextT = denseCuts[denseCuts.length - 1] + stepFill;
    if (durationSeconds - nextT >= minTail) {
      denseCuts.push(nextT);
    } else {
      break;
    }
  }

  const bpmEstimate = Math.max(70, Math.min(180, Math.round((beatTimes.length / Math.max(1, durationSeconds)) * 60)));

  return {
    beatTimes,
    cutStarts: denseCuts,
    bandsPerFrame,
    bassPerFrame,
    bpmEstimate,
  };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function drawTransformedImage(
  ctx: CanvasRenderingContext2D,
  source: CanvasImageSource,
  sourceW: number,
  sourceH: number,
  cx: number,
  cy: number,
  fitW: number,
  fitH: number,
  cover: boolean,
  zoom: number,
  rotateDeg: 0 | 90 | 180 | 270 = 0,
  flipH = false,
) {
  const swap = rotateDeg === 90 || rotateDeg === 270;
  const effFitW = swap ? fitH : fitW;
  const effFitH = swap ? fitW : fitH;
  const scale =
    (cover ? Math.max(effFitW / sourceW, effFitH / sourceH) : Math.min(effFitW / sourceW, effFitH / sourceH)) * zoom;
  const dw = sourceW * scale;
  const dh = sourceH * scale;
  ctx.save();
  ctx.translate(cx, cy);
  if (rotateDeg) ctx.rotate((rotateDeg * Math.PI) / 180);
  if (flipH) ctx.scale(-1, 1);
  ctx.drawImage(source, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

function drawClipInsideRect(
  ctx: CanvasRenderingContext2D,
  rx: number,
  ry: number,
  rw: number,
  rh: number,
  source: CanvasImageSource,
  sourceW: number,
  sourceH: number,
  filter: string,
  zoom: number,
  panX: number,
  rotateDeg: 0 | 90 | 180 | 270 = 0,
  flipH = false,
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  try {
    ctx.filter = filter;
  } catch {
    // Ignore filter error
  }
  drawTransformedImage(
    ctx,
    source,
    sourceW,
    sourceH,
    rx + rw / 2 + panX,
    ry + rh / 2,
    rw,
    rh,
    true,
    zoom,
    rotateDeg,
    flipH,
  );
  ctx.restore();
}

function drawSourceFit(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  source: CanvasImageSource,
  sourceW: number,
  sourceH: number,
  options: {
    filter: string;
    zoom: number;
    panX: number;
    fitMode: FitMode;
    alpha: number;
    offsetX: number;
    layoutMode?: LayoutMode;
    secondSource?: CanvasImageSource | null;
    secondW?: number;
    secondH?: number;
    cutIndex?: number;
    rotateDeg?: 0 | 90 | 180 | 270;
    flipH?: boolean;
  },
) {
  ctx.save();
  ctx.globalAlpha = options.alpha;

  const layout = options.layoutMode ?? 'single';
  const rotDeg = options.rotateDeg ?? 0;
  const flipH = Boolean(options.flipH);

  if (layout === 'splitVertical') {
    const gap = Math.max(4, Math.round(height * 0.006));
    const halfH = Math.floor((height - gap) / 2);
    ctx.save();
    ctx.translate(options.offsetX, 0);
    drawClipInsideRect(
      ctx,
      0,
      0,
      width,
      halfH,
      source,
      sourceW,
      sourceH,
      options.filter,
      options.zoom,
      options.panX,
      rotDeg,
      flipH,
    );
    const botSrc = options.secondSource || source;
    const botW = options.secondW || sourceW;
    const botH = options.secondH || sourceH;
    drawClipInsideRect(
      ctx,
      0,
      halfH + gap,
      width,
      height - (halfH + gap),
      botSrc,
      botW,
      botH,
      options.filter,
      options.zoom,
      -options.panX,
      0,
      false,
    );
    ctx.fillStyle = '#05070A';
    ctx.fillRect(0, halfH, width, gap);
    ctx.fillStyle = 'rgba(0, 230, 118, 0.72)';
    ctx.fillRect(Math.round(width * 0.15), halfH + Math.floor(gap / 2), Math.round(width * 0.7), Math.max(2, Math.floor(gap / 3)));
    ctx.restore();
    ctx.restore();
    return;
  }

  if (layout === 'polaroid') {
    ctx.save();
    try {
      ctx.filter = `${options.filter} blur(22px) brightness(0.45)`;
    } catch {
      // Fallback
    }
    drawTransformedImage(
      ctx,
      source,
      sourceW,
      sourceH,
      width / 2 + options.offsetX,
      height / 2,
      width,
      height,
      true,
      1.15,
      rotDeg,
      flipH,
    );
    ctx.restore();

    const cardW = Math.round(width * 0.8);
    const cardH = Math.round(height * 0.56);
    const tilt = ((options.cutIndex ?? 0) % 2 === 0 ? -1 : 1) * 0.032;
    ctx.save();
    ctx.translate(width / 2 + options.offsetX, height * 0.44);
    ctx.rotate(tilt);

    ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, 12);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    const pad = Math.round(cardW * 0.055);
    const bottomPad = Math.round(cardH * 0.14);
    drawClipInsideRect(
      ctx,
      -cardW / 2 + pad,
      -cardH / 2 + pad,
      cardW - pad * 2,
      cardH - pad - bottomPad,
      source,
      sourceW,
      sourceH,
      options.filter,
      options.zoom,
      options.panX * 0.5,
      rotDeg,
      flipH,
    );
    ctx.restore();
    ctx.restore();
    return;
  }

  if (options.fitMode === 'blurFit') {
    ctx.save();
    try {
      ctx.filter = `${options.filter} blur(18px) brightness(0.65)`;
    } catch {
      // Fallback if blur unsupported
    }
    drawTransformedImage(
      ctx,
      source,
      sourceW,
      sourceH,
      width / 2 + options.offsetX,
      height / 2,
      width,
      height,
      true,
      1.12,
      rotDeg,
      flipH,
    );
    ctx.restore();

    ctx.save();
    try {
      ctx.filter = options.filter;
    } catch {
      // Ignore
    }
    drawTransformedImage(
      ctx,
      source,
      sourceW,
      sourceH,
      width / 2 + options.offsetX + options.panX,
      height / 2,
      width,
      height,
      false,
      options.zoom,
      rotDeg,
      flipH,
    );
    ctx.restore();
  } else {
    try {
      ctx.filter = options.filter;
    } catch {
      // Ignore
    }
    drawTransformedImage(
      ctx,
      source,
      sourceW,
      sourceH,
      width / 2 + options.offsetX + options.panX,
      height / 2,
      width,
      height,
      true,
      options.zoom,
      rotDeg,
      flipH,
    );
  }

  ctx.restore();
}

const FX_SEEDS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 0.173) % 1,
  y: (i * 0.291) % 1,
  speed: 0.16 + ((i * 7) % 10) * 0.025,
  size: 5 + ((i * 3) % 9),
  color: ['#FF4D6D', '#FFD166', '#06D6A0', '#4CC9F0', '#F72585'][i % 5],
}));

function drawTemplateSignatureFx(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  templateId: string,
  tSec: number,
  bass: number,
) {
  if (!templateId) return;
  ctx.save();

  if (templateId === 'bhakti') {
    const aura = ctx.createRadialGradient(width / 2, height * 0.16, 10, width / 2, height * 0.22, height * 0.65);
    aura.addColorStop(0, 'rgba(255, 200, 60, 0.18)');
    aura.addColorStop(1, 'rgba(255, 140, 0, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, width, height);

    FX_SEEDS.slice(0, 12).forEach((p, idx) => {
      const py = (((p.y - tSec * p.speed) % 1) + 1) % 1 * height;
      const px = (p.x * width + Math.sin(tSec * 2 + idx) * 14 + width) % width;
      ctx.fillStyle = 'rgba(255, 215, 90, 0.48)';
      ctx.beginPath();
      ctx.arc(px, py, p.size * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (templateId === 'love') {
    const rose = ctx.createRadialGradient(width / 2, height / 2, width * 0.25, width / 2, height / 2, height * 0.72);
    rose.addColorStop(0, 'rgba(244, 63, 94, 0)');
    rose.addColorStop(1, 'rgba(225, 29, 72, 0.14)');
    ctx.fillStyle = rose;
    ctx.fillRect(0, 0, width, height);

    FX_SEEDS.slice(0, 8).forEach((p, idx) => {
      const py = (((p.y - tSec * p.speed) % 1) + 1) % 1 * height;
      const px = (p.x * width + Math.sin(tSec * 1.8 + idx) * 18 + width) % width;
      ctx.font = `${Math.round(width * 0.032)}px Arial`;
      ctx.fillStyle = 'rgba(255, 95, 145, 0.56)';
      ctx.fillText('❤', px, py);
    });
  } else if (templateId === 'attitude') {
    const pad = Math.round(width * 0.05);
    const len = Math.round(width * 0.075);
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.68)';
    ctx.lineWidth = Math.max(2, Math.round(width * 0.005));
    ctx.beginPath();
    ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad);
    ctx.moveTo(width - pad - len, pad); ctx.lineTo(width - pad, pad); ctx.lineTo(width - pad, pad + len);
    ctx.moveTo(pad, height - pad - len); ctx.lineTo(pad, height - pad); ctx.lineTo(pad + len, height - pad);
    ctx.moveTo(width - pad - len, height - pad); ctx.lineTo(width - pad, height - pad); ctx.lineTo(width - pad, height - pad - len);
    ctx.stroke();
  } else if (templateId === 'birthday') {
    FX_SEEDS.slice(0, 14).forEach((p, idx) => {
      const py = (((p.y + tSec * p.speed * 1.1) % 1) + 1) % 1 * height;
      const px = (p.x * width + Math.sin(tSec * 2.5 + idx) * 18 + width) % width;
      ctx.save();
      ctx.globalAlpha = 0.65;
      ctx.translate(px, py);
      ctx.rotate(tSec * 3.5 + idx);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size * 1.1, p.size * 0.5);
      ctx.restore();
    });
  } else if (templateId === 'noir') {
    const r = Math.round(width * 0.012);
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(Math.round(width * 0.07), Math.round(height * 0.055), r, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = `700 ${Math.round(width * 0.026)}px monospace`;
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('REC 24FPS', Math.round(width * 0.098), Math.round(height * 0.055));
  } else if (templateId === 'sad') {
    ctx.fillStyle = 'rgba(15, 35, 85, 0.12)';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
    ctx.lineWidth = Math.max(1.2, width * 0.0025);
    FX_SEEDS.slice(0, 14).forEach((p, idx) => {
      const py = (((p.y + tSec * p.speed * 2.2) % 1) + 1) % 1 * height;
      const px = ((p.x * width - tSec * 25 + idx * 7) % width + width) % width;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px - 5, py + 20);
      ctx.stroke();
    });
  } else if (templateId === 'travel') {
    const sun = ctx.createRadialGradient(width * 0.15, height * 0.15, 8, width * 0.15, height * 0.15, width * 0.68);
    sun.addColorStop(0, 'rgba(253, 224, 71, 0.2)');
    sun.addColorStop(0.5, 'rgba(56, 189, 248, 0.06)');
    sun.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, width, height);
  } else if (templateId === 'desi') {
    const pulse = 0.08 + bass * 0.08;
    const lg = ctx.createRadialGradient(0, 0, 10, 0, 0, width * 0.72);
    lg.addColorStop(0, `rgba(0, 230, 118, ${pulse})`);
    lg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 0, width, height);

    const rg = ctx.createRadialGradient(width, height, 10, width, height, width * 0.72);
    rg.addColorStop(0, `rgba(236, 72, 153, ${pulse})`);
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, width, height);
  } else if (templateId === 'wedding') {
    const rw = ctx.createRadialGradient(width / 2, height / 2, width * 0.26, width / 2, height / 2, height * 0.72);
    rw.addColorStop(0, 'rgba(0, 0, 0, 0)');
    rw.addColorStop(1, 'rgba(127, 29, 29, 0.24)');
    ctx.fillStyle = rw;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
    ctx.lineWidth = Math.max(2, Math.round(width * 0.004));
    ctx.strokeRect(24, 24, width - 48, height - 48);
  } else if (templateId === 'gym') {
    const fire = ctx.createRadialGradient(width / 2, height / 2, width * 0.28, width / 2, height / 2, height * 0.72);
    fire.addColorStop(0, 'rgba(0,0,0,0)');
    fire.addColorStop(1, `rgba(239, 68, 68, ${0.12 + bass * 0.08})`);
    ctx.fillStyle = fire;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.restore();
}

// Reusable tiny offscreen buffers for 100% on-device AI Subject Segmentation & AI Painting
let _segSampleCanvas: HTMLCanvasElement | null = null;
let _segSampleCtx: CanvasRenderingContext2D | null = null;
let _segMaskCanvas: HTMLCanvasElement | null = null;
let _segMaskCtx: CanvasRenderingContext2D | null = null;
let _segEdgeCanvas: HTMLCanvasElement | null = null;
let _segEdgeCtx: CanvasRenderingContext2D | null = null;
let _cloneCanvas: HTMLCanvasElement | null = null;
let _cloneCtx: CanvasRenderingContext2D | null = null;
let _paintCanvas: HTMLCanvasElement | null = null;
let _paintCtx: CanvasRenderingContext2D | null = null;
let _paintCacheKey = '';

interface SubjectTrackingData {
  maskCanvas: HTMLCanvasElement;
  edgeCanvas: HTMLCanvasElement;
  cx: number;
  cy: number;
  headX: number;
  headY: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

function ensureOffscreen(
  cur: HTMLCanvasElement | null,
  w: number,
  h: number,
): [HTMLCanvasElement, CanvasRenderingContext2D | null] {
  const cv = cur || document.createElement('canvas');
  if (cv.width !== w) cv.width = w;
  if (cv.height !== h) cv.height = h;
  return [cv, cv.getContext('2d', { willReadFrequently: true })];
}

function detectSubjectMask(
  source: CanvasImageSource | null,
  srcW: number,
  srcH: number,
  fitMode: FitMode,
  width: number,
  height: number,
): SubjectTrackingData | null {
  if (!source || !srcW || !srcH || typeof document === 'undefined') return null;
  const sw = 72;
  const sh = Math.max(72, Math.min(128, Math.round((sw * height) / Math.max(1, width))));
  [_segSampleCanvas, _segSampleCtx] = ensureOffscreen(_segSampleCanvas, sw, sh);
  [_segMaskCanvas, _segMaskCtx] = ensureOffscreen(_segMaskCanvas, sw, sh);
  [_segEdgeCanvas, _segEdgeCtx] = ensureOffscreen(_segEdgeCanvas, sw, sh);
  if (!_segSampleCtx || !_segMaskCtx || !_segEdgeCtx) return null;

  _segSampleCtx.clearRect(0, 0, sw, sh);
  const scale =
    fitMode === 'blurFit' ? Math.min(sw / srcW, sh / srcH) : Math.max(sw / srcW, sh / srcH);
  const dw = srcW * scale;
  const dh = srcH * scale;
  try {
    _segSampleCtx.drawImage(source, (sw - dw) / 2, (sh - dh) / 2, dw, dh);
  } catch {
    return null;
  }

  const img = _segSampleCtx.getImageData(0, 0, sw, sh);
  const d = img.data;

  // Estimate border background RGB
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  let bgN = 0;
  for (let x = 0; x < sw; x++) {
    for (const y of [0, 1, sh - 1]) {
      const idx = (y * sw + x) * 4;
      bgR += d[idx];
      bgG += d[idx + 1];
      bgB += d[idx + 2];
      bgN++;
    }
  }
  for (let y = 2; y < sh - 1; y++) {
    for (const x of [0, sw - 1]) {
      const idx = (y * sw + x) * 4;
      bgR += d[idx];
      bgG += d[idx + 1];
      bgB += d[idx + 2];
      bgN++;
    }
  }
  bgR /= Math.max(1, bgN);
  bgG /= Math.max(1, bgN);
  bgB /= Math.max(1, bgN);

  const maskData = _segMaskCtx.createImageData(sw, sh);
  const edgeData = _segEdgeCtx.createImageData(sw, sh);
  const md = maskData.data;
  const ed = edgeData.data;

  const luma = new Float32Array(sw * sh);
  for (let i = 0; i < sw * sh; i++) {
    luma[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
  }

  const fgGrid = new Uint8Array(sw * sh);
  let sumX = 0;
  let sumY = 0;
  let fgCount = 0;
  let minX = sw;
  let maxX = 0;
  let minY = sh;
  let maxY = 0;
  let topRowSumX = 0;
  let topRowCount = 0;

  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const i = y * sw + x;
      const p4 = i * 4;
      const dr = d[p4] - bgR;
      const dg = d[p4 + 1] - bgG;
      const db = d[p4 + 2] - bgB;
      const bgDist = Math.sqrt(dr * dr + dg * dg + db * db);

      const gx = luma[i + 1] - luma[i - 1];
      const gy = luma[i + sw] - luma[i - sw];
      const edgeMag = Math.sqrt(gx * gx + gy * gy);

      const nx = (x - sw * 0.5) / (sw * 0.45);
      const ny = (y - sh * 0.54) / (sh * 0.48);
      const centerPrior = Math.max(0, 1 - (nx * nx + ny * ny * 0.85));

      const score = bgDist * 0.85 + edgeMag * 0.65 + centerPrior * 42;
      const isFg = score > 56 && centerPrior > 0.05;
      const alpha = isFg ? Math.min(255, Math.round((score - 48) * 4.5)) : 0;

      md[p4] = d[p4];
      md[p4 + 1] = d[p4 + 1];
      md[p4 + 2] = d[p4 + 2];
      md[p4 + 3] = alpha;

      if (alpha > 110) {
        fgGrid[i] = 1;
        sumX += x;
        sumY += y;
        fgCount++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
        if (y <= minY + 5) {
          topRowSumX += x;
          topRowCount++;
        }
      }
    }
  }

  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const i = y * sw + x;
      if (fgGrid[i] && (!fgGrid[i - 1] || !fgGrid[i + 1] || !fgGrid[i - sw] || !fgGrid[i + sw])) {
        const p4 = i * 4;
        ed[p4] = 0;
        ed[p4 + 1] = 240;
        ed[p4 + 2] = 180;
        ed[p4 + 3] = 210;
      }
    }
  }

  _segMaskCtx.putImageData(maskData, 0, 0);
  _segEdgeCtx.putImageData(edgeData, 0, 0);

  if (fgCount < 18) {
    return {
      maskCanvas: _segMaskCanvas,
      edgeCanvas: _segEdgeCanvas,
      cx: 0.5,
      cy: 0.48,
      headX: 0.5,
      headY: 0.22,
      minX: 0.28,
      maxX: 0.72,
      minY: 0.2,
      maxY: 0.85,
    };
  }

  return {
    maskCanvas: _segMaskCanvas,
    edgeCanvas: _segEdgeCanvas,
    cx: sumX / fgCount / sw,
    cy: sumY / fgCount / sh,
    headX: (topRowCount > 0 ? topRowSumX / topRowCount : sumX / fgCount) / sw,
    headY: Math.max(0.09, minY / sh),
    minX: minX / sw,
    maxX: maxX / sw,
    minY: minY / sh,
    maxY: maxY / sh,
  };
}

function drawBodyEffectOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bodyEffect: BodyEffectStyle,
  source: CanvasImageSource | null,
  srcW: number,
  srcH: number,
  fitMode: FitMode,
  tSec: number,
  bass: number,
  filter: string,
) {
  if (!bodyEffect || bodyEffect === 'none') return;
  const track = detectSubjectMask(source, srcW, srcH, fitMode, width, height);
  const cxPx = (track?.cx ?? 0.5) * width;
  const cyPx = (track?.cy ?? 0.48) * height;
  const headX = (track?.headX ?? 0.5) * width;
  const headY = (track?.headY ?? 0.22) * height;
  const bodyW = Math.max(width * 0.28, ((track?.maxX ?? 0.7) - (track?.minX ?? 0.3)) * width);
  const bodyH = Math.max(height * 0.32, ((track?.maxY ?? 0.84) - (track?.minY ?? 0.2)) * height);

  ctx.save();
  if (bodyEffect === 'aura') {
    const pulse = 1 + bass * 0.14 + Math.sin(tSec * 6) * 0.05;
    const rx = bodyW * 0.85 * pulse;
    const ry = bodyH * 0.72 * pulse;
    const g = ctx.createRadialGradient(cxPx, cyPx, rx * 0.18, cxPx, cyPx, Math.max(rx, ry));
    g.addColorStop(0, `rgba(250, 204, 21, ${0.38 + bass * 0.16})`);
    g.addColorStop(0.55, `rgba(56, 189, 248, ${0.26 + bass * 0.12})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cxPx, cyPx, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rising energy sparks around aura
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + tSec * 1.4;
      const sx = cxPx + Math.cos(ang) * bodyW * (0.55 + (i % 3) * 0.12);
      const sy = cyPx + Math.sin(ang) * bodyH * 0.42 - ((tSec * 55 + i * 23) % 45);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 224, 71, 0.85)' : 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, 3 + (i % 3) * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (bodyEffect === 'superpowers') {
    ctx.globalCompositeOperation = 'screen';
    const handLX = cxPx - bodyW * 0.48;
    const handRX = cxPx + bodyW * 0.48;
    const handY = cyPx + Math.sin(tSec * 4) * 10;

    for (const [hx, col] of [
      [handLX, '#38BDF8'],
      [handRX, '#A855F7'],
    ] as const) {
      const orbR = width * (0.095 + bass * 0.045);
      const og = ctx.createRadialGradient(hx, handY, 2, hx, handY, orbR * 1.8);
      og.addColorStop(0, 'rgba(255,255,255,0.95)');
      og.addColorStop(0.35, col);
      og.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(hx, handY, orbR * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crackling lightning bolts linking hand energy around body
    ctx.lineWidth = Math.max(2.5, width * 0.0055);
    for (let b = 0; b < 5; b++) {
      ctx.strokeStyle = b % 2 === 0 ? '#7DD3FC' : '#FDE047';
      ctx.shadowColor = b % 2 === 0 ? '#38BDF8' : '#FACC15';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      let bx = b < 2 ? handLX : b < 4 ? handRX : headX;
      let by = b < 4 ? handY : headY + 12;
      ctx.moveTo(bx, by);
      for (let seg = 1; seg <= 5; seg++) {
        bx += Math.sin(tSec * 29 + b * 7 + seg * 3) * (width * 0.09);
        by -= height * 0.055;
        ctx.lineTo(bx, by);
      }
      ctx.stroke();
    }
  } else if (bodyEffect === 'clones' && source && srcW > 0 && srcH > 0 && track?.maskCanvas) {
    [_cloneCanvas, _cloneCtx] = ensureOffscreen(_cloneCanvas, Math.round(width * 0.5), Math.round(height * 0.5));
    if (_cloneCanvas && _cloneCtx) {
      const cw = _cloneCanvas.width;
      const ch = _cloneCanvas.height;
      _cloneCtx.clearRect(0, 0, cw, ch);
      const sc =
        fitMode === 'blurFit' ? Math.min(cw / srcW, ch / srcH) : Math.max(cw / srcW, ch / srcH);
      _cloneCtx.save();
      try {
        _cloneCtx.filter = filter;
      } catch {
        // Ignore
      }
      _cloneCtx.drawImage(source, (cw - srcW * sc) / 2, (ch - srcH * sc) / 2, srcW * sc, srcH * sc);
      _cloneCtx.globalCompositeOperation = 'destination-in';
      _cloneCtx.drawImage(track.maskCanvas, 0, 0, cw, ch);
      _cloneCtx.restore();

      const spread = width * (0.14 + bass * 0.05 + Math.sin(tSec * 3.5) * 0.025);
      ctx.save();
      ctx.globalAlpha = 0.52;
      try {
        ctx.filter = 'hue-rotate(155deg) saturate(1.4)';
      } catch {
        // Ignore
      }
      ctx.drawImage(_cloneCanvas, -spread, 0, width, height);
      try {
        ctx.filter = 'hue-rotate(-110deg) saturate(1.4)';
      } catch {
        // Ignore
      }
      ctx.drawImage(_cloneCanvas, spread, 0, width, height);
      ctx.restore();
    }
  } else if (bodyEffect === 'headwear') {
    const crownW = Math.max(width * 0.16, bodyW * 0.42);
    const crownH = crownW * 0.54;
    const bob = Math.sin(tSec * 3.6) * 5;
    const tilt = Math.sin(tSec * 2.2) * 0.06;
    const cx = headX;
    const cy = Math.max(crownH * 0.9, headY - crownH * 0.42 + bob);

    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.shadowColor = 'rgba(250, 204, 21, 0.85)';
    ctx.shadowBlur = 16;

    const cg = ctx.createLinearGradient(-crownW / 2, -crownH / 2, crownW / 2, crownH / 2);
    cg.addColorStop(0, '#FDE047');
    cg.addColorStop(0.5, '#F59E0B');
    cg.addColorStop(1, '#FDE047');
    ctx.fillStyle = cg;
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = Math.max(2, width * 0.004);

    ctx.beginPath();
    ctx.moveTo(-crownW * 0.48, crownH * 0.42);
    ctx.lineTo(-crownW * 0.52, -crownH * 0.28);
    ctx.lineTo(-crownW * 0.24, crownH * 0.04);
    ctx.lineTo(0, -crownH * 0.5);
    ctx.lineTo(crownW * 0.24, crownH * 0.04);
    ctx.lineTo(crownW * 0.52, -crownH * 0.28);
    ctx.lineTo(crownW * 0.48, crownH * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crown jewels
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(0, crownH * 0.16, Math.max(3, crownW * 0.055), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(-crownW * 0.24, crownH * 0.2, Math.max(2.5, crownW * 0.04), 0, Math.PI * 2);
    ctx.arc(crownW * 0.24, crownH * 0.2, Math.max(2.5, crownW * 0.04), 0, Math.PI * 2);
    ctx.fill();
  } else if (bodyEffect === 'outline' && track?.edgeCanvas) {
    ctx.globalCompositeOperation = 'screen';
    const hueShift = Math.round((tSec * 80) % 360);
    try {
      ctx.filter = `hue-rotate(${hueShift}deg) brightness(1.35) drop-shadow(0 0 8px #00E676)`;
    } catch {
      // Ignore
    }
    ctx.globalAlpha = 0.86 + bass * 0.14;
    ctx.drawImage(track.edgeCanvas, 0, 0, width, height);
  }
  ctx.restore();
}

function getPainterlyCanvasSource(
  source: CanvasImageSource,
  srcW: number,
  srcH: number,
  cacheKey: string,
): HTMLCanvasElement | CanvasImageSource {
  if (typeof document === 'undefined' || !srcW || !srcH) return source;
  const pw = 180;
  const ph = Math.max(180, Math.min(320, Math.round((pw * srcH) / Math.max(1, srcW))));
  if (_paintCanvas && _paintCacheKey === `${cacheKey}:${pw}x${ph}`) {
    return _paintCanvas;
  }
  [_paintCanvas, _paintCtx] = ensureOffscreen(_paintCanvas, pw, ph);
  if (!_paintCtx || !_paintCanvas) return source;
  _paintCtx.clearRect(0, 0, pw, ph);
  _paintCtx.drawImage(source, 0, 0, pw, ph);
  const img = _paintCtx.getImageData(0, 0, pw, ph);
  const d = img.data;
  const copy = new Uint8ClampedArray(d);

  for (let y = 1; y < ph - 1; y++) {
    for (let x = 1; x < pw - 1; x++) {
      const i = (y * pw + x) * 4;
      const iL = (y * pw + (x - 1)) * 4;
      const iR = (y * pw + (x + 1)) * 4;
      const iT = ((y - 1) * pw + x) * 4;
      const iB = ((y + 1) * pw + x) * 4;

      // Quantized oil paint pigment clusters
      const qR = Math.round(copy[i] / 36) * 36;
      const qG = Math.round(copy[i + 1] / 36) * 36;
      const qB = Math.round(copy[i + 2] / 36) * 36;

      // Anime / ink contour edge detection
      const edge =
        Math.abs(copy[iR] - copy[iL]) +
        Math.abs(copy[iB + 1] - copy[iT + 1]) +
        Math.abs(copy[iR + 2] - copy[iL + 2]);
      const ink = edge > 110 ? 0.58 : 1.0;

      d[i] = Math.min(255, Math.round(qR * ink * 1.06));
      d[i + 1] = Math.min(255, Math.round(qG * ink * 1.06));
      d[i + 2] = Math.min(255, Math.round(qB * ink * 1.06));
    }
  }
  _paintCtx.putImageData(img, 0, 0);
  _paintCacheKey = `${cacheKey}:${pw}x${ph}`;
  return _paintCanvas;
}

function drawCineFxOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cineFx: CineFxStyle,
  tSec: number,
  bass: number,
  cutProg: number,
) {
  if (!cineFx || cineFx === 'none') return;
  ctx.save();

  if (cineFx === 'bloom') {
    const g = ctx.createRadialGradient(width / 2, height * 0.4, 12, width / 2, height * 0.4, height * 0.65);
    g.addColorStop(0, `rgba(255, 232, 185, ${0.22 + bass * 0.1})`);
    g.addColorStop(0.55, 'rgba(255, 195, 210, 0.10)');
    g.addColorStop(1, 'rgba(255, 200, 120, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
  } else if (cineFx === 'prismSplit') {
    ctx.globalCompositeOperation = 'screen';
    const shift = Math.round(width * (0.015 + bass * 0.018));
    const lg = ctx.createLinearGradient(0, 0, width, height);
    lg.addColorStop(0, 'rgba(244, 63, 94, 0.22)');
    lg.addColorStop(0.5, 'rgba(56, 189, 248, 0.12)');
    lg.addColorStop(1, 'rgba(168, 85, 247, 0.24)');
    ctx.fillStyle = lg;
    ctx.fillRect(-shift, 0, width, height);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = Math.max(3, Math.round(width * 0.008));
    ctx.strokeRect(shift, shift, width - shift * 2, height - shift * 2);
  } else if (cineFx === 'cyberScan') {
    const scanY = ((tSec * 220) % (height + 100)) - 50;
    const sg = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    sg.addColorStop(0, 'rgba(0, 230, 118, 0)');
    sg.addColorStop(0.5, 'rgba(0, 230, 118, 0.55)');
    sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = sg;
    ctx.fillRect(0, scanY - 40, width, 80);
    ctx.fillStyle = '#00E676';
    ctx.fillRect(0, scanY - 1, width, 3);
  } else if (cineFx === 'beatFlash') {
    const strobe = Math.max(0, bass - 0.62) * 0.2;
    if (strobe > 0.015) {
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = `rgba(255, 255, 255, ${strobe})`;
      ctx.fillRect(0, 0, width, height);
    }
  } else if (cineFx === 'curtainOpen') {
    const open = Math.min(1, cutProg / 0.32);
    const barH = Math.round((height * 0.5) * (1 - open));
    if (barH > 0) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, barH);
      ctx.fillRect(0, height - barH, width, barH);
    }
  } else if (cineFx === 'blurFocusIn') {
    if (cutProg < 0.22) {
      const haze = (1 - cutProg / 0.22) * 0.14;
      ctx.fillStyle = `rgba(255, 255, 255, ${haze})`;
      ctx.fillRect(0, 0, width, height);
    }
  } else if (cineFx === 'zoomLens') {
    const cx = width * (0.5 + Math.sin(tSec * 1.4) * 0.06);
    const cy = height * (0.46 + Math.cos(tSec * 1.2) * 0.04);
    const r = width * (0.28 + bass * 0.02);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = Math.max(2, Math.round(width * 0.004));
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.07, 0, Math.PI * 2);
    ctx.stroke();
  } else if (cineFx === 'edgeGlow') {
    const eg = ctx.createRadialGradient(width / 2, height / 2, width * 0.28, width / 2, height / 2, height * 0.68);
    eg.addColorStop(0, 'rgba(0, 0, 0, 0)');
    eg.addColorStop(0.7, `rgba(56, 189, 248, ${0.08 + bass * 0.08})`);
    eg.addColorStop(1, `rgba(244, 63, 94, ${0.18 + bass * 0.1})`);
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = eg;
    ctx.fillRect(0, 0, width, height);
  } else if (cineFx === 'tvLines') {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    for (let y = 0; y < height; y += 5) {
      ctx.fillRect(0, y, width, 2);
    }
    const tint = ctx.createLinearGradient(0, 0, 0, height);
    tint.addColorStop(0, 'rgba(56, 189, 248, 0.06)');
    tint.addColorStop(1, 'rgba(15, 23, 42, 0.18)');
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, width, height);
  } else if (cineFx === 'filmGrain') {
    ctx.strokeStyle = 'rgba(255, 244, 214, 0.18)';
    ctx.lineWidth = 1.5;
    for (let s = 0; s < 4; s++) {
      const sx = ((s * 0.27 + tSec * 0.43) % 1) * width;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, height);
      ctx.stroke();
    }
    FX_SEEDS.slice(0, 18).forEach((p, idx) => {
      const gx = ((p.x + tSec * (idx % 2 ? 0.9 : -0.7)) % 1 + 1) % 1 * width;
      const gy = ((p.y + tSec * 0.6) % 1 + 1) % 1 * height;
      ctx.fillStyle = idx % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.25)';
      ctx.fillRect(gx, gy, 3, 3);
    });
  } else if (cineFx === 'vhs') {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
    for (let y = 0; y < height; y += 6) {
      ctx.fillRect(0, y, width, 2);
    }
    const barY = ((tSec * 90) % (height + 80)) - 40;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(0, barY, width, 16);
    ctx.font = `700 ${Math.round(width * 0.028)}px monospace`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('PLAY ▶ VHS', Math.round(width * 0.05), Math.round(height * 0.055));
  } else if (cineFx === 'camcorder') {
    const pad = Math.round(width * 0.06);
    const len = Math.round(width * 0.08);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad, pad + len); ctx.lineTo(pad, pad); ctx.lineTo(pad + len, pad);
    ctx.moveTo(width - pad - len, pad); ctx.lineTo(width - pad, pad); ctx.lineTo(width - pad, pad + len);
    ctx.moveTo(pad, height - pad - len); ctx.lineTo(pad, height - pad); ctx.lineTo(pad + len, height - pad);
    ctx.moveTo(width - pad - len, height - pad); ctx.lineTo(width - pad, height - pad); ctx.lineTo(width - pad, height - pad - len);
    ctx.stroke();

    if (Math.floor(tSec * 2) % 2 === 0) {
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(pad + 14, pad + 18, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.font = `700 ${Math.round(width * 0.026)}px monospace`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const secs = Math.floor(tSec);
    ctx.fillText(`REC 00:${secs < 10 ? '0' : ''}${secs}`, pad + 26, pad + 18);
  } else if (cineFx === 'nostalgicLight') {
    const nl = ctx.createLinearGradient(0, 0, width * 0.8, height * 0.6);
    nl.addColorStop(0, `rgba(251, 146, 60, ${0.34 + Math.sin(tSec * 2) * 0.08})`);
    nl.addColorStop(0.45, 'rgba(253, 224, 71, 0.14)');
    nl.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = nl;
    ctx.fillRect(0, 0, width, height);
  } else if (cineFx === 'luminance') {
    const lum = ctx.createRadialGradient(width / 2, height * 0.35, 10, width / 2, height * 0.35, height * 0.6);
    lum.addColorStop(0, `rgba(255, 255, 255, ${0.24 + bass * 0.18})`);
    lum.addColorStop(0.5, 'rgba(186, 230, 253, 0.12)');
    lum.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lum;
    ctx.fillRect(0, 0, width, height);
  } else if (cineFx === 'glitch') {
    const burst = bass > 0.58 || Math.sin(tSec * 9) > 0.65;
    if (burst) {
      for (let i = 0; i < 4; i++) {
        const gy = Math.round(((Math.sin(tSec * 23 + i * 7) + 1) * 0.5) * height);
        const gh = Math.round(height * 0.026);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 229, 255, 0.3)' : 'rgba(244, 63, 94, 0.3)';
        ctx.fillRect(i % 2 === 0 ? -12 : 12, gy, width, gh);
      }
    }
  } else if (cineFx === 'pixelGlitch') {
    const burst = bass > 0.48 || Math.sin(tSec * 12) > 0.5;
    if (burst) {
      for (let i = 0; i < 8; i++) {
        const bx = ((Math.sin(tSec * 31 + i * 5) + 1) * 0.45) * width;
        const by = ((Math.cos(tSec * 19 + i * 9) + 1) * 0.45) * height;
        const bw = width * (0.08 + (i % 3) * 0.05);
        const bh = height * 0.025;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 230, 118, 0.35)' : 'rgba(168, 85, 247, 0.35)';
        ctx.fillRect(bx, by, bw, bh);
      }
    }
  } else if (cineFx === 'sparkle') {
    FX_SEEDS.slice(0, 14).forEach((p, idx) => {
      const pulse = 0.35 + 0.65 * Math.abs(Math.sin(tSec * 3.5 + idx * 1.3));
      const sx = p.x * width;
      const sy = p.y * height;
      const r = (4 + (idx % 4) * 3) * pulse;
      ctx.strokeStyle = `rgba(255, 250, 210, ${0.85 * pulse})`;
      ctx.lineWidth = Math.max(1.5, width * 0.003);
      ctx.beginPath();
      ctx.moveTo(sx - r, sy);
      ctx.lineTo(sx + r, sy);
      ctx.moveTo(sx, sy - r);
      ctx.lineTo(sx, sy + r);
      ctx.stroke();
    });
  } else if (cineFx === 'duotone') {
    const duo = ctx.createLinearGradient(0, 0, width, height);
    duo.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
    duo.addColorStop(1, 'rgba(0, 230, 118, 0.24)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = duo;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}

function drawAnimatedSticker(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stickerText: string,
  pos: StickerPosition,
  tSec: number,
  bass: number,
) {
  if (!stickerText.trim()) return;
  ctx.save();
  const fontSize = Math.round(width * 0.036);
  ctx.font = `700 ${fontSize}px "DM Sans", Arial, sans-serif`;
  const textW = ctx.measureText(stickerText).width;
  const boxW = Math.min(width * 0.56, textW + Math.round(width * 0.065));
  const boxH = Math.round(fontSize * 1.85);
  let cx = width * 0.26;
  let cy = height * 0.14;
  if (pos === 'topRight') {
    cx = width - boxW / 2 - Math.round(width * 0.05);
    cy = height * 0.14;
  } else if (pos === 'topLeft') {
    cx = boxW / 2 + Math.round(width * 0.05);
    cy = height * 0.14;
  } else if (pos === 'centerTop') {
    cx = width / 2;
    cy = height * 0.15;
  } else {
    cx = width - boxW / 2 - Math.round(width * 0.05);
    cy = height * 0.78;
  }

  const bounce = 1 + bass * 0.11;
  const tilt = Math.sin(tSec * 2.8) * 0.045;
  const floatY = Math.sin(tSec * 2.2) * 5;
  ctx.translate(cx, cy + floatY);
  ctx.rotate(tilt);
  ctx.scale(bounce, bounce);

  ctx.fillStyle = 'rgba(11, 13, 16, 0.78)';
  ctx.strokeStyle = 'rgba(0, 230, 118, 0.85)';
  ctx.lineWidth = Math.max(2, Math.round(width * 0.004));
  ctx.beginPath();
  ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(stickerText, 0, 1, boxW - 14);
  ctx.restore();
}

function drawIntroTitleOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  introTitle: string,
  tSec: number,
  fontFamily?: string,
) {
  const clean = introTitle.trim();
  if (!clean || tSec > 1.45) return;
  const p = Math.min(1, tSec / 1.45);
  const fade = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);
  const zoom = 0.92 + p * 0.12;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = `rgba(7, 9, 12, ${0.72 * fade})`;
  ctx.fillRect(0, 0, width, height);

  ctx.translate(width / 2, height / 2);
  ctx.scale(zoom, zoom);
  const fSize = Math.round(width * 0.068);
  ctx.font = buildCanvasFontString(fontFamily, fSize);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 230, 118, 0.75)';
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#FFFFFF';
  const lines = wrapLines(ctx, clean, width * 0.8);
  const lh = Math.round(fSize * 1.3);
  const startY = -((lines.length - 1) * lh) / 2;
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, 0, startY + idx * lh, width * 0.84);
  });
  ctx.restore();
}

function drawOutroTitleOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  outroTitle: string,
  remainingSec: number,
  fontFamily?: string,
) {
  const clean = outroTitle.trim();
  if (!clean || remainingSec < 0 || remainingSec > 1.45) return;
  const p = Math.min(1, (1.45 - remainingSec) / 1.45);
  const fade = Math.min(1, p / 0.35);
  const zoom = 1.05 - p * 0.08;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = `rgba(5, 7, 11, ${0.84 * fade})`;
  ctx.fillRect(0, 0, width, height);

  ctx.translate(width / 2, height / 2);
  ctx.scale(zoom, zoom);
  const fSize = Math.round(width * 0.062);
  ctx.font = buildCanvasFontString(fontFamily, fSize);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(56, 189, 248, 0.75)';
  ctx.shadowBlur = 20;
  ctx.fillStyle = '#FFFFFF';
  const lines = wrapLines(ctx, clean, width * 0.8);
  const lh = Math.round(fSize * 1.3);
  const startY = -((lines.length - 1) * lh) / 2;
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, 0, startY + idx * lh, width * 0.84);
  });
  ctx.restore();
}

export interface DrawFrameOptions {
  filter: string;
  colorPreset?: ColorGradePreset;
  colorAdjust?: ColorAdjustments;
  fontFamily?: string;
  templateId?: string;
  cineFx?: CineFxStyle;
  bodyEffect?: BodyEffectStyle;
  photoEffect?: PhotoEffectStyle;
  isPhotoClip?: boolean;
  clipKey?: string;
  clipRotateDeg?: 0 | 90 | 180 | 270;
  clipFlipH?: boolean;
  stickerText?: string;
  stickerPosition?: StickerPosition;
  introTitle?: string;
  outroTitle?: string;
  totalDurationSeconds?: number;
  sceneCaption?: string;
  timeSeconds?: number;
  zoom: number;
  panX?: number;
  flashAlpha: number;
  caption: string;
  captionPosition: CaptionPosition;
  captionStyle: CaptionStyle;
  captionMotion?: CaptionMotion;
  captionColor: string;
  captionSize: 'sm' | 'md' | 'lg';
  handleText: string;
  fitMode: FitMode;
  frameStyle: FrameStyle;
  layoutMode?: LayoutMode;
  visualizerStyle?: VisualizerStyle;
  spectrumBands?: number[];
  beatEnergy?: number;
  beatPulse?: boolean;
  showProgressBar?: boolean;
  globalProgress?: number;
  cutProgress?: number;
  cutIndex?: number;
  secondSource?: CanvasImageSource | null;
  secondW?: number;
  secondH?: number;
  prevSource?: CanvasImageSource | null;
  prevW?: number;
  prevH?: number;
  transitionProgress?: number;
  transitionType?: TransitionType;
}

export function drawReelFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  source: CanvasImageSource | null,
  sourceW: number,
  sourceH: number,
  options: DrawFrameOptions,
) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#07090c';
  ctx.fillRect(0, 0, width, height);

  const tp = Math.max(0, Math.min(1, options.transitionProgress ?? 1));
  const tType = options.transitionType ?? 'crossfade';
  const beatBoost = options.beatPulse ? (options.beatEnergy ?? 0) * 0.022 : 0;
  const animT = options.timeSeconds ?? (options.globalProgress ?? 0.5) * 15;
  const cutP = Math.max(0, Math.min(1, options.cutProgress ?? 0.65));
  const liveBass = options.beatEnergy ?? 0.35;
  const hasPrev = Boolean(
    tp < 1 &&
      options.prevSource &&
      options.prevW &&
      options.prevH &&
      (options.layoutMode ?? 'single') === 'single',
  );

  let renderSource = source;
  let renderW = sourceW;
  let renderH = sourceH;
  const baseGradedFilter = buildCompositeFilter(options.filter, options.colorPreset, options.colorAdjust);
  let activeFilter = baseGradedFilter;
  let photoZoomMult = 1;
  let photoPanAdd = 0;
  let photoRot = 0;

  if (options.isPhotoClip && source && sourceW > 0 && sourceH > 0) {
    const pFx = options.photoEffect ?? 'none';
    if (pFx === 'aiPainting') {
      const painted = getPainterlyCanvasSource(source, sourceW, sourceH, options.clipKey || String(options.cutIndex ?? 0));
      renderSource = painted;
      if (painted instanceof HTMLCanvasElement) {
        renderW = painted.width;
        renderH = painted.height;
      }
      activeFilter = buildCompositeFilter(options.filter, options.colorPreset, options.colorAdjust, 'saturate(1.42) contrast(1.12)');
    } else if (pFx === 'zoom3d') {
      ctx.save();
      try {
        ctx.filter = `${baseGradedFilter} blur(10px) brightness(0.76)`;
      } catch {
        // Ignore
      }
      drawTransformedImage(
        ctx,
        source,
        sourceW,
        sourceH,
        width / 2,
        height / 2,
        width,
        height,
        true,
        1.02 + cutP * 0.04,
        options.clipRotateDeg ?? 0,
        Boolean(options.clipFlipH),
      );
      ctx.restore();
      photoZoomMult = 1.04 + cutP * 0.16;
    } else if (pFx === 'dollyParallax') {
      photoZoomMult = 1.12;
      photoPanAdd = (cutP - 0.5) * width * 0.12;
    } else if (pFx === 'swing3d') {
      photoZoomMult = 1.15;
      photoRot = Math.sin(animT * 1.9) * 0.036;
    } else if (pFx === 'kenBurnsOrbit') {
      photoZoomMult = 1.16;
      photoPanAdd = Math.cos(animT * 1.5) * width * 0.045;
      photoRot = Math.sin(animT * 1.5) * 0.018;
    }
  }

  let fxOffsetX = 0;
  let fxOffsetY = 0;
  let fxZoom = 1;
  if (options.cineFx === 'shake') {
    fxZoom = 1.08;
    fxOffsetX = Math.sin(animT * 31) * (width * 0.018) * (0.5 + liveBass);
    fxOffsetY = Math.cos(animT * 27) * (height * 0.014) * (0.5 + liveBass);
  } else if (options.cineFx === 'blurFocusIn' && cutP < 0.28) {
    const blurPx = Math.round((1 - cutP / 0.28) * 9);
    if (blurPx > 0) activeFilter = `${activeFilter} blur(${blurPx}px)`;
    fxZoom = 1.06 - (cutP / 0.28) * 0.06;
  }

  if (hasPrev && options.prevSource && options.prevW && options.prevH) {
    if (tType === 'crossfade' || tType === 'dissolve' || tType === 'chromaticCut' || tType === 'colorGlitch') {
      drawSourceFit(ctx, width, height, options.prevSource, options.prevW, options.prevH, {
        filter: baseGradedFilter,
        zoom: 1.06,
        panX: 0,
        fitMode: options.fitMode,
        alpha: 1 - tp,
        offsetX: tType === 'chromaticCut' ? -width * 0.04 * tp : 0,
      });
    } else if (tType === 'slide' || tType === 'whipPan') {
      drawSourceFit(ctx, width, height, options.prevSource, options.prevW, options.prevH, {
        filter: tType === 'whipPan' ? `${baseGradedFilter} blur(6px)` : baseGradedFilter,
        zoom: 1.08,
        panX: 0,
        fitMode: options.fitMode,
        alpha: 1,
        offsetX: -width * tp,
      });
    } else if (tType === 'slideRight') {
      drawSourceFit(ctx, width, height, options.prevSource, options.prevW, options.prevH, {
        filter: baseGradedFilter,
        zoom: 1.08,
        panX: 0,
        fitMode: options.fitMode,
        alpha: 1,
        offsetX: width * tp,
      });
    } else if (tType === 'wipeDown' || tType === 'screenSwap') {
      drawSourceFit(ctx, width, height, options.prevSource, options.prevW, options.prevH, {
        filter: baseGradedFilter,
        zoom: tType === 'screenSwap' ? 1 - tp * 0.14 : 1.06,
        panX: 0,
        fitMode: options.fitMode,
        alpha: 1,
        offsetX: tType === 'screenSwap' ? -width * 0.35 * tp : 0,
      });
    }
  }

  let slideOffset = 0;
  let alpha = 1;
  let extraZoom = (1 + beatBoost) * photoZoomMult * fxZoom;
  let transBlur = '';
  let transShakeY = 0;

  if (tp < 1) {
    if (tType === 'crossfade' || tType === 'dissolve') {
      alpha = tp;
    } else if (tType === 'blackFade') {
      alpha = Math.min(1, Math.max(0, (tp - 0.35) / 0.65));
    } else if (tType === 'blurCut') {
      const bp = Math.round((1 - tp) * 14);
      if (bp > 0) transBlur = ` blur(${bp}px)`;
      alpha = 0.35 + tp * 0.65;
    } else if (tType === 'slide' || tType === 'whipPan') {
      slideOffset = width * (1 - tp);
      if (tType === 'whipPan') transBlur = ` blur(${Math.round((1 - tp) * 8)}px)`;
    } else if (tType === 'slideRight') {
      slideOffset = -width * (1 - tp);
    } else if (tType === 'screenSwap') {
      slideOffset = width * (1 - tp);
      extraZoom *= 0.9 + tp * 0.1;
    } else if (tType === 'zoomPunch') {
      extraZoom += (1 - tp) * 0.28;
    } else if (tType === 'pullOut') {
      extraZoom += tp === 0 ? 0.35 : (1 - tp) * 0.35;
    } else if (tType === 'zoomSwitch') {
      extraZoom *= tp < 0.4 ? 1.32 - tp * 0.4 : 0.94 + tp * 0.06;
    } else if (tType === 'camShake') {
      extraZoom *= 1.1;
      slideOffset = Math.sin(tp * Math.PI * 6) * (width * 0.045) * (1 - tp);
      transShakeY = Math.cos(tp * Math.PI * 5) * (height * 0.03) * (1 - tp);
    } else if (tType === 'distortionCut') {
      extraZoom *= 1 + Math.sin(tp * Math.PI) * 0.18;
      slideOffset = Math.sin(tp * 24) * 16 * (1 - tp);
    }
  }

  ctx.save();
  if (tp < 1 && tType === 'wipeDown') {
    ctx.beginPath();
    ctx.rect(0, 0, width, Math.round(height * tp));
    ctx.clip();
  }
  if (photoRot !== 0 || fxOffsetY + transShakeY !== 0) {
    ctx.translate(width / 2, height / 2 + fxOffsetY + transShakeY);
    if (photoRot !== 0) ctx.rotate(photoRot);
    ctx.translate(-width / 2, -height / 2);
  }

  if (renderSource && renderW > 0 && renderH > 0) {
    drawSourceFit(ctx, width, height, renderSource, renderW, renderH, {
      filter: `${activeFilter}${transBlur}`,
      zoom: options.zoom * extraZoom,
      panX: (options.panX ?? 0) + photoPanAdd + fxOffsetX,
      fitMode: options.fitMode,
      alpha,
      offsetX: slideOffset,
      layoutMode: options.layoutMode,
      secondSource: options.secondSource,
      secondW: options.secondW,
      secondH: options.secondH,
      cutIndex: options.cutIndex,
      rotateDeg: options.clipRotateDeg,
      flipH: options.clipFlipH,
    });
  }
  ctx.restore();

  // Warmth & LUT color-cast tint grading pass
  const lutTint = COLOR_GRADE_PRESETS.find((c) => c.id === options.colorPreset)?.warmTint ?? 0;
  const warmTotal = (options.colorAdjust?.warmth ?? 0) + lutTint;
  if (Math.abs(warmTotal) >= 3) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const tintAlpha = Math.min(0.24, (Math.abs(warmTotal) / 60) * 0.22);
    ctx.fillStyle = warmTotal > 0 ? `rgba(255, 145, 55, ${tintAlpha})` : `rgba(45, 175, 255, ${tintAlpha})`;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // Transition Overlay Effects (White Flash, Black Smoke, Film Burn, Heatwave Flash, Flash Blast, Color Glitch, Chromatic)
  if (tp < 1) {
    const fade = 1 - tp;
    ctx.save();
    if (tType === 'blackSmoke') {
      const sg = ctx.createRadialGradient(width / 2, height / 2, width * 0.05, width / 2, height / 2, height * 0.75);
      sg.addColorStop(0, `rgba(12, 14, 18, ${fade * 0.92})`);
      sg.addColorStop(1, `rgba(0, 0, 0, ${fade * 0.65})`);
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, width, height);
    } else if (tType === 'filmBurn') {
      ctx.globalCompositeOperation = 'screen';
      const fg = ctx.createLinearGradient(0, 0, width, height);
      fg.addColorStop(0, `rgba(249, 115, 22, ${fade * 0.38})`);
      fg.addColorStop(0.5, `rgba(250, 204, 21, ${fade * 0.26})`);
      fg.addColorStop(1, `rgba(220, 38, 38, ${fade * 0.32})`);
      ctx.fillStyle = fg;
      ctx.fillRect(0, 0, width, height);
    } else if (tType === 'heatwaveFlash') {
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = `rgba(253, 186, 116, ${fade * 0.28})`;
      ctx.fillRect(0, 0, width, height);
    } else if (tType === 'flashBlast') {
      ctx.globalCompositeOperation = 'screen';
      const bg = ctx.createRadialGradient(width / 2, height / 2, 4, width / 2, height / 2, height * 0.75);
      bg.addColorStop(0, `rgba(255, 255, 255, ${fade * 0.35})`);
      bg.addColorStop(0.45, `rgba(56, 189, 248, ${fade * 0.22})`);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
    } else if (tType === 'colorGlitch' || tType === 'chromaticCut') {
      ctx.globalCompositeOperation = 'screen';
      for (let g = 0; g < 6; g++) {
        const gy = ((g * 0.17 + tp * 0.4) % 1) * height;
        ctx.fillStyle = g % 2 === 0 ? `rgba(0, 229, 255, ${fade * 0.24})` : `rgba(244, 63, 94, ${fade * 0.24})`;
        ctx.fillRect(g % 2 ? -14 * fade : 14 * fade, gy, width, height * 0.03);
      }
    }
    ctx.restore();
  }

  if (options.flashAlpha > 0) {
    ctx.fillStyle = `rgba(255,255,255,${Math.min(0.24, options.flashAlpha)})`;
    ctx.fillRect(0, 0, width, height);
  }

  // AI-Tracked Body Effects (Superpowers, Aura, Clones, Headwear, Neon Outline)
  if (options.bodyEffect && options.bodyEffect !== 'none') {
    drawBodyEffectOverlay(
      ctx,
      width,
      height,
      options.bodyEffect,
      renderSource,
      renderW,
      renderH,
      options.fitMode,
      animT,
      liveBass,
      activeFilter,
    );
  }

  // Unique Signature Effects per Template (Diya aura, Hearts, Neon HUD, Film REC, Rain, Confetti, DJ Lights, Royal Gold, Gym Strobe)
  drawTemplateSignatureFx(ctx, width, height, options.templateId ?? '', animT, liveBass);

  // Categorized Video Effects Layer (19 styles across 7 categories)
  if (options.cineFx && options.cineFx !== 'none') {
    drawCineFxOverlay(ctx, width, height, options.cineFx, animT, liveBass, cutP);
  }

  // Frame / Vignette overlays
  if (options.frameStyle === 'vignette') {
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      width * 0.28,
      width / 2,
      height / 2,
      height * 0.65,
    );
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.62)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  } else if (options.frameStyle === 'gold') {
    ctx.save();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.78)';
    ctx.lineWidth = Math.max(4, Math.round(width * 0.01));
    ctx.strokeRect(14, 14, width - 28, height - 28);
    ctx.restore();
  } else if (options.frameStyle === 'cinemaBars') {
    const barH = Math.round(height * 0.08);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, barH);
    ctx.fillRect(0, height - barH, width, barH);
  }

  // Beat-Synced Animated Sticker Stamp
  if (options.stickerText) {
    drawAnimatedSticker(
      ctx,
      width,
      height,
      options.stickerText,
      options.stickerPosition ?? 'topRight',
      animT,
      liveBass,
    );
  }

  // Shayari / Per-Scene Multi-Line / Kinetic Viral Caption Overlay
  const trimmed = resolveSceneCaption(options.caption, options.sceneCaption, options.cutIndex ?? 0);
  if (trimmed) {
    const motion = options.captionMotion ?? 'static';
    const globalP = Math.max(0, Math.min(1, options.globalProgress ?? 0.6));
    const cutP = Math.max(0, Math.min(1, options.cutProgress ?? 1));

    let displayText = trimmed;
    if (motion === 'typewriter') {
      const charCount = Math.max(1, Math.ceil(trimmed.length * Math.min(1, globalP * 1.45 + 0.12)));
      displayText = trimmed.slice(0, charCount) + (charCount < trimmed.length ? '|' : '');
    }

    const sizeMultiplier = options.captionSize === 'sm' ? 0.036 : options.captionSize === 'lg' ? 0.052 : 0.044;
    const fontSize = Math.round(width * sizeMultiplier);
    ctx.font = buildCanvasFontString(options.fontFamily, fontSize);
    const maxTextWidth = width - 84;
    const lines = wrapLines(ctx, displayText, maxTextWidth);
    const lineHeight = Math.round(fontSize * 1.35);
    const boxPadY = 14;
    const boxH = lines.length * lineHeight + boxPadY * 2;
    const boxW = width - 48;
    const boxX = 24;

    let boxY = height - boxH - Math.round(height * 0.1);
    if (options.captionPosition === 'top') {
      boxY = Math.round(height * 0.1);
    } else if (options.captionPosition === 'center') {
      boxY = Math.round((height - boxH) / 2);
    }

    let slideY = 0;
    let textAlpha = 1;
    if (motion === 'slideUp') {
      const ease = 1 - Math.pow(1 - Math.min(1, cutP / 0.32), 3);
      slideY = (1 - ease) * 28;
      textAlpha = ease;
    }

    ctx.save();
    ctx.globalAlpha *= textAlpha;
    ctx.translate(0, slideY);

    if (options.captionStyle === 'box') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.68)';
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 12);
      ctx.fill();
    } else if (options.captionStyle === 'gradient') {
      const grad = ctx.createLinearGradient(boxX, boxY, boxX + boxW, boxY);
      grad.addColorStop(0, 'rgba(0,0,0,0.82)');
      grad.addColorStop(0.5, 'rgba(16,185,129,0.58)');
      grad.addColorStop(1, 'rgba(0,0,0,0.82)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 12);
      ctx.fill();
    }

    ctx.textBaseline = 'middle';

    if (motion === 'wordPop') {
      const allWords = trimmed.split(/\s+/);
      const activeWordIdx = Math.min(allWords.length - 1, Math.floor(globalP * allWords.length));
      let runningIdx = 0;

      lines.forEach((line, lIdx) => {
        const wordsInLine = line.split(/\s+/);
        const totalLineW = ctx.measureText(line).width;
        let curX = width / 2 - totalLineW / 2;
        const y = boxY + boxPadY + lineHeight * (lIdx + 0.5);
        ctx.textAlign = 'left';

        wordsInLine.forEach((word) => {
          const isActive = runningIdx === activeWordIdx;
          const wordW = ctx.measureText(`${word} `).width;
          ctx.save();
          if (isActive) {
            ctx.translate(curX + wordW * 0.45, y);
            ctx.scale(1.13, 1.13);
            ctx.fillStyle = '#00E676';
            ctx.shadowColor = 'rgba(0, 230, 118, 0.75)';
            ctx.shadowBlur = 12;
            ctx.fillText(word, -wordW * 0.45, 0);
          } else {
            if (options.captionStyle === 'outline') {
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = Math.max(4, Math.round(fontSize * 0.18));
              ctx.lineJoin = 'round';
              ctx.strokeText(word, curX, y);
            }
            ctx.fillStyle = options.captionColor;
            ctx.fillText(word, curX, y);
          }
          ctx.restore();
          curX += wordW;
          runningIdx++;
        });
      });
    } else {
      ctx.textAlign = 'center';
      if (options.captionStyle === 'neon') {
        ctx.shadowColor = options.captionColor;
        ctx.shadowBlur = 18;
      } else if (options.captionStyle === 'outline') {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = Math.max(4, Math.round(fontSize * 0.18));
        ctx.lineJoin = 'round';
      }
      ctx.fillStyle = options.captionColor;
      lines.forEach((line, idx) => {
        const y = boxY + boxPadY + lineHeight * (idx + 0.5);
        if (options.captionStyle === 'outline') {
          ctx.strokeText(line, width / 2, y);
        }
        ctx.fillText(line, width / 2, y);
      });
    }
    ctx.restore();
  }

  // Top Viral Progress Bar
  if (options.showProgressBar) {
    const p = Math.max(0, Math.min(1, options.globalProgress ?? 0.35));
    const barH = Math.max(4, Math.round(height * 0.005));
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(0, 0, width, barH);
    const pGrad = ctx.createLinearGradient(0, 0, width * Math.max(0.05, p), 0);
    pGrad.addColorStop(0, '#00E676');
    pGrad.addColorStop(1, '#38BDF8');
    ctx.fillStyle = pGrad;
    ctx.fillRect(0, 0, Math.round(width * p), barH);
  }

  // Creator @Handle badge
  if (options.handleText.trim()) {
    ctx.save();
    const hSize = Math.round(width * 0.03);
    ctx.font = `600 ${hSize}px "DM Sans", Arial, sans-serif`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillText(options.handleText.trim(), 19, 21);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fillText(options.handleText.trim(), 18, 20);
    ctx.restore();
  }

  // Optional Cinematic Intro Title Card (first 1.45s) & Closing Outro Card (final 1.45s)
  if (options.introTitle && options.timeSeconds != null) {
    drawIntroTitleOverlay(ctx, width, height, options.introTitle, options.timeSeconds, options.fontFamily);
  }
  if (options.outroTitle && options.timeSeconds != null && options.totalDurationSeconds != null) {
    drawOutroTitleOverlay(
      ctx,
      width,
      height,
      options.outroTitle,
      options.totalDurationSeconds - options.timeSeconds,
      options.fontFamily,
    );
  }
}

export async function loadImageElement(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function seekVideoToTime(videoEl: HTMLVideoElement, targetSec: number): Promise<void> {
  if (!videoEl.duration || !Number.isFinite(videoEl.duration)) return;
  const clamped = Math.max(0, Math.min(Math.max(0, videoEl.duration - 0.04), targetSec));
  if (Math.abs(videoEl.currentTime - clamped) < 0.015) return;
  await new Promise<void>((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      videoEl.removeEventListener('seeked', done);
      resolve();
    };
    videoEl.addEventListener('seeked', done, { once: true });
    try {
      videoEl.currentTime = clamped;
    } catch {
      done();
      return;
    }
    setTimeout(done, 260);
  });
}

async function loadVideoSource(videoEl: HTMLVideoElement, url: string): Promise<void> {
  await new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      videoEl.onloadeddata = null;
      videoEl.onerror = null;
      resolve();
    };
    videoEl.onloadeddata = finish;
    videoEl.onerror = finish;
    videoEl.src = url;
    videoEl.load();
    setTimeout(finish, 3000);
  });
}

async function pickSupportedAvcConfig(
  width: number,
  height: number,
  fps: number,
  bitrate: number,
): Promise<VideoEncoderConfig | null> {
  if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') {
    return null;
  }
  const codecs =
    Math.max(width, height) >= 1280
      ? ['avc1.420028', 'avc1.4D4028', 'avc1.640028', 'avc1.42001f', 'avc1.42E01E']
      : ['avc1.42001f', 'avc1.42E01E', 'avc1.4D401F', 'avc1.420028', 'avc1.64001f'];

  for (const codec of codecs) {
    const cfg: VideoEncoderConfig = {
      codec,
      width,
      height,
      bitrate,
      framerate: fps,
      avc: { format: 'avc' },
    };
    try {
      const res = await VideoEncoder.isConfigSupported(cfg);
      if (res.supported) {
        return res.config || cfg;
      }
    } catch {
      // Try next H.264 profile
    }
  }
  return null;
}

async function pickSupportedAacConfig(): Promise<AudioEncoderConfig | null> {
  if (typeof AudioEncoder === 'undefined' || typeof AudioData === 'undefined') {
    return null;
  }
  for (const sampleRate of [44100, 48000]) {
    const cfg: AudioEncoderConfig = {
      codec: 'mp4a.40.2',
      numberOfChannels: 2,
      sampleRate,
      bitrate: 128000,
    };
    try {
      const res = await AudioEncoder.isConfigSupported(cfg);
      if (res.supported) {
        return res.config || cfg;
      }
    } catch {
      // Try next sampleRate
    }
  }
  return null;
}

async function prepareAudioBufferForExport(
  audioFile: File | null,
  sampleRate: number,
  durationSeconds: number,
  audioStartOffset: number,
  audioEndOffset: number | undefined,
  audioFadeOut: boolean,
  voiceoverBlob?: Blob | null,
  duckMusic = true,
  musicVolume = 1,
  clipAudioVolume = 0,
  clips: MediaClip[] = [],
  segments: TimelineCutSegment[] = [],
  audioFadeIn = false,
  bassBoost = false,
): Promise<AudioBuffer> {
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) {
    throw new Error('AudioContext unsupported');
  }

  const tempCtx = new AudioContextCtor();
  let decodedMusic: AudioBuffer | null = null;
  let decodedVo: AudioBuffer | null = null;
  const decodedClips = new Map<string, AudioBuffer | null>();
  try {
    if (audioFile && musicVolume > 0.01) {
      const rawBytes = await audioFile.arrayBuffer();
      decodedMusic = await tempCtx.decodeAudioData(rawBytes);
    }
    if (voiceoverBlob) {
      const voBytes = await voiceoverBlob.arrayBuffer();
      decodedVo = await tempCtx.decodeAudioData(voBytes);
    }
    if (clipAudioVolume > 0.02 && clips.length > 0) {
      for (const clip of clips) {
        if (clip.kind === 'video' && !clip.muteAudio && !decodedClips.has(clip.url)) {
          try {
            const bytes = await clip.file.arrayBuffer();
            const buf = await tempCtx.decodeAudioData(bytes);
            decodedClips.set(clip.url, buf);
          } catch {
            decodedClips.set(clip.url, null);
          }
        }
      }
    }
  } finally {
    await tempCtx.close().catch(() => {});
  }

  const totalSamples = Math.max(sampleRate, Math.ceil(durationSeconds * sampleRate));
  const OfflineCtxCtor =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  if (!OfflineCtxCtor) {
    throw new Error('OfflineAudioContext unsupported');
  }

  const offline = new OfflineCtxCtor(2, totalSamples, sampleRate);
  const masterGain = offline.createGain();
  if (audioFadeIn && durationSeconds > 1.2) {
    masterGain.gain.setValueAtTime(0.02, 0);
    masterGain.gain.linearRampToValueAtTime(1, Math.min(1.0, durationSeconds * 0.35));
  } else {
    masterGain.gain.setValueAtTime(1, 0);
  }
  if (audioFadeOut && durationSeconds > 2) {
    const fadeStart = Math.max(audioFadeIn ? 1.0 : 0, durationSeconds - 1.5);
    masterGain.gain.setValueAtTime(1, fadeStart);
    masterGain.gain.linearRampToValueAtTime(0.02, durationSeconds);
  }
  masterGain.connect(offline.destination);

  if (decodedMusic && musicVolume > 0.01) {
    const mVol = Math.max(0, Math.min(1, musicVolume));
    const musicGain = offline.createGain();
    if (decodedVo && duckMusic) {
      const voDur = Math.min(durationSeconds, decodedVo.duration);
      musicGain.gain.setValueAtTime(0.32 * mVol, 0);
      if (voDur + 0.4 < durationSeconds) {
        musicGain.gain.setValueAtTime(0.32 * mVol, Math.max(0.05, voDur));
        musicGain.gain.linearRampToValueAtTime(mVol, Math.min(durationSeconds, voDur + 0.55));
      }
    } else {
      musicGain.gain.setValueAtTime(mVol, 0);
    }

    if (bassBoost) {
      const bassEq = offline.createBiquadFilter();
      bassEq.type = 'lowshelf';
      bassEq.frequency.setValueAtTime(95, 0);
      bassEq.gain.setValueAtTime(6.5, 0);
      musicGain.connect(bassEq);
      bassEq.connect(masterGain);
    } else {
      musicGain.connect(masterGain);
    }

    const segStart = Math.max(
      0,
      Math.min(Math.max(0, decodedMusic.duration - 0.5), audioStartOffset || 0),
    );
    const rawEnd =
      audioEndOffset && audioEndOffset > segStart + 0.5 ? audioEndOffset : decodedMusic.duration;
    const segEnd = Math.min(decodedMusic.duration, Math.max(segStart + 0.5, rawEnd));
    const segLen = Math.max(0.5, segEnd - segStart);

    let t = 0;
    while (t < durationSeconds - 0.01) {
      const src = offline.createBufferSource();
      src.buffer = decodedMusic;
      const playLen = Math.min(segLen, durationSeconds - t);
      src.connect(musicGain);
      src.start(t, segStart, playLen);
      t += playLen;
    }
  }

  if (clipAudioVolume > 0.02 && decodedClips.size > 0 && segments.length > 0) {
    const clipGain = offline.createGain();
    clipGain.gain.setValueAtTime(Math.max(0, Math.min(1, clipAudioVolume)), 0);
    clipGain.connect(masterGain);
    for (const seg of segments) {
      const clip = seg.clip;
      if (!clip || clip.kind !== 'video' || clip.muteAudio) continue;
      const cBuf = decodedClips.get(clip.url);
      if (!cBuf) continue;
      const offsetInVid = Math.max(
        0,
        Math.min(Math.max(0, cBuf.duration - 0.15), (clip.trimStart ?? 0) + seg.sourceOffsetStart),
      );
      const avail = Math.max(0.1, cBuf.duration - offsetInVid);
      const cSrc = offline.createBufferSource();
      cSrc.buffer = cBuf;
      cSrc.playbackRate.value = Math.max(0.5, Math.min(2.0, clip.speed ?? 1));
      cSrc.connect(clipGain);
      cSrc.start(seg.cutStart, offsetInVid, Math.min(avail, seg.dur * (clip.speed ?? 1)));
    }
  }

  if (decodedVo) {
    const voGain = offline.createGain();
    voGain.gain.setValueAtTime(1.25, 0);
    voGain.connect(masterGain);
    const voSrc = offline.createBufferSource();
    voSrc.buffer = decodedVo;
    voSrc.connect(voGain);
    voSrc.start(0, 0, Math.min(decodedVo.duration, durationSeconds));
  }

  return offline.startRendering();
}

async function tryRenderViaWebCodecsMp4(params: {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  bitrate: number;
  fps: number;
  clips: MediaClip[];
  preloadedImages: Map<string, HTMLImageElement | null>;
  audioFile: File | null;
  audioStartOffset: number;
  audioEndOffset?: number;
  audioFadeOut: boolean;
  audioFadeIn?: boolean;
  bassBoost?: boolean;
  voiceoverBlob?: Blob | null;
  duckMusic?: boolean;
  musicVolume?: number;
  clipAudioVolume?: number;
  beatSync: boolean;
  beatCutSpeed: BeatCutSpeed;
  autoBeatRecipe?: boolean;
  speedRamp?: SpeedRampMode;
  beatPulse: boolean;
  exactSceneJoin: boolean;
  visualizerStyle: VisualizerStyle;
  layoutMode: LayoutMode;
  cineFx: CineFxStyle;
  bodyEffect: BodyEffectStyle;
  photoEffect: PhotoEffectStyle;
  colorPreset?: ColorGradePreset;
  colorAdjust?: ColorAdjustments;
  fontFamily?: string;
  stickerText: string;
  stickerPosition: StickerPosition;
  introTitle: string;
  outroTitle?: string;
  captionMotion: CaptionMotion;
  showProgressBar: boolean;
  template: ReelTemplate;
  transition: TransitionType;
  fitMode: FitMode;
  frameStyle: FrameStyle;
  caption: string;
  captionPosition: CaptionPosition;
  captionStyle: CaptionStyle;
  captionColor: string;
  captionSize: 'sm' | 'md' | 'lg';
  handleText: string;
  durationSeconds: number;
  signal?: AbortSignal;
  onProgress: (message: string, percent: number) => void;
}): Promise<Blob | null> {
  const {
    canvas,
    ctx,
    width,
    height,
    bitrate,
    fps,
    clips,
    preloadedImages,
    audioFile,
    audioStartOffset,
    audioEndOffset,
    audioFadeOut,
    audioFadeIn = false,
    bassBoost = false,
    voiceoverBlob = null,
    duckMusic = true,
    musicVolume = 1,
    clipAudioVolume = 0,
    beatSync,
    beatCutSpeed,
    autoBeatRecipe = false,
    speedRamp = 'none',
    beatPulse,
    exactSceneJoin,
    visualizerStyle,
    layoutMode,
    cineFx,
    bodyEffect,
    photoEffect,
    colorPreset = 'none',
    colorAdjust,
    fontFamily,
    stickerText,
    stickerPosition,
    introTitle,
    outroTitle = '',
    captionMotion,
    showProgressBar,
    template,
    transition,
    fitMode,
    frameStyle,
    caption,
    captionPosition,
    captionStyle,
    captionColor,
    captionSize,
    handleText,
    durationSeconds,
    signal,
    onProgress,
  } = params;

  const avcConfig = await pickSupportedAvcConfig(width, height, fps, bitrate);
  if (!avcConfig) return null;

  const hasVideoAudio = clipAudioVolume > 0.02 && clips.some((c) => c.kind === 'video' && !c.muteAudio);
  const needAudioTrack = Boolean((audioFile && musicVolume > 0.01) || voiceoverBlob || hasVideoAudio);
  let aacConfig: AudioEncoderConfig | null = null;
  let renderedAudio: AudioBuffer | null = null;

  let preBeatTimes: number[] = [];
  if (beatSync && audioFile) {
    const wave = await analyzeAudioFileWaveform(audioFile).catch(() => null);
    if (wave?.beatTimes?.length) preBeatTimes = wave.beatTimes;
  }
  const preSegments = buildTimelineCuts({
    clips,
    durationSeconds,
    fallbackCutSeconds: template.cutSeconds,
    exactSceneJoin,
    beatSync,
    beatTimes: preBeatTimes,
    audioStartOffset,
    audioEndOffset,
    beatCutSpeed,
  });

  if (needAudioTrack) {
    aacConfig = await pickSupportedAacConfig();
    if (!aacConfig) return null;
    try {
      onProgress('Mixing audio & preparing MP4 AAC track...', 8);
      renderedAudio = await prepareAudioBufferForExport(
        audioFile,
        aacConfig.sampleRate,
        durationSeconds,
        audioStartOffset,
        audioEndOffset,
        audioFadeOut,
        voiceoverBlob,
        duckMusic,
        musicVolume,
        clipAudioVolume,
        clips,
        preSegments,
        audioFadeIn,
        bassBoost,
      );
    } catch {
      return null;
    }
  } else {
    // WhatsApp Status & Instagram require an AAC track on many Android phones even for silent photo reels
    aacConfig = await pickSupportedAacConfig().catch(() => null);
  }

  if (signal?.aborted) {
    throw new Error('Reel export cancelled.');
  }

  const audioEnv = computeTimelineAudioEnvelope(
    renderedAudio,
    durationSeconds,
    fps,
    template.cutSeconds,
    beatCutSpeed,
  );

  let encoderError: Error | null = null;
  const muxer = new Muxer({
    target: new ArrayBufferTarget(),
    video: {
      codec: 'avc',
      width,
      height,
      frameRate: fps,
    },
    audio: aacConfig
      ? {
          codec: 'aac',
          numberOfChannels: 2,
          sampleRate: aacConfig.sampleRate,
        }
      : undefined,
    fastStart: 'in-memory',
  });

  const videoEncoder = new VideoEncoder({
    output: (chunk, meta) => {
      muxer.addVideoChunk(chunk, meta);
    },
    error: (err) => {
      encoderError = err instanceof Error ? err : new Error(String(err));
    },
  });
  videoEncoder.configure(avcConfig);

  let audioEncoder: AudioEncoder | null = null;
  if (aacConfig) {
    audioEncoder = new AudioEncoder({
      output: (chunk, meta) => {
        muxer.addAudioChunk(chunk, meta);
      },
      error: (err) => {
        encoderError = err instanceof Error ? err : new Error(String(err));
      },
    });
    audioEncoder.configure(aacConfig);
  }

  const videoEl = document.createElement('video');
  videoEl.playsInline = true;
  videoEl.muted = true;
  videoEl.preload = 'auto';

  try {
    if (audioEncoder && aacConfig) {
      if (renderedAudio) {
        onProgress('Encoding AAC audio track...', 14);
        const ch0 = renderedAudio.getChannelData(0);
        const ch1 = renderedAudio.numberOfChannels > 1 ? renderedAudio.getChannelData(1) : ch0;
        const totalSamples = renderedAudio.length;
        const chunkFrames = 1024;
        for (let offset = 0; offset < totalSamples; offset += chunkFrames) {
          if (signal?.aborted) throw new Error('Reel export cancelled.');
          if (encoderError) throw encoderError;
          const frames = Math.min(chunkFrames, totalSamples - offset);
          const planar = new Float32Array(frames * 2);
          planar.set(ch0.subarray(offset, offset + frames), 0);
          planar.set(ch1.subarray(offset, offset + frames), frames);
          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: aacConfig.sampleRate,
            numberOfFrames: frames,
            numberOfChannels: 2,
            timestamp: Math.round((offset / aacConfig.sampleRate) * 1_000_000),
            data: planar,
          });
          audioEncoder.encode(audioData);
          audioData.close();
          while (audioEncoder.encodeQueueSize > 16) {
            await sleep(4);
          }
        }
      } else {
        const totalSilentSamples = Math.max(aacConfig.sampleRate, Math.round(durationSeconds * aacConfig.sampleRate));
        const chunkFrames = 1024;
        for (let offset = 0; offset < totalSilentSamples; offset += chunkFrames) {
          if (signal?.aborted) throw new Error('Reel export cancelled.');
          if (encoderError) throw encoderError;
          const frames = Math.min(chunkFrames, totalSilentSamples - offset);
          const planar = new Float32Array(frames * 2);
          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: aacConfig.sampleRate,
            numberOfFrames: frames,
            numberOfChannels: 2,
            timestamp: Math.round((offset / aacConfig.sampleRate) * 1_000_000),
            data: planar,
          });
          audioEncoder.encode(audioData);
          audioData.close();
          while (audioEncoder.encodeQueueSize > 16) {
            await sleep(4);
          }
        }
      }
    }

    const totalFrames = Math.max(1, Math.round(durationSeconds * fps));
    const frameDurUs = Math.round(1_000_000 / fps);
    const activeBeatTimes =
      beatSync && renderedAudio && audioEnv.beatTimes.length > 0 ? audioEnv.beatTimes : preBeatTimes;
    const timelineCuts = buildTimelineCuts({
      clips,
      durationSeconds,
      fallbackCutSeconds: template.cutSeconds,
      exactSceneJoin,
      beatSync,
      beatTimes: activeBeatTimes,
      audioStartOffset,
      audioEndOffset,
      beatCutSpeed,
    });
    const totalCuts = timelineCuts.length;

    let activeCutIdx = -1;
    let activeClip: MediaClip = timelineCuts[0].clip;
    let activeImg: HTMLImageElement | null = null;
    let activeClipKind: 'image' | 'video' = 'image';
    let secondImg: HTMLImageElement | null = null;
    let prevSource: CanvasImageSource | null = null;
    let prevW = width;
    let prevH = height;
    let loadedVideoUrl = '';
    let prevClipId = '';
    let isSameVideoCut = false;

    let curCutPtr = 0;
    for (let f = 0; f < totalFrames; f++) {
      if (signal?.aborted) throw new Error('Reel export cancelled.');
      if (encoderError) throw encoderError;

      const tGlobal = f / fps;
      while (curCutPtr + 1 < totalCuts && tGlobal >= timelineCuts[curCutPtr + 1].cutStart) {
        curCutPtr++;
      }
      const cutIdx = curCutPtr;
      const curSeg = timelineCuts[cutIdx];
      const cutStart = curSeg.cutStart;
      const thisCutDuration = curSeg.dur;

      if (cutIdx !== activeCutIdx) {
        isSameVideoCut = activeCutIdx >= 0 && prevClipId === curSeg.clip.id && curSeg.clip.kind === 'video';
        if (activeCutIdx >= 0 && activeClipKind === 'image' && activeImg && !isSameVideoCut) {
          prevSource = activeImg;
          prevW = activeImg.naturalWidth || width;
          prevH = activeImg.naturalHeight || height;
        } else if (activeCutIdx >= 0) {
          prevSource = null;
        }
        activeCutIdx = cutIdx;
        activeClip = curSeg.clip;
        prevClipId = activeClip.id;
        activeClipKind = activeClip.kind;
        if (activeClip.kind === 'image') {
          activeImg = preloadedImages.get(activeClip.id) || null;
        } else {
          activeImg = null;
          if (loadedVideoUrl !== activeClip.url) {
            await loadVideoSource(videoEl, activeClip.url);
            loadedVideoUrl = activeClip.url;
          }
        }
        secondImg = curSeg.nextClip.kind === 'image' ? preloadedImages.get(curSeg.nextClip.id) || null : null;
      }

      const elapsed = Math.max(0, tGlobal - cutStart);
      const rawCutNorm = Math.min(1, elapsed / thisCutDuration);
      const warpedNorm = isSameVideoCut ? rawCutNorm : computeVelocityWarpProgress(rawCutNorm, speedRamp);
      const warpedElapsed = warpedNorm * thisCutDuration;
      if (activeClipKind === 'video' && videoEl.duration > 0) {
        const trimStart = Math.max(0, Math.min(videoEl.duration - 0.1, activeClip.trimStart ?? 0));
        const hasCustomRange = activeClip.trimEnd && activeClip.trimEnd > trimStart + 0.2;
        const trimEnd = hasCustomRange
          ? Math.min(videoEl.duration, activeClip.trimEnd!)
          : videoEl.duration;
        const span = Math.max(0.2, trimEnd - trimStart);
        const speedMult = Math.max(0.25, activeClip.speed ?? 1);
        const scaledElapsed = warpedElapsed * speedMult;
        const vidTarget = curSeg.allowRepeat
          ? trimStart + ((curSeg.sourceOffsetStart + scaledElapsed) % span)
          : trimStart + Math.min(Math.max(0, span - 0.04), curSeg.sourceOffsetStart + scaledElapsed);
        await seekVideoToTime(videoEl, vidTarget);
      }

      const src = activeClipKind === 'image' ? activeImg : videoEl;
      const srcW =
        activeClipKind === 'image' ? activeImg?.naturalWidth || width : videoEl.videoWidth || width;
      const srcH =
        activeClipKind === 'image'
          ? activeImg?.naturalHeight || height
          : videoEl.videoHeight || height;

      const p = warpedNorm;
      const combo = resolveSceneAutoCombo(autoBeatRecipe, template.id, cutIdx, transition, cineFx);
      const zoomDir =
        activeClipKind === 'video'
          ? 1 + Math.min(0.05, (tGlobal / Math.max(1, durationSeconds)) * 0.05)
          : cutIdx % 2 === 0
            ? 1 + p * 0.1
            : 1.1 - p * 0.08;
      const panDir =
        activeClipKind === 'video' ? 0 : (cutIdx % 4 === 1 ? -1 : cutIdx % 4 === 3 ? 1 : 0) * p * 14;
      const transitionProgress = isSameVideoCut || cutIdx === 0 ? 1 : Math.min(1, elapsed / 0.35);
      const effectiveTransition = isSameVideoCut ? 'none' : combo.transition;
      const flashAlpha =
        !isSameVideoCut && effectiveTransition === 'flash' && elapsed < 0.16 && cutIdx > 0
          ? (0.16 - elapsed) * 1.4
          : 0;

      drawReelFrame(ctx, width, height, src, srcW, srcH, {
        filter: template.filter,
        colorPreset: activeClip.colorPreset || colorPreset,
        colorAdjust,
        fontFamily,
        templateId: template.id,
        cineFx: combo.cineFx,
        bodyEffect,
        photoEffect,
        isPhotoClip: activeClipKind === 'image',
        clipKey: activeClip.id,
        clipRotateDeg: activeClip.rotateDeg,
        clipFlipH: activeClip.flipH,
        stickerText,
        stickerPosition,
        introTitle,
        outroTitle,
        totalDurationSeconds: durationSeconds,
        sceneCaption: activeClip.sceneCaption,
        timeSeconds: tGlobal,
        zoom: zoomDir,
        panX: panDir,
        flashAlpha,
        caption,
        captionPosition,
        captionStyle,
        captionMotion,
        captionColor,
        captionSize,
        handleText,
        fitMode,
        frameStyle,
        layoutMode,
        visualizerStyle,
        spectrumBands: audioEnv.bandsPerFrame[f],
        beatEnergy: audioEnv.bassPerFrame[f] ?? 0,
        beatPulse,
        showProgressBar,
        globalProgress: totalFrames > 1 ? f / (totalFrames - 1) : 1,
        cutProgress: rawCutNorm,
        cutIndex: cutIdx,
        secondSource: secondImg,
        secondW: secondImg?.naturalWidth || width,
        secondH: secondImg?.naturalHeight || height,
        prevSource,
        prevW,
        prevH,
        transitionProgress,
        transitionType: effectiveTransition,
      });

      const frame = new VideoFrame(canvas, {
        timestamp: Math.round((f * 1_000_000) / fps),
        duration: frameDurUs,
      });
      videoEncoder.encode(frame, { keyFrame: f % (fps * 2) === 0 });
      frame.close();

      while (videoEncoder.encodeQueueSize > 8) {
        await sleep(5);
      }

      if (f % 8 === 0 || f === totalFrames - 1) {
        const pct = Math.min(96, Math.round(16 + ((f + 1) / totalFrames) * 80));
        onProgress(
          `${beatSync && audioFile ? 'Beat-Sync ' : ''}Encoding MP4 (${cutIdx + 1}/${totalCuts})...`,
          pct,
        );
        await sleep(0);
      }
    }

    await videoEncoder.flush();
    if (audioEncoder) {
      await audioEncoder.flush();
    }
    if (encoderError) throw encoderError;
    muxer.finalize();
    const { buffer } = muxer.target;
    if (!buffer || buffer.byteLength === 0) {
      return null;
    }
    return new Blob([buffer], { type: 'video/mp4' });
  } finally {
    videoEl.pause();
    videoEl.src = '';
    try {
      if (videoEncoder.state !== 'closed') videoEncoder.close();
    } catch {
      // Ignore cleanup errors
    }
    if (audioEncoder) {
      try {
        if (audioEncoder.state !== 'closed') audioEncoder.close();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

export interface RenderReelParams {
  canvas: HTMLCanvasElement;
  clips: MediaClip[];
  audioFile: File | null;
  audioStartOffset: number;
  audioEndOffset?: number;
  audioFadeOut: boolean;
  audioFadeIn?: boolean;
  bassBoost?: boolean;
  voiceoverBlob?: Blob | null;
  duckMusic?: boolean;
  musicVolume?: number;
  clipAudioVolume?: number;
  beatSync?: boolean;
  beatCutSpeed?: BeatCutSpeed;
  autoBeatRecipe?: boolean;
  speedRamp?: SpeedRampMode;
  beatPulse?: boolean;
  exactSceneJoin?: boolean;
  visualizerStyle?: VisualizerStyle;
  layoutMode?: LayoutMode;
  cineFx?: CineFxStyle;
  bodyEffect?: BodyEffectStyle;
  photoEffect?: PhotoEffectStyle;
  colorPreset?: ColorGradePreset;
  colorAdjust?: ColorAdjustments;
  fontFamily?: string;
  stickerText?: string;
  stickerPosition?: StickerPosition;
  introTitle?: string;
  outroTitle?: string;
  aspectRatio?: AspectRatioMode;
  captionMotion?: CaptionMotion;
  showProgressBar?: boolean;
  template: ReelTemplate;
  transition: TransitionType;
  fitMode: FitMode;
  frameStyle: FrameStyle;
  caption: string;
  captionPosition: CaptionPosition;
  captionStyle: CaptionStyle;
  captionColor: string;
  captionSize: 'sm' | 'md' | 'lg';
  handleText: string;
  durationSeconds: number;
  resolution: '540x960' | '720x1280' | '1080x1920';
  fps: 24 | 30 | 60;
  signal?: AbortSignal;
  onProgress: (message: string, percent: number) => void;
}

export async function renderAutoReel(params: RenderReelParams): Promise<RenderedReel> {
  const {
    canvas,
    clips,
    audioFile,
    audioStartOffset,
    audioEndOffset,
    audioFadeOut,
    audioFadeIn = false,
    bassBoost = false,
    voiceoverBlob = null,
    duckMusic = true,
    musicVolume = 1,
    clipAudioVolume = 0,
    beatSync = true,
    beatCutSpeed = 'every',
    autoBeatRecipe = false,
    speedRamp = 'none',
    beatPulse = true,
    exactSceneJoin = false,
    visualizerStyle = 'none',
    layoutMode = 'single',
    cineFx = 'none',
    bodyEffect = 'none',
    photoEffect = 'none',
    colorPreset = 'none',
    colorAdjust,
    fontFamily,
    stickerText = '',
    stickerPosition = 'topRight',
    introTitle = '',
    outroTitle = '',
    aspectRatio = '9:16',
    captionMotion = 'static',
    showProgressBar = false,
    template,
    transition,
    fitMode,
    frameStyle,
    caption,
    captionPosition,
    captionStyle,
    captionColor,
    captionSize,
    handleText,
    durationSeconds,
    resolution,
    fps,
    signal,
    onProgress,
  } = params;

  if (clips.length === 0) {
    throw new Error('Select at least one photo or video clip.');
  }

  const [width, height] = resolveCanvasDimensions(resolution, aspectRatio);

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context.');
  }

  onProgress('Loading clips and audio...', 5);

  const preloadedImages = new Map<string, HTMLImageElement | null>();
  for (const clip of clips) {
    if (clip.kind === 'image') {
      const img = await loadImageElement(clip.url);
      preloadedImages.set(clip.id, img);
    }
  }

  const baseBitrate = resolution === '1080x1920' ? 4000000 : resolution === '720x1280' ? 2200000 : 1400000;
  const bitrate = fps >= 50 ? Math.round(baseBitrate * 1.35) : baseBitrate;

  let fastStartBlob: Blob | null = null;
  try {
    fastStartBlob = await tryRenderViaWebCodecsMp4({
      canvas,
      ctx,
      width,
      height,
      bitrate,
      fps,
      clips,
      preloadedImages,
      audioFile,
      audioStartOffset,
      audioEndOffset,
      audioFadeOut,
      audioFadeIn,
      bassBoost,
      voiceoverBlob,
      duckMusic,
      musicVolume,
      clipAudioVolume,
      beatSync,
      beatCutSpeed,
      autoBeatRecipe,
      speedRamp,
      beatPulse,
      exactSceneJoin,
      visualizerStyle,
      layoutMode,
      cineFx,
      bodyEffect,
      photoEffect,
      colorPreset,
      colorAdjust,
      fontFamily,
      stickerText,
      stickerPosition,
      introTitle,
      outroTitle,
      captionMotion,
      showProgressBar,
      template,
      transition,
      fitMode,
      frameStyle,
      caption,
      captionPosition,
      captionStyle,
      captionColor,
      captionSize,
      handleText,
      durationSeconds,
      signal,
      onProgress,
    });
  } catch (err) {
    if (signal?.aborted) {
      throw err;
    }
    fastStartBlob = null;
  }

  let blob: Blob;
  let finalMime: string;
  let ext: 'mp4' | 'webm';
  let fastStartMp4 = false;

  if (fastStartBlob && fastStartBlob.size > 0) {
    blob = fastStartBlob;
    finalMime = 'video/mp4';
    ext = 'mp4';
    fastStartMp4 = true;
  } else {
    if (typeof MediaRecorder === 'undefined') {
      throw new Error('This browser does not support video recording. Please update Chrome or Safari.');
    }

  const keepClipAudio = clipAudioVolume > 0.02 && clips.some((c) => c.kind === 'video' && !c.muteAudio);
  const videoEl = document.createElement('video');
  videoEl.playsInline = true;
  videoEl.muted = !keepClipAudio;
  videoEl.volume = keepClipAudio ? Math.max(0, Math.min(1, clipAudioVolume)) : 0;
  videoEl.loop = false;
  videoEl.preload = 'auto';

  let audioCtx: AudioContext | null = null;
  let audioEl: HTMLAudioElement | null = null;
  let voAudioEl: HTMLAudioElement | null = null;
  let audioObjectUrl: string | null = null;
  let voObjectUrl: string | null = null;
  let audioDestGain: GainNode | null = null;
  let analyser: AnalyserNode | null = null;
  let freqData: Uint8Array | null = null;
  let silOsc: OscillatorNode | null = null;
  const audioTracks: MediaStreamTrack[] = [];

  if ((audioFile && musicVolume > 0.01) || voiceoverBlob || keepClipAudio) {
    let destNode: MediaStreamAudioDestinationNode | null = null;
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextCtor) {
        audioCtx = new AudioContextCtor();
        if (audioCtx.state === 'suspended') {
          await audioCtx.resume();
        }
        destNode = audioCtx.createMediaStreamDestination();
        audioDestGain = audioCtx.createGain();
        const mVol = Math.max(0, Math.min(1, musicVolume));
        audioDestGain.gain.value = (voiceoverBlob && duckMusic ? 0.34 : 1) * mVol;
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        freqData = new Uint8Array(analyser.frequencyBinCount);

        if (bassBoost) {
          const bassEq = audioCtx.createBiquadFilter();
          bassEq.type = 'lowshelf';
          bassEq.frequency.setValueAtTime(95, audioCtx.currentTime);
          bassEq.gain.setValueAtTime(6.5, audioCtx.currentTime);
          analyser.connect(bassEq);
          bassEq.connect(audioDestGain);
        } else {
          analyser.connect(audioDestGain);
        }
        audioDestGain.connect(destNode);
        if (keepClipAudio) {
          try {
            const vidNode = audioCtx.createMediaElementSource(videoEl);
            const vidGain = audioCtx.createGain();
            vidGain.gain.value = Math.max(0, Math.min(1, clipAudioVolume));
            vidNode.connect(vidGain);
            vidGain.connect(destNode);
          } catch {
            // fallback if element audio routing unavailable
          }
        }
        silOsc = audioCtx.createOscillator();
        const silGain = audioCtx.createGain();
        silGain.gain.value = 0.00001;
        silOsc.connect(silGain);
        silGain.connect(destNode);
        silOsc.start();
        audioTracks.push(...destNode.stream.getAudioTracks());
      }
    } catch {
      // fallback handled below
    }

    if (audioFile) {
      audioObjectUrl = URL.createObjectURL(audioFile);
      audioEl = new Audio();
      audioEl.src = audioObjectUrl;
      audioEl.muted = false;
      audioEl.volume = 1.0;
      audioEl.loop = false;
      audioEl.crossOrigin = 'anonymous';
      audioEl.preload = 'auto';
      if (audioCtx && analyser) {
        try {
          const srcNode = audioCtx.createMediaElementSource(audioEl);
          srcNode.connect(analyser);
        } catch {
          // ignore
        }
      } else {
        const fallbackEl = audioEl as HTMLAudioElement & {
          captureStream?: () => MediaStream;
          mozCaptureStream?: () => MediaStream;
        };
        const stream = fallbackEl.captureStream?.() || fallbackEl.mozCaptureStream?.();
        if (stream) audioTracks.push(...stream.getAudioTracks());
      }

      await new Promise<void>((resolve) => {
        const done = () => {
          if (audioEl && audioStartOffset > 0) {
            try {
              if (!Number.isNaN(audioEl.duration) && audioEl.duration > audioStartOffset + 0.5) {
                audioEl.currentTime = audioStartOffset;
              }
            } catch {
              // Ignore seek failure
            }
          }
          resolve();
        };
        audioEl!.addEventListener('canplay', done, { once: true });
        audioEl!.addEventListener('error', done, { once: true });
        audioEl!.load();
        setTimeout(done, 2500);
      });
      await audioEl.play().catch(() => {});
    }

    if (voiceoverBlob) {
      voObjectUrl = URL.createObjectURL(voiceoverBlob);
      voAudioEl = new Audio();
      voAudioEl.src = voObjectUrl;
      voAudioEl.muted = false;
      voAudioEl.volume = 1.0;
      voAudioEl.loop = false;
      voAudioEl.preload = 'auto';
      if (audioCtx && destNode) {
        try {
          const voNode = audioCtx.createMediaElementSource(voAudioEl);
          const voGain = audioCtx.createGain();
          voGain.gain.value = 1.25;
          voNode.connect(voGain);
          voGain.connect(destNode);
        } catch {
          // ignore
        }
      }
      await new Promise<void>((resolve) => {
        voAudioEl!.addEventListener('canplay', () => resolve(), { once: true });
        voAudioEl!.addEventListener('error', () => resolve(), { once: true });
        voAudioEl!.load();
        setTimeout(resolve, 2000);
      });
      await voAudioEl.play().catch(() => {});
    }
  }

  const videoStream = canvas.captureStream(fps);
  let combinedStream = new MediaStream([...videoStream.getVideoTracks(), ...audioTracks]);

  const codec = pickSupportedVideoMime();
  let recorder: MediaRecorder;
  try {
    recorder = codec.mimeType
      ? new MediaRecorder(combinedStream, { mimeType: codec.mimeType, videoBitsPerSecond: bitrate })
      : new MediaRecorder(combinedStream);
  } catch {
    try {
      recorder = new MediaRecorder(combinedStream);
    } catch {
      combinedStream = new MediaStream([...videoStream.getVideoTracks()]);
      recorder = new MediaRecorder(combinedStream);
    }
  }

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      chunks.push(e.data);
    }
  };

  const stopPromise = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  const firstClip = clips[0];
  if (firstClip.kind === 'image') {
    const img = preloadedImages.get(firstClip.id) || null;
    drawReelFrame(ctx, width, height, img, img?.naturalWidth || width, img?.naturalHeight || height, {
      filter: template.filter,
      colorPreset: firstClip.colorPreset || colorPreset,
      colorAdjust,
      fontFamily,
      templateId: template.id,
      cineFx,
      bodyEffect,
      photoEffect,
      isPhotoClip: true,
      clipKey: firstClip.id,
      clipRotateDeg: firstClip.rotateDeg,
      clipFlipH: firstClip.flipH,
      stickerText,
      stickerPosition,
      introTitle,
      outroTitle,
      totalDurationSeconds: durationSeconds,
      sceneCaption: firstClip.sceneCaption,
      timeSeconds: 0,
      zoom: 1,
      flashAlpha: 0,
      caption,
      captionPosition,
      captionStyle,
      captionMotion,
      captionColor,
      captionSize,
      handleText,
      fitMode,
      frameStyle,
      layoutMode,
      visualizerStyle,
      showProgressBar,
      globalProgress: 0,
      cutProgress: 0,
      cutIndex: 0,
    });
  }

  let fbAudioBeatTimes: number[] = [];
  if (beatSync && audioFile) {
    const wave = await analyzeAudioFileWaveform(audioFile).catch(() => null);
    if (wave?.beatTimes?.length) fbAudioBeatTimes = wave.beatTimes;
  }

  recorder.start(250);

  const fbCuts = buildTimelineCuts({
    clips,
    durationSeconds,
    fallbackCutSeconds: template.cutSeconds,
    exactSceneJoin,
    beatSync,
    beatTimes: fbAudioBeatTimes,
    audioStartOffset,
    audioEndOffset,
    beatCutSpeed,
  });
  const totalCuts = fbCuts.length;
  let prevSource: CanvasImageSource | null = null;
  let prevW = width;
  let prevH = height;
  let loadedFbVideoUrl = '';
  let prevFbClipId = '';
  const recStart = performance.now();

  try {
    let elapsedTotal = 0;
    for (let i = 0; i < totalCuts; i++) {
      if (signal?.aborted) {
        throw new Error('Reel export cancelled.');
      }

      const seg = fbCuts[i];
      const { clip, nextClip, dur: thisCutDuration, sourceOffsetStart, allowRepeat } = seg;
      const isSameFbVideo = i > 0 && prevFbClipId === clip.id && clip.kind === 'video';
      prevFbClipId = clip.id;
      const secondImg = nextClip.kind === 'image' ? preloadedImages.get(nextClip.id) || null : null;
      const remaining = Math.max(1, Math.round(durationSeconds - elapsedTotal));
      elapsedTotal += thisCutDuration;
      const pct = Math.min(96, Math.round(((i + 0.1) / totalCuts) * 90) + 6);
      onProgress(`Rendering scene ${i + 1}/${totalCuts} (${remaining}s left)...`, pct);

      let imgSource: HTMLImageElement | null = null;
      let clipTrimStart = Math.max(0, clip.trimStart ?? 0);
      let clipTrimEnd = clip.trimEnd ?? 0;
      if (clip.kind === 'image') {
        imgSource = preloadedImages.get(clip.id) || null;
      } else if (loadedFbVideoUrl !== clip.url) {
        loadedFbVideoUrl = clip.url;
        videoEl.muted = !keepClipAudio || Boolean(clip.muteAudio);
        await new Promise<void>((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          videoEl.onloadeddata = () => {
            try {
              const vd = videoEl.duration || 10;
              clipTrimStart = Math.max(0, Math.min(vd - 0.1, clip.trimStart ?? 0));
              clipTrimEnd =
                clip.trimEnd && clip.trimEnd > clipTrimStart + 0.2
                  ? Math.min(vd, clip.trimEnd)
                  : vd;
              const span = Math.max(0.2, clipTrimEnd - clipTrimStart);
              const startSeek = allowRepeat
                ? clipTrimStart + (sourceOffsetStart % span)
                : clipTrimStart + Math.min(Math.max(0, span - 0.05), sourceOffsetStart);
              videoEl.currentTime = startSeek;
            } catch {
              // Ignore seek errors
            }
            finish();
          };
          videoEl.onerror = finish;
          videoEl.playbackRate = Math.max(0.25, clip.speed ?? 1);
          videoEl.src = clip.url;
          videoEl.load();
          setTimeout(finish, 3000);
        });
        videoEl.playbackRate = Math.max(0.25, clip.speed ?? 1);
        await videoEl.play().catch(() => {});
      } else {
        const vd = videoEl.duration || 10;
        clipTrimStart = Math.max(0, Math.min(vd - 0.1, clip.trimStart ?? 0));
        clipTrimEnd =
          clip.trimEnd && clip.trimEnd > clipTrimStart + 0.2
            ? Math.min(vd, clip.trimEnd)
            : vd;
        videoEl.playbackRate = Math.max(0.25, clip.speed ?? 1);
        if (videoEl.paused) {
          await videoEl.play().catch(() => {});
        }
      }

      const t0 = performance.now();
      await new Promise<void>((resolve) => {
        const tick = () => {
          if (signal?.aborted) {
            if (clip.kind === 'video') videoEl.pause();
            resolve();
            return;
          }
          const elapsed = (performance.now() - t0) / 1000;
          if (elapsed >= thisCutDuration) {
            const nextIsSame =
              i + 1 < totalCuts && fbCuts[i + 1].clip.id === clip.id && clip.kind === 'video';
            if (clip.kind === 'video' && !nextIsSame) {
              videoEl.pause();
            }
            resolve();
            return;
          }
          if (
            clip.kind === 'video' &&
            clipTrimEnd > clipTrimStart + 0.2 &&
            videoEl.currentTime >= clipTrimEnd - 0.05
          ) {
            if (allowRepeat) {
              try {
                videoEl.currentTime = clipTrimStart;
              } catch {
                // Ignore loop seek
              }
            } else if (!videoEl.paused) {
              videoEl.pause();
            }
          }

          if (audioEl && audioFile) {
            if (audioEl.paused && !audioEl.ended) {
              audioEl.play().catch(() => {});
            }
            const endBound = audioEndOffset && audioEndOffset > audioStartOffset + 0.5 ? audioEndOffset : 0;
            if ((endBound > 0 && audioEl.currentTime >= endBound - 0.06) || audioEl.ended) {
              try {
                audioEl.currentTime = audioStartOffset;
              } catch {
                // Ignore seek errors
              }
              audioEl.play().catch(() => {});
            }
          }

          const globalElapsed = (performance.now() - recStart) / 1000;
          if (audioDestGain && audioCtx) {
            const voSpeaking = Boolean(voAudioEl && !voAudioEl.paused && !voAudioEl.ended);
            const duckBase = (voSpeaking && duckMusic ? 0.34 : 1) * Math.max(0, Math.min(1, musicVolume));
            const left = thisCutDuration - elapsed;
            const fadeInScale = audioFadeIn && globalElapsed < 1.0 ? Math.max(0.02, globalElapsed / 1.0) : 1;
            const fadeOutScale =
              audioFadeOut && i === totalCuts - 1 && left < 1.5 ? Math.max(0.02, left / 1.5) : 1;
            audioDestGain.gain.setValueAtTime(duckBase * fadeInScale * fadeOutScale, audioCtx.currentTime);
          }

          const liveBands = new Array<number>(16).fill(0.15);
          let liveBass = 0;
          if (analyser && freqData) {
            analyser.getByteFrequencyData(freqData as Uint8Array<ArrayBuffer>);
            for (let b = 0; b < 16; b++) {
              liveBands[b] = (freqData[Math.min(freqData.length - 1, b)] || 0) / 255;
            }
            liveBass = (liveBands[0] + liveBands[1] + liveBands[2]) / 3;
          }

          const src = clip.kind === 'image' ? imgSource : videoEl;
          const srcW = clip.kind === 'image' ? imgSource?.naturalWidth || width : videoEl.videoWidth || width;
          const srcH = clip.kind === 'image' ? imgSource?.naturalHeight || height : videoEl.videoHeight || height;

          const rawP = Math.min(1, elapsed / thisCutDuration);
          const p = isSameFbVideo ? rawP : computeVelocityWarpProgress(rawP, speedRamp);
          const combo = resolveSceneAutoCombo(autoBeatRecipe, template.id, i, transition, cineFx);
          const zoomDir =
            clip.kind === 'video'
              ? 1 + Math.min(0.05, (globalElapsed / Math.max(1, durationSeconds)) * 0.05)
              : i % 2 === 0
                ? 1 + p * 0.1
                : 1.1 - p * 0.08;
          const panDir =
            clip.kind === 'video' ? 0 : (i % 4 === 1 ? -1 : i % 4 === 3 ? 1 : 0) * p * 14;
          const tDur = 0.35;
          const transitionProgress = isSameFbVideo || i === 0 ? 1 : Math.min(1, elapsed / tDur);
          const effTr = isSameFbVideo ? 'none' : combo.transition;
          const flashAlpha =
            !isSameFbVideo && effTr === 'flash' && elapsed < 0.16 && i > 0 ? (0.16 - elapsed) * 1.4 : 0;

          drawReelFrame(ctx, width, height, src, srcW, srcH, {
            filter: template.filter,
            colorPreset: clip.colorPreset || colorPreset,
            colorAdjust,
            fontFamily,
            templateId: template.id,
            cineFx: combo.cineFx,
            bodyEffect,
            photoEffect,
            isPhotoClip: clip.kind === 'image',
            clipKey: clip.id,
            clipRotateDeg: clip.rotateDeg,
            clipFlipH: clip.flipH,
            stickerText,
            stickerPosition,
            introTitle,
            outroTitle,
            totalDurationSeconds: durationSeconds,
            sceneCaption: clip.sceneCaption,
            timeSeconds: globalElapsed,
            zoom: zoomDir,
            panX: panDir,
            flashAlpha,
            caption,
            captionPosition,
            captionStyle,
            captionMotion,
            captionColor,
            captionSize,
            handleText,
            fitMode,
            frameStyle,
            layoutMode,
            visualizerStyle,
            spectrumBands: liveBands,
            beatEnergy: liveBass,
            beatPulse,
            showProgressBar,
            globalProgress: Math.min(1, globalElapsed / Math.max(1, durationSeconds)),
            cutProgress: rawP,
            cutIndex: i,
            secondSource: secondImg,
            secondW: secondImg?.naturalWidth || width,
            secondH: secondImg?.naturalHeight || height,
            prevSource,
            prevW,
            prevH,
            transitionProgress,
            transitionType: effTr,
          });

          const framePct = Math.min(
            97,
            Math.round(((i + elapsed / thisCutDuration) / totalCuts) * 90) + 6,
          );
          if (Math.floor(elapsed * 4) !== Math.floor((elapsed - 0.04) * 4)) {
            onProgress(`Rendering scene ${i + 1}/${totalCuts} (${remaining}s left)...`, framePct);
          }

          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });

      if (clip.kind === 'image' && imgSource) {
        prevSource = imgSource;
        prevW = imgSource.naturalWidth || width;
        prevH = imgSource.naturalHeight || height;
      } else {
        prevSource = null;
      }
    }
  } finally {
    if (audioEl) {
      audioEl.pause();
      audioEl.src = '';
    }
    if (voAudioEl) {
      voAudioEl.pause();
      voAudioEl.src = '';
    }
    if (silOsc) {
      try {
        silOsc.stop();
      } catch {
        // Ignore
      }
    }
    if (audioObjectUrl) {
      URL.revokeObjectURL(audioObjectUrl);
    }
    if (voObjectUrl) {
      URL.revokeObjectURL(voObjectUrl);
    }
    videoEl.pause();
    videoEl.playbackRate = 1;
    videoEl.src = '';
    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    await stopPromise;
    combinedStream.getTracks().forEach((t) => t.stop());
    if (audioCtx && audioCtx.state !== 'closed') {
      await audioCtx.close().catch(() => {});
    }
  }

  if (signal?.aborted) {
    throw new Error('Reel export cancelled.');
  }

  const actualMime = recorder.mimeType || codec.blobType || 'video/webm';
  const isMp4 = actualMime.toLowerCase().includes('mp4');
  finalMime = isMp4 ? 'video/mp4' : 'video/webm';
  ext = isMp4 ? 'mp4' : 'webm';

  blob = new Blob(chunks, { type: finalMime });
  if (blob.size === 0) {
    throw new Error('Recorded video was empty. Please try 540p quality.');
  }
  }

  const url = URL.createObjectURL(blob);
  const fileName = `AutoReel_${Date.now()}.${ext}`;

  onProgress('Preparing MP4 file for download & share...', 99);
  let serverDownloadUrl: string | undefined;
  let shareWatchUrl: string | undefined;
  try {
    const res = await fetch(`/api/reels?name=${encodeURIComponent(fileName)}`, {
      method: 'POST',
      headers: { 'Content-Type': finalMime },
      body: blob,
    });
    if (res.ok) {
      const data = (await res.json()) as { downloadUrl?: string; watchUrl?: string };
      if (data.downloadUrl) {
        const probe = await fetch(data.downloadUrl, {
          method: 'HEAD',
          credentials: 'omit',
        }).catch(() => null);
        const probeType = probe?.headers.get('content-type') || '';
        if (probe && probe.ok && !probeType.includes('text/html')) {
          serverDownloadUrl = data.downloadUrl;
          if (data.watchUrl) {
            shareWatchUrl = `${window.location.origin}${data.watchUrl}`;
          }
        }
      }
    }
  } catch {
    // Fallback to client blob URL
  }

  return {
    blob,
    url,
    serverDownloadUrl,
    shareWatchUrl,
    fileName,
    mimeType: finalMime,
    ext,
    sizeBytes: blob.size,
    fastStartMp4,
    durationSeconds,
  };
}

export function isRunningInIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

export async function shareReelFile(reel: RenderedReel): Promise<'shared' | 'cancelled' | 'unsupported'> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return 'unsupported';
  }
  const cleanMime = (reel.mimeType || (reel.ext === 'mp4' ? 'video/mp4' : 'video/webm')).split(';')[0].trim();
  const cleanName = reel.fileName || `AutoReel_${Date.now()}.${reel.ext || 'mp4'}`;
  const file = new File([reel.blob], cleanName, { type: cleanMime, lastModified: Date.now() });

  if (typeof navigator.canShare === 'function') {
    try {
      if (!navigator.canShare({ files: [file] })) {
        return 'unsupported';
      }
    } catch {
      // Some WebViews throw in canShare; continue and attempt navigator.share directly
    }
  }

  try {
    // Pass pure { files: [file] } without title/text/url so Android WhatsApp shows "My Status" directly
    await navigator.share({
      files: [file],
    });
    return 'shared';
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      return 'cancelled';
    }
    return 'unsupported';
  }
}

export function triggerDirectDownload(reel: RenderedReel): void {
  const href = isEmbeddedWebView() && reel.serverDownloadUrl ? reel.serverDownloadUrl : reel.url;
  const a = document.createElement('a');
  a.href = href;
  a.download = reel.fileName;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

interface AndroidBridgeWindow extends Window {
  AndroidDownloader?: {
    saveBase64Video?: (base64: string, fileName: string) => void;
    shareBase64Video?: (base64: string, fileName: string) => void;
    shareVideoToPackage?: (base64: string, fileName: string, targetPackage: string) => void;
  };
  median?: {
    share?: {
      downloadFile?: (opts: { url: string; filename: string; open?: boolean }) => void;
      sharePage?: (opts: { url: string }) => void;
    };
  };
  gonative?: {
    share?: {
      downloadFile?: (opts: { url: string; filename: string; open?: boolean }) => void;
      sharePage?: (opts: { url: string }) => void;
    };
  };
}

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = String(reader.result || '');
      const comma = res.indexOf(',');
      resolve(comma >= 0 ? res.slice(comma + 1) : res);
    };
    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsDataURL(blob);
  });
}

export async function saveReelToGallery(
  reel: RenderedReel,
): Promise<'android-bridge' | 'median-bridge' | 'ios-share' | 'downloaded' | 'webview-blocked'> {
  const win = window as unknown as AndroidBridgeWindow;

  if (win.AndroidDownloader?.saveBase64Video) {
    const base64 = await blobToBase64(reel.blob);
    win.AndroidDownloader.saveBase64Video(base64, reel.fileName);
    return 'android-bridge';
  }

  if (reel.serverDownloadUrl) {
    const absUrl = reel.serverDownloadUrl.startsWith('http')
      ? reel.serverDownloadUrl
      : `${window.location.origin}${reel.serverDownloadUrl}`;
    const medianDl = win.median?.share?.downloadFile || win.gonative?.share?.downloadFile;
    if (medianDl) {
      medianDl({ url: absUrl, filename: reel.fileName });
      return 'median-bridge';
    }
  }

  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || '');
  if ((isIOS || isEmbeddedWebView()) && typeof navigator.share === 'function') {
    const res = await shareReelFile(reel);
    if (res === 'shared') return 'ios-share';
  }

  triggerDirectDownload(reel);

  if (isEmbeddedWebView() && !reel.serverDownloadUrl) {
    return 'webview-blocked';
  }

  return 'downloaded';
}

export async function shareVideoToSocialApp(
  reel: RenderedReel,
  targetPackage = '',
): Promise<'video-shared' | 'android-bridge' | 'cancelled' | 'unsupported'> {
  const win = window as unknown as AndroidBridgeWindow;

  if (win.AndroidDownloader?.shareVideoToPackage) {
    const base64 = await blobToBase64(reel.blob);
    win.AndroidDownloader.shareVideoToPackage(base64, reel.fileName, targetPackage);
    return 'android-bridge';
  }

  if (win.AndroidDownloader?.shareBase64Video) {
    const base64 = await blobToBase64(reel.blob);
    win.AndroidDownloader.shareBase64Video(base64, reel.fileName);
    return 'android-bridge';
  }

  // Always prioritize sharing the ACTUAL VIDEO FILE (so WhatsApp Status / Instagram Reels receives the video, NOT a text link!)
  const fileStatus = await shareReelFile(reel);
  if (fileStatus === 'shared') return 'video-shared';
  if (fileStatus === 'cancelled') return 'cancelled';

  if (reel.serverDownloadUrl) {
    const absUrl = reel.serverDownloadUrl.startsWith('http')
      ? reel.serverDownloadUrl
      : `${window.location.origin}${reel.serverDownloadUrl}`;
    const medianDl = win.median?.share?.downloadFile || win.gonative?.share?.downloadFile;
    if (medianDl) {
      medianDl({ url: absUrl, filename: reel.fileName, open: true });
      return 'android-bridge';
    }
  }

  return 'unsupported';
}
