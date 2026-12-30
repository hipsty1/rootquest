import { LearningNode } from '../types/roadmap';

export const CHAPTERS_EXTENDED_CAREERS: LearningNode[] = [
  // ==========================================================================
  // DATA ENGINEERING (Col 4: x = 1360)
  // ==========================================================================
  {
    id: 'de1',
    title: 'Pipa Data ETL/ELT & Penjadwalan Batch',
    flow: 'data_ai',
    prerequisiteIds: ['d1', 'b2'],
    position: { x: 1360, y: 1680 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menarik data mentah dari berbagai sumber (API, CSV, DB), membersihkannya secara terjadwal, dan memuatnya tanpa duplikasi.',
    readingMaterial: {
      paragraphs: [
        'Dalam perusahaan nyata, data tidak tersaji rapi dalam satu file CSV siap pakai—data tersebar di database transaksi aplikasi, log pembayaran pihak ketiga, hingga spreadsheet operasional. Tugas Data Engineer adalah membangun pipa otomatis ETL (Extract, Transform, Load) atau ELT agar data mengalir rutin setiap jam/malam tanpa perlu ditarik manual.',
        'Aturan emas pipa data produksi adalah Idempotency (aman dijalankan ulang): jika jadwal penarikan data tanggal 29 Desember gagal di tengah jalan lalu dijalankan ulang, pipa tersebut tidak boleh menggandakan baris penjualan tanggal 29 Desember menjadi dua kali lipat! Teknik umumnya adalah menghapus partisi tanggal tersebut lebih dulu atau memakai `UPSERT` (`INSERT ... ON CONFLICT DO UPDATE`).',
      ],
      codeExample: `-- Pola UPSERT idempoten agar jadwal ETL aman dijalankan ulang:
INSERT INTO ringkasan_harian (tanggal, total_order, omzet)
VALUES ('2026-12-29', 142, 28450000)
ON CONFLICT (tanggal)
DO UPDATE SET
  total_order = EXCLUDED.total_order,
  omzet = EXCLUDED.omzet;`,
      keyTakeaway:
        'Pipa data ETL/ELT yang andal wajib bersifat idempoten sehingga aman dijalankan ulang ketika terjadi gangguan jaringan.',
    },
    readings: [
      {
        source: 'Apache Airflow Official Docs',
        title: 'Core Concepts — DAGs, Tasks, and Idempotent Data Pipelines',
        url: 'https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/overview.html',
      },
      {
        source: 'dbt Developer Hub',
        title: 'What is ELT & Analytics Engineering Transformation?',
        url: 'https://docs.getdbt.com/docs/introduction',
      },
    ],
    videos: [
      {
        channel: 'Seattle Data Guy',
        title: 'What is Data Engineering ETL vs ELT Pipelines Explained',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Data Engineering Course for Beginners Batch Pipelines & Airflow',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan pendekatan ETL (ubah dulu baru simpan) vs ELT (muat mentah ke gudang data baru transformasi SQL).',
      'Paham mengapa jadwal pipa data harian wajib dirancang idempoten (bebas duplikasi saat retry).',
      'Paham peran orkestrator jadwal seperti Cron / Airflow beserta ketergantungan antar-tugas (DAG).',
    ],
  },
  {
    id: 'de2',
    title: 'Data Warehouse, OLAP & Star Schema',
    flow: 'data_ai',
    prerequisiteIds: ['de1', 'b3'],
    position: { x: 1360, y: 1830 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memisahkan database transaksi harian (OLTP) dari gudang analitik (OLAP) dengan pemodelan tabel Fakta dan Dimensi.',
    readingMaterial: {
      paragraphs: [
        'Jangan pernah menjalankan query laporan tahunan yang menjumlahkan 50 juta baris langsung di database produksi aplikasi utama (OLTP seperti PostgreSQL produksi)—itu bisa membuat aplikasi checkout pengguna ikut melambat drastis! Di industri, data disalin ke Data Warehouse (OLAP seperti BigQuery, Snowflake, ClickHouse, atau DuckDB) yang menyimpan data per kolom (columnar storage) sehingga agregasi jutaan baris selesai dalam hitungan detik.',
        'Di dalam Data Warehouse, tabel dimodelkan menggunakan Star Schema: di tengah terdapat satu **Fact Table** berisi angka kejadian (misal `fact_penjualan`: waktu, `produk_id`, `toko_id`, nominal), dikelilingi **Dimension Tables** berisi konteks deskriptif (`dim_produk`, `dim_toko`, `dim_kalender`) yang memudahkan tim bisnis & Data Analyst membuat laporan cepat.',
      ],
      codeExample: `Skema Bintang (Star Schema) di Data Warehouse:
      [dim_produk]          [dim_kalender]
            \\                     /
         --> [ fact_penjualan ] <--
                    |
               [dim_toko]`,
      keyTakeaway:
        'Pisahkan beban transaksi pengguna (OLTP) dari beban analitik berat (OLAP Data Warehouse), dan rapikan dengan model Fact + Dimension.',
    },
    readings: [
      {
        source: 'DuckDB / Columnar OLAP Docs',
        title: 'Why Analytical Columnar Databases Are Fast for Aggregations',
        url: 'https://duckdb.org/why_duckdb',
      },
      {
        source: 'Kimball Dimensional Modeling',
        title: 'Dimensional Modeling Techniques — Fact & Dimension Tables',
        url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/',
      },
    ],
    videos: [
      {
        channel: 'IBM Technology',
        title: 'OLTP vs OLAP and Data Warehouse Star Schema Explained',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Data Warehousing and Dimensional Modeling Crash Course',
      },
    ],
    selfTestCriteria: [
      'Paham alasan teknis memisahkan database operasional (OLTP) dari Data Warehouse analitik (OLAP).',
      'Paham perbedaan penyimpanan baris (row-oriented) vs kolom (columnar storage).',
      'Bisa membedakan mana yang masuk Fact Table vs Dimension Table pada Star Schema.',
    ],
  },

  // ==========================================================================
  // QA & TEST AUTOMATION (Col 9: x = 3160)
  // ==========================================================================
  {
    id: 'qa1',
    title: 'Strategi QA, Test Case & Pelaporan Bug',
    flow: 'frontend',
    prerequisiteIds: ['w3'],
    position: { x: 3160, y: 1755 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Merancang skenario pengujian sistematis (jalur positif, negatif, batas ekstrem) dan menulis laporan bug yang tajam.',
    readingMaterial: {
      paragraphs: [
        'Quality Assurance (QA) bukan sekadar mengklik tombol secara acak, melainkan merancang jaring pengaman sistematis sebelum fitur dipakai pelanggan. Setiap fitur diuji melalui tiga kacamata: Positive Case (input benar menghasilkan alur sukses), Negative Case (input salah/kosong ditolak dengan sopan), dan Boundary Value Analysis (menguji tepat di angka batas—misal batas kuota 0, 1, maksimal 100, dan 101).',
        'Ketika menemukan bug, laporan yang dicintai tim developer selalu memuat empat elemen jelas: (1) Langkah reproduksi berurutan (`Steps to Reproduce`), (2) Hasil yang seharusnya terjadi (`Expected Result`), (3) Hasil cacat yang kenyataannya muncul (`Actual Result`), serta (4) Bukti screenshot / log error console atau network.',
      ],
      codeExample: `Contoh Test Case Boundary (Input jumlah beli 1..10):
- Uji nilai 0  (Di bawah batas) -> Harus ditolak
- Uji nilai 1  (Batas minimum)  -> Berhasil masuk keranjang
- Uji nilai 10 (Batas maksimum) -> Berhasil masuk keranjang
- Uji nilai 11 (Melewati batas) -> Harus muncul pesan batas maks 10`,
      keyTakeaway:
        'Bug paling sering bersembunyi tepat di nilai batas (boundary) dan skenario negatif; laporkan bug dengan langkah reproduksi yang pasti.',
    },
    readings: [
      {
        source: 'Atlassian Agile & QA Coach',
        title: 'Software Testing — Test Plans, Boundary Cases & Bug Triage',
        url: 'https://www.atlassian.com/continuous-delivery/software-testing',
      },
      {
        source: 'Mozilla QA Guide',
        title: 'Bug Writing Guidelines — How to Write Actionable Bug Reports',
        url: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Software Testing Tutorial Test Cases Boundary Analysis & QA Basics',
      },
      {
        channel: 'Guru99 / QA Engineering',
        title: 'How to Write Test Cases & Effective Bug Reports in Software QA',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan Positive Testing, Negative Testing, dan Boundary Value Analysis.',
      'Paham struktur laporan bug yang jelas (Steps to Reproduce, Expected vs Actual Result).',
      'Mengenal piramida pengujian dasar: Unit Test, Integration/API Test, dan End-to-End (E2E) Test.',
    ],
  },
  {
    id: 'qa2',
    title: 'Otomasi Tes End-to-End & API (Playwright)',
    flow: 'frontend',
    prerequisiteIds: ['qa1', 'b4'],
    position: { x: 3160, y: 1905 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menulis skrip pengujian otomatis browser dan API agar fitur lama tidak diam-diam rusak (regresi) saat rilis baru.',
    readingMaterial: {
      paragraphs: [
        'Menguji 80 halaman secara klik manual setiap kali tim ingin merilis fitur baru akan memakan waktu berhari-hari. Di sinilah peran QA Automation / SDET (Software Development Engineer in Test): menulis kode menggunakan kakas seperti Playwright atau Cypress yang membuka browser sungguhan, mengisi form login, menekan tombol bayar, dan memastikan hasil di layar maupun respons API sesuai harapan dalam hitungan detik.',
        'Agar skrip tes otomatis tidak gampang patah (flaky) hanya karena warna tombol berubah sedikit, pilihlah elemen berdasarkan peran aksesibilitas seperti `getByRole("button", { name: "Simpan" })` atau `data-testid` ketimbang selector CSS berbelit-belit, dan biarkan auto-wait bawaan Playwright menunggu respons jaringan selesai tanpa `sleep` tebak-tebakan.',
      ],
      codeExample: `import { test, expect } from '@playwright/test';

test('pengguna berhasil menambah catatan baru', async ({ page }) => {
  await page.goto('https://app.contoh.id');
  await page.getByLabel('Judul Catatan').fill('Belajar Otomasi QA');
  await page.getByRole('button', { name: 'Simpan' }).click();
  await expect(page.getByText('Belajar Otomasi QA')).toBeVisible();
});`,
      keyTakeaway:
        'Otomasi E2E dan API menjaga alur bisnis paling kritis bebas regresi, gunakan locator berbasis role/label agar tes tidak rapuh.',
    },
    readings: [
      {
        source: 'Playwright Official Docs',
        title: 'Getting Started & Best Practices for Reliable E2E Tests',
        url: 'https://playwright.dev/docs/intro',
      },
      {
        source: 'Martin Fowler',
        title: 'The Practical Test Pyramid (Unit, Service/API & UI Tests)',
        url: 'https://martinfowler.com/articles/practical-test-pyramid.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Playwright Automated Testing Full Course E2E & API Testing',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Pengenalan Software Testing Automation untuk Web & API',
      },
    ],
    optionalChallenge:
      'Opsional: tulis 1 skenario tes Playwright sederhana yang membuka sebuah halaman web dan memeriksa judul utamanya tampil.',
    selfTestCriteria: [
      'Paham apa itu Regression Testing dan mengapa alur bisnis utama wajib diotomasi.',
      'Paham alasan memakai locator aksesibel (`getByRole` / `getByLabel`) dibanding CSS selector rapuh.',
      'Paham mengapa `auto-waiting` lebih andal daripada menaruh `setTimeout` / `sleep` tetap di dalam tes.',
    ],
  },

  // ==========================================================================
  // MOBILE APP DEVELOPMENT (Col 10 bawah: x = 3520)
  // ==========================================================================
  {
    id: 'mob1',
    title: 'Aplikasi Mobile Lintas Platform (React Native / Flutter)',
    flow: 'frontend',
    prerequisiteIds: ['w5'],
    position: { x: 3520, y: 2210 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memahami perbedaan layar aplikasi HP dibanding web: komponen native, navigasi Stack/Tab, dan ergonomi sentuhan jari.',
    readingMaterial: {
      paragraphs: [
        'Pengembangan aplikasi mobile modern memungkinkan satu basis kode (menggunakan React Native/Expo atau Flutter) berjalan mulus sebagai komponen asli di Android sekaligus iOS. Berbeda dari web yang memakai `<div>` dan `<p>`, di React Native kita menyusun layar memakai komponen native seperti `<View>`, `<Text>`, `<Pressable>`, serta `<FlatList>` yang me-render daftar ribuan item secara hemat memori HP.',
        'Pola berpindah layar di aplikasi HP juga berbeda dengan tab browser: aplikasi menggunakan Stack Navigation (tumpukan layar yang bisa digeser kembali/back) dan Bottom Tab Navigation (menu utama di jangkauan ibu jari bawah), sambil selalu memperhatikan `SafeAreaView` agar teks tidak tertutup poni kamera (notch) atau bilah status baterai.',
      ],
      codeExample: `// Pola daftar hemat memori di layar HP (React Native):
<SafeAreaView style={{ flex: 1 }}>
  <FlatList
    data={daftarTugas}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => (
      <Pressable onPress={() => bukaDetail(item.id)}>
        <Text>{item.judul}</Text>
      </Pressable>
    )}
  />
</SafeAreaView>`,
      keyTakeaway:
        'Layar mobile mengutamakan daftar ter-virtualisasi (FlatList), area aman layar (SafeArea), dan navigasi Stack/Tab yang ramah ibu jari.',
    },
    readings: [
      {
        source: 'React Native Official Docs',
        title: 'Core Components, Native Views & Using List Views',
        url: 'https://reactnative.dev/docs/getting-started',
      },
      {
        source: 'Expo Docs Resmi',
        title: 'Develop & Preview Mobile Apps Instantly with Expo Router',
        url: 'https://docs.expo.dev/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'React Native & Expo Crash Course Build Mobile Apps',
      },
      {
        channel: 'Web Programming UNPAS',
        title: 'Pengenalan Mobile App Development Cross-Platform',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan komponen native (`View`, `Text`, `FlatList`) dibanding tag DOM HTML web.',
      'Paham pola navigasi Stack & Bottom Tabs serta fungsi `SafeAreaView` di layar HP.',
      'Mengerti mengapa area sentuh tombol di HP membutuhkan ukuran minimal yang nyaman (~44–48dp).',
    ],
  },
  {
    id: 'mob2',
    title: 'Penyimpanan Offline HP, Fitur Perangkat & Rilis Store',
    flow: 'frontend',
    prerequisiteIds: ['mob1'],
    position: { x: 3520, y: 2360 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengelola kondisi sinyal HP yang hilang-timbul, izin sensor/kamera/notifikasi, hingga siklus publikasi ke Play Store & App Store.',
    readingMaterial: {
      paragraphs: [
        'Pengguna HP sering membuka aplikasi di dalam lift, kereta, atau daerah sinyal lemah. Aplikasi mobile berkualitas menyimpan cache data lokal (memakai SQLite lokal atau AsyncStorage/MMKV, sedangkan token rahasia wajib di Keychain/Keystore terenkripsi) sehingga layar tetap terbuka instan walau sedang offline, lalu menyinkronkannya kembali saat sinyal pulih.',
        'Saat meminta akses fitur perangkat seperti Kamera, Lokasi GPS, atau Push Notification, mintalah izin tepat pada momen fitur itu dibutuhkan pengguna (just-in-time permission), bukan memberondong 5 popup izin sekaligus saat aplikasi baru pertama dibuka. Terakhir, rilis aplikasi mobile melewati proses penandatanganan digital (App Signing `.aab` / `.ipa`) dan peninjauan kebijakan toko aplikasi.',
      ],
      codeExample: `Siklus Hidup Aplikasi Mobile:
1. Foreground (Aktif dipakai) -> Hemat baterai & responsif 60fps
2. Background / Offline       -> Simpan perubahan ke SQLite/Storage lokal
3. Koneksi Pulih              -> Sinkronisasi antrean perubahan ke API
4. Rilis                      -> Signed Bundle (.aab / .ipa) -> Store Review`,
      keyTakeaway:
        'Rancang aplikasi mobile siap-offline, simpan token di brankas terenkripsi OS (Keystore/Keychain), dan minta izin perangkat seperlunya.',
    },
    readings: [
      {
        source: 'Android Developers Official',
        title: 'App Architecture, Offline-First Data & Permissions Best Practices',
        url: 'https://developer.android.com/topic/architecture',
      },
      {
        source: 'Expo Deployment Docs',
        title: 'App Signing, Building APK/AAB/IPA & Store Submission Guide',
        url: 'https://docs.expo.dev/deploy/build-project/',
      },
    ],
    videos: [
      {
        channel: 'Fireship',
        title: 'Mobile App Offline Storage Push Notifications & App Store Publishing',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Building Offline-First Mobile Apps & Publishing to Google Play',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa token autentikasi di HP wajib disimpan di Secure Keystore/Keychain, bukan teks polos biasa.',
      'Paham pola pengalaman pengguna ketika aplikasi HP kehilangan koneksi internet sementara.',
      'Mengenal tahapan penandatanganan paket rilis (`.aab` / `.ipa`) dan review kebijakan Play Store / App Store.',
    ],
  },

  // ==========================================================================
  // UI/UX RESEARCH & PRODUCT MANAGEMENT / PM (Col 11: x = 3880)
  // ==========================================================================
  {
    id: 'u1',
    title: 'Riset Pengguna, Wireframe & Usability Testing',
    flow: 'frontend',
    prerequisiteIds: ['w4'],
    position: { x: 3880, y: 1755 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menggali masalah nyata pengguna, menyusun prototipe klik-coba cepat, dan mengujinya ke orang asli sebelum ditulis jadi kode.',
    readingMaterial: {
      paragraphs: [
        'Kesalahan termahal di dunia teknologi adalah menghabiskan 3 bulan membangun fitur cantik yang ternyata membingungkan atau sama sekali tidak dibutuhkan pengguna. UI/UX Product Designer mencegah pemborosan ini lewat User Research (mengamati cara orang menyelesaikan masalahnya saat ini, tanpa menanyakan pertanyaan mengarahkan) lalu memetakan langkahnya menjadi Wireframe hitam-putih cepat.',
        'Sebelum masuk tahap koding, prototipe interaktif di Figma diujikan langsung ke 5 calon pengguna (Usability Testing): berikan satu tugas nyata—"coba cari dan pesan tiket untuk hari Sabtu"—lalu diam dan amati di bagian mana mereka ragu atau salah klik. Memperbaiki layar di Figma hanya butuh 10 menit, dibanding membongkar kode backend & frontend yang sudah telanjur jadi!',
      ],
      codeExample: `Aturan Emas Usability Testing (5 Pengguna):
- Jangan memberi petunjuk ("klik tombol biru di pojok itu")!
- Berikan skenario tugas nyata, minta pengguna berpikir keras (Think Aloud)
- Catat di mana pengguna berhenti bingung > 5 detik atau salah menebak menu`,
      keyTakeaway:
        'Amati perilaku nyata pengguna saat mencoba prototipe, bukan sekadar bertanya "apakah desain ini bagus?".',
    },
    readings: [
      {
        source: 'Nielsen Norman Group (NN/g)',
        title: 'Usability Testing 101 & Why You Only Need to Test with 5 Users',
        url: 'https://www.nngroup.com/articles/usability-testing-101/',
      },
      {
        source: 'Interaction Design Foundation',
        title: 'User Research & Wireframing Fundamentals',
        url: 'https://www.interaction-design.org/literature/topics/user-research',
      },
    ],
    videos: [
      {
        channel: 'NNgroup (Nielsen Norman Group)',
        title: 'How to Conduct Usability Testing & User Interviews Properly',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'UX Research Wireframing and Prototyping Full Guide',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa menguji prototipe ke 3–5 pengguna nyata jauh lebih hemat daripada langsung membangun kodenya.',
      'Paham cara menyusun skenario tugas Usability Testing tanpa menuntun jawaban pengguna.',
      'Paham perbedaan fungsi Wireframe kasar (fokus alur) vs High-Fidelity Mockup (fokus tampilan akhir).',
    ],
  },
  {
    id: 'pm1',
    title: 'Penemuan Masalah Produk, PRD & Prioritas MVP',
    flow: 'product_lead',
    prerequisiteIds: ['f8', 'w4'],
    position: { x: 3880, y: 2060 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Peran inti IT Product Manager: memisahkan masalah vs solusi, menyusun dokumen PRD yang jernih, dan memangkas ruang lingkup MVP.',
    readingMaterial: {
      paragraphs: [
        'Seorang IT Product Manager (PM) bukanlah "bosnya programmer", melainkan penjembatan antara kebutuhan pengguna, keberlanjutan bisnis, dan kelayakan teknis engineering. Saat ada permintaan fitur baru, PM yang tajam selalu menggali "Masalah apa yang sedang dialami user dan seberapa sering terjadi?" terlebih dahulu sebelum melompat ke solusi fitur, lalu menentukan ruang lingkup terkecil yang langsung memberi nilai nyata (MVP — Minimum Viable Product).',
        'Untuk menyamakan pemahaman tim Desain, Developer, dan QA, PM menulis PRD (Product Requirements Document) yang ringkas dan bebas tafsir ganda: berisi latar belakang masalah, target metrik keberhasilan, User Stories beserta Acceptance Criteria (syarat kapan fitur dinyatakan tuntas, termasuk penanganan kasus batas/gagal), serta daftar tegas apa yang **tidak** dikerjakan di rilis tahap ini (Out of Scope).',
      ],
      codeExample: `Kerangka Prioritas RICE untuk Menentukan Urutan Fitur:
Skor = (Reach x Impact x Confidence) / Effort

Contoh:
- Fitur A: berdampak ke 5.000 user, waktu bangun 1 minggu -> Prioritas Utama!
- Fitur B: hanya dipakai 10 user, waktu bangun 2 bulan   -> Tunda / Coret`,
      keyTakeaway:
        'PM hebat jatuh cinta pada pemecahan masalah pengguna, berani memangkas fitur di luar fokus MVP, dan menulis syarat penerimaan yang jernih.',
    },
    readings: [
      {
        source: 'Atlassian Agile & Product Guide',
        title: 'Product Management — Writing Clear PRDs, User Stories & Roadmaps',
        url: 'https://www.atlassian.com/agile/product-management',
      },
      {
        source: 'Intercom Product Blog',
        title: 'RICE: Simple Prioritization for Product Managers',
        url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/',
      },
    ],
    videos: [
      {
        channel: ' Lenny’s Podcast / Product School',
        title: 'Product Management Fundamentals Problem Discovery MVP & Writing PRDs',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Technical Product Management Course From Idea to PRD & Launch',
      },
    ],
    selfTestCriteria: [
      'Paham tanggung jawab utama PM dalam mempertemukan nilai pengguna, tujuan bisnis, dan kapasitas teknis.',
      'Paham isi penting sebuah PRD (Masalah, User Story + Acceptance Criteria, Metrik Sukses, dan Out-of-Scope).',
      'Paham cara menentukan prioritas fitur memakai pertimbangan dampak vs beban kerja (seperti RICE / Impact–Effort).',
    ],
  },
  {
    id: 'pm2',
    title: 'Agile Scrum, Roadmap & Metrik Data Produk',
    flow: 'product_lead',
    prerequisiteIds: ['pm1', 'b1'],
    position: { x: 3880, y: 2210 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menjalankan siklus rilis iteratif bersama tim engineering serta mengambil keputusan produk berbasis data nyata (bukan opini semata).',
    readingMaterial: {
      paragraphs: [
        'Tim software modern jarang merencanakan proyek kaku 1 tahun tanpa perubahan, melainkan bergerak dalam siklus pendek 1–2 minggu (Sprint pada kerangka Agile/Scrum). Di awal siklus dilakukan Sprint Planning untuk menyepakati target realistis, rilis bertahap ke pengguna, lalu ditutup dengan Sprint Retrospective untuk mengevaluasi proses kerja tim secara jujur dan sehat.',
        'Setelah fitur rilis, tugas PM belum selesai! PM yang melek SQL dan analitik memeriksa data perilaku nyata: berapa persen pengguna baru yang berhasil merasakan manfaat pertama (Activation Funnel)? Apakah mereka kembali memakai fitur tersebut minggu depannya (Retention), atau justru banyak yang berhenti di tengah halaman pembayaran (Drop-off)? Keputusan iterasi berikutnya diambil dari bukti data + umpan balik pengguna.',
      ],
      codeExample: `Contoh Membaca Funnel Konversi Produk:
1. Buka Halaman Utama    : 10.000 user (100%)
2. Mulai Isi Form Daftar :  4.200 user (42%)
3. Selesai Verifikasi OTP:    900 user (9%  <-- Titik bocor utama yang harus dibenahi!)`,
      keyTakeaway:
        'Rilis fitur bukanlah garis finis; ukur dampak nyatanya melalui funnel konversi serta retensi pengguna dalam siklus iterasi pendek.',
    },
    readings: [
      {
        source: 'Scrum Guides Resmi (ID / EN)',
        title: 'Panduan Resmi Scrum — Peran, Acara Sprint & Artefak Produk',
        url: 'https://scrumguides.org/',
      },
      {
        source: 'Amplitude / Product Analytics Guide',
        title: 'North Star Metric, Retention Cohorts & Conversion Funnels',
        url: 'https://amplitude.com/books/north-star',
      },
    ],
    videos: [
      {
        channel: 'Product School',
        title: 'Product Analytics Metrics Funnels Retention & Agile Execution',
      },
      {
        channel: 'Atlassian',
        title: 'Agile Scrum Ceremonies Sprint Planning Standups and Retrospectives',
      },
    ],
    selfTestCriteria: [
      'Paham tujuan siklus Sprint pendek dan fungsi Sprint Planning, Review, serta Retrospective.',
      'Paham perbedaan Vanity Metrics (angka pamer seperti total unduhan kumulatif) vs Actionable Metrics (Retention, Conversion Funnel).',
      'Mengerti bagaimana latar belakang teknis & SQL membantu PM berdiskusi sehat dengan tim engineer.',
    ],
  },

  // ==========================================================================
  // SENIOR ENGINEERING, TECH LEAD / EM & CTO LEADERSHIP (Col 8 bawah: x = 2800)
  // ==========================================================================
  {
    id: 'ld1',
    title: 'Clean Architecture, Code Review & Technical Debt',
    flow: 'product_lead',
    prerequisiteIds: ['b6', 'w6'],
    position: { x: 2800, y: 2500 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Naik kelas dari sekadar kode jalan sendiri menjadi kode yang mudah dipelihara satu tim bertahun-tahun lewat modularitas & review sehat.',
    readingMaterial: {
      paragraphs: [
        'Perbedaan paling terasa antara Junior dan Senior Engineer terletak pada cara mereka memandang usia kode: kode ditulis sekali, tetapi dibaca dan diubah ratusan kali oleh rekan setim. Prinsip Separation of Concerns / Clean Architecture memisahkan aturan bisnis inti dari detail framework atau database luar, sehingga mengubah tampilan UI atau mengganti penyedia pembayaran tidak memaksa seluruh aplikasi dibongkar.',
        'Senior Engineer juga menjaga gawang kualitas lewat Code Review (Pull Request) yang berfokus pada kebenaran logika, keamanan, kasus batas, dan kejelasan nama—disampaikan dengan sopan terhadap kodenya, bukan menyerang orangnya. Mereka pun mengelola Technical Debt (utang jalan pintas teknis) secara sadar: tahu kapan boleh mengambil solusi cepat untuk mengejar tenggat krusial, dan menjadwalkan perapiannya agar kecepatan tim tidak macet di masa depan.',
      ],
      codeExample: `Fokus Code Review Tingkat Senior:
1. Arsitektur & Batas Modul : Apakah logika bisnis bocor tercampur di komponen UI?
2. Keamanan & Edge Cases    : Bagaimana jika request gagal, duplikat, atau kosong?
3. Keterbacaan & Pengujian  : Apakah rekan baru 6 bulan lagi langsung paham maksudnya?`,
      keyTakeaway:
        'Kualitas engineering tingkat senior diukur dari seberapa aman dan mudah rekan setim mengembangkan kode tersebut di kemudian hari.',
    },
    readings: [
      {
        source: 'Google Engineering Practices',
        title: 'How to Do a Code Review — The Standard of Clean Team Reviews',
        url: 'https://google.github.io/eng-practices/review/',
      },
      {
        source: 'Martin Fowler',
        title: 'Technical Debt Quadrant & Modular Software Architecture',
        url: 'https://martinfowler.com/bliki/TechnicalDebtQuadrant.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Clean Code & Clean Architecture Principles for Senior Developers',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Software Architecture Modularity dan Mengelola Technical Debt',
      },
    ],
    selfTestCriteria: [
      'Paham manfaat memisahkan logika bisnis inti dari lapisan tampilan UI maupun akses database.',
      'Paham etika dan daftar periksa penting saat melakukan Code Review terhadap Pull Request rekan.',
      'Paham kapan Technical Debt wajar diambil secara terukur dan bagaimana cara melunasinya.',
    ],
  },
  {
    id: 'ld2',
    title: 'Kepemimpinan Teknis (Tech Lead) & Manajemen Insiden',
    flow: 'product_lead',
    prerequisiteIds: ['ld1', 'k4'],
    position: { x: 2800, y: 2650 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memecah proyek besar menjadi kepingan kerja paralel bagi tim, menulis RFC desain teknis, dan memimpin penanganan gangguan produksi.',
    readingMaterial: {
      paragraphs: [
        'Ketika naik menjadi Tech Lead atau Engineering Manager (EM), dampakmu tidak lagi dihitung dari berapa baris kode yang kamu ketik sendirian, melainkan seberapa lancar seluruh anggota timmu melaju tanpa saling bertabrakan. Sebelum koding proyek besar dimulai, Tech Lead menulis dokumen kesepakatan teknis ringkas (RFC / Design Doc) untuk menyelaraskan kontrak API antar-anggota sehingga frontend, backend, dan QA bisa bergerak paralel.',
        'Saat terjadi gangguan produksi besar (Outage / Incident), pemimpin teknis memimpin pemulihan dengan kepala dingin: utamakan memulihkan layanan pelanggan lebih dulu (misal lewat rollback cepat atau feature flag), komunikasikan status secara transparan, lalu gelar Blameless Post-Mortem—mencari celah sistemik agar kejadian serupa mustahil terulang secara teknis, bukan mencari kambing hitam untuk disalahkan.',
      ],
      codeExample: `Tahapan Tanggap Insiden & Blameless Post-Mortem:
1. Mitigasi Cepat : Rollback rilis bermasalah / matikan feature flag -> pulihkan layanan!
2. Akar Masalah   : Gunakan metode "5 Whys" menelusuri celah sistem/otomasi
3. Tindakan Cegah : Tambah tes otomatis / alarm metrik agar tak bisa terulang lagi`,
      keyTakeaway:
        'Pemimpin teknis adalah pengganda kekuatan tim (force multiplier) yang menjernihkan arah desain dan membangun budaya belajar tanpa saling menyalahkan.',
    },
    readings: [
      {
        source: 'Google SRE Book (Gratis)',
        title: 'Managing Incidents & Blameless Postmortem Culture',
        url: 'https://sre.google/sre-book/postmortem-culture/',
      },
      {
        source: 'Industrial Empathy / Tech Lead Guide',
        title: 'Design Docs at Google — Writing Practical Engineering RFCs',
        url: 'https://www.industrialempathy.com/posts/design-docs-at-google/',
      },
    ],
    videos: [
      {
        channel: 'LeadDev',
        title: 'Transitioning to Tech Lead & Engineering Manager Practical Guide',
      },
      {
        channel: 'GOTO Conferences',
        title: 'Incident Management Blameless Post-Mortems & High-Performing Teams',
      },
    ],
    selfTestCriteria: [
      'Paham kegunaan menulis RFC / Technical Design Doc ringkas sebelum tim mengeroyok proyek besar.',
      'Paham prioritas utama saat outage produksi (mitigasi/rollback dulu, investigasi mendalam belakangan).',
      'Paham prinsip Blameless Post-Mortem untuk memperkuat sistem dan psikologis tim.',
    ],
  },
  {
    id: 'ld3',
    title: 'Strategi Teknologi Bisnis, FinOps & Tata Kelola CTO',
    flow: 'product_lead',
    prerequisiteIds: ['ld2', 'y4', 's6'],
    position: { x: 2800, y: 2950 },
    estimatedMinutes: '40–55 menit',
    summary:
      'Cara berpikir level CTO / VP Engineering: menyelaraskan arsitektur dengan model bisnis, efisiensi biaya cloud, kepatuhan hukum data, dan keputusan Build vs Buy.',
    readingMaterial: {
      paragraphs: [
        'Pada level puncak Chief Technology Officer (CTO), setiap keputusan teknis adalah keputusan bisnis. Teknologi terhebat tidak ada artinya bila biaya server cloud-nya membakar habis pendapatan perusahaan (di sinilah pentingnya FinOps—mengukur biaya infrastruktur per transaksi/pelanggan). Seorang CTO juga harus jeli memutuskan Build vs Buy: bangun sendiri teknologi yang menjadi keunggulan pembeda utama bisnismu, dan beli/pakai layanan siap pakai untuk urusan komoditas standar.',
        'Selain visi arsitektur jangka panjang, CTO memikul tanggung jawab tata kelola risiko, kepatuhan perlindungan data pribadi (seperti UU PDP / GDPR, pencadangan Disaster Recovery lintas wilayah), serta merancang struktur organisasi engineering (Conway’s Law: bentuk arsitektur software sebuah perusahaan akan selalu mencerminkan cara tim-timnya dibagi dan berkomunikasi!).',
      ],
      codeExample: `Empat Kompas Keputusan Level CTO:
1. Build vs Buy    : Apakah komponen ini keunggulan inti bisnis kita atau komoditas?
2. FinOps & Margin : Berapa biaya cloud/AI per 1.000 pengguna aktif vs pendapatan?
3. Risiko & Hukum  : Apakah data pelanggan terlindungi enkripsi, audit, & backup DR?
4. Organisasi Tim  : Apakah pembagian squad/tim selaras dengan batas modul sistem?`,
      keyTakeaway:
        'Seorang CTO memastikan teknologi menjadi mesin pertumbuhan bisnis yang aman, efisien secara finansial, dan tangguh seiring membesarnya organisasi.',
    },
    readings: [
      {
        source: 'AWS Well-Architected Framework',
        title: 'Six Pillars: Operational Excellence, Security, Reliability, Cost & Sustainability',
        url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      },
      {
        source: 'Martin Fowler',
        title: 'Conway’s Law & Strategic Software Architecture Alignment',
        url: 'https://martinfowler.com/bliki/ConwaysLaw.html',
      },
    ],
    videos: [
      {
        channel: 'Y Combinator',
        title: 'What Does a CTO Actually Do From Startup to Scaleup',
      },
      {
        channel: 'LeadDev',
        title: 'Engineering Strategy Build vs Buy Cloud Cost FinOps & Org Design',
      },
    ],
    selfTestCriteria: [
      'Paham pertimbangan strategis Build vs Buy agar energi engineer fokus pada pembeda utama bisnis.',
      'Paham pentingnya kesadaran biaya infrastruktur (Cloud/AI FinOps) dan Disaster Recovery.',
      'Paham hubungan antara struktur komunikasi tim dengan arsitektur sistem (Conway’s Law).',
    ],
  },
];
