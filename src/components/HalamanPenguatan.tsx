import { useRef } from "react";
import { ArrowLeft, Ban, Repeat, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import type { VideoPenguatan } from "../data/videos";
import { LogoTomoEdu } from "./Beranda";
import { NavigasiKegiatan } from "./NavigasiKegiatan";
import { PemutarShorts, type PemutarShortsHandle } from "./PemutarShorts";

interface HalamanPenguatanProps {
  video: VideoPenguatan;
  totalKegiatan: number;
  ulangOtomatis: boolean;
  onToggleUlangOtomatis: () => void;
  onKeBeranda: () => void;
  onPilihKegiatan: (nomor: number) => void;
}

export function HalamanPenguatan({
  video,
  totalKegiatan,
  ulangOtomatis,
  onToggleUlangOtomatis,
  onKeBeranda,
  onPilihKegiatan,
}: HalamanPenguatanProps) {
  const playerHandleRef = useRef<PemutarShortsHandle | null>(null);

  return (
    <main className="w-full max-w-[720px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onKeBeranda}
            className="nb-btn inline-flex items-center justify-center gap-2 bg-[#8BD3A5] text-[#1A1A1A] font-bold px-5 py-3 text-base cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>

          <a
            href="#/"
            aria-label="Tomo Edu — Kembali ke Beranda"
            className="inline-flex items-center gap-3 group focus-visible:outline-3 focus-visible:outline-[#1A1A1A] focus-visible:outline-offset-4 rounded-[8px]"
          >
            <LogoTomoEdu ukuran="kecil" />
            <span className="font-bold text-lg text-[#1A1A1A] group-hover:underline whitespace-nowrap">
              Tomo Edu
            </span>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <span className="inline-block border-[3px] border-[#1A1A1A] shadow-[4px_4px_0_#1A1A1A] rounded-[8px] bg-[#FF8A5B] text-[#1A1A1A] font-bold px-4 py-1.5 text-base">
            Kegiatan Penguatan {video.nomor}
          </span>
          <span className="text-base font-bold text-[#1A1A1A] tabular-nums">
            {video.nomor} dari {totalKegiatan}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl sm:text-3xl font-bold leading-tight text-[#1A1A1A] text-balance"
        >
          {video.judul}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <PemutarShorts
            key={video.youtubeId}
            ref={playerHandleRef}
            youtubeId={video.youtubeId}
            judul={video.judul}
            tautanAsli={video.tautanAsli}
            rasio={video.rasio}
            ulangOtomatis={ulangOtomatis}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => playerHandleRef.current?.ulangDariAwal()}
            className="nb-btn inline-flex items-center justify-center gap-2 bg-[#FFD453] text-[#1A1A1A] font-bold px-5 py-3 text-base whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Ulang dari Awal</span>
          </button>

          <button
            type="button"
            aria-pressed={ulangOtomatis}
            onClick={onToggleUlangOtomatis}
            className={`nb-btn inline-flex items-center justify-center gap-2 ${
              ulangOtomatis ? "bg-[#8EC9F5]" : "bg-[#FFFFFF]"
            } text-[#1A1A1A] font-bold px-5 py-3 text-base whitespace-nowrap cursor-pointer`}
          >
            {ulangOtomatis ? (
              <Repeat className="w-5 h-5 shrink-0" aria-hidden="true" />
            ) : (
              <Ban className="w-5 h-5 shrink-0" aria-hidden="true" />
            )}
            <span>
              Putar Ulang Otomatis: {ulangOtomatis ? "Aktif" : "Nonaktif"}
            </span>
          </button>
        </motion.div>

        <NavigasiKegiatan
          nomorSekarang={video.nomor}
          totalKegiatan={totalKegiatan}
          onPilihKegiatan={onPilihKegiatan}
        />
      </div>
    </main>
  );
}
