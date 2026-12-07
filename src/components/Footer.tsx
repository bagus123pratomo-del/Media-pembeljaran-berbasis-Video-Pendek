import { ArrowUpRight, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { LogoTomoEdu } from "./Beranda";

interface FooterProps {
  lebarMaksimal?: "beranda" | "kegiatan";
}

const LINKEDIN_URL = "https://www.linkedin.com/in/bagus-pratomo-nusantoro-36622422a/";

export function Footer({ lebarMaksimal = "beranda" }: FooterProps) {
  const containerWidth = lebarMaksimal === "kegiatan" ? "max-w-[720px]" : "max-w-[1120px]";
  const gridCols =
    lebarMaksimal === "kegiatan" ? "grid-cols-1 gap-8" : "grid-cols-1 md:grid-cols-3 gap-8";

  return (
    <motion.footer
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full ${containerWidth} mx-auto px-4 sm:px-6 pb-10 pt-4`}
    >
      <div className="nb-card bg-[#FFFFFF] p-6 sm:p-8">
        <div className={`grid ${gridCols}`}>
          <div className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <LogoTomoEdu ukuran="kecil" />
                <span className="font-bold text-xl text-[#1A1A1A] font-['Space_Grotesk']">
                  Tomo Edu
                </span>
              </div>
              <p className="text-base text-[#1A1A1A] leading-[1.6]">
                Website pendukung Modul Pembelajaran berbasis model <em className="italic">Case-Based Learning</em> pada materi Perubahan Iklim: Kasus Karhutla Kalimantan Barat 2026.
              </p>
            </div>

            <nav aria-label="Tautan cepat footer" className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
              <a
                href="#/"
                className="text-base font-bold text-[#1A1A1A] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                Beranda
              </a>
              <a
                href="#/penguatan/1"
                className="text-base font-bold text-[#1A1A1A] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                Kegiatan 1
              </a>
              <a
                href="#/penguatan/9"
                className="text-base font-bold text-[#1A1A1A] underline underline-offset-4 hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                Kegiatan 9
              </a>
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold mb-2 text-[#1A1A1A]">
                Tentang Saya (About Me)
              </h2>
              <p className="text-base font-bold text-[#1A1A1A] mb-1">
                Bagus Pratomo Nusantoro
              </p>
              <p className="text-base text-[#1A1A1A] leading-[1.6]">
                Pengembang website pembelajaran Tomo Edu. Terhubung langsung melalui profil LinkedIn untuk kolaborasi pendidikan dan pengembangan media belajar.
              </p>
            </div>

            <div>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-btn inline-flex items-center justify-center gap-2 bg-[#8EC9F5] text-[#1A1A1A] font-bold px-4 py-2.5 text-base"
              >
                <span>Kunjungi LinkedIn</span>
                <ArrowUpRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold mb-2 text-[#1A1A1A]">
                Alamat Pengembangan
              </h2>
              <div className="flex items-start gap-2.5 text-base text-[#1A1A1A] leading-[1.6]">
                <MapPin className="w-5 h-5 shrink-0 mt-1 text-[#1A1A1A]" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    Magister Pendidikan Biologi, Fakultas Matematika dan Ilmu Pengetahuan Alam, Universitas Negeri Yogyakarta
                  </p>
                  <p>
                    Jl. Colombo No. 1, Karangmalang, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t-[3px] border-[#1A1A1A] flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base font-medium text-[#1A1A1A]">
          <p>© 2026 Tomo Edu</p>
          <p>Dikembangkan oleh Bagus Pratomo Nusantoro</p>
        </div>
      </div>
    </motion.footer>
  );
}
