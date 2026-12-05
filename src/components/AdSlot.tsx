import React, { useEffect, useRef } from 'react';
import { isEmbeddedWebView } from '../lib/reelEngine';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  placement: 'main' | 'sidebar';
}

let adsenseScriptInjected = false;

function isAndroidNativeContainer(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as { AndroidDownloader?: unknown };
  return Boolean(win.AndroidDownloader) || isEmbeddedWebView();
}

function ensureAdsenseHead(clientId: string) {
  if (adsenseScriptInjected || typeof document === 'undefined' || !clientId) return;

  if (!document.querySelector('meta[name="google-adsense-account"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-adsense-account';
    meta.content = clientId;
    document.head.appendChild(meta);
  }

  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-autoreel-adsense="true"]',
  );
  if (existing) {
    adsenseScriptInjected = true;
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.dataset.autoreelAdsense = 'true';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
  adsenseScriptInjected = true;
}

/**
 * Loads Google AdSense verification tag & Auto Ads script on regular web browsers
 * whenever VITE_ADSENSE_CLIENT is set, while staying disabled inside Android WebViews.
 */
export const AdSenseHeadInit: React.FC = () => {
  const adsenseClient = (import.meta.env.VITE_ADSENSE_CLIENT || 'ca-pub-4483365410359526').trim();

  useEffect(() => {
    if (!adsenseClient || isAndroidNativeContainer()) return;
    ensureAdsenseHead(adsenseClient);
  }, [adsenseClient]);

  return null;
};

export const AdSlot: React.FC<AdSlotProps> = ({ placement }) => {
  const insRef = useRef<HTMLModElement | null>(null);
  const adsterraHostRef = useRef<HTMLDivElement | null>(null);

  const inAndroidApp = isAndroidNativeContainer();
  const adsenseClient = (import.meta.env.VITE_ADSENSE_CLIENT || 'ca-pub-4483365410359526').trim();
  const adsenseSlot =
    placement === 'sidebar'
      ? (import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR || '').trim()
      : (import.meta.env.VITE_ADSENSE_SLOT_MAIN || '').trim();
  const adsterraScriptUrl =
    placement === 'main' ? (import.meta.env.VITE_ADSTERRA_SCRIPT_URL || '').trim() : '';

  const hasAdSense = Boolean(!inAndroidApp && adsenseClient && adsenseSlot);
  const hasAdsterra = Boolean(!inAndroidApp && !hasAdSense && adsterraScriptUrl);

  useEffect(() => {
    if (!hasAdSense) return;
    ensureAdsenseHead(adsenseClient);
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not yet ready or blocked by browser extension
    }
  }, [hasAdSense, adsenseClient, adsenseSlot]);

  useEffect(() => {
    if (!hasAdsterra || !adsterraHostRef.current) return;
    const container = adsterraHostRef.current;
    container.innerHTML = '';
    const script = document.createElement('script');
    script.async = true;
    script.src = adsterraScriptUrl;
    container.appendChild(script);
    return () => {
      container.innerHTML = '';
    };
  }, [hasAdsterra, adsterraScriptUrl]);

  if (!hasAdSense && !hasAdsterra) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored advertisement"
      className="w-full rounded-2xl bg-[#14171D] border border-white/10 p-3 sm:p-4 overflow-hidden"
    >
      <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-2">
        Advertisement
      </div>

      {hasAdSense && (
        <ins
          ref={insRef}
          className="adsbygoogle block w-full"
          style={{ display: 'block', minHeight: placement === 'sidebar' ? '250px' : '90px' }}
          data-ad-client={adsenseClient}
          data-ad-slot={adsenseSlot}
          data-ad-format={placement === 'sidebar' ? 'rectangle' : 'auto'}
          data-full-width-responsive="true"
        />
      )}

      {hasAdsterra && (
        <div
          ref={adsterraHostRef}
          className="w-full min-h-[90px] flex items-center justify-center overflow-hidden"
        />
      )}
    </aside>
  );
};
