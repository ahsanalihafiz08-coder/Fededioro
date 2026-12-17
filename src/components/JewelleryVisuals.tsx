import React from 'react';
import { DiamondShape, MetalOption, Product, RingSetting } from '../types/jewellery';

/* 1. Minimal Line-Art Ring Setting Icons (Section 05) */
export const RingSettingLineIcon: React.FC<{ setting: RingSetting; className?: string }> = ({
  setting,
  className = 'w-9 h-9',
}) => {
  const stroke = 'currentColor';
  switch (setting) {
    case 'Solitaire':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="29" r="12" stroke={stroke} strokeWidth="1.4" />
          <polygon points="24,8 29,14 24,18 19,14" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="19" y1="14" x2="29" y2="14" stroke={stroke} strokeWidth="1.1" />
        </svg>
      );
    case 'Halo':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="11" stroke={stroke} strokeWidth="1.4" />
          <circle cx="24" cy="14" r="6.5" stroke={stroke} strokeWidth="1.3" strokeDasharray="1.8 1.8" />
          <circle cx="24" cy="14" r="3.4" stroke={stroke} strokeWidth="1.3" />
        </svg>
      );
    case 'Side Stone':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 30a12 12 0 1 0 24 0" stroke={stroke} strokeWidth="1.4" />
          <path d="M12 30a12 12 0 0 1 4-9" stroke={stroke} strokeWidth="1.4" />
          <path d="M36 30a12 12 0 0 0-4-9" stroke={stroke} strokeWidth="1.4" />
          <polygon points="24,9 28.5,14 24,18.5 19.5,14" stroke={stroke} strokeWidth="1.4" />
          <circle cx="15.5" cy="18.5" r="2" stroke={stroke} strokeWidth="1.2" />
          <circle cx="32.5" cy="18.5" r="2" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'Trilogy':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M12 31a12 12 0 1 0 24 0" stroke={stroke} strokeWidth="1.4" />
          <polygon points="24,8 28.5,13.5 24,18 19.5,13.5" stroke={stroke} strokeWidth="1.4" />
          <polygon points="15,13 18,16.5 15,20 12,16.5" stroke={stroke} strokeWidth="1.25" />
          <polygon points="33,13 36,16.5 33,20 30,16.5" stroke={stroke} strokeWidth="1.25" />
        </svg>
      );
    case 'Under Halo':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="11" stroke={stroke} strokeWidth="1.4" />
          <polygon points="24,8 30,13 24,17 18,13" stroke={stroke} strokeWidth="1.4" />
          <path d="M18.5 17.5h11" stroke={stroke} strokeWidth="1.3" strokeDasharray="1.5 1.5" />
        </svg>
      );
    case 'Toi-et-Moi':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M14 24a11 11 0 1 0 20 0" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="19.5" cy="14" rx="3.4" ry="5.5" transform="rotate(-15 19.5 14)" stroke={stroke} strokeWidth="1.35" />
          <rect x="25.5" y="10" width="6" height="8" rx="1" transform="rotate(12 28.5 14)" stroke={stroke} strokeWidth="1.35" />
        </svg>
      );
    case 'Gemstone':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="30" r="11" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="24" cy="14" rx="5.5" ry="4" fill="#C6A46A" fillOpacity="0.22" stroke={stroke} strokeWidth="1.4" />
          <circle cx="15" cy="16" r="1.5" stroke={stroke} strokeWidth="1.2" />
          <circle cx="33" cy="16" r="1.5" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
  }
};

/* 2. Geometric Diamond Shape Line-Art Icons (Section 07) */
export const DiamondShapeLineIcon: React.FC<{ shape: DiamondShape; className?: string }> = ({
  shape,
  className = 'w-8 h-8',
}) => {
  const s = 'currentColor';
  switch (shape) {
    case 'Round':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="13" stroke={s} strokeWidth="1.35" />
          <polygon points="20,11 26.5,14.5 29,20 26.5,25.5 20,29 13.5,25.5 11,20 13.5,14.5" stroke={s} strokeWidth="1" />
          <path d="M20 7v4M20 29v4M7 20h4M29 20h4M11 11l2.5 3.5M29 11l-2.5 3.5M11 29l2.5-3.5M29 29l-2.5-3.5" stroke={s} strokeWidth="0.9" />
        </svg>
      );
    case 'Oval':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <ellipse cx="20" cy="20" rx="9.5" ry="13.5" stroke={s} strokeWidth="1.35" />
          <ellipse cx="20" cy="20" rx="5.5" ry="8.5" stroke={s} strokeWidth="1" />
          <path d="M20 6.5v5M20 28.5v5M10.5 20h4M25.5 20h4M13 10.5l3 3.5M27 10.5l-3 3.5M13 29.5l3-3.5M27 29.5l-3-3.5" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Emerald':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="14,6.5 26,6.5 30,10.5 30,29.5 26,33.5 14,33.5 10,29.5 10,10.5" stroke={s} strokeWidth="1.35" />
          <polygon points="16,10.5 24,10.5 26.5,13 26.5,27 24,29.5 16,29.5 13.5,27 13.5,13" stroke={s} strokeWidth="1" />
          <rect x="16.5" y="13.5" width="7" height="13" stroke={s} strokeWidth="0.85" />
          <path d="M10 10.5l6.5 3M30 10.5l-6.5 3M10 29.5l6.5-3M30 29.5l-6.5-3" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Pear':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 6C20 6 30 16.5 30 24a10 10 0 1 1-20 0C10 16.5 20 6 20 6Z" stroke={s} strokeWidth="1.35" />
          <path d="M20 11.5C20 11.5 26 18 26 23.5a6 6 0 1 1-12 0C14 18 20 11.5 20 11.5Z" stroke={s} strokeWidth="0.95" />
          <path d="M20 6v5.5M20 29.5V34M11 23h3M26 23h3" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Radiant':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="13,7 27,7 30.5,10.5 30.5,29.5 27,33 13,33 9.5,29.5 9.5,10.5" stroke={s} strokeWidth="1.35" />
          <polygon points="15.5,12 24.5,12 26,13.5 26,26.5 24.5,28 15.5,28 14,26.5 14,13.5" stroke={s} strokeWidth="1" />
          <path d="M13 7l7 13M27 7l-7 13M13 33l7-13M27 33l-7-13M9.5 20H14M26 20h4.5" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Princess':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="8.5" y="8.5" width="23" height="23" rx="1" stroke={s} strokeWidth="1.35" />
          <rect x="13" y="13" width="14" height="14" stroke={s} strokeWidth="1" />
          <path d="M8.5 8.5l23 23M31.5 8.5l-23 23M20 8.5V13M20 27v4.5M8.5 20H13M27 20h4.5" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Marquise':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M20 5.5C27 11.5 29 15.5 29 20s-2 8.5-9 14.5C13 28.5 11 24.5 11 20s2-8.5 9-14.5Z" stroke={s} strokeWidth="1.35" />
          <path d="M20 11C24 15 25 17.5 25 20s-1 5-5 9c-4-4-5-6.5-5-9s1-5 5-9Z" stroke={s} strokeWidth="0.95" />
          <path d="M20 5.5V11M20 29v5.5M11 20h4M25 20h4" stroke={s} strokeWidth="0.85" />
        </svg>
      );
    case 'Heart':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 33.5C20 33.5 7.5 25.5 7.5 16.2C7.5 11.5 11 8.5 14.8 8.5C17.2 8.5 19.1 9.8 20 11.5C20.9 9.8 22.8 8.5 25.2 8.5C29 8.5 32.5 11.5 32.5 16.2C32.5 25.5 20 33.5 20 33.5Z"
            stroke={s}
            strokeWidth="1.35"
          />
          <path
            d="M20 28C20 28 11.5 22.2 11.5 16.4C11.5 13.7 13.4 12 15.5 12C17.4 12 19.1 13.3 20 14.8C20.9 13.3 22.6 12 24.5 12C26.6 12 28.5 13.7 28.5 16.4C28.5 22.2 20 28 20 28Z"
            stroke={s}
            strokeWidth="0.9"
          />
        </svg>
      );
    case 'Cushion':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="8.5" y="8.5" width="23" height="23" rx="6.5" stroke={s} strokeWidth="1.35" />
          <rect x="13" y="13" width="14" height="14" rx="3.5" stroke={s} strokeWidth="1" />
          <path d="M11 11l4 4M29 11l-4 4M11 29l4-4M29 29l-4-4M20 8.5V13M20 27v4.5M8.5 20H13M27 20h4.5" stroke={s} strokeWidth="0.85" />
        </svg>
      );
  }
};

/* 2B. Resilient External & Local Image with Shared Recovery Hub & Async Decoding */
const RETRY_DELAYS_MS = [450, 1200, 2600, 4800];

const recoveryCallbacks = new Set<() => void>();
let globalRecoveryAttached = false;

function notifyRecoverySubscribers() {
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return;
  recoveryCallbacks.forEach((cb) => cb());
}

function subscribeRecovery(cb: () => void): () => void {
  recoveryCallbacks.add(cb);
  if (!globalRecoveryAttached && typeof window !== 'undefined') {
    window.addEventListener('online', notifyRecoverySubscribers);
    document.addEventListener('visibilitychange', notifyRecoverySubscribers);
    globalRecoveryAttached = true;
  }
  return () => {
    recoveryCallbacks.delete(cb);
    if (recoveryCallbacks.size === 0 && globalRecoveryAttached && typeof window !== 'undefined') {
      window.removeEventListener('online', notifyRecoverySubscribers);
      document.removeEventListener('visibilitychange', notifyRecoverySubscribers);
      globalRecoveryAttached = false;
    }
  };
}

function resolveMediaAttemptUrl(url: string, attempt: number): string {
  const ibbMatch = url.match(/^https:\/\/i\.ibb\.co\/([^/]+)\/([^?#]+)/);
  if (ibbMatch) {
    const localUrl = `/images/${ibbMatch[1]}-${ibbMatch[2]}`;
    if (attempt === 0) return localUrl;
    if (attempt === 1) return url;
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}retry=${attempt - 1}`;
  }
  if (attempt === 0 || !url.startsWith('http')) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}retry=${attempt}`;
}

export const ResilientImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}> = ({ src, alt, className = 'w-full h-full object-cover', priority = false }) => {
  const [attempt, setAttempt] = React.useState(0);
  const loadedRef = React.useRef(false);
  const timerRef = React.useRef<number | null>(null);
  const unsubRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    loadedRef.current = false;
    setAttempt(0);

    unsubRef.current = subscribeRecovery(() => {
      if (!loadedRef.current) {
        setAttempt((prev) => (prev >= RETRY_DELAYS_MS.length ? 1 : prev));
      }
    });

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (unsubRef.current) {
        unsubRef.current();
        unsubRef.current = null;
      }
    };
  }, [src]);

  const resolvedSrc = resolveMediaAttemptUrl(src, attempt);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth > 0) {
          loadedRef.current = true;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          if (unsubRef.current) {
            unsubRef.current();
            unsubRef.current = null;
          }
        }
      }}
      onError={() => {
        if (loadedRef.current) return;
        if (attempt === 0 && src.startsWith('https://i.ibb.co/')) {
          setAttempt(1);
          return;
        }
        if (attempt < RETRY_DELAYS_MS.length && timerRef.current === null) {
          const delay = RETRY_DELAYS_MS[attempt];
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            setAttempt((c) => c + 1);
          }, delay);
        }
      }}
      className={className}
    />
  );
};

/* 2C. Fast-Loading Resilient Autoplay Hero Video with Offscreen Pause */
export const ResilientVideo: React.FC<{
  src: string;
  ariaLabel: string;
  className?: string;
}> = ({ src, ariaLabel, className = 'w-full h-full object-cover object-center transform-gpu' }) => {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [attempt, setAttempt] = React.useState(0);
  const loadedRef = React.useRef(false);
  const inViewRef = React.useRef(true);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    loadedRef.current = false;
    setAttempt(0);

    const watchdog = window.setTimeout(() => {
      const el = videoRef.current;
      if (!loadedRef.current && el && el.readyState === 0) {
        setAttempt((c) => (c === 0 ? 1 : c));
      }
    }, 5000);

    return () => {
      window.clearTimeout(watchdog);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [src]);

  React.useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    if (inViewRef.current) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  }, [src, attempt]);

  React.useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting;
        inViewRef.current = visible;
        if (visible) {
          if (el.paused && document.visibilityState === 'visible') {
            el.muted = true;
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    return subscribeRecovery(() => {
      const el = videoRef.current;
      if (!el) return;
      if (!loadedRef.current && attempt >= RETRY_DELAYS_MS.length) {
        setAttempt(1);
        return;
      }
      if (inViewRef.current && document.visibilityState === 'visible' && el.paused) {
        el.muted = true;
        el.play().catch(() => {});
      }
    });
  }, [attempt]);

  const resolvedSrc = resolveMediaAttemptUrl(src, attempt);

  return (
    <video
      ref={videoRef}
      src={resolvedSrc}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={ariaLabel}
      onLoadedData={() => {
        loadedRef.current = true;
        if (timerRef.current !== null) {
          window.clearTimeout(timerRef.current);
          timerRef.current = null;
        }
        const el = videoRef.current;
        if (el && el.paused && inViewRef.current) {
          el.muted = true;
          el.play().catch(() => {});
        }
      }}
      onCanPlay={() => {
        loadedRef.current = true;
        const el = videoRef.current;
        if (el && el.paused && inViewRef.current) {
          el.muted = true;
          el.play().catch(() => {});
        }
      }}
      onError={() => {
        if (attempt < RETRY_DELAYS_MS.length && timerRef.current === null) {
          const delay = RETRY_DELAYS_MS[attempt];
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            setAttempt((c) => c + 1);
          }, delay);
        }
      }}
      className={className}
    />
  );
};

/* 2D. Real Product Photography — Same-Origin First with Staggered CDN Fallback */
export const ProductPhoto: React.FC<{
  product: Product;
  metal?: MetalOption;
  viewAngle?: 'front' | 'angle' | 'detail';
  className?: string;
  priority?: boolean;
}> = ({ product, metal, viewAngle = 'front', className = 'w-full h-full', priority = false }) => {
  const [retryCount, setRetryCount] = React.useState(0);
  const [failed, setFailed] = React.useState(false);
  const loadedRef = React.useRef(false);
  const failedRef = React.useRef(false);
  const timerRef = React.useRef<number | null>(null);
  const unsubRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    loadedRef.current = false;
    failedRef.current = false;
    setRetryCount(0);
    setFailed(false);

    unsubRef.current = subscribeRecovery(() => {
      if (!loadedRef.current && failedRef.current) {
        failedRef.current = false;
        setFailed(false);
        setRetryCount(1);
      }
    });

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (unsubRef.current) {
        unsubRef.current();
        unsubRef.current = null;
      }
    };
  }, [product.imageUrl]);

  if (failed || !product.imageUrl) {
    return (
      <ProductStudioVisual
        product={product}
        metal={metal}
        viewAngle={viewAngle}
        className={className}
      />
    );
  }

  const angleClass =
    viewAngle === 'detail'
      ? 'scale-125 object-center'
      : viewAngle === 'angle'
      ? 'scale-110 object-[60%_45%]'
      : 'object-center';

  const resolvedSrc = resolveMediaAttemptUrl(product.imageUrl, retryCount);

  return (
    <img
      src={resolvedSrc}
      alt={`${product.name} — ${metal || product.defaultMetal}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth > 0) {
          loadedRef.current = true;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          if (unsubRef.current) {
            unsubRef.current();
            unsubRef.current = null;
          }
        }
      }}
      onError={() => {
        if (loadedRef.current) return;
        if (retryCount === 0 && product.imageUrl.startsWith('https://i.ibb.co/')) {
          setRetryCount(1);
          return;
        }
        if (retryCount < RETRY_DELAYS_MS.length && timerRef.current === null) {
          const delay = RETRY_DELAYS_MS[retryCount];
          timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            setRetryCount((c) => c + 1);
          }, delay);
        } else if (retryCount >= RETRY_DELAYS_MS.length) {
          failedRef.current = true;
          setFailed(true);
        }
      }}
      className={`${className} object-cover transition-transform duration-300 ${angleClass}`}
    />
  );
};

/* 3. Bespoke Studio Jewellery Artwork (Unique Per SKU, Metal, Shape & Setting) */
function getMetalPalette(metal: MetalOption) {
  switch (metal) {
    case '18K Yellow Gold':
      return {
        hi: '#F6E2AE',
        mid: '#D4AF63',
        deep: '#9E7833',
        stroke: '#7E5E24',
      };
    case '18K Rose Gold':
      return {
        hi: '#F7DCD2',
        mid: '#D8A28F',
        deep: '#9F6B5A',
        stroke: '#7C4F40',
      };
    case 'Platinum':
      return {
        hi: '#FFFFFF',
        mid: '#DCE0E6',
        deep: '#9BA2AD',
        stroke: '#727984',
      };
    case '18K White Gold':
    default:
      return {
        hi: '#F9F9FB',
        mid: '#E2E4E9',
        deep: '#AEB3BD',
        stroke: '#7E848E',
      };
  }
}

const FacetedStone: React.FC<{
  shape: DiamondShape;
  cx: number;
  cy: number;
  scale?: number;
  gemstone?: Product['accentGemstone'];
  uid: string;
}> = ({ shape, cx, cy, scale = 1, gemstone, uid }) => {
  const fillId = `stone-${uid}`;
  const isSapphire = gemstone === 'Sapphire';
  const isEmerald = gemstone === 'Emerald';
  const isRuby = gemstone === 'Ruby';
  const isAquamarine = gemstone === 'Aquamarine';
  const isMorganite = gemstone === 'Morganite';

  const c1 = isSapphire
    ? '#476A9E'
    : isEmerald
    ? '#357D5D'
    : isRuby
    ? '#B83344'
    : isAquamarine
    ? '#8AD0DF'
    : isMorganite
    ? '#F1BFA8'
    : '#FFFFFF';
  const c2 = isSapphire
    ? '#243F6E'
    : isEmerald
    ? '#1E553D'
    : isRuby
    ? '#7F1D2A'
    : isAquamarine
    ? '#4BA2B7'
    : isMorganite
    ? '#D99177'
    : '#EEF2F7';
  const c3 = isSapphire
    ? '#14274A'
    : isEmerald
    ? '#113425'
    : isRuby
    ? '#4D0E17'
    : isAquamarine
    ? '#2D7285'
    : isMorganite
    ? '#A8624D'
    : '#CFD7E3';
  const strokeC = isSapphire
    ? '#162849'
    : isEmerald
    ? '#123828'
    : isRuby
    ? '#5C111B'
    : isAquamarine
    ? '#2B697A'
    : isMorganite
    ? '#8D5241'
    : '#96A0B0';

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <defs>
        <radialGradient id={fillId} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="55%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </radialGradient>
      </defs>

      {shape === 'Round' && (
        <g>
          <circle r="22" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <polygon points="0,-13 9,-9 13,0 9,9 0,13 -9,9 -13,0 -9,-9" fill="none" stroke={c1} strokeWidth="0.8" opacity="0.85" />
          <polygon points="0,-7 5,-5 7,0 5,5 0,7 -5,5 -7,0 -5,-5" fill={c1} fillOpacity="0.45" />
          <path d="M0-22V22M-22 0H22M-15.5-15.5L15.5 15.5M15.5-15.5L-15.5 15.5" stroke={c1} strokeWidth="0.55" opacity="0.7" />
        </g>
      )}

      {shape === 'Oval' && (
        <g>
          <ellipse rx="17" ry="24" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <ellipse rx="10" ry="15" fill="none" stroke={c1} strokeWidth="0.75" opacity="0.8" />
          <ellipse rx="5.5" ry="8.5" fill={c1} fillOpacity="0.42" />
          <path d="M0-24V24M-17 0H17M-12-16L12 16M12-16L-12 16" stroke={c1} strokeWidth="0.55" opacity="0.7" />
        </g>
      )}

      {shape === 'Emerald' && (
        <g>
          <polygon points="-13,-23 13,-23 18,-18 18,18 13,23 -13,23 -18,18 -18,-18" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <polygon points="-9,-17 9,-17 13,-13 13,13 9,17 -9,17 -13,13 -13,-13" fill="none" stroke={c1} strokeWidth="0.85" opacity="0.85" />
          <rect x="-6.5" y="-11" width="13" height="22" fill={c1} fillOpacity="0.38" stroke={c1} strokeWidth="0.65" />
          <path d="M-18-18L-6.5-11M18-18L6.5-11M-18 18L-6.5 11M18 18L6.5 11" stroke={c1} strokeWidth="0.6" opacity="0.75" />
        </g>
      )}

      {shape === 'Pear' && (
        <g>
          <path d="M0,-26 C0,-26 17,-7 17,6 A17,17 0 1,1 -17,6 C-17,-7 0,-26 0,-26Z" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <path d="M0,-16 C0,-16 10,-4 10,6 A10,10 0 1,1 -10,6 C-10,-4 0,-16 0,-16Z" fill={c1} fillOpacity="0.38" stroke={c1} strokeWidth="0.7" />
          <path d="M0-26V23M-17 6H17M-11-4L11 16M11-4L-11 16" stroke={c1} strokeWidth="0.55" opacity="0.65" />
        </g>
      )}

      {shape === 'Radiant' && (
        <g>
          <polygon points="-13,-22 13,-22 18,-17 18,17 13,22 -13,22 -18,17 -18,-17" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <polygon points="-9,-14 9,-14 12,-11 12,11 9,14 -9,14 -12,11 -12,-11" fill={c1} fillOpacity="0.35" stroke={c1} strokeWidth="0.7" />
          <path d="M-13-22L13 22M13-22L-13 22M0-22V22M-18 0H18" stroke={c1} strokeWidth="0.55" opacity="0.75" />
        </g>
      )}

      {shape === 'Princess' && (
        <g>
          <rect x="-19" y="-19" width="38" height="38" rx="1.5" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <rect x="-11" y="-11" width="22" height="22" fill={c1} fillOpacity="0.38" stroke={c1} strokeWidth="0.75" />
          <path d="M-19-19L19 19M19-19L-19 19M0-19V19M-19 0H19" stroke={c1} strokeWidth="0.6" opacity="0.75" />
        </g>
      )}

      {shape === 'Marquise' && (
        <g>
          <path d="M0,-27 C12,-14 14,-6 14,0 C14,6 12,14 0,27 C-12,14 -14,6 -14,0 C-14,-6 -12,-14 0,-27Z" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <path d="M0,-17 C7,-8 8,-3 8,0 C8,3 7,8 0,17 C-7,8 -8,3 -8,0 C-8,-3 -7,-8 0,-17Z" fill={c1} fillOpacity="0.4" stroke={c1} strokeWidth="0.65" />
          <path d="M0-27V27M-14 0H14" stroke={c1} strokeWidth="0.55" opacity="0.7" />
        </g>
      )}

      {shape === 'Heart' && (
        <g>
          <path
            d="M0,22 C0,22 -21,8 -21,-6 C-21,-14 -15,-19 -9,-19 C-4.5,-19 -1.5,-16 0,-13 C1.5,-16 4.5,-19 9,-19 C15,-19 21,-14 21,-6 C21,8 0,22 0,22Z"
            fill={`url(#${fillId})`}
            stroke={strokeC}
            strokeWidth="0.9"
          />
          <path
            d="M0,14 C0,14 -13,5 -13,-5 C-13,-10 -9,-13 -5,-13 C-2.5,-13 -1,-11 0,-9 C1,-11 2.5,-13 5,-13 C9,-13 13,-10 13,-5 C13,5 0,14 0,14Z"
            fill={c1}
            fillOpacity="0.4"
            stroke={c1}
            strokeWidth="0.65"
          />
        </g>
      )}

      {shape === 'Cushion' && (
        <g>
          <rect x="-20" y="-20" width="40" height="40" rx="11" fill={`url(#${fillId})`} stroke={strokeC} strokeWidth="0.9" />
          <rect x="-12" y="-12" width="24" height="24" rx="6" fill={c1} fillOpacity="0.38" stroke={c1} strokeWidth="0.75" />
          <path d="M-14-14L14 14M14-14L-14 14M0-20V20M-20 0H20" stroke={c1} strokeWidth="0.55" opacity="0.7" />
        </g>
      )}

      {/* Subtle light glint */}
      <circle cx="-6" cy="-7" r="2.2" fill="#FFFFFF" opacity="0.85" />
    </g>
  );
};

export const ProductStudioVisual: React.FC<{
  product: Product;
  metal?: MetalOption;
  viewAngle?: 'front' | 'angle' | 'detail';
  className?: string;
}> = ({ product, metal, viewAngle = 'front', className = 'w-full h-full' }) => {
  const activeMetal = metal || product.defaultMetal;
  const mp = getMetalPalette(activeMetal);
  const uid = `${product.id}-${activeMetal.replace(/\s+/g, '')}-${viewAngle}`;

  const rotation =
    viewAngle === 'angle' ? 'rotate(-14 160 165)' : viewAngle === 'detail' ? 'scale(1.22)' : '';
  const translateForScale =
    viewAngle === 'detail' ? 'translate(-35, -24)' : '';

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label={`${product.name} in ${activeMetal}`}
    >
      <defs>
        <radialGradient id={`bg-${uid}`} cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#FAF7F1" />
          <stop offset="65%" stopColor="#F1EAE0" />
          <stop offset="100%" stopColor="#E4D9C8" />
        </radialGradient>
        <linearGradient id={`metal-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={mp.hi} />
          <stop offset="45%" stopColor={mp.mid} />
          <stop offset="100%" stopColor={mp.deep} />
        </linearGradient>
        <linearGradient id={`metalH-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={mp.hi} />
          <stop offset="50%" stopColor={mp.mid} />
          <stop offset="100%" stopColor={mp.deep} />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2C221E" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#2C221E" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2C221E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Travertine Studio Backdrop */}
      <rect width="320" height="320" fill={`url(#bg-${uid})`} />
      {/* Subtle architectural light shadow */}
      <ellipse cx="160" cy="248" rx="92" ry="18" fill={`url(#shadow-${uid})`} />

      <g transform={`${translateForScale} ${rotation}`}>
        {product.category === 'Rings' && (
          <g>
            {/* Ring Band */}
            <path
              d="M98 186 A62 62 0 1 0 222 186 A62 62 0 1 0 98 186 Z M110 186 A50 50 0 1 1 210 186 A50 50 0 1 1 110 186 Z"
              fill={`url(#metal-${uid})`}
              stroke={mp.stroke}
              strokeWidth="0.9"
              fillRule="evenodd"
            />
            {/* Inner Comfort Highlight */}
            <path
              d="M113 186 A47 47 0 0 0 207 186"
              fill="none"
              stroke={mp.hi}
              strokeWidth="1.2"
              opacity="0.7"
            />

            {/* Side Pavé / Side Stones if applicable */}
            {(product.setting === 'Halo' ||
              product.setting === 'Side Stone' ||
              product.setting === 'Under Halo') && (
              <g>
                {[-38, -29, 29, 38].map((dx, i) => (
                  <circle
                    key={i}
                    cx={160 + dx}
                    cy={131 + Math.abs(dx) * 0.25}
                    r="3.2"
                    fill="#FFFFFF"
                    stroke="#96A0B0"
                    strokeWidth="0.6"
                  />
                ))}
              </g>
            )}

            {/* Halo Ring around Center */}
            {product.setting === 'Halo' && (
              <g>
                <circle
                  cx="160"
                  cy="112"
                  r="33"
                  fill={`url(#metal-${uid})`}
                  stroke={mp.stroke}
                  strokeWidth="0.8"
                />
                {Array.from({ length: 16 }).map((_, idx) => {
                  const angle = (idx * Math.PI * 2) / 16;
                  return (
                    <circle
                      key={idx}
                      cx={160 + Math.cos(angle) * 28}
                      cy={112 + Math.sin(angle) * 28}
                      r="3"
                      fill="#FFFFFF"
                      stroke="#96A0B0"
                      strokeWidth="0.5"
                    />
                  );
                })}
              </g>
            )}

            {/* Under Halo Hidden Collar */}
            {product.setting === 'Under Halo' && (
              <g>
                <rect
                  x="136"
                  y="133"
                  width="48"
                  height="7"
                  rx="3.5"
                  fill={`url(#metal-${uid})`}
                  stroke={mp.stroke}
                  strokeWidth="0.7"
                />
                {[-16, -8, 0, 8, 16].map((dx, idx) => (
                  <circle key={idx} cx={160 + dx} cy="136.5" r="2.1" fill="#FFFFFF" />
                ))}
              </g>
            )}

            {/* Trilogy Side Stones */}
            {(product.setting === 'Trilogy' || product.setting === 'Gemstone') && (
              <g>
                <FacetedStone
                  shape="Round"
                  cx={126}
                  cy={118}
                  scale={0.55}
                  uid={`${uid}-left`}
                />
                <FacetedStone
                  shape="Round"
                  cx={194}
                  cy={118}
                  scale={0.55}
                  uid={`${uid}-right`}
                />
              </g>
            )}

            {/* Toi-et-Moi Dual Stones */}
            {product.setting === 'Toi-et-Moi' ? (
              <g>
                <g transform="rotate(-14 142 112)">
                  <FacetedStone shape="Marquise" cx={142} cy={112} scale={1.05} uid={`${uid}-tm1`} />
                </g>
                <g transform="rotate(10 178 115)">
                  <FacetedStone shape="Emerald" cx={178} cy={115} scale={0.98} uid={`${uid}-tm2`} />
                </g>
              </g>
            ) : (
              /* Center Stone */
              <g>
                {/* 4 Prongs */}
                {[
                  [143, 94],
                  [177, 94],
                  [143, 128],
                  [177, 128],
                ].map(([px, py], idx) => (
                  <circle
                    key={idx}
                    cx={px}
                    cy={py}
                    r="3.6"
                    fill={`url(#metal-${uid})`}
                    stroke={mp.stroke}
                    strokeWidth="0.7"
                  />
                ))}
                <FacetedStone
                  shape={product.shape}
                  cx={160}
                  cy={112}
                  scale={1.15}
                  gemstone={product.accentGemstone}
                  uid={uid}
                />
              </g>
            )}
          </g>
        )}

        {product.category === 'Pendants' && (
          <g>
            {/* Fine 18K Gold / Platinum Chain */}
            <path
              d="M72 24 C108 102, 140 132, 160 136 C180 132, 212 102, 248 24"
              fill="none"
              stroke={`url(#metal-${uid})`}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Bail */}
            <rect
              x="155"
              y="129"
              width="10"
              height="16"
              rx="4"
              fill={`url(#metal-${uid})`}
              stroke={mp.stroke}
              strokeWidth="0.8"
            />
            {/* Basket Rim */}
            <circle
              cx="160"
              cy="176"
              r="30"
              fill={`url(#metal-${uid})`}
              stroke={mp.stroke}
              strokeWidth="0.9"
            />
            <FacetedStone shape={product.shape} cx={160} cy={176} scale={1.25} uid={uid} />
          </g>
        )}

        {product.category === 'Earrings' && (
          <g>
            {/* Left Earring */}
            <g transform="translate(-44, 6)">
              <circle
                cx="160"
                cy="154"
                r="28"
                fill={`url(#metal-${uid})`}
                stroke={mp.stroke}
                strokeWidth="0.9"
              />
              {product.shape === 'Emerald' && (
                <rect
                  x="157"
                  y="112"
                  width="6"
                  height="16"
                  rx="2"
                  fill={`url(#metal-${uid})`}
                  stroke={mp.stroke}
                  strokeWidth="0.7"
                />
              )}
              <FacetedStone shape={product.shape} cx={160} cy={154} scale={1.12} uid={`${uid}-e1`} />
            </g>
            {/* Right Earring */}
            <g transform="translate(44, -6)">
              <circle
                cx="160"
                cy="154"
                r="28"
                fill={`url(#metal-${uid})`}
                stroke={mp.stroke}
                strokeWidth="0.9"
              />
              {product.shape === 'Emerald' && (
                <rect
                  x="157"
                  y="112"
                  width="6"
                  height="16"
                  rx="2"
                  fill={`url(#metal-${uid})`}
                  stroke={mp.stroke}
                  strokeWidth="0.7"
                />
              )}
              <FacetedStone shape={product.shape} cx={160} cy={154} scale={1.12} uid={`${uid}-e2`} />
            </g>
          </g>
        )}

        {product.category === 'Bracelets' && (
          <g>
            {/* Articulated Tennis Bracelet Oval */}
            <ellipse
              cx="160"
              cy="168"
              rx="98"
              ry="46"
              fill="none"
              stroke={`url(#metalH-${uid})`}
              strokeWidth="18"
            />
            <ellipse
              cx="160"
              cy="168"
              rx="107"
              ry="55"
              fill="none"
              stroke={mp.stroke}
              strokeWidth="0.8"
            />
            <ellipse
              cx="160"
              cy="168"
              rx="89"
              ry="37"
              fill="none"
              stroke={mp.stroke}
              strokeWidth="0.8"
            />
            {/* Calibrated Diamonds along the Curve */}
            {Array.from({ length: 22 }).map((_, i) => {
              const theta = (i * Math.PI * 2) / 22;
              const x = 160 + Math.cos(theta) * 98;
              const y = 168 + Math.sin(theta) * 46;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="7.2" fill={`url(#metal-${uid})`} stroke={mp.stroke} strokeWidth="0.5" />
                  <circle cx={x} cy={y} r="5.4" fill="#FFFFFF" stroke="#96A0B0" strokeWidth="0.55" />
                  <circle cx={x - 1.4} cy={y - 1.4} r="1.5" fill="#DCE5F2" />
                </g>
              );
            })}
          </g>
        )}
      </g>
    </svg>
  );
};
