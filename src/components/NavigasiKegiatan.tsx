import { ArrowLeft, ArrowRight } from "lucide-react";

interface NavigasiKegiatanProps {
  nomorSekarang: number;
  totalKegiatan: number;
  onPilihKegiatan: (nomor: number) => void;
}

export function NavigasiKegiatan({
  nomorSekarang,
  totalKegiatan,
  onPilihKegiatan,
}: NavigasiKegiatanProps) {
  const adaSebelumnya = nomorSekarang > 1;
  const adaBerikutnya = nomorSekarang < totalKegiatan;

  return (
    <nav
      aria-label="Navigasi antar kegiatan"
      className="flex flex-nowrap items-center justify-between gap-3 pt-2"
    >
      <div className="shrink-0">
        {adaSebelumnya && (
          <button
            type="button"
            onClick={() => onPilihKegiatan(nomorSekarang - 1)}
            className="nb-btn inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#8EC9F5] text-[#1A1A1A] font-bold px-3.5 sm:px-5 py-2.5 sm:py-3 text-[15px] sm:text-base whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>
        )}
      </div>

      <div className="shrink-0">
        {adaBerikutnya && (
          <button
            type="button"
            onClick={() => onPilihKegiatan(nomorSekarang + 1)}
            className="nb-btn inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#FFD453] text-[#1A1A1A] font-bold px-3.5 sm:px-5 py-2.5 sm:py-3 text-[15px] sm:text-base whitespace-nowrap cursor-pointer"
          >
            <span>Berikutnya</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </nav>
  );
}
