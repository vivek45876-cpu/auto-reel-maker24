import React from 'react';
import { Film, Music, ShieldCheck, Sliders, Sparkles, Smartphone } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Music,
    title: 'Beat-Synced Auto Cuts',
    body: 'Drop any custom song from your device. AutoReel Maker Pro scans the waveform and BPM so photo and video cuts hit right on the beat.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Watermark & Private',
    body: 'Every reel exports clean without forced branding. Your photos, clips, music, and voiceovers are processed locally on your device.',
  },
  {
    icon: Sliders,
    title: 'Pro Timeline & Grading',
    body: 'Trim and split clips, adjust clip speed, mix mic voiceover with automatic music ducking, and apply 22 transitions, speed ramps, and cinema LUTs.',
  },
  {
    icon: Smartphone,
    title: 'Ready for Every Platform',
    body: 'Export crisp MP4 videos in 9:16 vertical for Reels, Shorts, and WhatsApp Status, plus 4:5 portrait, 1:1 square, or 16:9 widescreen.',
  },
];

const FAQS = [
  {
    q: 'Does AutoReel Maker Pro add a watermark to exported videos?',
    a: 'No. Every MP4 export is completely free of watermarks. You can optionally add your own @handle tag if you want credit on social platforms.',
  },
  {
    q: 'Are my photos, clips, and custom songs uploaded to any server?',
    a: 'No. Rendering happens directly inside your browser or Android device using on-device hardware encoding, keeping your personal media private.',
  },
  {
    q: 'How do I make a beat-synced reel from photos and music?',
    a: 'Choose a Trending Style or Pro Theme, pick photos or video clips from your gallery, select your custom audio track, and tap Create Auto-Cut Reel.',
  },
  {
    q: 'Can I install this studio like a mobile app?',
    a: 'Yes. On Chrome or Edge, tap Install App in the top bar (or Add to Home Screen on iOS/Android) to launch AutoReel Maker Pro full-screen anytime.',
  },
];

export const SeoInfoSection: React.FC = () => {
  return (
    <section
      aria-labelledby="seo-guide-heading"
      className="mt-10 pt-8 border-t border-white/10 space-y-8"
    >
      <div className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#00E676]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Online Beat-Sync Reel Editor</span>
        </div>
        <h2
          id="seo-guide-heading"
          className="font-display text-xl sm:text-2xl font-bold text-white"
        >
          Make Beat-Synced Vertical Reels Without Watermark
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          AutoReel Maker Pro turns your photos, video clips, and favorite music tracks into
          share-ready vertical MP4 reels in seconds. Built for creators, small businesses, and
          storytellers who want fast auto-cut editing without desktop software or cloud uploads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-2xl bg-[#14171D] border border-white/10 p-4 space-y-2"
            >
              <div className="w-9 h-9 rounded-xl bg-[#00E676]/15 border border-[#00E676]/30 flex items-center justify-center text-[#00E676]">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.body}</p>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#14171D] border border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#00E676]" />
          <h2 className="text-base sm:text-lg font-bold text-white">
            How to Create a Reel in 3 Simple Steps
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300">
          <li className="rounded-xl bg-[#1B1F27] border border-white/10 p-4 space-y-1">
            <div className="font-mono text-xs font-bold text-[#00E676]">STEP 01</div>
            <div className="font-semibold text-white">Add Photos &amp; Video Clips</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Select multiple photos or short video clips from your phone or PC, reorder scenes, or
              trim exact start and end timestamps.
            </p>
          </li>
          <li className="rounded-xl bg-[#1B1F27] border border-white/10 p-4 space-y-1">
            <div className="font-mono text-xs font-bold text-[#00E676]">STEP 02</div>
            <div className="font-semibold text-white">Sync Custom Music &amp; Captions</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pick a Trending Style or Pro Theme, choose a custom song segment on the waveform, and
              customize kinetic captions or voiceover.
            </p>
          </li>
          <li className="rounded-xl bg-[#1B1F27] border border-white/10 p-4 space-y-1">
            <div className="font-mono text-xs font-bold text-[#00E676]">STEP 03</div>
            <div className="font-semibold text-white">Export Clean MP4 &amp; Share</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Tap Create Auto-Cut Reel to render your MP4 in 540p, 720p HD, or 1080p Full HD and
              save or share to Reels, Shorts, and WhatsApp.
            </p>
          </li>
        </ol>
      </div>

      <div className="space-y-3">
        <h2 className="text-base sm:text-lg font-bold text-white">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl bg-[#14171D] border border-white/10 p-4 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-semibold text-white">{item.q}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
