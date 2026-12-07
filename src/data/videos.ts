export interface VideoPenguatan {
  nomor: number;
  judul: string;
  youtubeId: string;
  tautanAsli: string;
  rasio: "9:16" | "16:9";
  transkrip: string;
}

export const VIDEOS: VideoPenguatan[] = [
  {
    nomor: 1,
    judul: "Kebakaran Hutan dan Lahan Kalimantan Barat 2026 (Video Penguatan 1)",
    youtubeId: "BoOt4-Majg4",
    tautanAsli: "https://youtube.com/shorts/BoOt4-Majg4",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 2,
    judul: "Mengapa Peladang Dayak Membakar Lahan? (Video Penguatan 2)",
    youtubeId: "oUd_DAHh3Ds",
    tautanAsli: "https://youtube.com/shorts/oUd_DAHh3Ds",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 3,
    judul: "Deforestasi dan Sawit (Video Penguatan 3)",
    youtubeId: "VOmd68xv94E",
    tautanAsli: "https://youtube.com/shorts/VOmd68xv94E",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 4,
    judul: "Apa Itu Tembawang? (Video Penguatan 4)",
    youtubeId: "Kqgc6K_zbm0",
    tautanAsli: "https://youtube.com/shorts/Kqgc6K_zbm0",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 5,
    judul: "Dampak Asap pada Tingkat Lokal, Nasional, dan Global (Video Penguatan 5)",
    youtubeId: "-w017T95BFs",
    tautanAsli: "https://youtube.com/shorts/-w017T95BFs",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 6,
    judul: "Kemarau dan El Niño di Kalimantan Barat Tahun 2026 (Video Penguatan 6)",
    youtubeId: "lIjIhwiciyw",
    tautanAsli: "https://youtube.com/shorts/lIjIhwiciyw",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 7,
    judul:
      "Makna Ekosistem bagi Masyarakat Adat Suku Dayak: Adil Ka' Talino, Bacuramin Ka' Saruga, Basengat Ka' Jubata (Video Penguatan 7)",
    youtubeId: "hBDU_ALfE0U",
    tautanAsli: "https://youtube.com/shorts/hBDU_ALfE0U",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 8,
    judul: "Adaptasi dan Mitigasi Karhutla (Video Penguatan 8)",
    youtubeId: "Av3NDOvB8Ew",
    tautanAsli: "https://youtu.be/Av3NDOvB8Ew",
    rasio: "9:16",
    transkrip: "",
  },
  {
    nomor: 9,
    judul: "Etika Lingkungan (Video Penguatan 9)",
    youtubeId: "mbdUkOPHAFA",
    tautanAsli: "https://youtube.com/shorts/mbdUkOPHAFA",
    rasio: "9:16",
    transkrip: "",
  },
];

export function ringkasJudulKartu(judul: string): string {
  return judul.replace(/\s*\(Video Penguatan \d+\)\s*$/i, "").trim();
}
