import { CareerNode, LearningNode } from '../types/roadmap';
import { CHAPTERS_BACKEND_FRONTEND } from './chaptersBackendFrontend';
import { CHAPTERS_DATA_SYSTEMS_CLOUD } from './chaptersDataSystemsCloud';
import { CHAPTERS_FOUNDATION_DSA_EMBEDDED } from './chaptersFoundationDsa';

export const WORLD_WIDTH = 3640;
export const WORLD_HEIGHT = 2800;
export const TREE_CENTER_X = 1700;

export const LEARNING_NODES: LearningNode[] = [
  ...CHAPTERS_FOUNDATION_DSA_EMBEDDED,
  ...CHAPTERS_DATA_SYSTEMS_CLOUD,
  ...CHAPTERS_BACKEND_FRONTEND,
];

export const CAREER_NODES: CareerNode[] = [
  {
    id: 'm1',
    title: 'Paham Fondasi Koding & Git',
    levelLabel: 'Tolak Ukur Dasar',
    sprite: 'root_heart',
    prerequisiteIds: ['f8'],
    position: { x: 1700, y: 1245 },
    summary:
      'Kamu sudah memahami cara berpikir komputasional, logika percabangan-perulangan, fungsi modular, penggunaan terminal, dan kolaborasi dasar memakai Git.',
    benchmarkNote:
      'Tolak ukur ini setara dengan fondasi mahasiswa Ilmu Komputer tahun pertama yang sudah siap melangkah ke cabang pengembangan nyata tanpa bingung membaca kode dasar.',
  },
  {
    id: 'm2',
    title: 'Paham Struktur Data & Pemecahan Masalah',
    levelLabel: 'Tolak Ukur Algoritmik',
    sprite: 'cyan_relic',
    prerequisiteIds: ['a6'],
    position: { x: 650, y: 2200 },
    summary:
      'Kamu sudah menguasai pemilihan struktur data yang tepat (Hash Map, Stack/Queue, Tree, Graph) dan mampu menilai efisiensi waktu serta memori sebuah solusi.',
    benchmarkNote:
      'Tolak ukur ini menandakan kemampuan problem-solving yang matang dan setara dengan kesiapan menghadapi wawancara teknis algoritma level Junior–Mid.',
  },
  {
    id: 'm3',
    title: 'Setara Junior Embedded & IoT Developer',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'gold_chest',
    prerequisiteIds: ['e4', 'a4'],
    position: { x: 300, y: 2055 },
    summary:
      'Kamu sudah memahami pengelolaan memori C/C++, manipulasi bit hardware, pembacaan sensor mikrokontroler ESP32, hingga pengiriman telemetri MQTT.',
    benchmarkNote:
      'Perjalananmu di cabang ini sudah setara dengan Junior Embedded/IoT Developer yang mampu merakit dan memprogram prototipe perangkat pintar tahan gangguan sinyal.',
  },
  {
    id: 'm4',
    title: 'Setara Junior Data & ML Practitioner',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'gold_chest',
    prerequisiteIds: ['d4'],
    position: { x: 1000, y: 2045 },
    summary:
      'Kamu sudah mampu membersihkan dataset mentah, mencegah kebocoran data, melatih model prediktif Scikit-Learn, dan menafsirkan metrik evaluasi secara objektif.',
    benchmarkNote:
      'Pemahamanmu sudah setara dengan praktisi Data/ML tingkat Junior yang bisa mengerjakan eksperimen data terstruktur dari tabel mentah hingga evaluasi model.',
  },
  {
    id: 'm5',
    title: 'Setara AI & RAG Application Engineer',
    levelLabel: 'Tolak Ukur Mandiri',
    sprite: 'emerald_gem',
    prerequisiteIds: ['d7'],
    position: { x: 1000, y: 2635 },
    summary:
      'Selain fondasi ML klasik, kamu sudah memahami pemanggilan LLM terstruktur, pencarian dokumen berbasis vektor (RAG), orkestrasi tool-calling, dan pengujian halusinasi.',
    benchmarkNote:
      'Tolak ukur ini menunjukkan kesiapan membangun fitur asisten AI modern yang terukur akurasinya dan berpijak pada sumber data nyata.',
  },
  {
    id: 'm6',
    title: 'Setara Junior Cybersecurity & SysAdmin',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'cyan_relic',
    prerequisiteIds: ['s6'],
    position: { x: 1350, y: 2200 },
    summary:
      'Kamu sudah menguasai operasi Linux, jaringan TCP/IP & HTTPS, akses aman SSH, kriptografi praktis, serta pencegahan celah keamanan web OWASP.',
    benchmarkNote:
      'Pemahamanmu di akar ini setara dengan Junior System/Security Practitioner yang mengerti cara mengamankan server dan mengaudit celah dasar aplikasi.',
  },
  {
    id: 'm7',
    title: 'Setara Junior Cloud & Container Practitioner',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'gold_chest',
    prerequisiteIds: ['k2'],
    position: { x: 1700, y: 1900 },
    summary:
      'Kamu sudah paham cara mengemas aplikasi dalam Dockerfile serta menjalankan layanan multi-container beserta database dan jaringan memakai Docker Compose.',
    benchmarkNote:
      'Kemampuan ini setara dengan standar lingkungan kerja tim developer modern sehingga aplikasimu siap dijalankan konsisten di server mana pun.',
  },
  {
    id: 'm8',
    title: 'Setara Cloud & DevOps Engineer Mandiri',
    levelLabel: 'Tolak Ukur Mandiri',
    sprite: 'emerald_gem',
    prerequisiteIds: ['k5', 's6'],
    position: { x: 1700, y: 2495 },
    summary:
      'Kamu sudah menyatukan keamanan Linux, containerization, pipeline CI/CD otomatis, pemantauan kesehatan layanan, serta konsep orkestrasi infrastruktur.',
    benchmarkNote:
      'Tolak ukur ini menandakan kamu sudah memahami siklus rilis produksi modern dari kode di-push hingga berjalan stabil dan terpantau di cloud.',
  },
  {
    id: 'm9',
    title: 'Setara Junior Backend & API Developer',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'gold_chest',
    prerequisiteIds: ['b6'],
    position: { x: 2400, y: 2200 },
    summary:
      'Kamu sudah menguasai perancangan database relasional SQL, transaksi ACID, pembuatan REST API, autentikasi user, validasi input, dan pengujian otomatis.',
    benchmarkNote:
      'Pemahamanmu sudah setara dengan Junior Backend Developer yang mampu membangun dan menjaga layanan API bisnis yang rapi serta aman.',
  },
  {
    id: 'm10',
    title: 'Setara Backend & System Design Mandiri',
    levelLabel: 'Tolak Ukur Mandiri',
    sprite: 'emerald_gem',
    prerequisiteIds: ['y4'],
    position: { x: 2050, y: 2495 },
    summary:
      'Kamu melampaui CRUD dasar dengan memahami strategi Redis caching, antrean background worker, rate limiting, load balancing, dan perancangan kapasitas sistem.',
    benchmarkNote:
      'Tolak ukur ini mencerminkan pola pikir Software Engineer yang mengerti cara menjaga aplikasi tetap cepat dan tahan lonjakan pengguna.',
  },
  {
    id: 'm11',
    title: 'Setara Junior Frontend Web Developer',
    levelLabel: 'Tolak Ukur Setara Junior',
    sprite: 'gold_chest',
    prerequisiteIds: ['w6'],
    position: { x: 2750, y: 2045 },
    summary:
      'Kamu sudah memahami HTML semantik, tata letak responsif CSS modern, konsumsi API asinkron, kepekaan UI/UX dasar, serta arsitektur komponen React + TypeScript.',
    benchmarkNote:
      'Perjalananmu di alur ini sudah setara dengan Junior Frontend Developer yang sanggup menerjemahkan desain menjadi aplikasi web interaktif yang bersih.',
  },
  {
    id: 'm12',
    title: 'Setara Fullstack Web Developer Mandiri',
    levelLabel: 'Tolak Ukur Mandiri',
    sprite: 'emerald_gem',
    prerequisiteIds: ['w7'],
    position: { x: 2575, y: 2495 },
    summary:
      'Kamu sudah menyambungkan seluruh kepingan aplikasi web dari database SQL, REST API berautentikasi, hingga antarmuka React reaktif yang tayang di internet.',
    benchmarkNote:
      'Tolak ukur ini menandakan kamu sudah mampu membangun, merilis, dan memelihara produk aplikasi web utuh secara mandiri dari hulu ke hilir.',
  },
];
