export const TEST_DURATION_SECONDS = 300; // 5 Menit (300 detik)

export const ADMIN_CREDENTIALS = {
  username: "admin@gapai.id",
  password: "gapai2026",
};

export const ANSWER_OPTIONS = [
  { label: "Tidak Pernah / Sangat Tidak Sesuai", score: 0 },
  { label: "Kadang-kadang / Kurang Sesuai", score: 1 },
  { label: "Sering / Sesuai", score: 2 },
  { label: "Selalu / Sangat Sesuai", score: 3 },
];

export const PILLAR_LIST = [
  "Kondisi Emosi & Psikologis",
  "Sikap & Kepribadian",
  "Mental & Kognitif",
];

export const ASPECT_LIST = [
  "Agresivitas",
  "Stabilitas Emosi",
  "Stress Management",
  "Impulsif",
  "Adaptif",
  "Motivasi",
  "Self-Esteem",
  "Integritas",
  "Responsibility",
  "Kedisiplinan",
  "Konsentrasi",
  "Ketelitian",
  "Daya Tahan",
  "Critical Thinking",
];

/**
 * 20 Soal Terstandar WHO-5 & Psikometri (3 Pilar Utama, 14 Sub-Aspek)
 * reverseScore: true -> pernyataan negatif (Tidak Pernah = 3 poin, Selalu = 0 poin)
 * reverseScore: false -> pernyataan positif (Selalu = 3 poin, Tidak Pernah = 0 poin)
 */
export const QUESTIONS = [
  // =========================================================================
  // PILAR 1: KONDISI EMOSI & PSIKOLOGIS (8 Soal)
  // =========================================================================
  {
    id: 1,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Agresivitas",
    reference: "Buss-Perry Aggression Scale",
    reverseScore: true,
    question:
      "Ketika pendapat atau pekerjaan Anda dikritik secara mendadak, seberapa sering Anda merasa terpancing untuk membalas dengan nada tinggi atau sikap konfrontatif?",
  },
  {
    id: 2,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Stabilitas Emosi",
    reference: "IPIP Big Five (Emotional Stability)",
    reverseScore: false,
    question:
      "Dalam 2 minggu terakhir, seberapa sering Anda mampu menjaga ketenangan suasana hati meskipun menghadapi situasi kerja yang tidak sesuai rencana?",
  },
  {
    id: 3,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Stabilitas Emosi",
    reference: "DASS-21 & WHO-5",
    reverseScore: true,
    question:
      "Seberapa sering perasaan cemas, murung, atau mudah tersinggung mengganggu interaksi Anda dengan rekan kerja maupun orang sekitar?",
  },
  {
    id: 4,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Stress Management",
    reference: "DASS-21 (Stress Subscale)",
    reverseScore: false,
    question:
      "Saat menghadapi tenggat waktu (deadline) padat atau tuntutan tampil di depan umum/live, Anda mampu mengendalikan tekanan pikiran tanpa panik.",
  },
  {
    id: 5,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Stress Management",
    reference: "WHO-5 Well-Being Index",
    reverseScore: false,
    question:
      "Dalam 2 minggu terakhir, Anda dapat memulihkan energi mental dan merasa rileks setelah menyelesaikan aktivitas harian yang melelahkan.",
  },
  {
    id: 6,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Impulsif",
    reference: "Barratt Impulsiveness Scale (BIS-11)",
    reverseScore: true,
    question:
      "Seberapa sering Anda mengambil keputusan atau mengucapkan sesuatu secara terburu-buru tanpa mempertimbangkan dampaknya terlebih dahulu?",
  },
  {
    id: 7,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Adaptif",
    reference: "IPIP Adaptability & Flexibility",
    reverseScore: false,
    question:
      "Ketika terjadi perubahan instruksi, sistem kerja, atau pembagian tugas secara tiba-tiba, Anda dapat menyesuaikan diri dengan cepat tanpa mengeluh.",
  },
  {
    id: 8,
    pillar: "Kondisi Emosi & Psikologis",
    aspect: "Motivasi",
    reference: "WHO-5 Vitality & Intrinsic Motivation",
    reverseScore: false,
    question:
      "Dalam 2 minggu terakhir, Anda bangun dan memulai aktivitas harian dengan perasaan bersemangat, antusias, dan memiliki tujuan yang jelas.",
  },

  // =========================================================================
  // PILAR 2: SIKAP & KEPRIBADIAN (6 Soal)
  // =========================================================================
  {
    id: 9,
    pillar: "Sikap & Kepribadian",
    aspect: "Self-Esteem",
    reference: "Rosenberg Self-Esteem Scale (RSES)",
    reverseScore: false,
    question:
      "Anda merasa yakin dengan kapasitas diri sendiri dan tetap percaya diri saat diminta berbicara atau tampil sebagai perwakilan tim.",
  },
  {
    id: 10,
    pillar: "Sikap & Kepribadian",
    aspect: "Self-Esteem",
    reference: "Rosenberg Self-Esteem Scale (RSES)",
    reverseScore: false,
    question:
      "Anda mampu menerima kekurangan maupun masukan dari atasan/rekan secara objektif tanpa merasa rendah diri secara berlebihan.",
  },
  {
    id: 11,
    pillar: "Sikap & Kepribadian",
    aspect: "Integritas",
    reference: "HEXACO Honesty-Humility",
    reverseScore: false,
    question:
      "Anda tetap mematuhi aturan dan standar kejujuran perusahaan meskipun sedang tidak diawasi secara langsung oleh atasan.",
  },
  {
    id: 12,
    pillar: "Sikap & Kepribadian",
    aspect: "Integritas",
    reference: "IPIP Integrity & Ethics",
    reverseScore: false,
    question:
      "Ketika terjadi kesalahan dalam proses kerja, Anda berani mengakui fakta yang sebenarnya daripada mencari alasan untuk menyalahkan pihak lain.",
  },
  {
    id: 13,
    pillar: "Sikap & Kepribadian",
    aspect: "Responsibility",
    reference: "IPIP Conscientiousness (Dutifulness)",
    reverseScore: false,
    question:
      "Anda memastikan setiap tugas yang telah dipercayakan selesai hingga tuntas sesuai standar kualitas yang ditetapkan.",
  },
  {
    id: 14,
    pillar: "Sikap & Kepribadian",
    aspect: "Kedisiplinan",
    reference: "IPIP Conscientiousness (Self-Discipline)",
    reverseScore: false,
    question:
      "Anda konsisten menjaga ketepatan waktu, kehadiran, serta menjalankan jadwal kerja maupun SOP yang berlaku secara teratur.",
  },

  // =========================================================================
  // PILAR 3: MENTAL & KOGNITIF (6 Soal)
  // =========================================================================
  {
    id: 15,
    pillar: "Mental & Kognitif",
    aspect: "Konsentrasi",
    reference: "Cognitive Failures Questionnaire (CFQ)",
    reverseScore: false,
    question:
      "Anda mampu mempertahankan fokus penuh pada satu tugas atau arahan komunikasi tanpa mudah teralihkan oleh gangguan di sekitar.",
  },
  {
    id: 16,
    pillar: "Mental & Kognitif",
    aspect: "Konsentrasi",
    reference: "Cognitive Failures Questionnaire (CFQ)",
    reverseScore: true,
    question:
      "Seberapa sering Anda lupa detail instruksi yang baru saja disampaikan atau kehilangan alur pembicaraan saat sedang menjelaskan sesuatu?",
  },
  {
    id: 17,
    pillar: "Mental & Kognitif",
    aspect: "Ketelitian",
    reference: "IPIP Orderliness & Attention to Detail",
    reverseScore: false,
    question:
      "Sebelum menyerahkan hasil pekerjaan atau menyampaikan informasi ke publik, Anda terbiasa memeriksa kembali keakuratan data dan detailnya.",
  },
  {
    id: 18,
    pillar: "Mental & Kognitif",
    aspect: "Daya Tahan",
    reference: "Duckworth Grit Scale & WHO-5",
    reverseScore: false,
    question:
      "Anda mampu menjaga konsistensi performa dan ketahanan mental meskipun menghadapi pekerjaan berulang atau durasi tugas yang panjang.",
  },
  {
    id: 19,
    pillar: "Mental & Kognitif",
    aspect: "Daya Tahan",
    reference: "Connor-Davidson Resilience (CD-RISC)",
    reverseScore: false,
    question:
      "Ketika mengalami kegagalan atau hambatan teknis, Anda cepat bangkit mencari solusi daripada larut dalam rasa frustrasi.",
  },
  {
    id: 20,
    pillar: "Mental & Kognitif",
    aspect: "Critical Thinking",
    reference: "Critical Thinking Disposition (Watson-Glaser)",
    reverseScore: false,
    question:
      "Saat menghadapi masalah baru, Anda menganalisis akar penyebabnya secara logis dan membandingkan beberapa alternatif solusi sebelum bertindak.",
  },
];

export const SCORE_PARAMETERS = [
  {
    level: "Sangat Optimal / Siap Bertugas",
    range: "46 – 60",
    min: 46,
    max: 60,
    badgeClass: "badge-normal",
    description:
      "Kesejahteraan psikologis (WHO-5), stabilitas emosi, integritas kepribadian, serta daya tahan kognitif berada pada tingkat optimal.",
    recommendation:
      "Direkomendasikan sangat siap menjalankan tanggung jawab reguler maupun penugasan publik.",
  },
  {
    level: "Baik / Cukup Stabil",
    range: "31 – 45",
    min: 31,
    max: 45,
    badgeClass: "badge-mild",
    description:
      "Kondisi mental, sikap kerja, dan fokus kognitif tergolong baik, namun terdapat 1–2 sub-aspek yang masih dapat ditingkatkan.",
    recommendation:
      "Layak bertugas normal dengan pendampingan/briefing terstruktur pada sub-aspek dengan persentase skor terendah.",
  },
  {
    level: "Perlu Pendampingan / Pembinaan",
    range: "16 – 30",
    min: 16,
    max: 30,
    badgeClass: "badge-moderate",
    description:
      "Ditemukan kerentanan pada regulasi emosi, impulsivitas, kedisiplinan, atau konsentrasi yang berisiko memengaruhi performa.",
    recommendation:
      "Disarankan sesi mentoring one-on-one bersama HRD, evaluasi beban tugas, serta pelatihan manajemen stres dan fokus.",
  },
  {
    level: "Perlu Evaluasi Lanjutan HRD",
    range: "0 – 15",
    min: 0,
    max: 15,
    badgeClass: "badge-severe",
    description:
      "Indikasi kelelahan psikologis tinggi, rendahnya stabilitas emosi/kepercayaan diri, atau hambatan konsentrasi signifikan.",
    recommendation:
      "Tunda penugasan bertekanan tinggi (seperti live solo) dan lakukan asesmen psikologis lanjutan atau konseling profesional.",
  },
];