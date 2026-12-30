import { CareerNode, LearningNode } from '../types/roadmap';
import { CHAPTERS_BACKEND_FRONTEND } from './chaptersBackendFrontend';
import { CHAPTERS_DATA_SYSTEMS_CLOUD } from './chaptersDataSystemsCloud';
import { CHAPTERS_FOUNDATION_DSA_EMBEDDED } from './chaptersFoundationDsa';
import { CHAPTERS_EXTENDED_CAREERS } from './chaptersProductMobileQaLead';

export const WORLD_WIDTH = 4440;
export const WORLD_HEIGHT = 3320;
export const TREE_CENTER_X = 2080;

export const LEARNING_NODES: LearningNode[] = [
  ...CHAPTERS_FOUNDATION_DSA_EMBEDDED,
  ...CHAPTERS_DATA_SYSTEMS_CLOUD,
  ...CHAPTERS_BACKEND_FRONTEND,
  ...CHAPTERS_EXTENDED_CAREERS,
];

// ============================================================================
// 21 POSISI PEKERJAAN IT NYATA (DARI JUNIOR, MID-SENIOR, PM, ARCHITECT, HINGGA CTO)
// ============================================================================
export const CAREER_NODES: CareerNode[] = [
  // --------------------------------------------------------------------------
  // 1. JENJANG ENTRY / JUNIOR (9 POSISI NYATA DI INDUSTRI IT)
  // --------------------------------------------------------------------------
  {
    id: 'c_fe_jr',
    title: 'Junior Frontend Developer',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'gold_chest',
    prerequisiteIds: ['w6'],
    position: { x: 3520, y: 2050 },
    summary:
      'Membangun antarmuka aplikasi web responsif dan interaktif menggunakan HTML semantik, CSS Flexbox/Grid, konsumsi Fetch API, serta komponen React + TypeScript.',
    benchmarkNote:
      'Posisi entry-level sangat populer di startup maupun software house. Jalur ini mencakup tepat materi yang diujikan pada tes teknikal Junior Frontend.',
  },
  {
    id: 'c_be_jr',
    title: 'Junior Backend Developer',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'gold_chest',
    prerequisiteIds: ['b6', 's2'],
    position: { x: 2800, y: 2195 },
    summary:
      'Merancang skema database relasional SQL, transaksi ACID, layanan REST API, autentikasi Session/JWT, validasi skema input, serta pemahaman jaringan HTTP.',
    benchmarkNote:
      'Posisi inti di hampir seluruh perusahaan IT, perbankan, dan e-commerce untuk membangun logika bisnis dan API penyedia data aplikasi.',
  },
  {
    id: 'c_mob',
    title: 'Mobile App Developer (Android / iOS)',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'gold_chest',
    prerequisiteIds: ['mob2'],
    position: { x: 3520, y: 2515 },
    summary:
      'Mengembangkan aplikasi smartphone lintas platform (React Native / Flutter) lengkap dengan navigasi layar sentuh, penyimpanan offline lokal, fitur perangkat, dan rilis ke App Store / Play Store.',
    benchmarkNote:
      'Sangat dibutuhkan oleh perusahaan produk konsumen, fintech, logistik, dan edtech yang penggunanya mayoritas mengakses layanan lewat HP.',
  },
  {
    id: 'c_uiux',
    title: 'UI/UX Product Designer',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'cyan_relic',
    prerequisiteIds: ['u1'],
    position: { x: 3880, y: 1900 },
    summary:
      'Melakukan riset masalah pengguna, memetakan alur wireframe, menyusun sistem komponen Auto-Layout di Figma, serta memvalidasi kemudahan pakai lewat Usability Testing.',
    benchmarkNote:
      'Designer yang juga memahami dasar HTML/CSS seperti pada jalur ini memiliki nilai tambah tinggi karena desainnya realistis diimplementasikan tim developer.',
  },
  {
    id: 'c_qa',
    title: 'QA Engineer / SDET (Test Automation)',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'cyan_relic',
    prerequisiteIds: ['qa2'],
    position: { x: 3160, y: 2055 },
    summary:
      'Menjaga kualitas rilis software lewat perancangan skenario uji positif/negatif/batas serta penulisan skrip pengujian otomatis E2E browser dan REST API (Playwright).',
    benchmarkNote:
      'Salah satu jalur karier IT yang sangat stabil dan dicari; kemampuan otomasi tes (SDET) membuat posisi ini jauh lebih bernilai dibanding QA klik manual.',
  },
  {
    id: 'c_da',
    title: 'Data Analyst / BI Analyst',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'gold_chest',
    prerequisiteIds: ['d2', 'b2'],
    position: { x: 1000, y: 1755 },
    summary:
      'Mengambil data bisnis lewat SQL JOIN & agregasi, membersihkan dataset dengan Python Pandas, serta menerapkan statistik praktis untuk menjawab pertanyaan bisnis.',
    benchmarkNote:
      'Gerbang karier paling nyata di ranah data. Kombinasi penguasaan SQL kuat + Python Pandas adalah syarat nomor satu rekrutmen Data Analyst di industri.',
  },
  {
    id: 'c_sysadmin',
    title: 'Linux System & Network Administrator',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'cyan_relic',
    prerequisiteIds: ['s3'],
    position: { x: 1720, y: 1755 },
    summary:
      'Mengoperasikan server Linux, manajemen proses & hak akses user, jaringan TCP/IP & DNS, pengamanan SSH, konfigurasi firewall, serta web server Reverse Proxy HTTPS.',
    benchmarkNote:
      'Posisi fondasi infrastruktur di perusahaan enterprise, kampus, ISP, data center, sekaligus pijakan awal sebelum naik ke Cloud/DevOps atau Cybersecurity.',
  },
  {
    id: 'c_soc',
    title: 'Junior Cybersecurity / SOC Analyst',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'cyan_relic',
    prerequisiteIds: ['s4'],
    position: { x: 1720, y: 2050 },
    summary:
      'Memahami sistem Linux, lalu lintas jaringan HTTP/DNS, akses terenkripsi TLS/SSH, serta prinsip kriptografi praktis untuk memantau dan menganalisis indikasi insiden keamanan.',
    benchmarkNote:
      'Posisi entry-level keamanan siber (Blue Team / Security Operations Center) yang bertugas mengawasi keamanan infrastruktur dan menindak peringatan ancaman.',
  },
  {
    id: 'c_iot',
    title: 'Embedded Systems & IoT Engineer',
    levelLabel: 'Posisi Junior / Entry',
    sprite: 'gold_chest',
    prerequisiteIds: ['e4', 'a4'],
    position: { x: 280, y: 2060 },
    summary:
      'Memprogram firmware C/C++ hemat memori, komunikasi serial antar-chip (UART/I2C/SPI), pembacaan sensor mikrokontroler ESP32, dan pengiriman telemetri MQTT tahan putus.',
    benchmarkNote:
      'Posisi spesialis di industri manufaktur pintar, otomotif, otomasi energi, agroteknologi, dan perangkat keras IoT yang bersentuhan langsung dengan dunia fisik.',
  },

  // --------------------------------------------------------------------------
  // 2. JENJANG MID — SENIOR & PRODUCT (8 POSISI LANJUTAN NYATA)
  // --------------------------------------------------------------------------
  {
    id: 'c_fs',
    title: 'Fullstack Software Engineer',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['w7'],
    position: { x: 3160, y: 2395 },
    summary:
      'Menguasai pembangunan fitur aplikasi secara utuh dari hulu ke hilir: skema SQL database, layanan REST API berautentikasi, antarmuka React TypeScript, hingga rilis produksi.',
    benchmarkNote:
      'Posisi favorit perusahaan teknologi karena mampu mengeksekusi satu fitur produk lengkap lintas frontend dan backend secara mandiri.',
  },
  {
    id: 'c_be_sr',
    title: 'Senior Backend Engineer',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['y3', 'k2'],
    position: { x: 2440, y: 2345 },
    summary:
      'Melampaui pembuatan API dasar dengan penguasaan efisiensi struktur data, container Docker Compose, Redis caching, antrean background worker asinkron, rate limiting, dan replikasi DB.',
    benchmarkNote:
      'Tulang punggung rekayasa sistem skala menengah–besar yang bertanggung jawab menjaga layanan tetap cepat, aman, dan tidak tumbang saat lonjakan trafik.',
  },
  {
    id: 'c_pm',
    title: 'IT Product Manager (Technical PM)',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['pm2', 'u1'],
    position: { x: 3880, y: 2365 },
    summary:
      'Memimpin arah pengembangan produk digital: riset masalah & usability pengguna, penulisan spesifikasi PRD, prioritas MVP, eksekusi Agile Scrum, serta analisis funnel & retensi berbasis SQL.',
    benchmarkNote:
      'PM di industri IT yang memahami alur koding, UX, dan query SQL mampu menyusun prioritas produk yang tajam dan sangat dihormati oleh tim engineer.',
  },
  {
    id: 'c_de',
    title: 'Data Engineer',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['de2', 'k1'],
    position: { x: 1360, y: 1990 },
    summary:
      'Membangun infrastruktur pipa data ETL/ELT terjadwal yang idempoten, containerization pekerjaan data, serta perancangan Data Warehouse OLAP berskema Star Schema.',
    benchmarkNote:
      'Tanpa Data Engineer yang menyiapkan gudang data bersih dan cepat, tim Data Analyst maupun AI/ML tidak dapat bekerja optimal di perusahaan berskala besar.',
  },
  {
    id: 'c_ds',
    title: 'Data Scientist / Machine Learning Engineer',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['d4', 'b2'],
    position: { x: 1000, y: 2195 },
    summary:
      'Menggabungkan ekstraksi data SQL, pembersihan fitur bebas kebocoran data, pelatihan model Supervised Learning, serta validasi silang dengan metrik evaluasi yang tepat.',
    benchmarkNote:
      'Berfokus membangun sistem prediksi seperti rekomendasi produk, credit scoring, deteksi anomali/penipuan, dan peramalan permintaan bisnis.',
  },
  {
    id: 'c_ai',
    title: 'AI Engineer (LLM, RAG & Agents)',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['d7', 'b4'],
    position: { x: 1000, y: 2785 },
    summary:
      'Merakit sistem kecerdasan buatan modern ke dalam layanan REST API produksi: structured LLM output, pencarian dokumen Vector DB (RAG) bersitasi, orkestrasi tool-calling, dan evaluasi halusinasi.',
    benchmarkNote:
      'Salah satu posisi dengan pertumbuhan permintaan tercepat saat ini untuk membangun asisten cerdas, otomasi dokumen, dan fitur AI terintegrasi di produk nyata.',
  },
  {
    id: 'c_devops',
    title: 'Cloud & DevOps Engineer',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['k5'],
    position: { x: 2080, y: 2345 },
    summary:
      'Mengotomasi siklus hidup infrastruktur dan rilis: pengamanan Linux & HTTPS, container Docker, pipeline CI/CD GitHub Actions, monitoring layanan, hingga orkestrasi Kubernetes & IaC.',
    benchmarkNote:
      'Menjembatani kode developer dengan infrastruktur cloud produksi agar tim dapat merilis pembaruan berkali-kali sehari tanpa downtime.',
  },
  {
    id: 'c_appsec',
    title: 'Senior Cybersecurity / Pentester (AppSec)',
    levelLabel: 'Posisi Mid — Senior',
    sprite: 'emerald_gem',
    prerequisiteIds: ['s6', 'b5'],
    position: { x: 1720, y: 2500 },
    summary:
      'Menguasai keamanan jaringan/Linux sekaligus arsitektur SQL & autentikasi API untuk menemukan, menguji penetrasi, dan menambal celah OWASP serta menerapkan hardening berlapis.',
    benchmarkNote:
      'Mencakup peran Application Security Engineer dan Ethical Hacker/Pentester yang mengaudit keamanan kode, API, serta server sebelum dieksploitasi pihak luar.',
  },

  // --------------------------------------------------------------------------
  // 3. JENJANG EXPERT, ENGINEERING LEADERSHIP & EKSEKUTIF (4 PUNCAK KARIER)
  // --------------------------------------------------------------------------
  {
    id: 'c_sre',
    title: 'Site Reliability / Cloud Architect',
    levelLabel: 'Posisi Expert, Lead & Eksekutif',
    sprite: 'royal_crown',
    prerequisiteIds: ['k5', 's6', 'y3'],
    position: { x: 2080, y: 2550 },
    summary:
      'Ahli keandalan infrastruktur skala besar yang menyatukan orkestrasi cloud deklaratif, keamanan berlapis, load balancing, replikasi database, dan observabilitas tingkat lanjut.',
    benchmarkNote:
      'Jenjang Expert di jalur infrastruktur (SRE / Cloud Infrastructure Architect) yang menjaga ketersediaan layanan kritis (SLA 99.9%+) dan ketahanan bencana.',
  },
  {
    id: 'c_arch',
    title: 'Principal Software Architect',
    levelLabel: 'Posisi Expert, Lead & Eksekutif',
    sprite: 'royal_crown',
    prerequisiteIds: ['y4', 'ld1', 'a6'],
    position: { x: 2440, y: 2790 },
    summary:
      'Puncak jalur kontributor teknis (Individual Contributor Expert) yang memadukan kedalaman algoritma, Clean Architecture lintas tim, serta desain sistem terdistribusi berskala tinggi.',
    benchmarkNote:
      'Di perusahaan teknologi besar, posisi Staff / Principal Architect setara level manajerial senior tanpa harus meninggalkan dunia perancangan teknis mendalam.',
  },
  {
    id: 'c_em',
    title: 'Tech Lead / Engineering Manager',
    levelLabel: 'Posisi Expert, Lead & Eksekutif',
    sprite: 'royal_crown',
    prerequisiteIds: ['ld2', 'pm2'],
    position: { x: 2800, y: 2795 },
    summary:
      'Memimpin tim rekayasa software: mengarahkan kesepakatan desain teknis (RFC), menjaga kualitas code review, memimpin pemulihan insiden, serta menyelaraskan eksekusi sprint dengan PM.',
    benchmarkNote:
      'Titik temu kepemimpinan manusia, arsitektur praktis, dan eksekusi produk—menggandakan produktivitas serta pertumbuhan karier seluruh engineer di dalam tim.',
  },
  {
    id: 'c_cto',
    title: 'Chief Technology Officer (CTO)',
    levelLabel: 'Posisi Expert, Lead & Eksekutif',
    sprite: 'royal_crown',
    prerequisiteIds: ['ld3', 'k5', 'pm2'],
    position: { x: 2080, y: 3130 },
    summary:
      'Puncak kepemimpinan teknologi perusahaan yang menyatukan visi arsitektur skala besar, produk & bisnis, infrastruktur cloud efisien (FinOps), keamanan & tata kelola data, serta organisasi engineering.',
    benchmarkNote:
      'Muara terdalam pohon akar RootQuest: memahami lanskap teknologi dari fondasi kode, produk, cloud, keamanan, hingga keputusan strategis penentu masa depan perusahaan.',
  },
];
