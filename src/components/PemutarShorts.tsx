import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { loadYouTubeIframeAPI, type YTPlayerInstance } from "../utils/youtubeApi";

export interface PemutarShortsHandle {
  ulangDariAwal: () => void;
}

interface PemutarShortsProps {
  youtubeId: string;
  judul: string;
  tautanAsli: string;
  rasio?: "9:16" | "16:9";
  ulangOtomatis?: boolean;
}

type PlayerStatus = "loading" | "ready" | "error";

const YOUTUBE_ENDED_STATE = 0;

export const PemutarShorts = forwardRef<PemutarShortsHandle, PemutarShortsProps>(
  function PemutarShorts(
    { youtubeId, judul, tautanAsli, rasio = "9:16", ulangOtomatis = true },
    ref
  ) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const ulangOtomatisRef = useRef<boolean>(ulangOtomatis);
    const [status, setStatus] = useState<PlayerStatus>("loading");

    useEffect(() => {
      ulangOtomatisRef.current = ulangOtomatis;
    }, [ulangOtomatis]);

    const destroyCurrentPlayer = () => {
      if (playerRef.current) {
        try {
          playerRef.current.stopVideo();
        } catch {
          // Ignore errors if player was not yet ready
        }
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore errors during player teardown
        }
        playerRef.current = null;
      }
      if (hostRef.current) {
        hostRef.current.innerHTML = "";
      }
    };

    useImperativeHandle(
      ref,
      () => ({
        ulangDariAwal: () => {
          if (playerRef.current && status === "ready") {
            try {
              playerRef.current.seekTo(0, true);
              playerRef.current.playVideo();
            } catch {
              setStatus("error");
            }
          }
        },
      }),
      [status]
    );

    useEffect(() => {
      let cancelled = false;
      setStatus("loading");

      const initPlayer = async () => {
        try {
          const YT = await loadYouTubeIframeAPI();
          if (cancelled || !hostRef.current) {
            return;
          }

          hostRef.current.innerHTML = "";
          const mountNode = document.createElement("div");
          mountNode.className = "w-full h-full";
          hostRef.current.appendChild(mountNode);

          const applyIframeAttributes = (player: YTPlayerInstance) => {
            try {
              const iframe = player.getIframe();
              if (iframe) {
                iframe.setAttribute("title", judul);
                iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
                iframe.style.width = "100%";
                iframe.style.height = "100%";
                iframe.style.border = "0";
                iframe.style.display = "block";
              }
            } catch {
              // Ignore if iframe is unavailable
            }
          };

          const player = new YT.Player(mountNode, {
            width: "100%",
            height: "100%",
            videoId: youtubeId,
            playerVars: {
              autoplay: 0,
              playsinline: 1,
              rel: 0,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                if (cancelled) {
                  return;
                }
                applyIframeAttributes(event.target);
                setStatus("ready");
              },
              onStateChange: (event) => {
                if (cancelled) {
                  return;
                }
                const endedCode = YT.PlayerState?.ENDED ?? YOUTUBE_ENDED_STATE;
                if (event.data === endedCode && ulangOtomatisRef.current) {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                }
              },
              onError: () => {
                if (cancelled) {
                  return;
                }
                setStatus("error");
              },
            },
          });

          playerRef.current = player;
          applyIframeAttributes(player);
        } catch {
          if (!cancelled) {
            setStatus("error");
          }
        }
      };

      initPlayer();

      return () => {
        cancelled = true;
        destroyCurrentPlayer();
      };
    }, [youtubeId, judul]);

    const aspectClass =
      rasio === "16:9" ? "w-full max-w-[720px] aspect-video" : "w-full max-w-[380px] aspect-[9/16]";

    return (
      <div className="flex justify-center w-full">
        <div
          className={`nb-card relative overflow-hidden bg-[#1A1A1A] ${aspectClass}`}
        >
          {status === "error" ? (
            <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center bg-[#FFFFFF] text-[#1A1A1A]">
              <p className="font-bold text-lg mb-2">Video gagal dimuat</p>
              <p className="text-base mb-6">
                Pemutar YouTube tidak dapat menampilkan video ini. Anda masih dapat membukanya langsung di YouTube.
              </p>
              <a
                href={tautanAsli}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn inline-flex items-center justify-center gap-2 bg-[#FFD453] text-[#1A1A1A] font-bold px-5 py-3 text-base"
              >
                <span>Tonton di YouTube</span>
                <ExternalLink className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              {status === "loading" && (
                <div
                  aria-live="polite"
                  className="flex items-center justify-center px-6 py-4 text-center text-[#FFF4E0] text-base font-medium absolute inset-0 z-0"
                >
                  Memuat pemutar video...
                </div>
              )}
              <div
                ref={hostRef}
                className="relative z-10 w-full h-full"
                aria-label={`Pemutar video: ${judul}`}
              />
            </>
          )}
        </div>
      </div>
    );
  }
);
