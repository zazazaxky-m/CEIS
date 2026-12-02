/**
 * Starter content taken from the old KK CEIS WordPress site
 * (https://ceis.rg.telkomuniversity.ac.id). It is imported once into the CMS
 * by `npm run seed` (scripts/import-legacy.ts); after that everything is
 * edited in the CMS and this file is only the source of the first import.
 * Photos are downloaded by `node scripts/fetch-legacy-assets.mjs` into
 * public/legacy/.
 */
export type GroupCode = 'ASIC' | 'REAEE' | 'EDES'

export type LegacyNews = {
  id: number
  date: string
  title: string
  excerpt: string
  /** article on the old site (until news pages exist in M1) */
  url: string
  image: string
  /** language the article is written in */
  lang: 'id' | 'en'
}

export type LegacyLecturer = {
  code: string
  name: string
  group: GroupCode
  photo: string
  expertise: string | null
}

export const LEGACY_NEWS: LegacyNews[] = [
  {
    id: 7263,
    date: "2026-06-28",
    title: "Telkom University Introduces Artificial Intelligence Technology to Strengthen STEM Competencies of SMKN PU Bandung Students",
    excerpt: "Bandung — Telkom University, through its community service program, conducted a training activity at SMKN PU Bandung to strengthen students’ competencies in STEM education through the introduction of Artificial…",
    url: "https://ceis.rg.telkomuniversity.ac.id/telkom-university-introduces-artificial-intelligence-technology-to-strengthen-stem-competencies-of-smkn-pu-bandung-students/",
    image: "/legacy/news-7263.png",
    lang: "en"
  },
  {
    id: 7248,
    date: "2026-06-17",
    title: "Dari Sinar Matahari ke Ruang Kelas: Inovasi Panel Surya Portable Bikin Sekolah Alam di Bandung Mandiri Energi",
    excerpt: "Di tengah tantangan keterbatasan listrik yang kerap menghambat aktivitas belajar, sebuah terobosan sederhana namun berdampak besar hadir di Sekolah Tahfizh Plus Sains (STPS) Teladan Ummat, Baleendah, Kabupaten Bandung.…",
    url: "https://ceis.rg.telkomuniversity.ac.id/dari-sinar-matahari-ke-ruang-kelas-inovasi-panel-surya-portable-bikin-sekolah-alam-di-bandung-mandiri-energi/",
    image: "/legacy/news-7248.jpg",
    lang: "id"
  },
  {
    id: 7209,
    date: "2026-05-20",
    title: "Sekolah Lebih Aman, Siswa Kian Disiplin: CCTV Jadi ‘Mata Baru’ di SMA Al Huda Arjasari",
    excerpt: "Bandung — Upaya menciptakan lingkungan sekolah yang aman dan tertib kini semakin nyata dirasakan di SMA Al Huda Arjasari, Kabupaten Bandung. Melalui program pengabdian masyarakat dari tim Program Studi S1 Teknik Elektro…",
    url: "https://ceis.rg.telkomuniversity.ac.id/sekolah-lebih-aman-siswa-kian-disiplin-cctv-jadi-mata-baru-di-sma-al-huda-arjasari/",
    image: "/legacy/news-7209.jpg",
    lang: "id"
  },
  {
    id: 7193,
    date: "2026-01-07",
    title: "Pelatihan IoT Berbasis STEM sebagai Media Pembelajaran di SMAN 1 Dayeuhkolot",
    excerpt: "Menjawab pesatnya transformasi digital di era Revolusi Industri 4.0, Telkom University melaksanakan kegiatan Pengabdian kepada Masyarakat (Abdimas) di SMAN 1 Dayeuhkolot, Kabupaten Bandung, dengan fokus pada integrasi…",
    url: "https://ceis.rg.telkomuniversity.ac.id/pelatihan-iot-berbasis-stem-sebagai-media-pembelajaran-di-sman-1-dayeuhkolot/",
    image: "/legacy/news-7193.jpg",
    lang: "id"
  },
  {
    id: 7187,
    date: "2025-12-29",
    title: "Universitas Telkom Sosialisasikan Teknologi AI untuk Klasifikasi Sayur dan Buah di BRMP Lembang",
    excerpt: "Lembang – Tim dosen dan mahasiswa Fakultas Teknik Elektro serta Fakultas Rekayasa Industri Universitas Telkom yaitu Dr. Estananto, S.T., M.Sc., IPM, Meldi Rendra, S.T., M.Eng., Dr. Eng. Suksmandhira Harimurti, S.T.,…",
    url: "https://ceis.rg.telkomuniversity.ac.id/universitas-telkom-sosialisasikan-teknologi-ai-untuk-klasifikasi-sayur-dan-buah-di-brmp-lembang/",
    image: "/legacy/news-7187.jpg",
    lang: "id"
  },
  {
    id: 7179,
    date: "2025-11-18",
    title: "Kolaborasi Teknik Elektro Universitas Telkom dan STPS Teladan Ummat Tingkatkan Keamanan Sekolah",
    excerpt: "Program Studi S1 Teknik Elektro Fakultas Teknik Elektro Universitas Telkom melaksanakan kegiatan pengabdian kepada masyarakat di STPS Teladan Ummat pada 15 November 2025. Kegiatan ini mengusung tema “Peran Teknologi…",
    url: "https://ceis.rg.telkomuniversity.ac.id/kolaborasi-teknik-elektro-universitas-telkom-dan-stps-teladan-ummat-tingkatkan-keamanan-sekolah/",
    image: "/legacy/news-7179.jpg",
    lang: "id"
  },
  {
    id: 7165,
    date: "2025-07-01",
    title: "Pelatihan Sistem Smart Home dan Pemantauan Daya Listrik di SMKN 6 Bandung",
    excerpt: "Gambar 1 Pembekalan oleh Meldi Rendra, S.T., M.Eng Sebagai bentuk implementasi Tri Dharma Perguruan Tinggi, tim dosen dari Telkom University telah melaksanakan kegiatan Pengabdian kepada Masyarakat (PkM) di SMKN 6…",
    url: "https://ceis.rg.telkomuniversity.ac.id/pelatihan-sistem-smart-home-dan-pemantauan-daya-listrik-di-smkn-6-bandung/",
    image: "/legacy/news-7165.png",
    lang: "id"
  },
  {
    id: 7159,
    date: "2025-06-16",
    title: "Pelatihan Robot Operating System menggunakan Simulator Online untuk Meningkatkan Wawasan Teknologi Robot pada Siswa SMK Telkom Bandung",
    excerpt: "Bandung – Dalam meningkatkan edukasi sistem pengoperasian robot yang lebih canggih harus dimulai pada sekolah menengah dimana pada kesempatan pengabdian masyarakat kali ini, 3 dosen dari KK CEIS, Telkom University…",
    url: "https://ceis.rg.telkomuniversity.ac.id/pelatihan-robot-operating-system-menggunakan-simulator-online-untuk-meningkatkan-wawasan-teknologi-robot-pada-siswa-smk-telkom-bandung/",
    image: "/legacy/news-7159.png",
    lang: "id"
  }
]

export const LEGACY_LECTURERS: LegacyLecturer[] = [
  {
    code: "POR",
    name: "Ir. Porman Pangaribuan M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/por.png",
    expertise: "Instrumen dan Kontrol"
  },
  {
    code: "AUW",
    name: "Agung Surya Wibowo, S.T., M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/auw.jpg",
    expertise: "Teknik Kendali"
  },
  {
    code: "EWS",
    name: "Erwin Susanto, S.T., M.T., Ph.D",
    group: "ASIC",
    photo: "/legacy/lecturers/ews.jpeg",
    expertise: "Sistem Kendali"
  },
  {
    code: "IPD",
    name: "IG. Prasetya Dwi Wibawa, S.T., M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/ipd.jpg",
    expertise: null
  },
  {
    code: "AGR",
    name: "Angga Rusdinar, S.T., M.T., Ph.D",
    group: "ASIC",
    photo: "/legacy/lecturers/agr.jpg",
    expertise: "Robotics, Control and System"
  },
  {
    code: "ZAR",
    name: "Muhammad Zakiyullah Romdlony, S.T., M.T., Ph.D",
    group: "ASIC",
    photo: "/legacy/lecturers/zar.jpeg",
    expertise: "Nonlinear Control"
  },
  {
    code: "MAM",
    name: "Dr. Muhammad Ary Murti, S.T., M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/mam.jpg",
    expertise: "Electrical Engineering, Control System, and Industrial Automation. IoT and Intelligent Energy Management System"
  },
  {
    code: "SUG",
    name: "Dr. Eng. Ahmad Sugiana, S.Si, M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/sug.jpeg",
    expertise: "Railway Signaling System (Sistem Persinyalan Kereta Api)."
  },
  {
    code: "DOO",
    name: "Muhammad Ridho Rosa, S.T., M.Sc",
    group: "ASIC",
    photo: "/legacy/lecturers/doo.jpeg",
    expertise: "Systems dan Control"
  },
  {
    code: "RNH",
    name: "Ramdhan Nugraha, S.Pd, M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/rnh.jpg",
    expertise: null
  },
  {
    code: "ZMH",
    name: "Azam Zamhuri Fuadi, S.ST.,M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/zmh.jpeg",
    expertise: "SCADA and Energy"
  },
  {
    code: "JNT",
    name: "Junarto Halomoan, S.T., M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/jnt.jpeg",
    expertise: null
  },
  {
    code: "MUK",
    name: "Irham Mulkan Rodiana, S.T., M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/muk.jpeg",
    expertise: "Robotika. Embedded System."
  },
  {
    code: "DZZ",
    name: "Arif Abdul Aziz, S.Si., M.Sc., Ph.D",
    group: "ASIC",
    photo: "/legacy/lecturers/dzz.jpg",
    expertise: "RF Wireless Power Transfer, RF Circuit Design, Internet of Things"
  },
  {
    code: "MDU",
    name: "M. Darfyma Putra, S.T.,M.T.",
    group: "ASIC",
    photo: "/legacy/lecturers/mdu.jpeg",
    expertise: "Instrumentasi, Robotika"
  },
  {
    code: "BHM",
    name: "Brahmantya Aji Pramudita, S.Si, M.Eng",
    group: "ASIC",
    photo: "/legacy/lecturers/bhm.jpeg",
    expertise: "Instrumentasi, Pemrosesan Sinyal Digital Instrumentasi Biomedis"
  },
  {
    code: "ITQ",
    name: "Istiqomah, S.T. M.Sc",
    group: "ASIC",
    photo: "/legacy/lecturers/itq.jpg",
    expertise: "Iot Heathcare"
  },
  {
    code: "FYS",
    name: "Dr.-Ing. Fiky Y. Suratman",
    group: "ASIC",
    photo: "/legacy/lecturers/fys.jpg",
    expertise: "Statistical Signal Processing, Radar Signal Processing, Machine Learning"
  },
  {
    code: "ARL",
    name: "Dr. Achmad Rizal, S.T., M.T.",
    group: "REAEE",
    photo: "/legacy/lecturers/arl.jpeg",
    expertise: "Biomedical Engineering"
  },
  {
    code: "MKH",
    name: "Husneni Mukhtar, S.Si, M.T., Ph.D",
    group: "REAEE",
    photo: "/legacy/lecturers/mkh.jpg",
    expertise: "Biomedical engineering, Microelectronic & photonic."
  },
  {
    code: "EKI",
    name: "Ir. Ekki Kurniawan, M.T.",
    group: "REAEE",
    photo: "/legacy/lecturers/eki.jpg",
    expertise: "Elektronika Daya Elektrokimia"
  },
  {
    code: "WHM",
    name: "Wahmisari Priharti, B.Sc, M.Sc, Ph.D",
    group: "REAEE",
    photo: "/legacy/lecturers/whm.jpeg",
    expertise: "Radiation Physics. Medical Imaging. Renewable Energy"
  },
  {
    code: "DKT",
    name: "Desri Kristina Silalahi, S.Si, M.Si",
    group: "REAEE",
    photo: "/legacy/lecturers/dkt.jpeg",
    expertise: "Matematika Statistical dan Machine Learning"
  },
  {
    code: "MOO",
    name: "Dr. Sudarmono Sasmono, S.Si., M.T.",
    group: "REAEE",
    photo: "/legacy/lecturers/moo.jpeg",
    expertise: "Power System Planning Electricity Planning Smart Grid and Renewable Energy Probabilistic Risk Analysis Modelling Regulatio"
  },
  {
    code: "BND",
    name: "Bandiyah Sri Aprillia, S.Si., M.Sc.",
    group: "REAEE",
    photo: "/legacy/lecturers/bnd.jpeg",
    expertise: "Konversi Energi"
  },
  {
    code: "KBA",
    name: "Kharisma Bani Adam S.T., M.T., Ph.D",
    group: "REAEE",
    photo: "/legacy/lecturers/kba.jpeg",
    expertise: "Renewable Energy and Power System Engineering"
  },
  {
    code: "IEN",
    name: "Dien Rahmawati, S.Si, M.T.",
    group: "REAEE",
    photo: "/legacy/lecturers/ien.jpg",
    expertise: "Imaging Biomedical Instrumentation Biomedical Engineering"
  },
  {
    code: "FSB",
    name: "Dr. Eng. Faisal Budiman, S.T., M.Sc.",
    group: "REAEE",
    photo: "/legacy/lecturers/fsb.jpeg",
    expertise: "Sensors Nanotechnology"
  },
  {
    code: "HBU",
    name: "Muhammad Hablul Barri, S.T., M.T.",
    group: "REAEE",
    photo: "/legacy/lecturers/hbu.jpeg",
    expertise: "Robotika, Instrumentasi medis, image processing"
  },
  {
    code: "HTS",
    name: "Dr. Hesty Susanti, S.T., M.T",
    group: "REAEE",
    photo: "/legacy/lecturers/hts.jpg",
    expertise: "Medical ultrasound Ultrasonic NDT Medical Instrumentation Biomedical Engineering"
  },
  {
    code: "BAS",
    name: "Basuki Rahmat",
    group: "REAEE",
    photo: "/legacy/lecturers/bas.jpg",
    expertise: "Control System Network Communication (Teletraffic_Queuing)"
  },
  {
    code: "RZD",
    name: "Dr. Rizki Ardianto Priramadhi, S.T., M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/rzd.jpg",
    expertise: null
  },
  {
    code: "SNY",
    name: "Dr. Ir. Sony Sumaryo M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/sny.jpg",
    expertise: "Robotics, Embedded & Smart System"
  },
  {
    code: "KDF",
    name: "Khilda Afifah, S.Pd., M.T., Ph.D.",
    group: "EDES",
    photo: "/legacy/lecturers/kdf.jpeg",
    expertise: "Analog Integrated Circuit"
  },
  {
    code: "ISW",
    name: "Iswahyudi Hidayat, S.T., M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/isw.jpg",
    expertise: null
  },
  {
    code: "ETA",
    name: "Estananto, S.T., M.Sc.",
    group: "EDES",
    photo: "/legacy/lecturers/eta.jpg",
    expertise: null
  },
  {
    code: "WAC",
    name: "Dr. Eng. Willy Anugrah Cahyadi, S.T., M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/wac.png",
    expertise: "Computer hardware and electronics."
  },
  {
    code: "MRM",
    name: "Mohamad Ramdhani, S.T., M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/mrm.jpg",
    expertise: "Elektronika"
  },
  {
    code: "NYW",
    name: "Yusuf Nur Wijayanto, S.T., M,Eng, Ph.D",
    group: "EDES",
    photo: "/legacy/lecturers/nyw.jpg",
    expertise: null
  },
  {
    code: "PNA",
    name: "Irwan Purnama, S.Si., M.Sc Eng., Ph.D",
    group: "EDES",
    photo: "/legacy/lecturers/pna.jpg",
    expertise: "Instrumentations Power Electronics Control Applications"
  },
  {
    code: "NVP",
    name: "Novi Prihatiningrum, S.T., M.T.",
    group: "EDES",
    photo: "/legacy/lecturers/nvp.jpeg",
    expertise: "Embedded System, Digital Design"
  }
]

type Bilingual = { id: string; en: string }

export type LegacyGroup = {
  code: GroupCode
  slug: string
  color: 'maroon' | 'gold' | 'slate'
  /** lecturer code of the head */
  headCode: string
  name: Bilingual
  description: Bilingual
  labs: string[]
}

/** Research groups and labs as listed on the old site (pages 5680/5682/5684). */
export const LEGACY_GROUPS: LegacyGroup[] = [
  {
    code: 'ASIC',
    slug: 'asic',
    color: 'maroon',
    headCode: 'EWS',
    name: { id: 'Automation Systems and Intelligent Control', en: 'Automation Systems and Intelligent Control' },
    description: {
      id: 'Sistem otomasi, kendali cerdas, robotika, dan Internet of Things.',
      en: 'Automation systems, intelligent control, robotics and the Internet of Things.',
    },
    labs: ['INACOS', 'EIRRG (Robotika)', 'ELITIA & IoT', 'Engineering Service Community'],
  },
  {
    code: 'REAEE',
    slug: 'reaee',
    color: 'gold',
    headCode: 'MKH',
    name: {
      id: 'Renewable Energy and Advanced Electrical Engineering',
      en: 'Renewable Energy and Advanced Electrical Engineering',
    },
    description: {
      id: 'Energi terbarukan, smart grid, dan rekayasa elektro lanjut.',
      en: 'Renewable energy, smart grids and advanced electrical engineering.',
    },
    labs: ['Renewable Energy & Smart Grid', 'BioSPIN', 'Mikroprosesor & Antarmuka', 'Teknik Digital'],
  },
  {
    code: 'EDES',
    slug: 'edes',
    color: 'slate',
    headCode: 'RZD',
    name: { id: 'Electronic Design', en: 'Electronic Design' },
    description: {
      id: 'Perancangan rangkaian dan sistem elektronika.',
      en: 'Design of electronic circuits and systems.',
    },
    labs: ['Electronic Design'],
  },
]

/** Home page settings as they looked before the content moved into the CMS. */
export const LEGACY_HOME = {
  slides: [
    { image: '/legacy/hero-lab-elitia.jpg', alt: { id: 'Mahasiswa berdiskusi di laboratorium', en: 'Students in a lab discussion' }, caption: { id: 'Diskusi mahasiswa di laboratorium', en: 'Students in a lab discussion' }, focal: [50, 35] },
    { image: '/legacy/hero-iot-workshop.jpg', alt: { id: 'Peserta workshop IoT di SMAN Situraja', en: 'IoT workshop participants at SMAN Situraja' }, caption: { id: 'Workshop IoT di SMAN Situraja, Mei 2025', en: 'IoT workshop at SMAN Situraja, May 2025' }, focal: [50, 40] },
    { image: '/legacy/hero-campus.jpg', alt: { id: 'Gedung Telkom University dari udara', en: 'Telkom University building from the air' }, caption: { id: 'Kampus Telkom University, Bandung', en: 'Telkom University campus, Bandung' }, focal: [60, 50] },
  ],
  suggestions: {
    id: ['Robotika', 'Smart grid', 'Internet of Things', 'Sistem kendali'],
    en: ['Robotics', 'Smart grid', 'Internet of Things', 'Control systems'],
  },
  stats: [
    { source: 'lecturers', label: { id: 'Dosen peneliti', en: 'Lecturers' } },
    { source: 'units', label: { id: 'Kelompok riset', en: 'Research groups' } },
    { source: 'labs', label: { id: 'Laboratorium', en: 'Laboratories' } },
    // the old site's "Pengabdian Masyarakat" category held 44 posts
    { source: 'manual', value: 44, label: { id: 'Kegiatan pengabdian tercatat', en: 'Community programmes recorded' } },
  ],
  sections: {
    newsTitle: { id: 'Kabar dari CEIS', en: 'News from CEIS' },
    newsSubtitle: {
      id: 'Kegiatan riset dan pengabdian masyarakat terbaru dari dosen dan mahasiswa.',
      en: 'The latest research and community service activities by our lecturers and students.',
    },
    peopleTitle: { id: 'Peneliti kami', en: 'Our researchers' },
    peopleSubtitle: {
      id: '{count} dosen dari tiga kelompok riset, dengan keahlian dari sistem kendali sampai rekayasa biomedis.',
      en: '{count} lecturers across three research groups, with expertise ranging from control systems to biomedical engineering.',
    },
    groupsTitle: { id: 'Tiga kelompok riset', en: 'Three research groups' },
    groupsSubtitle: {
      id: 'Setiap kelompok punya laboratorium dan fokus riset sendiri.',
      en: 'Each group has its own laboratories and research focus.',
    },
  },
  cta: {
    title: { id: 'Mari berkolaborasi', en: "Let's work together" },
    body: {
      id: 'Hubungi KK CEIS untuk kerja sama riset, pengabdian masyarakat, atau pemanfaatan laboratorium.',
      en: 'Contact CEIS about research collaboration, community programmes or use of our laboratories.',
    },
    primaryLabel: { id: 'Hubungi kami', en: 'Contact us' },
    secondaryLabel: { id: 'Cari pakar yang tepat', en: 'Find the right expert' },
    image: '/legacy/extra-robotkit-2.jpg',
    imageAlt: { id: 'Kegiatan pengabdian masyarakat di aula sekolah', en: 'Community programme in a school hall' },
  },
} as const
