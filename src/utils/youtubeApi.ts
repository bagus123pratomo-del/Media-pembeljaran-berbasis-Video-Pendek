export interface YTPlayerOptions {
  height?: string | number;
  width?: string | number;
  videoId: string;
  playerVars?: {
    autoplay?: 0 | 1;
    playsinline?: 0 | 1;
    rel?: 0 | 1;
    origin?: string;
    modestbranding?: 0 | 1;
  };
  events?: {
    onReady?: (event: { target: YTPlayerInstance }) => void;
    onStateChange?: (event: { target: YTPlayerInstance; data: number }) => void;
    onError?: (event: { target: YTPlayerInstance; data: number }) => void;
  };
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
}

interface YTNamespace {
  Player: new (element: HTMLElement | string, options: YTPlayerOptions) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiLoadPromise: Promise<YTNamespace> | null = null;

export function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Lingkungan browser tidak tersedia."));
  }

  if (window.YT && typeof window.YT.Player === "function") {
    return Promise.resolve(window.YT);
  }

  if (apiLoadPromise) {
    return apiLoadPromise;
  }

  apiLoadPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingReady = window.onYouTubeIframeAPIReady;
    const timeoutId = window.setTimeout(() => {
      apiLoadPromise = null;
      reject(new Error("Waktu tunggu pemuatan YouTube IFrame API habis."));
    }, 15000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeoutId);
      if (typeof existingReady === "function") {
        existingReady();
      }
      if (window.YT && typeof window.YT.Player === "function") {
        resolve(window.YT);
      } else {
        apiLoadPromise = null;
        reject(new Error("YouTube IFrame API tidak tersedia."));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timeoutId);
        apiLoadPromise = null;
        reject(new Error("Gagal memuat skrip YouTube IFrame API."));
      };
      document.head.appendChild(script);
    }
  });

  return apiLoadPromise;
}
