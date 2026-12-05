export type BuiltInBeatId = 'bhakti' | 'dholak' | 'lofi' | 'phonk' | 'birthday';
export type VoiceFxMode = 'clean' | 'studio' | 'deep' | 'fm';

export interface BuiltInBeatPreset {
  id: BuiltInBeatId;
  label: string;
  sub: string;
  bpm: number;
}

export const BUILTIN_BEATS: BuiltInBeatPreset[] = [
  { id: 'bhakti', label: 'Temple Bell & Flute', sub: 'Chime Bell + Flute · 92 BPM', bpm: 92 },
  { id: 'dholak', label: 'Festive Drum Beat', sub: 'Percussion + Clap · 118 BPM', bpm: 118 },
  { id: 'lofi', label: 'Love Lo-Fi Piano', sub: 'Warm Chords · 85 BPM', bpm: 85 },
  { id: 'phonk', label: 'Gym & Swag Bass', sub: 'Heavy 808 Drop · 132 BPM', bpm: 132 },
  { id: 'birthday', label: 'Happy Birthday Beat', sub: 'Party Synth · 112 BPM', bpm: 112 },
];

export function encodeAudioBufferToWavFile(buffer: AudioBuffer, fileName: string): File {
  const numChannels = Math.min(2, buffer.numberOfChannels || 1);
  const sampleRate = buffer.sampleRate || 44100;
  const numSamples = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numSamples * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const ch0 = buffer.getChannelData(0);
  const ch1 = numChannels > 1 ? buffer.getChannelData(1) : ch0;

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, ch === 0 ? ch0[i] : ch1[i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new File([arrayBuffer], fileName, { type: 'audio/wav' });
}

function getOfflineAudioCtor(): typeof OfflineAudioContext {
  const ctor =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;
  if (!ctor) {
    throw new Error('OfflineAudioContext is not supported in this browser.');
  }
  return ctor;
}

function createNoiseBuffer(ctx: BaseAudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buf = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buf;
}

function triggerKick(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freqStart: number,
  freqEnd: number,
  decay: number,
  gainVal: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freqStart, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(24, freqEnd), time + decay * 0.75);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(gainVal, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + decay);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + decay + 0.02);
}

function triggerNoiseHit(
  ctx: BaseAudioContext,
  noiseBuf: AudioBuffer,
  dest: AudioNode,
  time: number,
  hpFreq: number,
  duration: number,
  gainVal: number,
) {
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(hpFreq, time);
  filter.Q.setValueAtTime(1.4, time);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainVal, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  src.start(time);
  src.stop(time + duration + 0.02);
}

function triggerNote(
  ctx: BaseAudioContext,
  dest: AudioNode,
  time: number,
  freq: number,
  duration: number,
  type: OscillatorType,
  gainVal: number,
  attack = 0.015,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.linearRampToValueAtTime(gainVal, time + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + duration + 0.03);
}

export async function synthesizeBuiltInBeatFile(
  beatId: BuiltInBeatId,
  durationSeconds = 30,
): Promise<File> {
  const OfflineCtx = getOfflineAudioCtor();
  const sampleRate = 44100;
  const totalSamples = Math.ceil(durationSeconds * sampleRate);
  const offline = new OfflineCtx(2, totalSamples, sampleRate);

  const master = offline.createGain();
  master.gain.setValueAtTime(0.85, 0);
  master.connect(offline.destination);

  const noiseBuf = createNoiseBuffer(offline, 0.25);

  if (beatId === 'bhakti') {
    const step = 60 / 92;
    const bellScale = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25];
    const drone = [261.63, 392.0];
    drone.forEach((f) => {
      const o = offline.createOscillator();
      const g = offline.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f, 0);
      g.gain.setValueAtTime(0.11, 0);
      o.connect(g);
      g.connect(master);
      o.start(0);
      o.stop(durationSeconds);
    });
    for (let i = 0; i * step < durationSeconds - 0.1; i++) {
      const t = i * step;
      if (i % 2 === 0) triggerKick(offline, master, t, 115, 52, 0.26, 0.55);
      if (i % 4 === 0) {
        const bf = bellScale[(i / 4) % bellScale.length];
        triggerNote(offline, master, t, bf, 1.3, 'sine', 0.28, 0.006);
        triggerNote(offline, master, t, bf * 2, 0.9, 'triangle', 0.11, 0.005);
      }
      if (i % 2 === 1) {
        triggerNoiseHit(offline, noiseBuf, master, t, 6800, 0.09, 0.12);
      }
    }
  } else if (beatId === 'dholak') {
    const step = 60 / 118 / 2;
    const tumbi = [440, 493.88, 523.25, 587.33, 523.25, 493.88, 440, 392];
    for (let i = 0; i * step < durationSeconds - 0.1; i++) {
      const t = i * step;
      const m = i % 8;
      if (m === 0 || m === 3 || m === 6) {
        triggerKick(offline, master, t, 145, 56, 0.22, 0.78);
      }
      if (m === 2 || m === 4 || m === 7) {
        triggerNote(offline, master, t, 290, 0.11, 'triangle', 0.28, 0.004);
        triggerNoiseHit(offline, noiseBuf, master, t, 3600, 0.08, 0.22);
      }
      if (i % 2 === 0) {
        const nf = tumbi[(i / 2) % tumbi.length];
        triggerNote(offline, master, t, nf, 0.2, 'sawtooth', 0.08, 0.008);
      }
    }
  } else if (beatId === 'lofi') {
    const step = 60 / 85;
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ];
    for (let i = 0; i * step < durationSeconds - 0.1; i++) {
      const t = i * step;
      if (i % 4 === 0) {
        const ch = chords[(i / 4) % chords.length];
        ch.forEach((f, idx) => triggerNote(offline, master, t + idx * 0.04, f, step * 3.8, 'sine', 0.12, 0.04));
      }
      if (i % 2 === 0) triggerKick(offline, master, t, 105, 45, 0.24, 0.55);
      else triggerNoiseHit(offline, noiseBuf, master, t, 2200, 0.1, 0.16);
      triggerNoiseHit(offline, noiseBuf, master, t + step * 0.5, 7200, 0.04, 0.06);
    }
  } else if (beatId === 'phonk') {
    const step = 60 / 132 / 2;
    const cowbell = [587.33, 587.33, 698.46, 587.33, 523.25, 587.33, 783.99, 698.46];
    for (let i = 0; i * step < durationSeconds - 0.1; i++) {
      const t = i * step;
      const m = i % 8;
      if (m === 0 || m === 3 || m === 5) {
        triggerKick(offline, master, t, 160, 36, 0.3, 0.92);
      }
      if (m === 2 || m === 6) {
        triggerNoiseHit(offline, noiseBuf, master, t, 2600, 0.11, 0.28);
      }
      if (i % 2 === 0) {
        const cf = cowbell[(i / 2) % cowbell.length];
        triggerNote(offline, master, t, cf, 0.18, 'square', 0.11, 0.004);
      }
    }
  } else {
    // Happy Birthday party synth loop
    const step = 60 / 112;
    const melody = [
      392, 392, 440, 392, 523.25, 493.88,
      392, 392, 440, 392, 587.33, 523.25,
      392, 392, 783.99, 659.25, 523.25, 493.88, 440,
      698.46, 698.46, 659.25, 523.25, 587.33, 523.25,
    ];
    for (let i = 0; i * step < durationSeconds - 0.1; i++) {
      const t = i * step;
      const nf = melody[i % melody.length];
      triggerNote(offline, master, t, nf, step * 0.85, 'triangle', 0.2, 0.01);
      if (i % 2 === 0) triggerKick(offline, master, t, 130, 52, 0.22, 0.6);
      else triggerNoiseHit(offline, noiseBuf, master, t, 4200, 0.08, 0.14);
    }
  }

  const rendered = await offline.startRendering();
  const preset = BUILTIN_BEATS.find((b) => b.id === beatId);
  return encodeAudioBufferToWavFile(rendered, `AutoReel_${preset?.id || 'beat'}.wav`);
}

function createStudioEchoImpulse(ctx: BaseAudioContext, seconds = 1.15): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < len; i++) {
      const decay = Math.pow(1 - i / len, 2.8);
      data[i] = (Math.random() * 2 - 1) * decay * 0.35;
    }
  }
  return impulse;
}

async function decodeFileToAudioBuffer(
  file: File,
  audioCtx: AudioContext,
): Promise<AudioBuffer | null> {
  try {
    const raw = await file.arrayBuffer();
    return await audioCtx.decodeAudioData(raw);
  } catch {
    return null;
  }
}

export async function mixReelAudioTrack(params: {
  sampleRate: number;
  durationSeconds: number;
  audioFile: File | null;
  audioStartOffset: number;
  audioEndOffset?: number;
  audioFadeOut: boolean;
  voiceFile?: File | null;
  voiceFx?: VoiceFxMode;
  keepVideoAudio?: boolean;
  clipAudioWindows?: Array<{ file: File; startAtReelSec: number; clipTrimStart: number; spanSec: number; speed: number }>;
}): Promise<AudioBuffer | null> {
  const {
    sampleRate,
    durationSeconds,
    audioFile,
    audioStartOffset,
    audioEndOffset,
    audioFadeOut,
    voiceFile,
    voiceFx = 'studio',
    keepVideoAudio = false,
    clipAudioWindows = [],
  } = params;

  const hasAny = Boolean(audioFile || voiceFile || (keepVideoAudio && clipAudioWindows.length > 0));
  if (!hasAny) return null;

  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) return null;

  const tempCtx = new AudioContextCtor();
  let bgDecoded: AudioBuffer | null = null;
  let voiceDecoded: AudioBuffer | null = null;
  const videoAudios: Array<{
    buf: AudioBuffer;
    startAtReelSec: number;
    clipTrimStart: number;
    spanSec: number;
    speed: number;
  }> = [];

  try {
    if (audioFile) {
      bgDecoded = await decodeFileToAudioBuffer(audioFile, tempCtx);
    }
    if (voiceFile) {
      voiceDecoded = await decodeFileToAudioBuffer(voiceFile, tempCtx);
    }
    if (keepVideoAudio && clipAudioWindows.length > 0) {
      const cache = new Map<File, AudioBuffer | null>();
      for (const win of clipAudioWindows) {
        let buf = cache.get(win.file);
        if (buf === undefined) {
          buf = await decodeFileToAudioBuffer(win.file, tempCtx);
          cache.set(win.file, buf);
        }
        if (buf) {
          videoAudios.push({
            buf,
            startAtReelSec: win.startAtReelSec,
            clipTrimStart: win.clipTrimStart,
            spanSec: win.spanSec,
            speed: win.speed,
          });
        }
      }
    }
  } finally {
    await tempCtx.close().catch(() => {});
  }

  if (!bgDecoded && !voiceDecoded && videoAudios.length === 0) {
    return null;
  }

  const OfflineCtx = getOfflineAudioCtor();
  const totalSamples = Math.max(sampleRate, Math.ceil(durationSeconds * sampleRate));
  const offline = new OfflineCtx(2, totalSamples, sampleRate);

  const master = offline.createGain();
  master.gain.setValueAtTime(1, 0);
  if (audioFadeOut && durationSeconds > 2) {
    master.gain.setValueAtTime(1, Math.max(0, durationSeconds - 1.5));
    master.gain.linearRampToValueAtTime(0.02, durationSeconds);
  }
  master.connect(offline.destination);

  // 1. Background music with automatic ducking when Voice Shayari is present
  if (bgDecoded) {
    const bgGain = offline.createGain();
    const baseBgVol = voiceDecoded ? 0.88 : 1.0;
    bgGain.gain.setValueAtTime(baseBgVol, 0);

    if (voiceDecoded) {
      // Smoothly duck background music to 22% during spoken voice shayari, then fade back to 88%
      const vLen = Math.min(durationSeconds - 0.1, voiceDecoded.duration);
      const duckStart = 0.08;
      const duckEnd = Math.min(durationSeconds, duckStart + vLen);
      bgGain.gain.setValueAtTime(baseBgVol, 0);
      bgGain.gain.linearRampToValueAtTime(0.22, Math.min(durationSeconds, duckStart + 0.18));
      bgGain.gain.setValueAtTime(0.22, Math.max(duckStart + 0.2, duckEnd - 0.1));
      if (duckEnd + 0.45 < durationSeconds) {
        bgGain.gain.linearRampToValueAtTime(0.88, duckEnd + 0.45);
      }
    } else if (keepVideoAudio && videoAudios.length > 0) {
      bgGain.gain.setValueAtTime(0.58, 0);
    }

    bgGain.connect(master);

    const segStart = Math.max(0, Math.min(Math.max(0, bgDecoded.duration - 0.5), audioStartOffset || 0));
    const rawEnd =
      audioEndOffset && audioEndOffset > segStart + 0.5 ? audioEndOffset : bgDecoded.duration;
    const segEnd = Math.min(bgDecoded.duration, Math.max(segStart + 0.5, rawEnd));
    const segLen = Math.max(0.5, segEnd - segStart);

    let t = 0;
    while (t < durationSeconds - 0.01) {
      const src = offline.createBufferSource();
      src.buffer = bgDecoded;
      const playLen = Math.min(segLen, durationSeconds - t);
      src.connect(bgGain);
      src.start(t, segStart, playLen);
      t += playLen;
    }
  }

  // 2. Original Video Clips Audio Track (when keepVideoAudio = true)
  if (videoAudios.length > 0) {
    const vidMixGain = offline.createGain();
    vidMixGain.gain.setValueAtTime(voiceDecoded ? 0.5 : 0.95, 0);
    vidMixGain.connect(master);

    for (const va of videoAudios) {
      if (va.startAtReelSec >= durationSeconds) continue;
      const src = offline.createBufferSource();
      src.buffer = va.buf;
      src.playbackRate.setValueAtTime(Math.max(0.5, Math.min(2, va.speed || 1)), va.startAtReelSec);
      const maxOutLen = Math.min(va.spanSec, durationSeconds - va.startAtReelSec);
      const sourceReadLen = Math.min(
        Math.max(0.1, va.buf.duration - va.clipTrimStart),
        maxOutLen * (va.speed || 1),
      );
      if (sourceReadLen > 0.05) {
        src.connect(vidMixGain);
        src.start(va.startAtReelSec, va.clipTrimStart, sourceReadLen);
      }
    }
  }

  // 3. Voice Shayari Track + Studio FX (Clean / Studio Echo / Deep Hero / FM Radio)
  if (voiceDecoded) {
    const vSrc = offline.createBufferSource();
    vSrc.buffer = voiceDecoded;

    const vGain = offline.createGain();
    vGain.gain.setValueAtTime(1.18, 0);
    vGain.connect(master);

    if (voiceFx === 'studio') {
      const dry = offline.createGain();
      dry.gain.setValueAtTime(0.92, 0);
      const wet = offline.createGain();
      wet.gain.setValueAtTime(0.32, 0);
      const conv = offline.createConvolver();
      conv.buffer = createStudioEchoImpulse(offline, 1.1);
      vSrc.connect(dry);
      dry.connect(vGain);
      vSrc.connect(conv);
      conv.connect(wet);
      wet.connect(vGain);
    } else if (voiceFx === 'deep') {
      vSrc.playbackRate.setValueAtTime(0.92, 0);
      const bassShelf = offline.createBiquadFilter();
      bassShelf.type = 'lowshelf';
      bassShelf.frequency.setValueAtTime(240, 0);
      bassShelf.gain.setValueAtTime(7.5, 0);
      vSrc.connect(bassShelf);
      bassShelf.connect(vGain);
    } else if (voiceFx === 'fm') {
      const bp = offline.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1450, 0);
      bp.Q.setValueAtTime(0.75, 0);
      const boost = offline.createGain();
      boost.gain.setValueAtTime(1.35, 0);
      vSrc.connect(bp);
      bp.connect(boost);
      boost.connect(vGain);
    } else {
      vSrc.connect(vGain);
    }

    const startOffset = durationSeconds > 1.2 ? 0.08 : 0;
    const maxPlay = Math.max(0.2, durationSeconds - startOffset);
    vSrc.start(startOffset, 0, Math.min(voiceDecoded.duration, maxPlay));
  }

  return offline.startRendering();
}
