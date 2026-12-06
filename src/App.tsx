import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CopyPlus,
  Download,
  Film,
  FlipHorizontal,
  ImagePlus,
  Layers,
  Mic,
  Music,
  Palette,
  Pause,
  Play,
  PlusSquare,
  Repeat,
  RotateCcw,
  RotateCw,
  Scissors,
  Share2,
  Sliders,
  SlidersHorizontal,
  Sparkles,
  Square,
  Trash2,
  Type,
  Video,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  BEAT_CUT_SPEEDS,
  BODY_EFFECT_CATALOG,
  COLOR_GRADE_PRESETS,
  DEFAULT_COLOR_ADJUSTMENTS,
  FONT_FAMILY_CATALOG,
  GLOBAL_CAPTION_PRESETS,
  PHOTO_EFFECT_CATALOG,
  REEL_TEMPLATES,
  SPEED_RAMP_CATALOG,
  STICKER_PRESETS,
  TRANSITION_CATALOG,
  TRANSITION_CATEGORIES,
  TRENDING_REEL_RECIPES,
  VIDEO_EFFECT_CATALOG,
  VIDEO_FX_CATEGORIES,
  analyzeAudioFileWaveform,
  buildBeatCutStarts,
  buildTimelineCuts,
  computeJoinedClipsDuration,
  computeVelocityWarpProgress,
  drawReelFrame,
  formatBytes,
  getClipSceneSpan,
  getExternalChromeLink,
  isEmbeddedWebView,
  isRunningInIframe,
  loadImageElement,
  renderAutoReel,
  resolveCanvasDimensions,
  resolveSceneAutoCombo,
  resolveSceneCaption,
  saveReelToGallery,
  shareVideoToSocialApp,
  type AspectRatioMode,
  type AudioWaveformSummary,
  type BeatCutSpeed,
  type BodyEffectStyle,
  type CaptionMotion,
  type CaptionPosition,
  type CaptionStyle,
  type CineFxStyle,
  type ColorAdjustments,
  type ColorGradePreset,
  type FitMode,
  type FrameStyle,
  type LayoutMode,
  type MediaClip,
  type PhotoEffectStyle,
  type ReelTemplate,
  type RenderedReel,
  type SpeedRampMode,
  type StickerPosition,
  type TransitionCategory,
  type TransitionType,
  type TrendingRecipe,
  type VideoFxCategory,
} from './lib/reelEngine';
import { OfflineIndicator, PWAInstallButton } from './components/PWAStatus';
import { AdSenseHeadInit, AdSlot } from './components/AdSlot';
import { SeoInfoSection } from './components/SeoInfoSection';

const FIT_MODES: Array<{ id: FitMode; label: string; hint: string }> = [
  { id: 'cover', label: 'Fill Frame', hint: 'Full screen crop' },
  { id: 'blurFit', label: 'Blur Fit', hint: 'No photo cut' },
];

const FRAME_STYLES: Array<{ id: FrameStyle; label: string }> = [
  { id: 'none', label: 'Clean' },
  { id: 'vignette', label: 'Vignette' },
  { id: 'gold', label: 'Gold Frame' },
  { id: 'cinemaBars', label: 'Cinema Bars' },
];

const STICKER_POSITIONS: Array<{ id: StickerPosition; label: string }> = [
  { id: 'topLeft', label: 'Top Left' },
  { id: 'topRight', label: 'Top Right' },
  { id: 'centerTop', label: 'Center Top' },
  { id: 'bottomCorner', label: 'Bottom Corner' },
];

const ASPECT_RATIOS: Array<{ id: AspectRatioMode; label: string; hint: string }> = [
  { id: '9:16', label: '9:16 Reels', hint: 'WhatsApp / Shorts' },
  { id: '4:5', label: '4:5 Insta', hint: 'Feed Portrait' },
  { id: '1:1', label: '1:1 Square', hint: 'Post / DP' },
  { id: '16:9', label: '16:9 Wide', hint: 'YouTube Video' },
];

const CLIP_SPEEDS: Array<{ value: number; label: string }> = [
  { value: 0.5, label: '0.5x Slow' },
  { value: 1, label: '1x Normal' },
  { value: 1.5, label: '1.5x Fast' },
  { value: 2, label: '2x Turbo' },
];

const LAYOUT_MODES: Array<{ id: LayoutMode; label: string; hint: string }> = [
  { id: 'single', label: 'Single Frame', hint: 'Full vertical' },
  { id: 'splitVertical', label: 'Dual Split', hint: '2 clips together' },
  { id: 'polaroid', label: 'Polaroid Card', hint: 'Tilted photo' },
];

const CAPTION_COLORS = ['#FFFFFF', '#FACC15', '#00E676', '#FB7185', '#38BDF8'];

function fmtTime(seconds: number): string {
  const s = Math.max(0, Math.round(seconds || 0));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`;
}

function fmtSceneTime(seconds: number): string {
  const safe = Math.max(0, seconds || 0);
  const rounded = Math.round(safe * 10) / 10;
  const whole = Math.floor(rounded);
  const frac = Math.round((rounded - whole) * 10);
  const m = Math.floor(whole / 60);
  const sec = whole % 60;
  const base = `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`;
  return frac > 0 ? `${base}.${frac}` : base;
}

export default function App() {
  const [studioMode, setStudioMode] = useState<'trending' | 'pro'>('trending');
  const [activeRecipeId, setActiveRecipeId] = useState<string>(TRENDING_REEL_RECIPES[0].id);
  const [selectedTemplate, setSelectedTemplate] = useState<ReelTemplate>(
    () => REEL_TEMPLATES.find((t) => t.id === TRENDING_REEL_RECIPES[0].templateId) || REEL_TEMPLATES[0],
  );
  const [transition, setTransition] = useState<TransitionType>(
    () =>
      (REEL_TEMPLATES.find((t) => t.id === TRENDING_REEL_RECIPES[0].templateId) || REEL_TEMPLATES[0])
        .defaultTransition,
  );
  const [fitMode, setFitMode] = useState<FitMode>('cover');
  const [frameStyle, setFrameStyle] = useState<FrameStyle>(
    () =>
      (REEL_TEMPLATES.find((t) => t.id === TRENDING_REEL_RECIPES[0].templateId) || REEL_TEMPLATES[0])
        .defaultFrameStyle,
  );
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(
    () =>
      (REEL_TEMPLATES.find((t) => t.id === TRENDING_REEL_RECIPES[0].templateId) || REEL_TEMPLATES[0])
        .defaultLayout,
  );
  const [beatSync, setBeatSync] = useState<boolean>(true);
  const [beatCutSpeed, setBeatCutSpeed] = useState<BeatCutSpeed>(TRENDING_REEL_RECIPES[0].beatCutSpeed);
  const [autoBeatRecipe, setAutoBeatRecipe] = useState<boolean>(TRENDING_REEL_RECIPES[0].autoBeatRecipe);
  const [speedRamp, setSpeedRamp] = useState<SpeedRampMode>(TRENDING_REEL_RECIPES[0].speedRamp);
  const [beatPulse, setBeatPulse] = useState<boolean>(false);
  const [showProgressBar, setShowProgressBar] = useState<boolean>(true);
  const [timelineLoopMode, setTimelineLoopMode] = useState<'once' | 'song'>('song');
  const [proTab, setProTab] = useState<'transitions' | 'speedBeat' | 'colorLut' | 'effectsAi' | 'layoutBars'>('transitions');
  const [cineFx, setCineFx] = useState<CineFxStyle>(TRENDING_REEL_RECIPES[0].cineFx);
  const [videoFxCat, setVideoFxCat] = useState<VideoFxCategory>('trending');
  const [transCat, setTransCat] = useState<TransitionCategory>('basic');
  const [bodyEffect, setBodyEffect] = useState<BodyEffectStyle>(TRENDING_REEL_RECIPES[0].bodyEffect);
  const [photoEffect, setPhotoEffect] = useState<PhotoEffectStyle>(TRENDING_REEL_RECIPES[0].photoEffect);
  const [colorPreset, setColorPreset] = useState<ColorGradePreset>('none');
  const [colorAdjust, setColorAdjust] = useState<ColorAdjustments>(DEFAULT_COLOR_ADJUSTMENTS);
  const [fontFamily, setFontFamily] = useState<string>('Poppins');
  const [stickerText, setStickerText] = useState<string>('');
  const [stickerPosition, setStickerPosition] = useState<StickerPosition>('topRight');
  const [introTitle, setIntroTitle] = useState<string>('');
  const [outroTitle, setOutroTitle] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatioMode>('9:16');
  const [isLiveAnimating, setIsLiveAnimating] = useState<boolean>(false);

  const [clips, setClips] = useState<MediaClip[]>([]);
  const [editingClipId, setEditingClipId] = useState<string | null>(null);
  const [sceneCurrentTime, setSceneCurrentTime] = useState<number>(0);
  const [isScenePlaying, setIsScenePlaying] = useState<boolean>(false);

  const [musicVolume, setMusicVolume] = useState<number>(1);
  const [clipAudioVolume, setClipAudioVolume] = useState<number>(0);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string>('');
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [audioStartOffset, setAudioStartOffset] = useState<number>(0);
  const [audioEndOffset, setAudioEndOffset] = useState<number>(30);
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [isAudioPreviewPlaying, setIsAudioPreviewPlaying] = useState<boolean>(false);
  const [audioFadeIn, setAudioFadeIn] = useState<boolean>(false);
  const [audioFadeOut, setAudioFadeOut] = useState<boolean>(true);
  const [bassBoost, setBassBoost] = useState<boolean>(false);
  const [audioSummary, setAudioSummary] = useState<AudioWaveformSummary | null>(null);

  const [voiceoverBlob, setVoiceoverBlob] = useState<Blob | null>(null);
  const [voiceoverUrl, setVoiceoverUrl] = useState<string>('');
  const [isRecordingVoice, setIsRecordingVoice] = useState<boolean>(false);
  const [voiceRecordSeconds, setVoiceRecordSeconds] = useState<number>(0);
  const [duckMusic, setDuckMusic] = useState<boolean>(true);

  const [caption, setCaption] = useState<string>('');
  const [captionPosition, setCaptionPosition] = useState<CaptionPosition>('bottom');
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>(REEL_TEMPLATES[0].defaultCaptionStyle);
  const [captionMotion, setCaptionMotion] = useState<CaptionMotion>(REEL_TEMPLATES[0].defaultCaptionMotion);
  const [captionColor, setCaptionColor] = useState<string>(REEL_TEMPLATES[0].defaultCaptionColor);
  const [captionSize, setCaptionSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [handleText, setHandleText] = useState<string>('');

  const [duration, setDuration] = useState<number | 'auto' | 'clips'>(30);
  const [resolution, setResolution] = useState<'540x960' | '720x1280' | '1080x1920'>('540x960');
  const [fps, setFps] = useState<24 | 30 | 60>(24);

  const [isRendering, setIsRendering] = useState<boolean>(false);
  const [progressMsg, setProgressMsg] = useState<string>(
    'Ready. Add photos or video clips and tap Create Auto-Cut Reel.',
  );
  const [progressPct, setProgressPct] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [renderedReel, setRenderedReel] = useState<RenderedReel | null>(null);
  const [shareUnsupportedHint, setShareUnsupportedHint] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneVideoRef = useRef<HTMLVideoElement | null>(null);
  const audioPreviewRef = useRef<HTMLAudioElement | null>(null);
  const audioPreviewUrlRef = useRef<string>('');
  const voUrlRef = useRef<string>('');
  const voRecorderRef = useRef<MediaRecorder | null>(null);
  const voStreamRef = useRef<MediaStream | null>(null);
  const voChunksRef = useRef<BlobPart[]>([]);
  const voTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const clipsRef = useRef<MediaClip[]>([]);
  const renderedUrlRef = useRef<string | null>(null);

  const editingClip = useMemo(
    () => clips.find((c) => c.id === editingClipId) || null,
    [clips, editingClipId],
  );
  const editingClipIndex = useMemo(
    () => clips.findIndex((c) => c.id === editingClipId),
    [clips, editingClipId],
  );
  const joinedScenesDuration = useMemo(
    () => computeJoinedClipsDuration(clips, selectedTemplate.cutSeconds),
    [clips, selectedTemplate.cutSeconds],
  );
  const hasVideoClips = useMemo(() => clips.some((c) => c.kind === 'video'), [clips]);
  const activeRecipe = useMemo(
    () => TRENDING_REEL_RECIPES.find((r) => r.id === activeRecipeId) || TRENDING_REEL_RECIPES[0],
    [activeRecipeId],
  );

  useEffect(() => {
    clipsRef.current = clips;
  }, [clips]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = 'en';
    }
  }, []);

  useEffect(() => {
    return () => {
      clipsRef.current.forEach((c) => URL.revokeObjectURL(c.url));
      if (renderedUrlRef.current) {
        URL.revokeObjectURL(renderedUrlRef.current);
      }
      if (audioPreviewUrlRef.current) {
        URL.revokeObjectURL(audioPreviewUrlRef.current);
      }
      if (voUrlRef.current) {
        URL.revokeObjectURL(voUrlRef.current);
      }
      if (voTimerRef.current) {
        window.clearInterval(voTimerRef.current);
      }
      if (voRecorderRef.current && voRecorderRef.current.state !== 'inactive') {
        try {
          voRecorderRef.current.stop();
        } catch {
          // Ignore
        }
      }
      if (voStreamRef.current) {
        voStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  // Real PCM audio waveform trimmer canvas
  useEffect(() => {
    const cv = waveCanvasRef.current;
    if (!cv || !audioFile) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const w = cv.width;
    const h = cv.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#141821';
    ctx.fillRect(0, 0, w, h);

    const bars = audioSummary?.waveform?.length
      ? audioSummary.waveform
      : Array.from({ length: 96 }, (_, i) => 0.25 + ((Math.sin(i * 0.45) + 1) * 0.22));
    const totalDur = Math.max(1, audioDuration || audioSummary?.duration || 30);
    const startRatio = Math.max(0, Math.min(1, audioStartOffset / totalDur));
    const endRatio = Math.max(startRatio, Math.min(1, audioEndOffset / totalDur));
    const playRatio = Math.max(0, Math.min(1, audioCurrentTime / totalDur));

    const barGap = w / bars.length;
    const barW = Math.max(2, barGap * 0.62);
    bars.forEach((amp, i) => {
      const posRatio = i / bars.length;
      const inWindow = posRatio >= startRatio && posRatio <= endRatio;
      const barH = Math.max(4, amp * (h - 10));
      const x = i * barGap;
      const y = (h - barH) / 2;
      ctx.fillStyle = inWindow ? '#00E676' : 'rgba(148, 163, 184, 0.28)';
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, 2);
      ctx.fill();
    });

    if (audioSummary?.beatTimes?.length) {
      ctx.fillStyle = '#FACC15';
      for (let bi = 0; bi < audioSummary.beatTimes.length; bi++) {
        const bt = audioSummary.beatTimes[bi];
        if (bt >= audioStartOffset && bt <= audioEndOffset) {
          const bx = Math.round((bt / totalDur) * w);
          ctx.fillRect(bx, 0, 2, 7);
          ctx.fillRect(bx, h - 7, 2, 7);
        }
      }
    }

    if (audioDuration > 0) {
      const px = Math.round(playRatio * w);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(px, 0, 2, h);
    }
  }, [audioFile, audioSummary, audioDuration, audioStartOffset, audioEndOffset, audioCurrentTime]);

  // Live Preview Canvas (Static + Playable Animated Loop)
  useEffect(() => {
    if (isRendering || renderedReel) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const [w, h] = resolveCanvasDimensions(resolution, aspectRatio);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    if (!isLiveAnimating) {
      const firstClip = clips[0];
      const secondClip = clips.length > 1 ? clips[1] : clips[0];
      const previewCap = firstClip
        ? resolveSceneCaption(caption, firstClip.sceneCaption, 0)
        : caption || 'Your caption appears here';
      const baseFrameOpts = {
        filter: selectedTemplate.filter,
        colorPreset: firstClip?.colorPreset || colorPreset,
        colorAdjust,
        fontFamily,
        templateId: selectedTemplate.id,
        timeSeconds: 1.8,
        zoom: 1,
        flashAlpha: 0,
        caption: previewCap,
        captionPosition,
        captionStyle,
        captionMotion,
        captionColor,
        captionSize,
        handleText,
        fitMode,
        frameStyle,
        layoutMode,
        beatEnergy: beatPulse ? 0.42 : 0,
        beatPulse,
        showProgressBar,
        globalProgress: 0.48,
        cutProgress: 0.72,
        cutIndex: 0,
        cineFx,
        bodyEffect,
        photoEffect,
        isPhotoClip: Boolean(firstClip && firstClip.kind === 'image'),
        clipKey: firstClip?.id || 'preview',
        clipRotateDeg: firstClip?.rotateDeg,
        clipFlipH: firstClip?.flipH,
        stickerText,
        stickerPosition,
        introTitle,
        outroTitle,
        totalDurationSeconds: joinedScenesDuration || 15,
      };

      if (!firstClip) {
        drawReelFrame(ctx, w, h, null, w, h, baseFrameOpts);
        return;
      }

      const loadSecondImage = async (): Promise<HTMLImageElement | null> => {
        if (!secondClip || secondClip.kind !== 'image') return null;
        return loadImageElement(secondClip.url);
      };

      if (firstClip.kind === 'image') {
        Promise.all([loadImageElement(firstClip.url), loadSecondImage()]).then(([img, secImg]) => {
          if (cancelled) return;
          drawReelFrame(ctx, w, h, img, img?.naturalWidth || w, img?.naturalHeight || h, {
            ...baseFrameOpts,
            isPhotoClip: true,
            secondSource: secImg || img,
            secondW: secImg?.naturalWidth || img?.naturalWidth || w,
            secondH: secImg?.naturalHeight || img?.naturalHeight || h,
          });
        });
      } else {
        const tempVid = document.createElement('video');
        tempVid.muted = true;
        tempVid.playsInline = true;
        tempVid.preload = 'metadata';
        const drawVidPreview = () => {
          if (cancelled) return;
          loadSecondImage().then((secImg) => {
            if (cancelled) return;
            drawReelFrame(ctx, w, h, tempVid, tempVid.videoWidth || w, tempVid.videoHeight || h, {
              ...baseFrameOpts,
              secondSource: secImg || tempVid,
              secondW: secImg?.naturalWidth || tempVid.videoWidth || w,
              secondH: secImg?.naturalHeight || tempVid.videoHeight || h,
            });
            tempVid.src = '';
          });
        };
        tempVid.onloadeddata = () => {
          const startT = Math.max(0, firstClip.trimStart ?? 0);
          if (startT > 0.05 && tempVid.duration > startT + 0.05) {
            tempVid.onseeked = drawVidPreview;
            try {
              tempVid.currentTime = startT;
              return;
            } catch {
              // fallback directly
            }
          }
          drawVidPreview();
        };
        tempVid.src = firstClip.url;
      }

      return () => {
        cancelled = true;
      };
    }

    // Live Animated Preview Player Loop (synced with song beats + continuous non-repeating video progress)
    const loadedSources: Array<{
      clip: MediaClip;
      el: HTMLImageElement | HTMLVideoElement | null;
      w: number;
      h: number;
    }> = [];

    const startAnimation = async () => {
      const exactJoin = timelineLoopMode === 'once' || duration === 'clips';
      for (const clip of clips) {
        if (cancelled) return;
        if (clip.kind === 'image') {
          const img = await loadImageElement(clip.url);
          loadedSources.push({
            clip,
            el: img,
            w: img?.naturalWidth || w,
            h: img?.naturalHeight || h,
          });
        } else {
          const vid = document.createElement('video');
          vid.muted = true;
          vid.playsInline = true;
          vid.loop = !exactJoin;
          vid.playbackRate = Math.min(2.5, Math.max(0.5, clip.speed || 1));
          vid.src = clip.url;
          await new Promise<void>((res) => {
            vid.onloadeddata = () => res();
            vid.onerror = () => res();
            window.setTimeout(res, 1200);
          });
          if (clip.trimStart && clip.trimStart > 0) {
            try {
              vid.currentTime = clip.trimStart;
            } catch {
              // Ignore
            }
          }
          vid.play().catch(() => {});
          loadedSources.push({
            clip,
            el: vid,
            w: vid.videoWidth || w,
            h: vid.videoHeight || h,
          });
        }
      }

      if (cancelled) return;
      const sourceById = new Map(loadedSources.map((s) => [s.clip.id, s]));
      const songWindowSpan = Math.max(4, audioEndOffset - audioStartOffset || 15);
      const totalCycle = exactJoin
        ? Math.max(1.5, computeJoinedClipsDuration(clips, selectedTemplate.cutSeconds))
        : duration === 'auto'
          ? Math.min(90, Math.max(5, Math.round(songWindowSpan)))
          : typeof duration === 'number'
            ? Math.max(4, duration)
            : Math.min(90, Math.max(5, Math.round(songWindowSpan)));
      const hasBeatCuts = Boolean(beatSync && audioFile && audioSummary?.beatTimes?.length);
      const liveSegments = buildTimelineCuts({
        clips,
        durationSeconds: totalCycle,
        fallbackCutSeconds: selectedTemplate.cutSeconds,
        exactSceneJoin: exactJoin,
        beatSync,
        beatTimes: hasBeatCuts ? audioSummary!.beatTimes : [],
        audioStartOffset,
        audioEndOffset,
        beatCutSpeed,
      });

      const audEl = audioPreviewRef.current;

      if (cancelled) return;
      const startMs = performance.now();
      let lastLiveCutIdx = -1;

      const tick = () => {
        if (cancelled) return;
        let elapsed = ((performance.now() - startMs) / 1000) % totalCycle;
        if (hasBeatCuts && audEl && !audEl.paused && !audEl.ended) {
          if (audioEndOffset > audioStartOffset + 0.5 && audEl.currentTime >= audioEndOffset - 0.05) {
            try {
              audEl.currentTime = audioStartOffset;
            } catch {
              // Ignore
            }
          }
          elapsed = Math.max(0, (audEl.currentTime - audioStartOffset) % totalCycle);
        }

        let cutIdx = 0;
        for (let i = 0; i < liveSegments.length; i++) {
          if (elapsed >= liveSegments[i].cutStart) {
            cutIdx = i;
          } else {
            break;
          }
        }
        const curSeg = liveSegments[cutIdx];
        const cutSpan = curSeg ? curSeg.dur : selectedTemplate.cutSeconds;
        const localElapsed = curSeg ? Math.max(0, elapsed - curSeg.cutStart) : elapsed;

        const primary = curSeg ? sourceById.get(curSeg.clip.id) || null : null;
        const secondary = curSeg ? sourceById.get(curSeg.nextClip.id) || primary : null;

        const prevSeg = cutIdx > 0 ? liveSegments[cutIdx - 1] : null;
        const isSameLiveVideo = Boolean(
          prevSeg && curSeg && prevSeg.clip.id === curSeg.clip.id && curSeg.clip.kind === 'video',
        );

        if (cutIdx !== lastLiveCutIdx) {
          lastLiveCutIdx = cutIdx;
          if (primary && primary.el instanceof HTMLVideoElement && !isSameLiveVideo) {
            const trimStart = Math.max(0, primary.clip.trimStart ?? 0);
            const rawEnd = primary.clip.trimEnd && primary.clip.trimEnd > trimStart + 0.2 ? primary.clip.trimEnd : primary.el.duration || 30;
            const span = Math.max(0.2, rawEnd - trimStart);
            const targetSeek = curSeg.allowRepeat
              ? trimStart + ((curSeg.sourceOffsetStart ?? 0) % span)
              : trimStart + Math.min(Math.max(0, span - 0.05), curSeg.sourceOffsetStart ?? 0);
            try {
              primary.el.currentTime = targetSeek;
              primary.el.play().catch(() => {});
            } catch {
              // Ignore
            }
          }
        }

        const cutProg = Math.min(1, localElapsed / Math.max(0.3, cutSpan));
        const globalProg = Math.min(1, elapsed / totalCycle);

        let simBeat = (Math.sin(elapsed * 5.2) + 1) * 0.35;
        if (hasBeatCuts && audioSummary?.beatTimes?.length) {
          const songPos = audioStartOffset + (elapsed % songWindowSpan);
          let minDist = 9;
          for (let bi = 0; bi < audioSummary.beatTimes.length; bi++) {
            const d = Math.abs(audioSummary.beatTimes[bi] - songPos);
            if (d < minDist) minDist = d;
          }
          simBeat = Math.max(0.12, 0.75 - Math.min(0.65, minDist / 0.26));
        }

        const isVideoLive = Boolean(primary && primary.clip.kind === 'video');
        const warpedCutProg = isVideoLive ? cutProg : computeVelocityWarpProgress(cutProg, speedRamp);
        const combo = resolveSceneAutoCombo(
          autoBeatRecipe,
          selectedTemplate.id,
          cutIdx,
          transition,
          cineFx,
        );
        if (primary && primary.el instanceof HTMLVideoElement) {
          const baseSp = Math.min(2.5, Math.max(0.5, primary.clip.speed || 1));
          try {
            primary.el.playbackRate = baseSp;
          } catch {
            // Ignore playbackRate limits
          }
          const trimEnd = primary.clip.trimEnd && primary.clip.trimEnd > 0.2 ? primary.clip.trimEnd : primary.el.duration || 0;
          if (!curSeg?.allowRepeat && trimEnd > 0 && primary.el.currentTime >= trimEnd - 0.05 && !primary.el.paused) {
            primary.el.pause();
          }
        }
        const zoom = isVideoLive
          ? 1 + Math.min(0.05, globalProg * 0.05)
          : cutIdx % 2 === 0
            ? 1 + warpedCutProg * (combo.transition === 'zoomPunch' ? 0.12 : 0.08)
            : 1.08 - warpedCutProg * 0.06;
        const effectiveTr = isSameLiveVideo ? 'none' : combo.transition;
        const flashAlpha =
          !isSameLiveVideo && effectiveTr === 'flash' && cutIdx > 0 && localElapsed < 0.16
            ? (0.16 - localElapsed) * 1.4
            : 0;
        const prevItem = prevSeg && !isSameLiveVideo ? sourceById.get(prevSeg.clip.id) || null : null;
        const tp = !isSameLiveVideo && cutIdx > 0 && localElapsed < 0.32 ? localElapsed / 0.32 : 1;

        drawReelFrame(ctx, w, h, primary?.el || null, primary?.w || w, primary?.h || h, {
          filter: selectedTemplate.filter,
          colorPreset: primary?.clip.colorPreset || colorPreset,
          colorAdjust,
          fontFamily,
          templateId: selectedTemplate.id,
          timeSeconds: elapsed,
          zoom,
          flashAlpha,
          transitionType: effectiveTr,
          transitionProgress: tp,
          prevSource: prevItem?.el || null,
          prevW: prevItem?.w || w,
          prevH: prevItem?.h || h,
          caption: primary
            ? resolveSceneCaption(caption, primary.clip.sceneCaption, cutIdx)
            : caption || 'Your caption appears here',
          captionPosition,
          captionStyle,
          captionMotion,
          captionColor,
          captionSize,
          handleText,
          fitMode,
          frameStyle,
          layoutMode,
          beatEnergy: beatPulse ? simBeat : 0.25,
          beatPulse,
          showProgressBar,
          globalProgress: globalProg,
          cutProgress: warpedCutProg,
          cutIndex: cutIdx,
          secondSource: secondary?.el || primary?.el || null,
          secondW: secondary?.w || primary?.w || w,
          secondH: secondary?.h || primary?.h || h,
          cineFx: combo.cineFx,
          bodyEffect,
          photoEffect,
          isPhotoClip: Boolean(primary && primary.clip.kind === 'image'),
          clipKey: primary?.clip.id || 'anim',
          clipRotateDeg: primary?.clip.rotateDeg,
          clipFlipH: primary?.clip.flipH,
          stickerText,
          stickerPosition,
          introTitle,
          outroTitle,
          totalDurationSeconds: totalCycle,
        });
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    startAnimation();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      loadedSources.forEach((item) => {
        if (item.clip.kind === 'video' && item.el instanceof HTMLVideoElement) {
          item.el.pause();
          item.el.src = '';
        }
      });
    };
  }, [
    clips,
    selectedTemplate,
    transition,
    autoBeatRecipe,
    speedRamp,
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
    beatSync,
    beatCutSpeed,
    beatPulse,
    duration,
    timelineLoopMode,
    colorPreset,
    colorAdjust,
    fontFamily,
    audioFile,
    audioSummary,
    audioPreviewUrl,
    audioStartOffset,
    audioEndOffset,
    showProgressBar,
    cineFx,
    bodyEffect,
    photoEffect,
    stickerText,
    stickerPosition,
    introTitle,
    outroTitle,
    aspectRatio,
    resolution,
    isLiveAnimating,
    isRendering,
    renderedReel,
  ]);

  const invalidateRendered = () => {
    if (renderedReel) {
      URL.revokeObjectURL(renderedReel.url);
      renderedUrlRef.current = null;
      setRenderedReel(null);
      setShareUnsupportedHint(false);
    }
  };

  const probeVideoClipMetadata = (clipId: string, url: string) => {
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.playsInline = true;
    const cleanup = () => {
      v.onloadedmetadata = null;
      v.onerror = null;
      v.src = '';
    };
    v.onloadedmetadata = () => {
      const d = Number.isFinite(v.duration) && v.duration > 0 ? Math.round(v.duration * 10) / 10 : 0;
      if (d > 0) {
        setClips((prev) =>
          prev.map((c) => {
            if (c.id !== clipId) return c;
            const prevEnd = c.trimEnd && c.trimEnd > (c.trimStart ?? 0) + 0.3 ? Math.min(d, c.trimEnd) : d;
            return {
              ...c,
              durationSec: d,
              trimStart: c.trimStart ?? 0,
              trimEnd: prevEnd,
            };
          }),
        );
      }
      cleanup();
    };
    v.onerror = cleanup;
    v.src = url;
  };

  const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const wasEmpty = clips.length === 0;
    const added: MediaClip[] = Array.from(fileList).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      url: URL.createObjectURL(file),
      kind: file.type.startsWith('video') ? 'video' : 'image',
      name: file.name,
    }));

    setClips((prev) => [...prev, ...added]);
    added.forEach((clip) => {
      if (clip.kind === 'video') {
        probeVideoClipMetadata(clip.id, clip.url);
      }
    });

    const firstVideo = added.find((c) => c.kind === 'video');
    if (firstVideo) {
      // Auto-select Play Once (No Repeat) when video clips are added so 4s clips never loop endlessly
      setTimelineLoopMode('once');
      setDuration('clips');
      if (!editingClipId && studioMode === 'pro') {
        setEditingClipId(firstVideo.id);
        setSceneCurrentTime(0);
        setIsScenePlaying(false);
      }
    }

    if (wasEmpty && studioMode === 'trending' && !audioFile) {
      applyTrendingRecipe(activeRecipe, Boolean(firstVideo));
    }

    invalidateRendered();
    setErrorMsg(null);
    setProgressMsg(
      firstVideo
        ? `${added.length} clip${added.length > 1 ? 's' : ''} added — Play Once mode enabled for clean continuous playback.`
        : `${added.length} photo${added.length > 1 ? 's' : ''} added. Tap Create Auto-Cut Reel to export.`,
    );
    e.target.value = '';
  };

  const openClipEditor = (clip: MediaClip) => {
    stopAudioPreview();
    setIsLiveAnimating(false);
    if (sceneVideoRef.current) {
      sceneVideoRef.current.pause();
    }
    setIsScenePlaying(false);
    setEditingClipId(clip.id);
    setSceneCurrentTime(clip.trimStart ?? 0);
  };

  const handleClipTrimChange = (clipId: string, which: 'start' | 'end', value: number) => {
    setClips((prev) =>
      prev.map((c) => {
        if (c.id !== clipId) return c;
        const maxD = Math.max(1, c.durationSec || 30);
        let nextStart = which === 'start' ? value : (c.trimStart ?? 0);
        let nextEnd = which === 'end' ? value : (c.trimEnd ?? maxD);
        if (which === 'start' && nextStart >= nextEnd - 0.5) {
          nextEnd = Math.min(maxD, Math.round((nextStart + 0.5) * 10) / 10);
          if (nextEnd - nextStart < 0.5) {
            nextStart = Math.max(0, Math.round((nextEnd - 0.5) * 10) / 10);
          }
        }
        if (which === 'end' && nextEnd <= nextStart + 0.5) {
          nextStart = Math.max(0, Math.round((nextEnd - 0.5) * 10) / 10);
          if (nextEnd - nextStart < 0.5) {
            nextEnd = Math.min(maxD, Math.round((nextStart + 0.5) * 10) / 10);
          }
        }
        return {
          ...c,
          trimStart: Math.max(0, Math.round(nextStart * 10) / 10),
          trimEnd: Math.min(maxD, Math.round(nextEnd * 10) / 10),
        };
      }),
    );
    if (sceneVideoRef.current && editingClip?.id === clipId) {
      const seekT = which === 'start' ? value : Math.max(0, value - 0.5);
      try {
        sceneVideoRef.current.currentTime = seekT;
        setSceneCurrentTime(seekT);
      } catch {
        // Ignore seek errors
      }
    }
    setDuration('clips');
    invalidateRendered();
  };

  const handleImageClipDurationChange = (clipId: string, seconds: number) => {
    const safeSec = Math.max(1, Math.min(15, Math.round(seconds * 10) / 10));
    setClips((prev) =>
      prev.map((c) => (c.id === clipId ? { ...c, trimStart: 0, trimEnd: safeSec } : c)),
    );
    setDuration('clips');
    invalidateRendered();
  };

  const handleResetClipTrim = (clipId: string) => {
    setClips((prev) =>
      prev.map((c) =>
        c.id === clipId
          ? {
              ...c,
              trimStart: 0,
              trimEnd: c.kind === 'video' ? c.durationSec : undefined,
            }
          : c,
      ),
    );
    if (sceneVideoRef.current) {
      try {
        sceneVideoRef.current.currentTime = 0;
        setSceneCurrentTime(0);
      } catch {
        // Ignore
      }
    }
    invalidateRendered();
  };

  const handleClipSpeedChange = (clipId: string, speed: number) => {
    setClips((prev) =>
      prev.map((c) => (c.id === clipId ? { ...c, speed } : c)),
    );
    if (sceneVideoRef.current && editingClip?.id === clipId) {
      sceneVideoRef.current.playbackRate = speed;
    }
    invalidateRendered();
  };

  const handleClipSceneCaptionChange = (clipId: string, text: string) => {
    setClips((prev) =>
      prev.map((c) => (c.id === clipId ? { ...c, sceneCaption: text } : c)),
    );
    invalidateRendered();
  };

  const handleClipRotate = (clipId: string) => {
    setClips((prev) =>
      prev.map((c) =>
        c.id === clipId ? { ...c, rotateDeg: (((c.rotateDeg ?? 0) + 90) % 360) as 0 | 90 | 180 | 270 } : c,
      ),
    );
    invalidateRendered();
  };

  const handleClipFlip = (clipId: string) => {
    setClips((prev) => prev.map((c) => (c.id === clipId ? { ...c, flipH: !c.flipH } : c)));
    invalidateRendered();
  };

  const handleClipToggleMute = (clipId: string) => {
    setClips((prev) => prev.map((c) => (c.id === clipId ? { ...c, muteAudio: !c.muteAudio } : c)));
    invalidateRendered();
  };

  const handleClipColorPreset = (clipId: string, lut: ColorGradePreset) => {
    setClips((prev) => prev.map((c) => (c.id === clipId ? { ...c, colorPreset: lut } : c)));
    invalidateRendered();
  };

  const handleDuplicateClip = (clipId: string) => {
    const idx = clips.findIndex((c) => c.id === clipId);
    if (idx < 0) return;
    const src = clips[idx];
    const cloned: MediaClip = {
      ...src,
      id: `${Date.now()}-dup-${Math.random().toString(36).slice(2, 6)}`,
      url: URL.createObjectURL(src.file),
      name: `${src.name} (Copy)`,
    };
    setClips((prev) => {
      const next = [...prev];
      next.splice(idx + 1, 0, cloned);
      return next;
    });
    setEditingClipId(cloned.id);
    invalidateRendered();
  };

  const handleSplitClipAtCurrent = (clipId: string) => {
    const targetIdx = clips.findIndex((c) => c.id === clipId);
    if (targetIdx < 0) return;
    const target = clips[targetIdx];
    if (target.kind !== 'video') return;

    const maxD = Math.max(1, target.durationSec || sceneVideoRef.current?.duration || 10);
    const startT = Math.max(0, target.trimStart ?? 0);
    const endT =
      target.trimEnd && target.trimEnd > startT + 0.5 ? Math.min(maxD, target.trimEnd) : maxD;
    if (endT - startT < 1.0) {
      setErrorMsg('Selected clip duration must be at least 1 second to split.');
      return;
    }

    const rawPlayhead = sceneVideoRef.current ? sceneVideoRef.current.currentTime : sceneCurrentTime;
    const isInside = rawPlayhead >= startT + 0.5 && rawPlayhead <= endT - 0.5;
    const splitT = Math.round((isInside ? rawPlayhead : (startT + endT) / 2) * 10) / 10;

    if (sceneVideoRef.current) sceneVideoRef.current.pause();
    setIsScenePlaying(false);

    const baseId = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const part1: MediaClip = {
      id: `${baseId}-a`,
      file: target.file,
      url: URL.createObjectURL(target.file),
      kind: 'video',
      name: `${target.name} (Part 1)`,
      durationSec: maxD,
      trimStart: startT,
      trimEnd: splitT,
      speed: target.speed,
      sceneCaption: target.sceneCaption,
    };
    const part2: MediaClip = {
      id: `${baseId}-b`,
      file: target.file,
      url: URL.createObjectURL(target.file),
      kind: 'video',
      name: `${target.name} (Part 2)`,
      durationSec: maxD,
      trimStart: splitT,
      trimEnd: endT,
      speed: target.speed,
    };

    URL.revokeObjectURL(target.url);
    setClips((prev) => {
      const next = [...prev];
      const idx = next.findIndex((c) => c.id === clipId);
      if (idx < 0) return prev;
      next.splice(idx, 1, part1, part2);
      return next;
    });
    setEditingClipId(part2.id);
    setSceneCurrentTime(splitT);
    setDuration('clips');
    invalidateRendered();
    setErrorMsg(null);
    setProgressMsg(
      `Clip split into 2 parts at ${fmtSceneTime(splitT)}. Remove or reorder scenes below.`,
    );
  };

  const handleExtractAnotherScene = (clipId: string) => {
    const targetIdx = clips.findIndex((c) => c.id === clipId);
    if (targetIdx < 0) return;
    const target = clips[targetIdx];
    const maxD = Math.max(1, target.durationSec || sceneVideoRef.current?.duration || 10);
    const curEnd = target.trimEnd ?? maxD;
    const hasTailRoom = target.kind === 'video' && maxD - curEnd >= 1.5;
    const nextStart = hasTailRoom ? Math.round(curEnd * 10) / 10 : 0;
    const nextEnd =
      target.kind === 'video'
        ? hasTailRoom
          ? Math.min(maxD, Math.round((nextStart + Math.min(8, maxD - nextStart)) * 10) / 10)
          : maxD
        : getClipSceneSpan(target, selectedTemplate.cutSeconds);

    const cloned: MediaClip = {
      id: `${Date.now()}-scene-${Math.random().toString(36).slice(2, 6)}`,
      file: target.file,
      url: URL.createObjectURL(target.file),
      kind: target.kind,
      name: `${target.name} (Scene)`,
      durationSec: target.kind === 'video' ? maxD : undefined,
      trimStart: nextStart,
      trimEnd: nextEnd,
      speed: target.speed,
    };

    if (sceneVideoRef.current) sceneVideoRef.current.pause();
    setIsScenePlaying(false);
    setClips((prev) => {
      const next = [...prev];
      const idx = next.findIndex((c) => c.id === clipId);
      next.splice(idx >= 0 ? idx + 1 : next.length, 0, cloned);
      return next;
    });
    setEditingClipId(cloned.id);
    setSceneCurrentTime(nextStart);
    setDuration('clips');
    invalidateRendered();
    setProgressMsg('Added a new scene slot from this clip — adjust Start/End sliders below.');
  };

  const handleToggleScenePlay = () => {
    const vid = sceneVideoRef.current;
    if (!vid || !editingClip || editingClip.kind !== 'video') return;
    stopAudioPreview();
    setIsLiveAnimating(false);
    if (isScenePlaying) {
      vid.pause();
      setIsScenePlaying(false);
      return;
    }
    const startT = editingClip.trimStart ?? 0;
    const endT = editingClip.trimEnd ?? editingClip.durationSec ?? vid.duration ?? 10;
    if (vid.currentTime < startT || vid.currentTime >= endT - 0.1) {
      try {
        vid.currentTime = startT;
      } catch {
        // Ignore
      }
    }
    vid
      .play()
      .then(() => setIsScenePlaying(true))
      .catch(() => setIsScenePlaying(false));
  };

  const removeClip = (id: string) => {
    if (id === editingClipId) {
      setIsScenePlaying(false);
      setEditingClipId(null);
    }
    setClips((prev) => {
      const target = prev.find((c) => c.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((c) => c.id !== id);
    });
    invalidateRendered();
  };

  const moveClip = (index: number, dir: -1 | 1) => {
    setClips((prev) => {
      const nextIndex = index + dir;
      if (nextIndex < 0 || nextIndex >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, item);
      return copy;
    });
    invalidateRendered();
  };

  const clearAllClips = () => {
    clips.forEach((c) => URL.revokeObjectURL(c.url));
    setClips([]);
    setEditingClipId(null);
    setIsScenePlaying(false);
    invalidateRendered();
  };

  const stopAudioPreview = () => {
    if (audioPreviewRef.current) {
      audioPreviewRef.current.pause();
    }
    setIsAudioPreviewPlaying(false);
  };

  const clearSelectedAudio = () => {
    stopAudioPreview();
    if (audioPreviewUrlRef.current) {
      URL.revokeObjectURL(audioPreviewUrlRef.current);
      audioPreviewUrlRef.current = '';
    }
    setAudioFile(null);
    setAudioPreviewUrl('');
    setAudioDuration(0);
    setAudioStartOffset(0);
    setAudioEndOffset(30);
    setAudioCurrentTime(0);
    setAudioSummary(null);
    if (duration === 'auto') {
      setDuration(30);
    }
  };

  const applyTrendingRecipe = (recipe: TrendingRecipe, keepExactClips = false) => {
    const tpl = REEL_TEMPLATES.find((t) => t.id === recipe.templateId) || REEL_TEMPLATES[0];
    setActiveRecipeId(recipe.id);
    setSelectedTemplate(tpl);
    setTransition(tpl.defaultTransition);
    setFrameStyle(tpl.defaultFrameStyle);
    setLayoutMode(tpl.defaultLayout);
    setCaptionStyle(tpl.defaultCaptionStyle);
    setCaptionMotion(tpl.defaultCaptionMotion);
    setCaptionColor(tpl.defaultCaptionColor);
    setBeatCutSpeed(recipe.beatCutSpeed);
    setBeatSync(true);
    setAutoBeatRecipe(recipe.autoBeatRecipe);
    setSpeedRamp(recipe.speedRamp);
    setPhotoEffect(recipe.photoEffect);
    setBodyEffect(recipe.bodyEffect);
    setCineFx(recipe.cineFx);

    const hasVideos = keepExactClips || clips.some((c) => c.kind === 'video');
    if (hasVideos) {
      setTimelineLoopMode('once');
      setDuration('clips');
    } else {
      setDuration(recipe.durationSeconds);
    }

    const defaultHookForRecipe = recipe.defaultHookCaptionEn;
    const isDefaultHook =
      !caption.trim() ||
      TRENDING_REEL_RECIPES.some(
        (r) => r.defaultHookCaption === caption.trim() || r.defaultHookCaptionEn === caption.trim(),
      );
    if (isDefaultHook) {
      setCaption(defaultHookForRecipe);
    }

    invalidateRendered();
    setProgressMsg(
      audioFile
        ? `"${recipe.title}" preset applied to your custom audio.`
        : `"${recipe.title}" preset applied — add photos or videos and optional custom audio.`,
    );
  };

  const handleDurationChange = (val: number | 'auto' | 'clips') => {
    invalidateRendered();
    if (val === 'clips') {
      setTimelineLoopMode('once');
      setDuration('clips');
      setProgressMsg(
        clips.length
          ? `All clips play once in order (${joinedScenesDuration}s total).`
          : 'Play Once mode set — all added clips will play sequentially.',
      );
      return;
    }
    if (val === 'auto') {
      setTimelineLoopMode('song');
      setDuration('auto');
      setProgressMsg('Reel length synced automatically to your trimmed audio duration.');
      return;
    }
    setTimelineLoopMode('song');
    setDuration(val);
    setProgressMsg(`Reel length set to ${val} seconds.`);
  };

  const handleAudioSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    e.target.value = '';
    if (!file) {
      clearSelectedAudio();
      return;
    }
    stopAudioPreview();
    if (audioPreviewUrlRef.current) {
      URL.revokeObjectURL(audioPreviewUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    audioPreviewUrlRef.current = url;
    setAudioFile(file);
    setAudioPreviewUrl(url);
    setAudioDuration(30);
    setAudioStartOffset(0);
    setAudioEndOffset(30);
    setAudioCurrentTime(0);
    setAudioSummary(null);
    setErrorMsg(null);
    setProgressMsg('Analyzing audio — scanning beat waveform and BPM...');
    analyzeAudioFileWaveform(file)
      .then((summary) => {
        if (summary) setAudioSummary(summary);
      })
      .catch(() => {});
  };

  const handleAudioRangeChange = (which: 'start' | 'end', value: number) => {
    const maxD = Math.max(2, audioDuration || 30);
    let nextStart = which === 'start' ? value : audioStartOffset;
    let nextEnd = which === 'end' ? value : audioEndOffset;
    if (which === 'start' && nextStart >= nextEnd - 1) {
      nextEnd = Math.min(Math.ceil(maxD), nextStart + 1);
    }
    if (which === 'end' && nextEnd <= nextStart + 1) {
      nextStart = Math.max(0, nextEnd - 1);
    }
    setAudioStartOffset(nextStart);
    setAudioEndOffset(Math.min(maxD, nextEnd));
    if (which === 'start' && audioPreviewRef.current) {
      try {
        audioPreviewRef.current.currentTime = nextStart;
      } catch {
        // Ignore seek errors
      }
    }
  };

  const handleResetFullSong = () => {
    const maxD = Math.max(2, audioDuration || 30);
    setAudioStartOffset(0);
    setAudioEndOffset(maxD);
    if (audioPreviewRef.current) {
      try {
        audioPreviewRef.current.currentTime = 0;
      } catch {
        // Ignore
      }
      if (isAudioPreviewPlaying) {
        audioPreviewRef.current.play().catch(() => {});
      }
    }
  };

  const handleToggleAudioPreview = () => {
    const aud = audioPreviewRef.current;
    if (!aud || !audioPreviewUrl) return;
    if (isAudioPreviewPlaying) {
      stopAudioPreview();
      return;
    }
    try {
      aud.currentTime = audioStartOffset;
    } catch {
      // Ignore
    }
    aud
      .play()
      .then(() => setIsAudioPreviewPlaying(true))
      .catch(() => {
        setProgressMsg('Tap the Play button on the audio player above to preview.');
      });
  };

  const clearVoiceover = () => {
    if (voTimerRef.current) {
      window.clearInterval(voTimerRef.current);
      voTimerRef.current = null;
    }
    if (voRecorderRef.current && voRecorderRef.current.state !== 'inactive') {
      try {
        voRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    if (voStreamRef.current) {
      voStreamRef.current.getTracks().forEach((t) => t.stop());
      voStreamRef.current = null;
    }
    if (voUrlRef.current) {
      URL.revokeObjectURL(voUrlRef.current);
      voUrlRef.current = '';
    }
    setIsRecordingVoice(false);
    setVoiceRecordSeconds(0);
    setVoiceoverBlob(null);
    setVoiceoverUrl('');
    invalidateRendered();
  };

  const handleToggleVoiceRecord = async () => {
    if (isRecordingVoice) {
      if (voTimerRef.current) {
        window.clearInterval(voTimerRef.current);
        voTimerRef.current = null;
      }
      if (voRecorderRef.current && voRecorderRef.current.state !== 'inactive') {
        try {
          voRecorderRef.current.stop();
        } catch {
          // Ignore
        }
      }
      setIsRecordingVoice(false);
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setErrorMsg('Microphone recording is not supported on this browser or device.');
      return;
    }

    try {
      setErrorMsg(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      voStreamRef.current = stream;
      voChunksRef.current = [];
      const rec = new MediaRecorder(stream);
      voRecorderRef.current = rec;

      rec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          voChunksRef.current.push(ev.data);
        }
      };

      rec.onstop = () => {
        if (voStreamRef.current) {
          voStreamRef.current.getTracks().forEach((t) => t.stop());
          voStreamRef.current = null;
        }
        const blobVo = new Blob(voChunksRef.current, { type: rec.mimeType || 'audio/webm' });
        if (blobVo.size > 0) {
          if (voUrlRef.current) URL.revokeObjectURL(voUrlRef.current);
          const urlVo = URL.createObjectURL(blobVo);
          voUrlRef.current = urlVo;
          setVoiceoverBlob(blobVo);
          setVoiceoverUrl(urlVo);
          invalidateRendered();
          setProgressMsg('Voiceover recorded. It will be auto-mixed into your reel.');
        }
      };

      rec.start(200);
      setIsRecordingVoice(true);
      setVoiceRecordSeconds(0);
      if (voTimerRef.current) window.clearInterval(voTimerRef.current);
      voTimerRef.current = window.setInterval(() => {
        setVoiceRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setErrorMsg('Microphone permission denied — please allow microphone access in Settings.');
      setIsRecordingVoice(false);
    }
  };

  const handleReset = () => {
    if (isRendering) {
      abortRef.current?.abort();
    }
    setIsLiveAnimating(false);
    clips.forEach((c) => URL.revokeObjectURL(c.url));
    invalidateRendered();
    clearSelectedAudio();
    clearVoiceover();
    setClips([]);
    setTimelineLoopMode('song');
    setProTab('transitions');
    setDuration(30);
    setCaption('');
    setIntroTitle('');
    setOutroTitle('');
    setColorPreset('none');
    setColorAdjust(DEFAULT_COLOR_ADJUSTMENTS);
    setFontFamily('Poppins');
    setAudioFadeIn(false);
    setBassBoost(false);
    setStickerText('');
    setCineFx(TRENDING_REEL_RECIPES[0].cineFx);
    setBodyEffect(TRENDING_REEL_RECIPES[0].bodyEffect);
    setPhotoEffect(TRENDING_REEL_RECIPES[0].photoEffect);
    setBeatCutSpeed(TRENDING_REEL_RECIPES[0].beatCutSpeed);
    setAutoBeatRecipe(TRENDING_REEL_RECIPES[0].autoBeatRecipe);
    setBeatPulse(false);
    setSpeedRamp('velocity');
    setMusicVolume(1);
    setClipAudioVolume(0);
    setActiveRecipeId(TRENDING_REEL_RECIPES[0].id);
    setHandleText('');
    setErrorMsg(null);
    setProgressPct(0);
    setProgressMsg('Ready. Add photos or video clips and tap Create Auto-Cut Reel.');
  };

  const handleApplyCleanOriginalMode = () => {
    setCineFx('none');
    setBodyEffect('none');
    setPhotoEffect('none');
    setAutoBeatRecipe(false);
    setBeatPulse(false);
    setBeatCutSpeed('chill');
    setTransition('crossfade');
    setFrameStyle('none');
    setColorPreset('none');
    setColorAdjust(DEFAULT_COLOR_ADJUSTMENTS);
    setSpeedRamp('none');
    invalidateRendered();
    setProgressMsg('Clean Original mode enabled — crisp playback with zero flicker or strobe.');
  };

  const handleCreateReel = async () => {
    if (clips.length === 0) {
      setErrorMsg('Please add at least 1 photo or video clip first.');
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsLiveAnimating(false);
    stopAudioPreview();
    invalidateRendered();
    setErrorMsg(null);
    setIsRendering(true);
    setProgressPct(2);
    setProgressMsg('Starting reel export...');

    const controller = new AbortController();
    abortRef.current = controller;

    const exactSceneJoin = timelineLoopMode === 'once' || duration === 'clips';
    const targetSeconds = exactSceneJoin
      ? computeJoinedClipsDuration(clips, selectedTemplate.cutSeconds)
      : duration === 'auto'
        ? audioFile
          ? Math.min(90, Math.max(5, Math.round(audioEndOffset - audioStartOffset)))
          : 30
        : duration;

    try {
      const result = await renderAutoReel({
        canvas,
        clips,
        audioFile,
        audioStartOffset,
        audioEndOffset,
        audioFadeOut,
        audioFadeIn,
        bassBoost,
        musicVolume,
        clipAudioVolume,
        voiceoverBlob,
        duckMusic,
        beatSync,
        beatCutSpeed,
        autoBeatRecipe,
        speedRamp,
        beatPulse,
        exactSceneJoin,
        layoutMode,
        captionMotion,
        showProgressBar,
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
        aspectRatio,
        template: selectedTemplate,
        transition,
        fitMode,
        frameStyle,
        caption,
        captionPosition,
        captionStyle,
        captionColor,
        captionSize,
        handleText,
        durationSeconds: targetSeconds,
        resolution,
        fps,
        signal: controller.signal,
        onProgress: (msg, pct) => {
          setProgressMsg(msg);
          setProgressPct(pct);
        },
      });
      renderedUrlRef.current = result.url;
      setRenderedReel(result);
      setProgressPct(100);
      setProgressMsg('Your reel is ready! Share directly or save the MP4 file below.');
    } catch (err) {
      const msg = (err as Error)?.message || 'Failed to render reel.';
      setErrorMsg(msg);
      setProgressMsg(msg);
    } finally {
      setIsRendering(false);
      abortRef.current = null;
    }
  };

  const handleCancelRender = () => {
    abortRef.current?.abort();
  };

  const handleVideoSocialShare = async (platformLabel: string, targetPackage = '') => {
    if (!renderedReel) return;
    setErrorMsg(null);
    const status = await shareVideoToSocialApp(renderedReel, targetPackage);
    if (status === 'video-shared' || status === 'android-bridge') {
      setShareUnsupportedHint(false);
      setProgressMsg(`Opening ${renderedReel.ext.toUpperCase()} video file in ${platformLabel}.`);
    } else if (status === 'cancelled') {
      setProgressMsg('Share cancelled — you can share or save the video anytime.');
    } else {
      setShareUnsupportedHint(true);
      await saveReelToGallery(renderedReel).catch(() => {});
      setProgressMsg(
        isRunningInIframe()
          ? 'Direct share is restricted in preview — video saved! Open in Chrome or New Tab to share directly.'
          : 'Direct share unavailable here — your MP4 is saved to your device for uploading.',
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-slate-100 flex flex-col">
      <AdSenseHeadInit />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B0D10]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Auto Reel Maker 24
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#templates" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Templates
            </a>
            <a href="#media" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Media
            </a>
            <a href="#effects" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Effects
            </a>
            <a href="#guide" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Guide &amp; FAQ
            </a>
            <a href="/guides/" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Tutorials
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[40px] px-3.5 py-2 text-xs font-semibold text-slate-200 bg-[#14171D] border border-white/10 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 pb-24 lg:pb-10">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Auto Reel Maker 24
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Turn photos and video clips into beat-synced vertical MP4 reels with custom audio, cinema LUTs, and kinetic captions — processed 100% on your device.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Studio Controls */}
          <div className="lg:col-span-7 space-y-5">
            {/* Mode Switcher: 1-Tap Trending Mode vs Pro Edit Studio */}
            <div className="bg-[#14171D] border border-white/10 rounded-2xl p-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setStudioMode('trending')}
                className={`min-h-[46px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  studioMode === 'trending'
                    ? 'bg-[#00E676] text-[#05140B]'
                    : 'bg-[#1B1F27] text-slate-300 hover:text-white'
                }`}
              >
                <Zap className="w-4 h-4 shrink-0" />
                <span>1-Tap Trending Reels</span>
              </button>
              <button
                type="button"
                onClick={() => setStudioMode('pro')}
                className={`min-h-[46px] px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  studioMode === 'pro'
                    ? 'bg-[#00E676] text-[#05140B]'
                    : 'bg-[#1B1F27] text-slate-300 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>Pro Edit Studio</span>
              </button>
            </div>

            {studioMode === 'trending' ? (
              <section
                id="templates"
                className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h2 className="text-sm font-semibold text-slate-100">
                      1. Choose a Trending Style (1-Tap Auto Edit)
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Pick a preset below and add your photos or clips — beat-cuts, velocity ramps, and color grading sync automatically.
                    </p>
                  </div>
                  <span className="text-xs text-[#00E676] font-mono tabular-nums">
                    {activeRecipe.durationSeconds}s · Auto Beat-Mix
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRENDING_REEL_RECIPES.map((recipe) => {
                    const active = recipe.id === activeRecipeId;
                    return (
                      <button
                        key={recipe.id}
                        type="button"
                        onClick={() => applyTrendingRecipe(recipe)}
                        className={`min-h-[82px] p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                          active
                            ? 'bg-[#1D242E] border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div
                            className="h-2.5 flex-1 rounded-sm"
                            style={{ background: recipe.swatch }}
                          />
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            {recipe.recommendedClips} · {recipe.durationSeconds}s
                          </span>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-white truncate">
                              {recipe.title}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {recipe.subtitle}
                            </div>
                          </div>
                          {active && <Check className="w-4 h-4 text-[#00E676] shrink-0 mt-0.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <section
                id="templates"
                className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-center justify-between mb-3 gap-2">
                  <h2 className="text-sm font-semibold text-slate-200">
                    1. Choose Pro Theme (10 Themes)
                  </h2>
                  <span className="text-xs text-[#00E676] font-mono tabular-nums truncate">
                    {selectedTemplate.signatureTag} · {selectedTemplate.cutSeconds}s
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {REEL_TEMPLATES.map((tpl) => {
                    const active = tpl.id === selectedTemplate.id;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          setSelectedTemplate(tpl);
                          setTransition(tpl.defaultTransition);
                          setFrameStyle(tpl.defaultFrameStyle);
                          setLayoutMode(tpl.defaultLayout);
                          setCaptionStyle(tpl.defaultCaptionStyle);
                          setCaptionMotion(tpl.defaultCaptionMotion);
                          setCaptionColor(tpl.defaultCaptionColor);
                          invalidateRendered();
                          setProgressMsg(`${tpl.label} theme applied — ${tpl.signatureTag}`);
                        }}
                        className={`min-h-[68px] p-2.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 overflow-hidden ${
                          active
                            ? 'bg-[#1D242E] border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div
                          className="h-2.5 w-full rounded-sm"
                          style={{ background: tpl.swatchGradient }}
                        />
                        <div>
                          <div className="text-xs font-semibold truncate">{tpl.label}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 truncate">{tpl.signatureTag}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Step 2 & 3: Media Clip Manager & Audio Trim */}
            <section
              id="media"
              className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <ImagePlus className="w-4 h-4 text-[#00E676]" />
                    <span>2. Add Photos or Videos</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {clips.length > 0 && (
                      <button
                        type="button"
                        onClick={clearAllClips}
                        className="text-xs font-semibold text-red-400 hover:text-red-300 cursor-pointer"
                      >
                        Clear All
                      </button>
                    )}
                    <span className="text-xs text-slate-400 font-mono tabular-nums">
                      {clips.length} selected
                    </span>
                  </div>
                </div>

                <label className="flex items-center justify-center gap-2 min-h-[48px] w-full px-4 py-3 rounded-xl bg-[#1B1F27] border border-dashed border-white/20 hover:border-[#00E676]/60 text-sm font-medium text-slate-200 cursor-pointer transition-colors">
                  <Video className="w-4 h-4 text-[#00E676]" />
                  <span>Pick Photos / Videos from Device</span>
                  <input
                    type="file"
                    accept="video/*,image/*"
                    multiple
                    onChange={handleMediaSelect}
                    className="sr-only"
                  />
                </label>

                {clips.length > 0 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {clips.map((clip, idx) => {
                      const isEditing = clip.id === editingClipId;
                      const spanSec = getClipSceneSpan(clip, selectedTemplate.cutSeconds);
                      const hasTrim =
                        (clip.trimStart ?? 0) > 0.1 ||
                        (clip.kind === 'video' &&
                          clip.durationSec &&
                          clip.trimEnd &&
                          clip.trimEnd < clip.durationSec - 0.1) ||
                        (clip.kind === 'image' && Boolean(clip.trimEnd));

                      return (
                        <div
                          key={clip.id}
                          className={`relative w-28 h-36 shrink-0 rounded-xl overflow-hidden bg-black border transition-colors flex flex-col ${
                            isEditing ? 'border-[#00E676]' : 'border-white/15'
                          }`}
                        >
                          <div
                            onClick={() => openClipEditor(clip)}
                            className="relative flex-1 overflow-hidden cursor-pointer"
                          >
                            {clip.kind === 'image' ? (
                              <img
                                src={clip.url}
                                alt={clip.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <video
                                src={clip.url}
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                            )}
                            <span className="absolute top-1 left-1 text-[10px] font-mono font-semibold bg-black/80 text-white px-1.5 py-0.5 rounded">
                              {idx + 1}
                            </span>
                            <span
                              className={`absolute bottom-1 left-1 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-black/80 ${
                                hasTrim ? 'text-[#00E676]' : 'text-slate-200'
                              }`}
                            >
                              {clip.kind === 'video' && !clip.durationSec
                                ? 'VID'
                                : `${Math.round(spanSec * 10) / 10}s`}
                              {clip.speed && clip.speed !== 1 ? ` · ${clip.speed}x` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={(ev) => {
                                ev.stopPropagation();
                                removeClip(clip.id);
                              }}
                              aria-label={`Remove ${clip.name}`}
                              className="absolute top-1 right-1 w-7 h-7 rounded-md bg-black/80 text-white flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="h-8 bg-[#1B1F27] border-t border-white/10 grid grid-cols-3">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveClip(idx, -1)}
                              aria-label="Move clip left"
                              className="flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openClipEditor(clip)}
                              aria-label={`Trim or split ${clip.name}`}
                              className={`flex items-center justify-center border-x border-white/10 transition-colors cursor-pointer ${
                                isEditing
                                  ? 'bg-[#00E676] text-[#05140B]'
                                  : hasTrim
                                    ? 'text-[#00E676] hover:bg-white/10'
                                    : 'text-slate-200 hover:bg-white/10'
                              }`}
                            >
                              <Scissors className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === clips.length - 1}
                              onClick={() => moveClip(idx, 1)}
                              aria-label="Move clip right"
                              className="flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {editingClip && (
                  <div className="mt-3 p-3.5 rounded-xl bg-[#1B2029] border border-[#00E676]/40 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                          <Scissors className="w-3.5 h-3.5 text-[#00E676] shrink-0" />
                          <span className="truncate">
                            Clip #{editingClipIndex + 1} Trim / Split ({editingClip.name})
                          </span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">
                          {editingClip.kind === 'video'
                            ? `${fmtSceneTime(editingClip.trimStart ?? 0)} – ${fmtSceneTime(
                                editingClip.trimEnd ?? editingClip.durationSec ?? 0,
                              )} · Scene: ${Math.round(
                                getClipSceneSpan(editingClip, selectedTemplate.cutSeconds) * 10,
                              ) / 10}s`
                            : `Photo Duration: ${Math.round(
                                getClipSceneSpan(editingClip, selectedTemplate.cutSeconds) * 10,
                              ) / 10}s`}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (sceneVideoRef.current) sceneVideoRef.current.pause();
                          setIsScenePlaying(false);
                          setEditingClipId(null);
                        }}
                        aria-label="Close scene trimmer"
                        className="min-h-[36px] min-w-[36px] rounded-lg bg-[#232934] border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {editingClip.kind === 'video' ? (
                      <>
                        <video
                          ref={sceneVideoRef}
                          src={editingClip.url}
                          controls
                          playsInline
                          preload="metadata"
                          onLoadedMetadata={(e) => {
                            const d = e.currentTarget.duration;
                            if (d && Number.isFinite(d)) {
                              const safeD = Math.round(d * 10) / 10;
                              if (!editingClip.durationSec) {
                                setClips((prev) =>
                                  prev.map((c) =>
                                    c.id === editingClip.id
                                      ? {
                                          ...c,
                                          durationSec: safeD,
                                          trimStart: c.trimStart ?? 0,
                                          trimEnd: c.trimEnd ?? safeD,
                                        }
                                      : c,
                                  ),
                                );
                              }
                              e.currentTarget.playbackRate = editingClip.speed || 1;
                              const st = editingClip.trimStart ?? 0;
                              if (st > 0) {
                                try {
                                  e.currentTarget.currentTime = st;
                                } catch {
                                  // Ignore
                                }
                              }
                            }
                          }}
                          onPlay={(e) => {
                            e.currentTarget.playbackRate = editingClip.speed || 1;
                            setIsScenePlaying(true);
                          }}
                          onPause={() => setIsScenePlaying(false)}
                          onTimeUpdate={(e) => {
                            const el = e.currentTarget;
                            setSceneCurrentTime(el.currentTime);
                            const startBound = editingClip.trimStart ?? 0;
                            const endBound =
                              editingClip.trimEnd ?? editingClip.durationSec ?? el.duration ?? 0;
                            if (
                              isScenePlaying &&
                              endBound > startBound + 0.3 &&
                              (el.currentTime >= endBound - 0.06 || el.ended)
                            ) {
                              try {
                                el.currentTime = startBound;
                                el.play().catch(() => {});
                              } catch {
                                // Ignore
                              }
                            }
                          }}
                          className="w-full max-h-56 rounded-lg bg-black object-contain"
                        />

                        {(() => {
                          const maxD = Math.max(1, editingClip.durationSec || 10);
                          const st = Math.max(0, editingClip.trimStart ?? 0);
                          const en =
                            editingClip.trimEnd && editingClip.trimEnd > st + 0.4
                              ? Math.min(maxD, editingClip.trimEnd)
                              : maxD;
                          const playInside =
                            sceneCurrentTime >= st + 0.5 && sceneCurrentTime <= en - 0.5;
                          const splitPreviewTime = playInside
                            ? sceneCurrentTime
                            : (st + en) / 2;

                          return (
                            <>
                              <div className="relative h-3 rounded-full bg-[#262D3A] border border-white/15 overflow-hidden">
                                <div
                                  className="absolute top-0 bottom-0 opacity-90"
                                  style={{
                                    left: `${(st / maxD) * 100}%`,
                                    width: `${Math.max(2, ((en - st) / maxD) * 100)}%`,
                                    background: 'linear-gradient(90deg, #00e676, #38bdf8)',
                                  }}
                                />
                                <div
                                  className="absolute top-0 bottom-0 w-[3px] bg-white"
                                  style={{
                                    left: `${Math.min(100, (sceneCurrentTime / maxD) * 100)}%`,
                                  }}
                                />
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-300">Start Time:</span>
                                    <strong className="font-mono text-[#00E676] tabular-nums">
                                      {fmtSceneTime(st)}
                                    </strong>
                                  </div>
                                  <input
                                    type="range"
                                    min={0}
                                    max={Math.max(0.5, Math.round((maxD - 0.5) * 10) / 10)}
                                    step={0.5}
                                    value={Math.min(st, Math.max(0.5, maxD - 0.5))}
                                    onChange={(e) =>
                                      handleClipTrimChange(editingClip.id, 'start', Number(e.target.value))
                                    }
                                    className="w-full accent-[#00E676] cursor-pointer"
                                  />
                                </div>

                                <div className="space-y-1">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-300">End Time:</span>
                                    <strong className="font-mono text-[#38BDF8] tabular-nums">
                                      {fmtSceneTime(en)}
                                    </strong>
                                  </div>
                                  <input
                                    type="range"
                                    min={0.5}
                                    max={Math.max(1, Math.ceil(maxD * 2) / 2)}
                                    step={0.5}
                                    value={Math.min(en, Math.max(1, Math.ceil(maxD * 2) / 2))}
                                    onChange={(e) =>
                                      handleClipTrimChange(editingClip.id, 'end', Number(e.target.value))
                                    }
                                    className="w-full accent-[#38BDF8] cursor-pointer"
                                  />
                                </div>
                              </div>

                              <div className="flex items-center gap-2 flex-wrap pt-1">
                                <button
                                  type="button"
                                  onClick={handleToggleScenePlay}
                                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#3b82f6] text-white text-xs font-bold cursor-pointer"
                                >
                                  {isScenePlaying ? 'Stop' : 'Play Clip'}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleSplitClipAtCurrent(editingClip.id)}
                                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#00E676] hover:bg-[#19F08A] text-[#05140B] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                                >
                                  <Scissors className="w-3.5 h-3.5" />
                                  <span>Split Here ({fmtSceneTime(splitPreviewTime)})</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleExtractAnotherScene(editingClip.id)}
                                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#232833] border border-white/15 hover:border-[#00E676] text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                                >
                                  <PlusSquare className="w-3.5 h-3.5 text-[#00E676]" />
                                  <span>Extract Scene</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleResetClipTrim(editingClip.id)}
                                  className="min-h-[44px] px-3 py-2 rounded-lg bg-[#1B1F27] border border-white/10 hover:border-white/30 text-slate-300 text-xs font-medium cursor-pointer"
                                >
                                  Keep Full
                                </button>
                              </div>

                              <div className="pt-2 border-t border-white/10">
                                <div className="text-[11px] font-semibold text-slate-400 mb-1.5">
                                  Clip Playback Speed (Slow-Mo / Fast)
                                </div>
                                <div className="grid grid-cols-4 gap-1.5">
                                  {CLIP_SPEEDS.map((sp) => {
                                    const activeSp = (editingClip.speed || 1) === sp.value;
                                    return (
                                      <button
                                        key={sp.value}
                                        type="button"
                                        onClick={() => handleClipSpeedChange(editingClip.id, sp.value)}
                                        className={`min-h-[38px] px-2 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                                          activeSp
                                            ? 'bg-[#00E676]/20 border-[#00E676] text-[#00E676]'
                                            : 'bg-[#14171D] border-white/10 text-slate-300 hover:border-white/25'
                                        }`}
                                      >
                                        {sp.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </>
                          );
                        })()}
                      </>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-300">Photo Display Time (Seconds):</span>
                          <strong className="font-mono text-[#00E676] tabular-nums">
                            {Math.round(
                              getClipSceneSpan(editingClip, selectedTemplate.cutSeconds) * 10,
                            ) / 10}s
                          </strong>
                        </div>
                        <input
                          type="range"
                          min={1}
                          max={15}
                          step={0.5}
                          value={getClipSceneSpan(editingClip, selectedTemplate.cutSeconds)}
                          onChange={(e) =>
                            handleImageClipDurationChange(editingClip.id, Number(e.target.value))
                          }
                          className="w-full accent-[#00E676] cursor-pointer"
                        />
                      </div>
                    )}

                    <div className="pt-2 border-t border-white/10 space-y-2.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="text-[11px] font-semibold text-slate-400">
                          Clip Pro Tools (Rotate · Flip · Clone · Audio · LUT)
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleClipRotate(editingClip.id)}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#14171D] border border-white/10 hover:border-[#00E676] text-slate-200 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCw className="w-3.5 h-3.5 text-[#00E676]" />
                          <span>Rotate {editingClip.rotateDeg ? `${editingClip.rotateDeg}°` : '90°'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleClipFlip(editingClip.id)}
                          className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                            editingClip.flipH
                              ? 'bg-[#00E676]/15 border-[#00E676] text-[#00E676]'
                              : 'bg-[#14171D] border-white/10 text-slate-200 hover:border-white/25'
                          }`}
                        >
                          <FlipHorizontal className="w-3.5 h-3.5" />
                          <span>Flip H</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicateClip(editingClip.id)}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#14171D] border border-white/10 hover:border-[#38BDF8] text-slate-200 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <CopyPlus className="w-3.5 h-3.5 text-[#38BDF8]" />
                          <span>Duplicate</span>
                        </button>
                        {editingClip.kind === 'video' && (
                          <button
                            type="button"
                            onClick={() => handleClipToggleMute(editingClip.id)}
                            className={`min-h-[36px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                              editingClip.muteAudio
                                ? 'bg-red-500/20 border-red-400 text-red-300'
                                : 'bg-[#14171D] border-white/10 text-slate-200 hover:border-white/25'
                            }`}
                          >
                            {editingClip.muteAudio ? (
                              <>
                                <VolumeX className="w-3.5 h-3.5" />
                                <span>Muted</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-[#00E676]" />
                                <span>Clip Audio ON</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                            Scene Color LUT
                          </label>
                          <select
                            value={editingClip.colorPreset || 'none'}
                            onChange={(e) =>
                              handleClipColorPreset(editingClip.id, e.target.value as ColorGradePreset)
                            }
                            className="w-full min-h-[38px] px-2.5 py-1 rounded-lg bg-[#14171D] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                          >
                            {COLOR_GRADE_PRESETS.map((lut) => (
                              <option key={lut.id} value={lut.id}>
                                {lut.id === 'none' ? 'Global LUT (Default)' : lut.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                            Per-Scene Caption (Optional)
                          </label>
                          <input
                            type="text"
                            value={editingClip.sceneCaption || ''}
                            onChange={(e) =>
                              handleClipSceneCaptionChange(editingClip.id, e.target.value)
                            }
                            placeholder="Caption just for this clip..."
                            maxLength={70}
                            className="w-full min-h-[38px] px-3 py-1 rounded-lg bg-[#14171D] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {clips.length > 0 && (
                  <div className="mt-3 p-3 rounded-xl bg-[#192227] border border-[#00E676]/25 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-xs">
                        <div className="font-semibold text-white">
                          Timeline Playback Mode (Play Once vs Loop)
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                          {clips.length} scenes · total: {joinedScenesDuration}s
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setTimelineLoopMode('once');
                            setDuration('clips');
                            invalidateRendered();
                          }}
                          className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                            timelineLoopMode === 'once' || duration === 'clips'
                              ? 'bg-[#00E676] border-[#00E676] text-[#05140B]'
                              : 'bg-[#14171D] border-white/15 text-slate-300'
                          }`}
                        >
                          <Play className="w-3 h-3" />
                          <span>Play Once (No Repeat)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTimelineLoopMode('song');
                            if (duration === 'clips') setDuration(audioFile ? 'auto' : 20);
                            invalidateRendered();
                          }}
                          className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer ${
                            timelineLoopMode === 'song' && duration !== 'clips'
                              ? 'bg-[#38BDF8] border-[#38BDF8] text-[#05140B]'
                              : 'bg-[#14171D] border-white/15 text-slate-300'
                          }`}
                        >
                          <Repeat className="w-3 h-3" />
                          <span>Loop to Song</span>
                        </button>
                      </div>
                    </div>

                    {/* Proportional Visual Multi-Track Scene Bar */}
                    <div className="h-5 w-full rounded-lg bg-[#11151C] border border-white/10 p-0.5 flex gap-0.5 overflow-hidden">
                      {clips.map((c, idx) => {
                        const span = Math.max(0.5, getClipSceneSpan(c, selectedTemplate.cutSeconds));
                        const isEd = c.id === editingClipId;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => openClipEditor(c)}
                            style={{ flexGrow: span, flexBasis: 0 }}
                            title={`#${idx + 1} ${c.name} (${Math.round(span * 10) / 10}s)`}
                            className={`h-full rounded flex items-center justify-center text-[9px] font-mono font-bold truncate px-1 cursor-pointer transition-colors ${
                              isEd
                                ? 'bg-[#00E676] text-[#05140B]'
                                : c.kind === 'video'
                                  ? 'bg-[#2563EB]/75 text-white hover:bg-[#3B82F6]'
                                  : 'bg-[#8B5CF6]/75 text-white hover:bg-[#A855F7]'
                            }`}
                          >
                            #{idx + 1} · {Math.round(span * 10) / 10}s
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#00E676]" />
                    <span>3. Custom Audio / Music (Optional)</span>
                  </label>
                  <span className="text-xs text-slate-400 font-mono">
                    {audioFile ? 'Custom Audio' : 'MP3 / M4A / WAV'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <label className="flex-1 flex items-center gap-2.5 min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#1B1F27] border border-white/10 hover:border-white/25 text-sm text-slate-200 cursor-pointer truncate">
                    <Music className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">
                      {audioFile ? audioFile.name : 'Choose your own MP3 / audio file...'}
                    </span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioSelect}
                      className="sr-only"
                    />
                  </label>

                  {audioFile && (
                    <button
                      type="button"
                      onClick={clearSelectedAudio}
                      aria-label="Remove audio"
                      className="min-h-[46px] min-w-[46px] rounded-xl bg-[#1B1F27] border border-white/10 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Music & Original Video Audio Volume Mixer */}
                {(audioFile || hasVideoClips) && (
                  <div className="p-3 rounded-xl bg-[#1B2029] border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {audioFile && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-300 flex items-center gap-1.5">
                            <Volume2 className="w-3.5 h-3.5 text-[#00E676]" />
                            <span>Music Volume</span>
                          </span>
                          <strong className="font-mono text-[#00E676] tabular-nums">
                            {Math.round(musicVolume * 100)}%
                          </strong>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={Math.round(musicVolume * 100)}
                          onChange={(e) => {
                            setMusicVolume(Number(e.target.value) / 100);
                            invalidateRendered();
                          }}
                          className="w-full accent-[#00E676] cursor-pointer"
                        />
                      </div>
                    )}

                    {hasVideoClips && (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-300 flex items-center gap-1.5">
                            <Video className="w-3.5 h-3.5 text-[#38BDF8]" />
                            <span>Original Clip Audio</span>
                          </span>
                          <strong className="font-mono text-[#38BDF8] tabular-nums">
                            {Math.round(clipAudioVolume * 100)}%
                          </strong>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={Math.round(clipAudioVolume * 100)}
                          onChange={(e) => {
                            setClipAudioVolume(Number(e.target.value) / 100);
                            invalidateRendered();
                          }}
                          className="w-full accent-[#38BDF8] cursor-pointer"
                        />
                      </div>
                    )}
                  </div>
                )}

                {audioFile && audioPreviewUrl && (
                  <div className="p-3.5 rounded-xl bg-[#1B2029] border border-white/15 space-y-3">
                    <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                      <span className="text-slate-300">
                        Full Audio:{' '}
                        <strong className="text-white font-mono">{fmtTime(audioDuration)}</strong>
                      </span>
                      <span className="text-slate-300">
                        Selected:{' '}
                        <strong className="text-[#00E676] font-mono">
                          {fmtTime(Math.max(1, audioEndOffset - audioStartOffset))} (
                          {Math.max(1, Math.round(audioEndOffset - audioStartOffset))}s)
                        </strong>
                      </span>
                    </div>

                    <audio
                      ref={audioPreviewRef}
                      src={audioPreviewUrl}
                      controls
                      playsInline
                      preload="auto"
                      onLoadedMetadata={(e) => {
                        const d = e.currentTarget.duration;
                        if (d && Number.isFinite(d)) {
                          const safeD = Math.max(2, d);
                          setAudioDuration(safeD);
                          setAudioStartOffset(0);
                          setAudioEndOffset(safeD);
                        }
                      }}
                      onPlay={() => setIsAudioPreviewPlaying(true)}
                      onPause={() => setIsAudioPreviewPlaying(false)}
                      onTimeUpdate={(e) => {
                        const el = e.currentTarget;
                        setAudioCurrentTime(el.currentTime);
                        if (
                          isAudioPreviewPlaying &&
                          (el.currentTime >= audioEndOffset - 0.08 || el.ended)
                        ) {
                          el.currentTime = audioStartOffset;
                          el.play().catch(() => {});
                        }
                      }}
                      className="w-full h-10 rounded-lg"
                    />

                    {/* Real PCM Audio Waveform + Playhead */}
                    <div className="rounded-lg bg-[#141821] border border-white/10 p-1.5">
                      <canvas
                        ref={waveCanvasRef}
                        width={480}
                        height={52}
                        className="w-full h-[52px] block rounded"
                      />
                    </div>

                    {audioSummary && (
                      <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono tabular-nums">
                        <span>{audioSummary.bpmEstimate} BPM · {audioSummary.beatCount} beats detected</span>
                        <span className="text-[#00E676]">Beat-Sync Ready</span>
                      </div>
                    )}

                    {/* Visual Green-to-Blue Gradient Selection Bar + Playhead */}
                    <div className="relative h-3 rounded-full bg-[#262D3A] border border-white/15 overflow-hidden">
                      <div
                        className="absolute top-0 bottom-0 opacity-90"
                        style={{
                          left: `${(audioStartOffset / Math.max(1, audioDuration)) * 100}%`,
                          width: `${Math.max(2, ((audioEndOffset - audioStartOffset) / Math.max(1, audioDuration)) * 100)}%`,
                          background: 'linear-gradient(90deg, #00e676, #00b0ff)',
                        }}
                      />
                      {audioDuration > 0 && (
                        <div
                          className="absolute top-0 bottom-0 w-[3px] bg-white"
                          style={{
                            left: `${Math.min(100, (audioCurrentTime / Math.max(1, audioDuration)) * 100)}%`,
                          }}
                        />
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">Audio Start:</span>
                        <strong className="font-mono text-[#00E676] tabular-nums">
                          {fmtTime(audioStartOffset)}
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={Math.max(1, Math.floor((audioDuration || 30) - 1))}
                        step={1}
                        value={Math.min(audioStartOffset, Math.max(1, Math.floor((audioDuration || 30) - 1)))}
                        onChange={(e) => handleAudioRangeChange('start', Number(e.target.value))}
                        className="w-full accent-[#00E676] cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">Audio End:</span>
                        <strong className="font-mono text-[#38BDF8] tabular-nums">
                          {fmtTime(audioEndOffset)}
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={Math.max(2, Math.ceil(audioDuration || 30))}
                        step={1}
                        value={Math.min(audioEndOffset, Math.max(2, Math.ceil(audioDuration || 30)))}
                        onChange={(e) => handleAudioRangeChange('end', Number(e.target.value))}
                        className="w-full accent-[#00E676] cursor-pointer"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                      <button
                        type="button"
                        onClick={handleToggleAudioPreview}
                        className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#3b82f6] text-white text-xs font-bold cursor-pointer"
                      >
                        {isAudioPreviewPlaying ? 'Stop' : 'Play Selection'}
                      </button>

                      <button
                        type="button"
                        onClick={handleResetFullSong}
                        className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#232833] border border-white/15 hover:border-[#00E676] text-slate-200 text-xs font-semibold cursor-pointer"
                      >
                        Use Full Track
                      </button>
                    </div>

                    <div className="pt-2 border-t border-white/10 space-y-2.5">
                      <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer min-h-[32px]">
                        <span className="font-semibold text-[#FACC15]">
                          Beat-Sync Cuts &amp; Pulse to Music
                        </span>
                        <input
                          type="checkbox"
                          checked={beatSync}
                          onChange={(e) => setBeatSync(e.target.checked)}
                          className="w-4 h-4 accent-[#00E676]"
                        />
                      </label>

                      {beatSync && (
                        <div className="p-2.5 rounded-lg bg-[#141821] border border-[#FACC15]/30 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-slate-300 font-semibold">Beat Cut Speed</span>
                            {audioSummary?.beatTimes?.length ? (
                              <span className="text-[#FACC15] font-mono">
                                ~
                                {
                                  buildBeatCutStarts(
                                    audioSummary.beatTimes,
                                    audioStartOffset,
                                    audioEndOffset,
                                    duration === 'clips'
                                      ? joinedScenesDuration
                                      : duration === 'auto'
                                        ? Math.min(90, Math.max(5, Math.round(audioEndOffset - audioStartOffset)))
                                        : typeof duration === 'number'
                                          ? duration
                                          : 30,
                                    selectedTemplate.cutSeconds,
                                    beatCutSpeed,
                                  ).length
                                }{' '}
                                Beat Cuts
                              </span>
                            ) : null}
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {BEAT_CUT_SPEEDS.map((sp) => {
                              const active = beatCutSpeed === sp.id;
                              return (
                                <button
                                  key={sp.id}
                                  type="button"
                                  onClick={() => {
                                    setBeatCutSpeed(sp.id);
                                    setBeatSync(true);
                                  }}
                                  className={`px-2 py-2 rounded-lg text-left border transition-all cursor-pointer ${
                                    active
                                      ? 'bg-[#00E676]/15 border-[#00E676] text-[#00E676]'
                                      : 'bg-[#1D2330] border-white/10 text-slate-300 hover:border-white/30'
                                  }`}
                                >
                                  <div className="text-[11px] font-bold leading-tight">{sp.label}</div>
                                  <div className="text-[10px] opacity-75 mt-0.5">{sp.hint}</div>
                                </button>
                              );
                            })}
                          </div>
                          {(timelineLoopMode === 'once' || duration === 'clips') && (
                            <div className="text-[10px] text-[#00E676]">
                              In Play Once mode, beat transitions advance continuously without looping clips from 0:00.
                            </div>
                          )}
                        </div>
                      )}

                      <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer min-h-[32px]">
                        <span>Beat Camera Zoom Pulse</span>
                        <input
                          type="checkbox"
                          checked={beatPulse}
                          onChange={(e) => setBeatPulse(e.target.checked)}
                          className="w-4 h-4 accent-[#00E676]"
                        />
                      </label>
                      <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer min-h-[32px]">
                        <span className="font-semibold text-[#38BDF8]">
                          Pro Bass Boost EQ (+6.5dB)
                        </span>
                        <input
                          type="checkbox"
                          checked={bassBoost}
                          onChange={(e) => {
                            setBassBoost(e.target.checked);
                            invalidateRendered();
                          }}
                          className="w-4 h-4 accent-[#38BDF8]"
                        />
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer min-h-[32px] px-2.5 rounded-lg bg-[#141821] border border-white/10">
                          <span>Audio Fade-In</span>
                          <input
                            type="checkbox"
                            checked={audioFadeIn}
                            onChange={(e) => {
                              setAudioFadeIn(e.target.checked);
                              invalidateRendered();
                            }}
                            className="w-4 h-4 accent-[#00E676]"
                          />
                        </label>
                        <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer min-h-[32px] px-2.5 rounded-lg bg-[#141821] border border-white/10">
                          <span>Audio Fade-Out</span>
                          <input
                            type="checkbox"
                            checked={audioFadeOut}
                            onChange={(e) => {
                              setAudioFadeOut(e.target.checked);
                              invalidateRendered();
                            }}
                            className="w-4 h-4 accent-[#00E676]"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Live Mic Voiceover Recorder + Music Auto-Ducking */}
                <div className="p-3.5 rounded-xl bg-[#1B2029] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                      <Mic className="w-4 h-4 text-[#00E676]" />
                      <span>Record Voiceover / Commentary (Mic)</span>
                    </div>
                    {isRecordingVoice && (
                      <span className="text-[11px] font-mono font-bold text-red-400">
                        REC {fmtTime(voiceRecordSeconds)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={handleToggleVoiceRecord}
                      className={`min-h-[42px] px-3.5 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isRecordingVoice
                          ? 'bg-red-600 hover:bg-red-500 text-white'
                          : 'bg-[#232934] border border-white/15 hover:border-[#00E676] text-slate-100'
                      }`}
                    >
                      {isRecordingVoice ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          <span>Stop Recording</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-3.5 h-3.5 text-[#00E676]" />
                          <span>{voiceoverBlob ? 'Re-record Voice' : 'Record Voiceover'}</span>
                        </>
                      )}
                    </button>

                    {voiceoverBlob && (
                      <button
                        type="button"
                        onClick={clearVoiceover}
                        className="min-h-[42px] px-3 py-2 rounded-lg bg-[#14171D] border border-white/10 hover:border-red-400 text-red-300 text-xs font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {voiceoverUrl && (
                    <div className="space-y-2 pt-1">
                      <audio src={voiceoverUrl} controls playsInline className="w-full h-9 rounded-lg" />
                      {audioFile && (
                        <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer min-h-[30px]">
                          <span>Auto-duck background music while speaking</span>
                          <input
                            type="checkbox"
                            checked={duckMusic}
                            onChange={(e) => setDuckMusic(e.target.checked)}
                            className="w-4 h-4 accent-[#00E676]"
                          />
                        </label>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* In 1-Tap Trending Mode: Quick Caption + One-Click Summary instead of dense Pro controls */}
            {studioMode === 'trending' ? (
              <section className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#00E676]" />
                    <span>4. Auto Trending Setup Ready</span>
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleApplyCleanOriginalMode}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                        cineFx === 'none' && !autoBeatRecipe && !beatPulse
                          ? 'bg-[#00E676]/20 border-[#00E676] text-[#00E676]'
                          : 'bg-[#1B1F27] border-white/15 hover:border-[#00E676] text-slate-200'
                      }`}
                    >
                      Clean Original (No Blink)
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudioMode('pro')}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#1B1F27] border border-white/15 hover:border-[#00E676] text-xs font-semibold text-[#00E676] cursor-pointer"
                    >
                      Customize Effects / Fonts →
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="quick-hook-caption" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    On-Screen Caption / Quote (Optional)
                  </label>
                  <input
                    id="quick-hook-caption"
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder={activeRecipe.defaultHookCaptionEn}
                    maxLength={120}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#1B1F27] border border-white/10 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-slate-200">
                      Reel Duration (15 – 60 Seconds)
                    </span>
                    <span className="text-[11px] font-mono text-[#00E676] tabular-nums">
                      {duration === 'clips'
                        ? `Play Once · ${joinedScenesDuration}s`
                        : duration === 'auto'
                          ? `Auto · ${audioFile ? Math.max(5, Math.round(audioEndOffset - audioStartOffset)) : 30}s`
                          : `${duration}s`}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[15, 20, 30, 45, 60].map((sec) => {
                      const active = duration === sec && timelineLoopMode !== 'once';
                      return (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => handleDurationChange(sec)}
                          className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#00E676] border-[#00E676] text-[#05140B]'
                              : 'bg-[#14171D] border-white/15 text-slate-200 hover:border-[#00E676]'
                          }`}
                        >
                          {sec}s
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => handleDurationChange('clips')}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        duration === 'clips' || timelineLoopMode === 'once'
                          ? 'bg-[#00E676]/20 border-[#00E676] text-[#00E676]'
                          : 'bg-[#14171D] border-white/15 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      Play Once {clips.length ? `(${joinedScenesDuration}s)` : ''}
                    </button>
                    {audioFile && (
                      <button
                        type="button"
                        onClick={() => handleDurationChange('auto')}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          duration === 'auto'
                            ? 'bg-[#00E676]/20 border-[#00E676] text-[#00E676]'
                            : 'bg-[#14171D] border-white/15 text-slate-300 hover:border-white/30'
                        }`}
                      >
                        Song Auto ({Math.max(5, Math.round(audioEndOffset - audioStartOffset))}s)
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#1B1F27] border border-white/10">
                    <div className="text-[10px] text-slate-400">Speed Curve</div>
                    <div className="font-semibold text-white truncate">
                      {SPEED_RAMP_CATALOG.find((s) => s.id === speedRamp)?.label}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#1B1F27] border border-white/10">
                    <div className="text-[10px] text-slate-400">Auto Transitions</div>
                    <div className="font-semibold text-[#00E676] truncate">
                      {autoBeatRecipe ? 'Beat Mix ON' : 'Manual'}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#1B1F27] border border-white/10">
                    <div className="text-[10px] text-slate-400">Video Size</div>
                    <div className="font-semibold text-white truncate">{aspectRatio}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#1B1F27] border border-white/10">
                    <div className="text-[10px] text-slate-400">Length</div>
                    <div className="font-semibold text-[#00E676] truncate">
                      {duration === 'clips'
                        ? `${joinedScenesDuration}s`
                        : duration === 'auto'
                          ? `${audioFile ? Math.max(5, Math.round(audioEndOffset - audioStartOffset)) : 30}s`
                          : `${duration}s`}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div>
                    <label htmlFor="trend-aspect-select" className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Aspect Ratio
                    </label>
                    <select
                      id="trend-aspect-select"
                      value={aspectRatio}
                      onChange={(e) => {
                        setAspectRatio(e.target.value as AspectRatioMode);
                        invalidateRendered();
                      }}
                      className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                    >
                      {ASPECT_RATIOS.map((ar) => (
                        <option key={ar.id} value={ar.id}>
                          {ar.label} ({ar.hint})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="trend-quality-select" className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Video Quality
                    </label>
                    <select
                      id="trend-quality-select"
                      value={resolution}
                      onChange={(e) =>
                        setResolution(e.target.value as '540x960' | '720x1280' | '1080x1920')
                      }
                      className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                    >
                      <option value="540x960">540p (Mobile Safe)</option>
                      <option value="720x1280">720p (HD)</option>
                      <option value="1080x1920">1080p (Full HD)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="trend-fps-select" className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Frame Rate (FPS)
                    </label>
                    <select
                      id="trend-fps-select"
                      value={fps}
                      onChange={(e) => setFps(Number(e.target.value) as 24 | 30 | 60)}
                      className="w-full min-h-[40px] px-2.5 py-1.5 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                    >
                      <option value={24}>24 FPS (Fast)</option>
                      <option value={30}>30 FPS (Smooth)</option>
                      <option value={60}>60 FPS (Ultra Smooth)</option>
                    </select>
                  </div>
                </div>
              </section>
            ) : (
              <>
            {/* Step 4: Pro 5-Tab Inspector (Transitions, Speed & Beat, Color & LUTs, Effects & AI, Layout & Bars) */}
            <section
              id="effects"
              className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#00E676]" />
                  <h2 className="text-sm font-semibold text-slate-200">
                    4. Pro Editing Inspector
                  </h2>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                  <span className="font-semibold text-[#FACC15]">
                    Auto-Mix Beat Transitions
                  </span>
                  <input
                    type="checkbox"
                    checked={autoBeatRecipe}
                    onChange={(e) => {
                      setAutoBeatRecipe(e.target.checked);
                      invalidateRendered();
                    }}
                    className="w-4 h-4 accent-[#00E676]"
                  />
                </label>
              </div>

              {/* Pro Inspector Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    { id: 'transitions', label: 'Transitions (22)' },
                    { id: 'speedBeat', label: 'Speed & Curve' },
                    { id: 'colorLut', label: 'Color & LUTs (8)' },
                    { id: 'effectsAi', label: 'Effects & AI' },
                    { id: 'layoutBars', label: 'Layout & Bars' },
                  ] as const
                ).map((tb) => (
                  <button
                    key={tb.id}
                    type="button"
                    onClick={() => setProTab(tb.id)}
                    className={`shrink-0 whitespace-nowrap min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      proTab === tb.id
                        ? 'bg-[#00E676] border-[#00E676] text-[#05140B]'
                        : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>

              {proTab === 'transitions' && (
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-semibold text-slate-400">
                      Cut Transitions (5 Categories · 22 Cuts)
                    </div>
                    <span className="text-[11px] font-mono text-[#00E676]">
                      {TRANSITION_CATALOG.find((x) => x.id === transition)?.label || transition}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {TRANSITION_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setTransCat(cat.id)}
                        className={`shrink-0 whitespace-nowrap min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          transCat === cat.id
                            ? 'bg-[#38BDF8] border-[#38BDF8] text-[#05140B]'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TRANSITION_CATALOG.filter((t) => t.category === transCat).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setTransition(t.id);
                          invalidateRendered();
                        }}
                        className={`min-h-[46px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          transition === t.id
                            ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">{t.label}</div>
                        <div className="text-[10px] text-slate-400 truncate">{t.hint}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {proTab === 'speedBeat' && (
                <div className="space-y-3 pt-1">
                  <div className="text-xs font-semibold text-slate-400">
                    Velocity Speed Ramp (Slow-Mo &amp; Fast Beat Curves)
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SPEED_RAMP_CATALOG.map((sr) => (
                      <button
                        key={sr.id}
                        type="button"
                        onClick={() => {
                          setSpeedRamp(sr.id);
                          invalidateRendered();
                        }}
                        className={`min-h-[48px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          speedRamp === sr.id
                            ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">{sr.label}</div>
                        <div className="text-[10px] text-slate-400 truncate">{sr.hint}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {proTab === 'colorLut' && (
                <div className="space-y-4 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-[#00E676]" />
                      <span>Cinema Color Grading LUTs (8 Presets)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setColorPreset('none');
                        setColorAdjust(DEFAULT_COLOR_ADJUSTMENTS);
                        invalidateRendered();
                      }}
                      className="text-[11px] font-semibold text-slate-300 hover:text-white underline cursor-pointer"
                    >
                      Reset Color
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {COLOR_GRADE_PRESETS.map((lut) => (
                      <button
                        key={lut.id}
                        type="button"
                        onClick={() => {
                          setColorPreset(lut.id);
                          invalidateRendered();
                        }}
                        className={`min-h-[58px] p-2 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-1.5 ${
                          colorPreset === lut.id
                            ? 'bg-[#1D242E] border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="h-2.5 w-full rounded-sm" style={{ background: lut.swatch }} />
                        <div>
                          <div className="text-xs font-semibold truncate">{lut.label}</div>
                          <div className="text-[10px] text-slate-400 truncate">{lut.hint}</div>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-[#1B1F27] border border-white/10 space-y-3">
                    <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Pro Fine Color Sliders (Brightness · Contrast · Saturation · Warmth)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(
                        [
                          { key: 'brightness', label: 'Brightness', accent: 'accent-[#FACC15]' },
                          { key: 'contrast', label: 'Contrast', accent: 'accent-[#00E676]' },
                          { key: 'saturation', label: 'Saturation', accent: 'accent-[#EC4899]' },
                          { key: 'warmth', label: 'Warmth / Temp', accent: 'accent-[#38BDF8]' },
                        ] as const
                      ).map((sl) => (
                        <div key={sl.key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-300">{sl.label}</span>
                            <strong className="font-mono text-[#00E676] tabular-nums">
                              {colorAdjust[sl.key] > 0 ? `+${colorAdjust[sl.key]}` : colorAdjust[sl.key]}
                            </strong>
                          </div>
                          <input
                            type="range"
                            min={-40}
                            max={40}
                            step={2}
                            value={colorAdjust[sl.key]}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setColorAdjust((prev) => ({ ...prev, [sl.key]: val }));
                              invalidateRendered();
                            }}
                            className={`w-full ${sl.accent} cursor-pointer`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {proTab === 'effectsAi' && (
                <div className="space-y-4 pt-1">
                  {/* Video Effects (7 Categories: Trending, Open & Close, Lens, Retro/DV, Light, Glitch, Shake) */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-xs font-semibold text-slate-400">
                        Video Effects (7 Categories · 19 Effects)
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-[#00E676]">
                          {cineFx === 'none'
                            ? 'None'
                            : VIDEO_EFFECT_CATALOG.find((x) => x.id === cineFx)?.label || cineFx}
                        </span>
                        {cineFx !== 'none' && (
                          <button
                            type="button"
                            onClick={() => setCineFx('none')}
                            className="min-h-[30px] px-2.5 py-0.5 rounded-md bg-[#1B1F27] border border-white/15 text-[11px] text-slate-200 hover:border-white/30 cursor-pointer"
                          >
                            Clear FX
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {VIDEO_FX_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setVideoFxCat(cat.id)}
                          className={`shrink-0 whitespace-nowrap min-h-[34px] px-3 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                            videoFxCat === cat.id
                              ? 'bg-[#38BDF8] border-[#38BDF8] text-[#05140B]'
                              : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {VIDEO_EFFECT_CATALOG.filter((fx) => fx.category === videoFxCat).map((fx) => (
                        <button
                          key={fx.id}
                          type="button"
                          onClick={() => setCineFx(cineFx === fx.id ? 'none' : fx.id)}
                          className={`min-h-[46px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            cineFx === fx.id
                              ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                              : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-semibold truncate">{fx.label}</div>
                          <div className="text-[10px] text-slate-400 truncate">{fx.hint}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* AI-Tracked Body Effects */}
                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-slate-400">
                        Body Effects (AI-Tracked Person &amp; Pose)
                      </div>
                      <span className="text-[11px] font-mono text-[#00E676]">
                        {BODY_EFFECT_CATALOG.find((x) => x.id === bodyEffect)?.label || 'None'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {BODY_EFFECT_CATALOG.map((bfx) => (
                        <button
                          key={bfx.id}
                          type="button"
                          onClick={() => setBodyEffect(bfx.id)}
                          className={`min-h-[46px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            bodyEffect === bfx.id
                              ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                              : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-semibold truncate">{bfx.label}</div>
                          <div className="text-[10px] text-slate-400 truncate">{bfx.hint}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Still Image Photo Effects */}
                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-semibold text-slate-400">
                        Photo Effects (3D Zoom &amp; AI Painting for Photos)
                      </div>
                      <span className="text-[11px] font-mono text-[#38BDF8]">
                        {PHOTO_EFFECT_CATALOG.find((x) => x.id === photoEffect)?.label || 'Standard'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {PHOTO_EFFECT_CATALOG.map((pfx) => (
                        <button
                          key={pfx.id}
                          type="button"
                          onClick={() => setPhotoEffect(pfx.id)}
                          className={`min-h-[46px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            photoEffect === pfx.id
                              ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-white'
                              : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-semibold truncate">{pfx.label}</div>
                          <div className="text-[10px] text-slate-400 truncate">{pfx.hint}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {proTab === 'layoutBars' && (
                <div className="space-y-4 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-semibold text-slate-400 mb-2">
                        Media Fit Mode (Fill vs Fit)
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {FIT_MODES.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setFitMode(m.id)}
                            className={`min-h-[46px] px-3 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                              fitMode === m.id
                                ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                                : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            <div className="text-xs font-semibold">{m.label}</div>
                            <div className="text-[11px] text-slate-400">{m.hint}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Border &amp; Frame Overlay</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {FRAME_STYLES.map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setFrameStyle(f.id)}
                            className={`min-h-[44px] px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              frameStyle === f.id
                                ? 'bg-[#00E676]/15 border-[#00E676] text-[#00E676]'
                                : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10">
                    <div>
                      <div className="text-xs font-semibold text-slate-400 mb-2">
                        Screen Layout (Single / Split / Polaroid)
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {LAYOUT_MODES.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setLayoutMode(m.id)}
                            className={`min-h-[48px] px-2 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                              layoutMode === m.id
                                ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                                : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            <div className="text-[11px] font-semibold truncate">{m.label}</div>
                            <div className="text-[10px] text-slate-400 truncate">{m.hint}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="sticker-select" className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Animated Sticker Badge
                      </label>
                      <select
                        id="sticker-select"
                        value={stickerText}
                        onChange={(e) => setStickerText(e.target.value)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00E676]"
                      >
                        {STICKER_PRESETS.map((st) => (
                          <option key={st.id || 'none'} value={st.id}>
                            {st.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="sticker-pos" className="block text-xs font-semibold text-slate-400 mb-1.5">
                        Sticker Position
                      </label>
                      <select
                        id="sticker-pos"
                        value={stickerPosition}
                        onChange={(e) => setStickerPosition(e.target.value as StickerPosition)}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#00E676]"
                      >
                        {STICKER_POSITIONS.map((sp) => (
                          <option key={sp.id} value={sp.id}>
                            {sp.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex items-center justify-between pt-2 border-t border-white/10 text-xs text-slate-200 cursor-pointer min-h-[36px]">
                    <span>Show Top Reel Progress Bar</span>
                    <input
                      type="checkbox"
                      checked={showProgressBar}
                      onChange={(e) => setShowProgressBar(e.target.checked)}
                      className="w-4 h-4 accent-[#00E676]"
                    />
                  </label>
                </div>
              )}
            </section>

            {/* Step 5: Captions & Text Studio + Export Quality */}
            <section className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 space-y-4">
              <div>
                <label
                  htmlFor="shayari-input"
                  className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-1"
                >
                  <Type className="w-4 h-4 text-[#00E676]" />
                  <span>5. Captions &amp; Text Studio</span>
                </label>
                <p className="text-[11px] text-slate-400 mb-2">
                  Tip: Separate lines with <code className="text-[#00E676]">|</code> to show different captions per scene (e.g. Scene 1 | Scene 2)
                </p>
                <input
                  id="shayari-input"
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Make Every Second Count or Scene 1 | Scene 2"
                  maxLength={140}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                />

                {/* Quick Presets */}
                <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
                  {GLOBAL_CAPTION_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCaption(preset)}
                      className="shrink-0 min-h-[36px] px-3 py-1.5 rounded-lg bg-[#1B1F27] border border-white/10 hover:border-[#00E676] text-xs text-slate-200 cursor-pointer transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="intro-title-input" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Opening Intro Card (1.4s · Optional)
                  </label>
                  <input
                    id="intro-title-input"
                    type="text"
                    value={introTitle}
                    onChange={(e) => setIntroTitle(e.target.value)}
                    placeholder="e.g. SPECIAL MEMORIES 2026"
                    maxLength={50}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                  />
                </div>

                <div>
                  <label htmlFor="outro-title-input" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Closing Outro Card (Optional)
                  </label>
                  <input
                    id="outro-title-input"
                    type="text"
                    value={outroTitle}
                    onChange={(e) => setOutroTitle(e.target.value)}
                    placeholder="e.g. LIKE &amp; FOLLOW FOR MORE"
                    maxLength={50}
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                  />
                </div>
              </div>

              {/* Font Family + Caption Styling Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="cap-font" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Font
                  </label>
                  <select
                    id="cap-font"
                    value={fontFamily}
                    onChange={(e) => setFontFamily(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                  >
                    {FONT_FAMILY_CATALOG.map((ff) => (
                      <option key={ff.id} value={ff.id}>
                        {ff.label} ({ff.hint})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cap-pos" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Position
                  </label>
                  <select
                    id="cap-pos"
                    value={captionPosition}
                    onChange={(e) => setCaptionPosition(e.target.value as CaptionPosition)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                  >
                    <option value="bottom">Bottom</option>
                    <option value="center">Center</option>
                    <option value="top">Top</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cap-style" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Style
                  </label>
                  <select
                    id="cap-style"
                    value={captionStyle}
                    onChange={(e) => setCaptionStyle(e.target.value as CaptionStyle)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                  >
                    <option value="box">Dark Box</option>
                    <option value="gradient">Emerald Card</option>
                    <option value="neon">Neon Glow</option>
                    <option value="outline">Bold Outline</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cap-motion" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Animation
                  </label>
                  <select
                    id="cap-motion"
                    value={captionMotion}
                    onChange={(e) => setCaptionMotion(e.target.value as CaptionMotion)}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                  >
                    <option value="wordPop">Word-by-Word Pop</option>
                    <option value="typewriter">Typewriter</option>
                    <option value="slideUp">Slide Up</option>
                    <option value="static">Static</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cap-size" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Size
                  </label>
                  <select
                    id="cap-size"
                    value={captionSize}
                    onChange={(e) => setCaptionSize(e.target.value as 'sm' | 'md' | 'lg')}
                    className="w-full min-h-[44px] px-2.5 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-xs text-white focus:outline-none focus:border-[#00E676]"
                  >
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-1.5">
                    Text Color
                  </div>
                  <div className="flex items-center gap-2.5 min-h-[44px]">
                    {CAPTION_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Select color ${hex}`}
                        onClick={() => setCaptionColor(hex)}
                        style={{ backgroundColor: hex }}
                        className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-transform ${
                          captionColor === hex ? 'border-[#00E676] scale-110' : 'border-white/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="handle-input" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Your @Handle / Creator Tag (Optional)
                  </label>
                  <input
                    id="handle-input"
                    type="text"
                    value={handleText}
                    onChange={(e) => setHandleText(e.target.value)}
                    placeholder="@YourHandle"
                    maxLength={28}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00E676]"
                  />
                </div>
              </div>

              {/* Export Settings + Multi-Platform Aspect Ratio */}
              <div className="pt-2 border-t border-white/10 space-y-3">
                <div>
                  <div className="text-xs font-semibold text-slate-400 mb-2">
                    Aspect Ratio / Platform Format
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ASPECT_RATIOS.map((ar) => (
                      <button
                        key={ar.id}
                        type="button"
                        onClick={() => {
                          setAspectRatio(ar.id);
                          invalidateRendered();
                        }}
                        className={`min-h-[46px] px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          aspectRatio === ar.id
                            ? 'bg-[#00E676]/15 border-[#00E676] text-white'
                            : 'bg-[#1B1F27] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">{ar.label}</div>
                        <div className="text-[10px] text-slate-400 truncate">{ar.hint}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="duration-select" className="block text-xs font-semibold text-slate-400 mb-1.5">
                      6. Reel Duration
                    </label>
                    <select
                      id="duration-select"
                      value={duration}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === 'clips' || val === 'auto') {
                          handleDurationChange(val);
                        } else {
                          handleDurationChange(Number(val));
                        }
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00E676]"
                    >
                      <option value={10}>10 Seconds</option>
                      <option value={15}>15 Seconds</option>
                      <option value={20}>20 Seconds</option>
                      <option value={30}>30 Seconds</option>
                      <option value={45}>45 Seconds</option>
                      <option value={60}>60 Seconds</option>
                      <option value="clips">
                        {clips.length
                          ? `Play Once (${joinedScenesDuration}s)`
                          : 'Play Once (Sequential)'}
                      </option>
                      <option value="auto">
                        {audioFile
                          ? `Audio Length (${Math.max(5, Math.round(audioEndOffset - audioStartOffset))}s Auto)`
                          : 'Audio Length (Auto)'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="quality-select" className="block text-xs font-semibold text-slate-400 mb-1.5">
                      7. Video Quality
                    </label>
                    <select
                      id="quality-select"
                      value={resolution}
                      onChange={(e) =>
                        setResolution(e.target.value as '540x960' | '720x1280' | '1080x1920')
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00E676]"
                    >
                      <option value="540x960">540p (Mobile Safe)</option>
                      <option value="720x1280">720p (HD)</option>
                      <option value="1080x1920">1080p (Full HD)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="fps-select" className="block text-xs font-semibold text-slate-400 mb-1.5">
                      8. Frame Rate (FPS)
                    </label>
                    <select
                      id="fps-select"
                      value={fps}
                      onChange={(e) => setFps(Number(e.target.value) as 24 | 30 | 60)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#1B1F27] border border-white/10 text-sm text-white focus:outline-none focus:border-[#00E676]"
                    >
                      <option value={24}>24 FPS (Fast)</option>
                      <option value={30}>30 FPS (Smooth)</option>
                      <option value={60}>60 FPS (Ultra Smooth)</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>
              </>
            )}

            {/* Primary Action Button (Visible on all viewports) */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={isRendering}
                onClick={handleCreateReel}
                className="flex-1 min-h-[52px] px-6 py-3 rounded-xl bg-[#00E676] hover:bg-[#19F08A] disabled:bg-slate-700 disabled:text-slate-400 text-[#05140B] font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>{isRendering ? 'Creating Reel...' : 'Create Auto-Cut Reel'}</span>
              </button>

              {isRendering && (
                <button
                  type="button"
                  onClick={handleCancelRender}
                  className="min-h-[52px] px-5 py-3 rounded-xl bg-red-600/20 border border-red-500/40 text-red-200 font-semibold text-sm hover:bg-red-600/30 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Live Monitor & Direct Video File Export */}
          <aside id="preview" className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
            <div className="bg-[#14171D] border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#00E676]" />
                  <span>{renderedReel ? 'Final Reel Ready' : `Live ${aspectRatio} Preview`}</span>
                </h2>
                <span className="text-xs text-slate-400 font-mono tabular-nums">
                  {renderedReel
                    ? `${renderedReel.ext.toUpperCase()} · ${formatBytes(renderedReel.sizeBytes)}`
                    : `${resolveCanvasDimensions(resolution, aspectRatio).join('×')} · ${fps}fps`}
                </span>
              </div>

              <div
                className={`w-full rounded-xl overflow-hidden bg-black border border-white/10 relative flex items-center justify-center ${
                  aspectRatio === '16:9'
                    ? 'max-w-full aspect-video'
                    : aspectRatio === '1:1'
                      ? 'max-w-[300px] aspect-square'
                      : aspectRatio === '4:5'
                        ? 'max-w-[290px] aspect-[4/5]'
                        : 'max-w-[280px] aspect-[9/16]'
                }`}
              >
                <canvas
                  ref={canvasRef}
                  className={`w-full h-full object-contain ${renderedReel ? 'hidden' : 'block'}`}
                />

                {renderedReel && (
                  <video
                    src={renderedReel.url}
                    controls
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                )}

                {!clips.length && !renderedReel && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center pointer-events-none">
                    <Play className="w-8 h-8 text-slate-600 mb-2" />
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Select photos or video clips to see a live preview here
                    </p>
                  </div>
                )}
              </div>

              {!renderedReel && !isRendering && (
                <button
                  type="button"
                  onClick={() => setIsLiveAnimating((p) => !p)}
                  className={`mt-3 min-h-[40px] px-4 py-1.5 rounded-xl font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                    isLiveAnimating
                      ? 'bg-amber-400/20 border border-amber-400/50 text-amber-200 hover:bg-amber-400/30'
                      : 'bg-[#1B1F27] border border-white/15 text-slate-200 hover:border-[#00E676]'
                  }`}
                >
                  {isLiveAnimating ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Live Preview</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#00E676]" />
                      <span>Play Live Preview</span>
                    </>
                  )}
                </button>
              )}

              <div className="w-full mt-4 space-y-2">
                {(isRendering || progressPct > 0) && (
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#00E676] transition-[width] duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                )}

                <p
                  className={`text-xs sm:text-sm text-center font-medium leading-relaxed ${
                    errorMsg ? 'text-red-400' : renderedReel ? 'text-[#00E676]' : 'text-amber-300'
                  }`}
                >
                  {progressMsg}
                </p>
              </div>

              {/* Actual Video File Share & Download Controls */}
              {renderedReel && (
                <div className="w-full mt-4 space-y-3">
                  <div className="p-3.5 rounded-xl bg-[#1B1F27] border border-white/10 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-200">
                        Share or Save MP4 Video
                      </span>
                      <span className="text-[11px] font-mono text-[#00E676] shrink-0">
                        {renderedReel.fastStartMp4
                          ? '.MP4 Ready'
                          : `.${renderedReel.ext.toUpperCase()}`}
                      </span>
                    </div>

                    {renderedReel.ext === 'webm' && (
                      <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
                        Note: This browser recorded .WEBM. Use an updated Chrome/Android WebView for native .MP4 export.
                      </div>
                    )}

                    {renderedReel.ext === 'mp4' && (renderedReel.durationSeconds || 0) > 30 && (
                      <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200 leading-relaxed">
                        Tip: WhatsApp Status limits direct video uploads to 30s on many devices. Select 30s or 15s for instant status sharing.
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleVideoSocialShare('WhatsApp Status', 'com.whatsapp')}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#25D366] hover:bg-[#2be070] text-[#05200f] font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
                      >
                        WhatsApp Status
                      </button>

                      <button
                        type="button"
                        onClick={() => handleVideoSocialShare('Instagram Reels', 'com.instagram.android')}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#E1306C] hover:bg-[#ea447c] text-white font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
                      >
                        Instagram Reel
                      </button>

                      <button
                        type="button"
                        onClick={() => handleVideoSocialShare('YouTube Shorts / TikTok', '')}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#252B36] border border-white/15 hover:bg-white/10 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Shorts / TikTok / All</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          saveReelToGallery(renderedReel).catch(() => {});
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-lg bg-[#00E676] hover:bg-[#19F08A] text-[#05140B] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Save MP4</span>
                      </button>
                    </div>

                    {shareUnsupportedHint && (
                      <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-100 leading-relaxed space-y-2.5">
                        <div>
                          {isRunningInIframe()
                            ? 'Direct share is blocked inside preview frames. Save the MP4 or open in a full browser tab:'
                            : 'Native share is unavailable in this container. Your MP4 is saved — upload directly from your gallery:'}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              saveReelToGallery(renderedReel).catch(() => {});
                            }}
                            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#00E676] text-[#05140B] font-bold text-[11px] cursor-pointer"
                          >
                            Save MP4 Video
                          </button>
                          <a
                            href="whatsapp://"
                            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#25D366] text-[#05200f] font-bold text-[11px] inline-flex items-center"
                          >
                            Open WhatsApp
                          </a>
                          {(isRunningInIframe() || isEmbeddedWebView()) && (
                            <a
                              href={isEmbeddedWebView() ? getExternalChromeLink() : window.location.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white font-semibold text-[11px] inline-flex items-center"
                            >
                              Open in Browser
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <AdSlot placement="sidebar" />
          </aside>
        </div>

        <div id="guide" className="mt-8 space-y-6">
          <AdSlot placement="main" />
          <SeoInfoSection />
        </div>
      </main>

      {/* Mobile Sticky Bottom CTA Bar (< 15% viewport height) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-[#0B0D10]/95 backdrop-blur-md border-t border-white/10">
        <div className="max-w-md mx-auto flex items-center gap-2">
          <button
            type="button"
            disabled={isRendering}
            onClick={handleCreateReel}
            className="flex-1 min-h-[48px] px-4 py-3 rounded-xl bg-[#00E676] active:scale-[0.99] disabled:bg-slate-700 disabled:text-slate-400 text-[#05140B] font-bold text-sm flex items-center justify-center gap-2 transition-transform cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {isRendering ? `Rendering (${progressPct}%)` : 'Create Auto-Cut Reel'}
            </span>
          </button>

          {isRendering && (
            <button
              type="button"
              onClick={handleCancelRender}
              className="min-h-[48px] px-4 py-3 rounded-xl bg-red-600/25 border border-red-500/40 text-red-200 font-semibold text-xs cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <footer className="border-t border-white/10 bg-[#0B0D10] py-4 px-4 sm:px-6 pb-20 lg:pb-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>Auto Reel Maker 24 — Global On-Device Video Studio</span>
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href="/guides/"
              className="text-slate-300 hover:text-[#00E676] underline underline-offset-4 transition-colors"
            >
              Tutorials
            </a>
            <a
              href="/about.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#00E676] underline underline-offset-4 transition-colors"
            >
              About &amp; Contact
            </a>
            <a
              href="/privacy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#00E676] underline underline-offset-4 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-[#00E676] underline underline-offset-4 transition-colors"
            >
              Terms of Use
            </a>
            <a
              href="mailto:vivek45876@gmail.com"
              className="text-slate-300 hover:text-[#00E676] underline underline-offset-4 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
