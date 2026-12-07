import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Beranda } from "./components/Beranda";
import { Footer } from "./components/Footer";
import { HalamanPenguatan } from "./components/HalamanPenguatan";
import { VIDEOS } from "./data/videos";

type RuteAplikasi =
  | { halaman: "beranda" }
  | { halaman: "penguatan"; nomor: number };

function parseHash(rawHash: string): RuteAplikasi | null {
  const hash = rawHash.trim();

  if (hash === "" || hash === "#" || hash === "#/") {
    return { halaman: "beranda" };
  }

  const match = hash.match(/^#\/penguatan\/(\d+)$/);
  if (match) {
    const nomor = Number.parseInt(match[1], 10);
    if (nomor >= 1 && nomor <= VIDEOS.length) {
      return { halaman: "penguatan", nomor };
    }
  }

  return null;
}

export default function App() {
  const [rute, setRute] = useState<RuteAplikasi>(() => {
    const parsed = parseHash(window.location.hash);
    if (!parsed) {
      return { halaman: "beranda" };
    }
    return parsed;
  });

  useEffect(() => {
    const sinkronkanHash = () => {
      const parsed = parseHash(window.location.hash);
      if (!parsed) {
        window.location.hash = "#/";
        setRute({ halaman: "beranda" });
        return;
      }
      setRute(parsed);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (!parseHash(window.location.hash)) {
      window.location.hash = "#/";
    } else if (window.location.hash === "" || window.location.hash === "#") {
      window.location.hash = "#/";
    }

    window.addEventListener("hashchange", sinkronkanHash);
    return () => {
      window.removeEventListener("hashchange", sinkronkanHash);
    };
  }, []);

  const [ulangOtomatis, setUlangOtomatis] = useState(true);

  const pergiKeBeranda = () => {
    window.location.hash = "#/";
  };

  const pergiKeKegiatan = (nomor: number) => {
    window.location.hash = `#/penguatan/${nomor}`;
  };

  const videoAktif =
    rute.halaman === "penguatan"
      ? VIDEOS.find((item) => item.nomor === rute.nomor)
      : undefined;

  const routeKey = videoAktif ? `penguatan-${videoAktif.nomor}` : "beranda";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF4E0] text-[#1A1A1A]">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 flex flex-col justify-between"
          >
            {videoAktif ? (
              <HalamanPenguatan
                video={videoAktif}
                totalKegiatan={VIDEOS.length}
                ulangOtomatis={ulangOtomatis}
                onToggleUlangOtomatis={() => setUlangOtomatis((prev) => !prev)}
                onKeBeranda={pergiKeBeranda}
                onPilihKegiatan={pergiKeKegiatan}
              />
            ) : (
              <Beranda videos={VIDEOS} />
            )}
            <Footer lebarMaksimal={videoAktif ? "kegiatan" : "beranda"} />
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
