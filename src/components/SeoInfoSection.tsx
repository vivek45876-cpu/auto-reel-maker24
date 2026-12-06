import React from 'react';
import { ArrowRight, BookOpen, Film, Music, ShieldCheck, Sliders, Smartphone } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Music,
    title: 'Beat-Synced Auto Cuts',
    body: 'Import any MP3, WAV, or M4A song from your device. Auto Reel Maker 24 inspects the waveform transients and BPM so photo and clip cuts land cleanly on the beat.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Watermark & On-Device',
    body: 'Every MP4 export stays completely free of forced branding. Photos, clips, music, and voiceovers are processed locally in your browser without cloud uploads.',
  },
  {
    icon: Sliders,
    title: 'Pro Timeline & Grading',
    body: 'Trim and split individual scenes, adjust playback speed, mix microphone voiceovers with automatic music ducking, and apply 22 transitions, speed ramps, and 8 cinema LUTs.',
  },
  {
    icon: Smartphone,
    title: 'Multi-Platform MP4 Ready',
    body: 'Render crisp H.264 MP4 files in 9:16 vertical for Instagram Reels, YouTube Shorts, and WhatsApp Status, alongside 4:5 portrait, 1:1 square, and 16:9 widescreen.',
  },
];

const EXPORT_SPECS = [
  {
    platform: 'Instagram Reels',
    ratio: '9:16',
    resolution: '1080 × 1920',
    fps: '30 / 60 fps',
    duration: '15s – 60s',
    notes: 'Keep captions inside the center 65% safe zone above bottom buttons.',
  },
  {
    platform: 'YouTube Shorts',
    ratio: '9:16',
    resolution: '1080 × 1920',
    fps: '30 / 60 fps',
    duration: '15s – 60s',
    notes: 'Export 1080p MP4 with -14 LUFS balanced music and voiceover.',
  },
  {
    platform: 'WhatsApp Status',
    ratio: '9:16',
    resolution: '720 × 1280',
    fps: '30 fps',
    duration: '15s – 30s',
    notes: 'Stay at 30s or shorter so WhatsApp does not split audio mid-beat.',
  },
  {
    platform: 'Instagram Feed',
    ratio: '4:5',
    resolution: '1080 × 1350',
    fps: '30 fps',
    duration: '10s – 45s',
    notes: 'Maximizes vertical screen space in main photo/video feeds.',
  },
  {
    platform: 'Widescreen Video',
    ratio: '16:9',
    resolution: '1920 × 1080',
    fps: '30 / 60 fps',
    duration: '15s – 90s',
    notes: 'Best for horizontal travel recaps, YouTube intros, and desktop playback.',
  },
];

const FEATURED_GUIDES = [
  {
    category: 'Editing Workflow · 6 min read',
    title: 'Complete Guide to Beat-Synced Reel Editing & Scene Pacing',
    summary:
      'Learn how BPM matching, waveform cut markers, 3-second opening hooks, and transition restraint turn casual photos into engaging vertical reels.',
    href: '/guides/beat-sync-reel-editing-guide.html',
  },
  {
    category: 'Export & Codecs · 6 min read',
    title: 'Best MP4 Export Settings for Reels, Shorts & WhatsApp Status',
    summary:
      'Compare H.264 MP4 faststart muxing vs WebM, 30 fps vs 60 fps trade-offs, and safe framing so social platforms preserve sharp video detail.',
    href: '/guides/mp4-export-settings-reels-shorts-whatsapp.html',
  },
  {
    category: 'Audio & Captions · 5 min read',
    title: 'Voiceover Mixing, Auto Music Ducking & Kinetic Captions',
    summary:
      'Record clean narration without studio gear, balance background songs with automatic ducking, and place readable captions outside platform overlays.',
    href: '/guides/voiceover-audio-ducking-captions-guide.html',
  },
  {
    category: 'Technology & Privacy · 5 min read',
    title: 'How On-Device Browser MP4 Rendering Protects Your Media',
    summary:
      'See how hardware WebCodecs, HTML5 Canvas compositing, and local Web Audio mixing export MP4 reels right on your device with zero uploads.',
    href: '/guides/on-device-video-rendering-privacy.html',
  },
];

const FAQS = [
  {
    q: 'Does Auto Reel Maker 24 add a watermark to exported videos?',
    a: 'No. Every MP4 export is completely free of watermarks. You can optionally enter your own @handle credit inside the studio if you want attribution on social platforms.',
  },
  {
    q: 'Are my photos, clips, and custom songs uploaded to any server?',
    a: 'No. All timeline editing, waveform beat detection, color grading, and MP4 encoding happen locally inside your browser or Android container, keeping personal files private.',
  },
  {
    q: 'How do I make a beat-synced reel from photos and music?',
    a: 'Choose a Trending Style or Pro Theme, pick multiple photos or video clips from your gallery, select your custom audio track on the waveform trimmer, and tap Create Auto-Cut Reel.',
  },
  {
    q: 'Why does WhatsApp Status trim videos longer than 30 seconds?',
    a: 'WhatsApp enforces a 30-second cap per Status segment on most devices. Select the 15s or 30s preset before exporting so your story and music ending fit cleanly in one clip.',
  },
  {
    q: 'What is the difference between 720p HD and 1080p Full HD exports?',
    a: '720p HD exports quickly, uses less phone RAM, and uploads cleanly on WhatsApp Status. 1080p Full HD delivers maximum crispness for Instagram Reels and YouTube Shorts.',
  },
  {
    q: 'How does automatic music ducking work with voiceovers?',
    a: 'When you record or mix a voiceover, Auto Reel Maker 24 lowers the background music volume automatically during spoken phrases and brings the music back up during pauses.',
  },
  {
    q: 'Why should I export as H.264 .mp4 instead of .webm?',
    a: 'H.264 MP4 with faststart metadata is universally supported across Instagram, YouTube Shorts, WhatsApp, Android Gallery, and iOS Photos, whereas .webm is often rejected by mobile social apps.',
  },
  {
    q: 'Can I install Auto Reel Maker 24 like a mobile app?',
    a: 'Yes. In Chrome or Edge, tap Install App in the top bar (or Add to Home Screen on iOS and Android) to open the studio full-screen anytime.',
  },
];

export const SeoInfoSection: React.FC = () => {
  return (
    <section
      aria-labelledby="seo-guide-heading"
      className="mt-12 pt-10 border-t border-white/10 space-y-10"
    >
      <div className="space-y-3 max-w-3xl">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#00E676]">
          Creator Handbook &amp; Editing Guide
        </div>
        <h2
          id="seo-guide-heading"
          className="font-display text-2xl sm:text-3xl font-bold text-white text-balance"
        >
          Make Beat-Synced Vertical Reels Without Watermark
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Auto Reel Maker 24 is an on-device vertical video editing studio built for creators, small
          businesses, educators, and everyday storytellers. Combine photos, short video clips,
          custom music waveforms, spoken voiceovers, and kinetic captions into share-ready MP4
          videos—without desktop editing suites, account walls, or cloud uploads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-2xl bg-[#14171D] border border-white/10 p-5 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-[#00E676]/15 border border-[#00E676]/30 flex items-center justify-center text-[#00E676]">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.body}</p>
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#14171D] border border-white/10 p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-2">
          <Film className="w-4 h-4 text-[#00E676]" />
          <h2 className="text-lg sm:text-xl font-bold text-white">
            How to Create a Beat-Synced Reel in 3 Steps
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs sm:text-sm text-slate-300">
          <li className="pt-3 border-t border-white/10 space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#00E676]">01 · Media Selection</div>
            <div className="font-semibold text-white">Add Photos &amp; Video Clips</div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Import photos and clips from your phone or desktop. Arrange scene order, trim exact
              clip start and end points, rotate orientation, or split longer clips into dynamic cuts.
            </p>
          </li>
          <li className="pt-3 border-t border-white/10 space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#00E676]">02 · Rhythm &amp; Style</div>
            <div className="font-semibold text-white">Sync Music, LUTs &amp; Captions</div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Pick a 1-Tap Trending Style or customize transitions, cinema color LUTs, and speed
              ramps. Trim your song waveform to start right at the beat drop and layer readable
              captions or voiceover narration.
            </p>
          </li>
          <li className="pt-3 border-t border-white/10 space-y-1.5">
            <div className="font-mono text-xs font-semibold text-[#00E676]">03 · Clean Export</div>
            <div className="font-semibold text-white">Render MP4 &amp; Publish</div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Export hardware-encoded MP4 video in 540p, 720p HD, or 1080p Full HD at 30 or 60 fps
              and share straight to Instagram Reels, YouTube Shorts, or WhatsApp Status.
            </p>
          </li>
        </ol>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <article className="lg:col-span-7 rounded-2xl bg-[#14171D] border border-white/10 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Platform Export Specifications &amp; Safe Zones
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Matching your export dimensions and frame rate to each social network prevents harsh
            re-compression blur and keeps captions visible above bottom action overlays.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-200">
                  <th className="py-2.5 pr-3 font-semibold">Platform</th>
                  <th className="py-2.5 px-3 font-semibold">Ratio</th>
                  <th className="py-2.5 px-3 font-semibold">Resolution</th>
                  <th className="py-2.5 px-3 font-semibold">Frame Rate</th>
                  <th className="py-2.5 pl-3 font-semibold">Target Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-mono tabular-nums text-xs text-slate-300">
                {EXPORT_SPECS.map((spec) => (
                  <tr key={spec.platform}>
                    <td className="py-2.5 pr-3 font-sans font-semibold text-white">
                      {spec.platform}
                    </td>
                    <td className="py-2.5 px-3">{spec.ratio}</td>
                    <td className="py-2.5 px-3">{spec.resolution}</td>
                    <td className="py-2.5 px-3">{spec.fps}</td>
                    <td className="py-2.5 pl-3">{spec.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="lg:col-span-5 rounded-2xl bg-[#14171D] border border-white/10 p-5 sm:p-6 space-y-3.5">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Pacing, Voiceover &amp; Visual Clarity Tips
          </h2>
          <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              <strong className="text-white">Start with your strongest frame:</strong> Viewers
              decide within the first 2 seconds whether to keep watching. Lead with bright motion or
              a clear 3-word hook headline in the center-upper safe zone.
            </p>
            <p>
              <strong className="text-white">Match cut speed to tempo:</strong> Use brisk 0.35s–0.7s
              photo switches on high-BPM drops and longer 1.5s–2.2s holds for slower acoustic
              storytelling.
            </p>
            <p>
              <strong className="text-white">Keep narration clear over music:</strong> Record
              voiceovers in a quiet room and keep auto music ducking enabled so spoken lines stay
              crisp on smartphone speakers without harsh volume spikes.
            </p>
          </div>
        </article>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#00E676]" />
              <span>In-Depth Creator Tutorials</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Full step-by-step articles on pacing, export quality, audio mixing, and local privacy.
            </p>
          </div>
          <a
            href="/guides/"
            className="text-xs sm:text-sm font-semibold text-[#00E676] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Browse all guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURED_GUIDES.map((guide) => (
            <article
              key={guide.href}
              className="rounded-2xl bg-[#14171D] border border-white/10 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-xs text-slate-400">{guide.category}</div>
                <h3 className="text-base font-bold text-white leading-snug">{guide.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{guide.summary}</p>
              </div>
              <a
                href={guide.href}
                className="text-xs sm:text-sm font-semibold text-[#00E676] hover:underline inline-flex items-center gap-1 w-fit"
              >
                <span>Read article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-white">
          Frequently Asked Questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl bg-[#14171D] border border-white/10 p-4 space-y-1.5"
            >
              <h3 className="text-xs sm:text-sm font-semibold text-white">{item.q}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
