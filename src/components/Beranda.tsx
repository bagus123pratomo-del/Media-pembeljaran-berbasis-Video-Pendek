import { useState } from "react";
import { ArrowRight, Play, Trees } from "lucide-react";
import { motion } from "motion/react";
import { ringkasJudulKartu, type VideoPenguatan } from "../data/videos";

interface BerandaProps {
  videos: VideoPenguatan[];
}

const WARNA_KARTU = [
  "bg-[#8BD3A5]", // Hijau daun
  "bg-[#FFD453]", // Kuning
  "bg-[#FF8A5B]", // Jingga
  "bg-[#8EC9F5]", // Biru langit
] as const;

const LOGO_URL = "/src/assets/images/logo_tomo_edu_kalbar_1796682615292.jpg";
const ILUSTRASI_KALBAR_URL = "/src/assets/images/ilustrasi_kalimantan_barat_1796682615093.jpg";

export function LogoTomoEdu({ ukuran = "besar" }: { ukuran?: "kecil" | "besar" }) {
  const [gagalMuat, setGagalMuat] = useState(false);
  const dimensi = ukuran === "kecil" ? "w-11 h-11" : "w-16 h-16 sm:w-20 sm:h-20";

  return (
    <motion.div
      animate={{ y: [0, -2.5, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      className={`${dimensi} shrink-0 border-[3px] border-[#1A1A1A] rounded-[8px] shadow-[4px_4px_0_#1A1A1A] bg-[#FFF4E0] overflow-hidden flex items-center justify-center`}
    >
      {gagalMuat ? (
        <Trees className="w-7 h-7 text-[#1A1A1A]" aria-hidden="true" />
      ) : (
        <img
          src={LOGO_URL}
          alt="Logo Tomo Edu bertema Burung Enggang dan hutan Kalimantan Barat"
          referrerPolicy="no-referrer"
          onError={() => setGagalMuat(true)}
          className="w-full h-full object-cover"
        />
      )}
    </motion.div>
  );
}

export function Beranda({ videos }: BerandaProps) {
  const [gagalIlustrasi, setGagalIlustrasi] = useState(false);

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="nb-card bg-[#8BD3A5] p-5 sm:p-7 mb-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-5">
            <LogoTomoEdu ukuran="besar" />
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1A1A] leading-none">
                Tomo Edu
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#1A1A1A] mt-2">
                Dikembangkan oleh Bagus Pratomo Nusantoro
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <svg
              width="72"
              height="24"
              viewBox="0 0 72 24"
              fill="none"
              aria-hidden="true"
              className="text-[#1A1A1A]"
            >
              <path
                d="M2 12L12 2L22 12L12 22L2 12Z"
                fill="#FFD453"
                stroke="#1A1A1A"
                strokeWidth="2.5"
              />
              <path
                d="M26 12L36 2L46 12L36 22L26 12Z"
                fill="#FF8A5B"
                stroke="#1A1A1A"
                strokeWidth="2.5"
              />
              <path
                d="M50 12L60 2L70 12L60 22L50 12Z"
                fill="#8EC9F5"
                stroke="#1A1A1A"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
      </motion.header>

      <section
        aria-labelledby="pengantar-tomo-edu"
        className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 mb-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 nb-card bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div>
            <h2
              id="pengantar-tomo-edu"
              className="text-2xl sm:text-3xl font-bold mb-3 text-[#1A1A1A] text-balance leading-tight"
            >
              Video Penguatan Karhutla Kalimantan Barat
            </h2>
            <p className="text-base text-[#1A1A1A] leading-[1.6]">
              Kumpulan 9 Kegiatan Penguatan untuk peserta didik dan pendidik mengenai kebakaran hutan dan lahan (karhutla), lingkungan, serta kearifan masyarakat Dayak di Kalimantan Barat. Pilih kegiatan di bawah untuk menonton video secara berulang, langsung tanpa perlu login.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#/penguatan/1"
              className="nb-btn inline-flex items-center justify-center gap-2 bg-[#FFD453] text-[#1A1A1A] font-bold px-5 py-3 text-base"
            >
              <span>Mulai Kegiatan 1</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>
            <span className="text-base font-bold text-[#1A1A1A] tabular-nums">
              {videos.length} Video Penguatan
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 nb-card bg-[#FFD453] overflow-hidden min-h-[220px]"
        >
          {gagalIlustrasi ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#8BD3A5]">
              <Trees className="w-12 h-12 text-[#1A1A1A] mb-3" aria-hidden="true" />
              <p className="font-bold text-lg text-[#1A1A1A]">
                Hutan Tembawang &amp; Sungai Kapuas, Kalimantan Barat
              </p>
            </div>
          ) : (
            <img
              src={ILUSTRASI_KALBAR_URL}
              alt="Ilustrasi hutan tropis Tembawang, Sungai Kapuas, Rumah Betang Dayak, dan Burung Enggang di Kalimantan Barat"
              referrerPolicy="no-referrer"
              onError={() => setGagalIlustrasi(true)}
              className="w-full h-full object-cover block"
            />
          )}
        </motion.div>
      </section>

      <main aria-label="Daftar Kegiatan Penguatan">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, indeks) => {
            const warnaKelas = WARNA_KARTU[indeks % WARNA_KARTU.length];
            const judulRingkas = ringkasJudulKartu(video.judul);

            return (
              <motion.a
                key={video.nomor}
                href={`#/penguatan/${video.nomor}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.36,
                  delay: 0.08 + indeks * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  x: -3,
                  y: -3,
                  transition: { type: "spring", stiffness: 280, damping: 20 },
                }}
                whileTap={{
                  x: 3,
                  y: 3,
                  transition: { type: "spring", stiffness: 400, damping: 25 },
                }}
                className={`nb-card-link ${warnaKelas} text-[#1A1A1A] p-6 flex flex-col justify-between min-h-[168px]`}
              >
                <div>
                  <p className="text-sm font-bold tracking-wide text-[#1A1A1A] mb-2 tabular-nums">
                    Kegiatan {video.nomor}
                  </p>
                  <h3 className="text-xl font-bold leading-snug text-[#1A1A1A] text-balance">
                    {judulRingkas}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between pt-3 border-t-2 border-[#1A1A1A]">
                  <span className="text-base font-bold text-[#1A1A1A]">
                    Buka Kegiatan
                  </span>
                  <Play className="w-5 h-5 text-[#1A1A1A] shrink-0" aria-hidden="true" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </main>
    </div>
  );
}
