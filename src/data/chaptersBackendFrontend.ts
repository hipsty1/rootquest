import { LearningNode } from '../types/roadmap';

export const CHAPTERS_BACKEND_FRONTEND: LearningNode[] = [
  // ==========================================================================
  // ALUR AKAR 7: BASIS DATA SQL & BACKEND API (x = 2400)
  // ==========================================================================
  {
    id: 'b1',
    title: 'Dasar SQL: SELECT, Filter & Agregasi',
    flow: 'backend',
    prerequisiteIds: ['f8'],
    position: { x: 2800, y: 1320 },
    estimatedMinutes: '25–40 menit',
    summary:
      'Mengambil, menyaring, mengurutkan, dan meringkas data dari tabel relasional menggunakan bahasa SQL.',
    readingMaterial: {
      paragraphs: [
        'Database Relasional menyimpan informasi secara terstruktur dalam tabel-tabel yang terdiri atas baris (record) dan kolom bertipe jelas. Bahasa standar untuk berbicara dengannya adalah SQL (Structured Query Language). SQL bersifat deklaratif: kamu cukup menyebutkan kolom apa yang ingin diambil (`SELECT`), dari tabel mana (`FROM`), dan syarat barisnya (`WHERE`), lalu mesin databaselah yang mencari cara tercepat mengambilkannya.',
        'Untuk membuat laporan ringkasan, gunakan fungsi agregasi seperti `COUNT(*)` (hitung baris), `SUM()` (jumlahkan), dan `AVG()` (rata-rata) yang dipasangkan dengan `GROUP BY`. Ingat perbedaan dua penyaring ini: `WHERE` menyaring baris mentah sebelum dikelompokkan, sedangkan `HAVING` menyaring kelompok hasil setelah `GROUP BY` dihitung.',
      ],
      codeExample: `SELECT kategori, COUNT(*) AS jumlah_produk, AVG(harga) AS rata_harga
FROM produk
WHERE aktif = TRUE
GROUP BY kategori
HAVING COUNT(*) >= 5
ORDER BY rata_harga DESC;`,
      keyTakeaway:
        'Gunakan WHERE untuk menyaring baris mentah sebelum pengelompokan, dan GROUP BY + HAVING untuk menyaring ringkasan kelompok.',
    },
    readings: [
      {
        source: 'SQLBolt (Belajar Interaktif Teks)',
        title: 'Interactive SQL Lessons 1–12: SELECT, Filtering & Aggregates',
        url: 'https://sqlbolt.com/',
      },
      {
        source: 'PostgreSQL Official Docs',
        title: 'PostgreSQL Tutorial — Querying a Table & Aggregate Functions',
        url: 'https://www.postgresql.org/docs/current/tutorial-sql.html',
      },
    ],
    videos: [
      {
        channel: 'Harvard CS50',
        title: 'CS50 SQL Querying SELECT WHERE ORDER BY and GROUP BY',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Belajar SQL Dasar Membuat Tabel dan Query Data',
      },
    ],
    optionalChallenge:
      'Opsional: coba selesaikan 3–4 latihan interaktif pertama langsung di browser lewat halaman SQLBolt.',
    selfTestCriteria: [
      'Paham urutan baca klausa `SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT`.',
      'Paham cara mengelompokkan ringkasan data memakai `GROUP BY` dan fungsi agregasi.',
      'Paham perbedaan waktu kerja `WHERE` vs `HAVING`.',
    ],
  },
  {
    id: 'b2',
    title: 'Relasi Tabel, Normalisasi 3NF & JOIN',
    flow: 'backend',
    prerequisiteIds: ['b1'],
    position: { x: 2800, y: 1465 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Merancang tabel-tabel yang terhubung rapi lewat Primary/Foreign Key dan menyatukannya saat dibaca menggunakan JOIN.',
    readingMaterial: {
      paragraphs: [
        'Menyimpan nama dan alamat lengkap pembeli berulang-ulang di setiap baris transaksi belanja akan mengacaukan data ketika pembeli tersebut pindah alamat. Proses merapikan tabel agar tiap fakta disimpan di satu tempat saja disebut Normalisasi (umumnya hingga bentuk 3NF). Setiap baris diberi pengenal unik bernama Primary Key (`id`), lalu tabel lain cukup menunjuk `id` tersebut lewat kolom Foreign Key (`user_id`).',
        'Saat ingin menampilkan laporan gabungan, barulah kita merangkai tabel-tabel tersebut dengan `JOIN`. Perbedaan terpenting yang wajib kamu kuasai: `INNER JOIN` hanya menampilkan baris yang punya pasangan cocok di kedua tabel, sedangkan `LEFT JOIN` tetap menampilkan seluruh baris dari tabel kiri meskipun belum punya pasangan di tabel kanan (kolom kanannya akan bernilai `NULL`—misal pengguna baru yang belum pernah berbelanja).',
      ],
      codeExample: `SELECT u.nama, COUNT(p.id) AS total_pesanan
FROM users u
LEFT JOIN pesanan p ON p.user_id = u.id
GROUP BY u.id, u.nama;
-- Pengguna yang belum punya pesanan tetap muncul dengan total_pesanan = 0`,
      keyTakeaway:
        'Pisahkan entitas ke tabel terpisah dengan Foreign Key agar bebas duplikasi, lalu rangkai kembali sesuai kebutuhan lewat INNER atau LEFT JOIN.',
    },
    readings: [
      {
        source: 'SQLBolt',
        title: 'Multi-Table Queries with INNER JOIN and OUTER/LEFT JOINs',
        url: 'https://sqlbolt.com/lesson/select_queries_with_joins',
      },
      {
        source: 'freeCodeCamp News',
        title: 'Database Normalization — 1NF, 2NF, 3NF Explained with Examples',
        url: 'https://www.freecodecamp.org/news/database-normalization-1nf-2nf-3nf-table-examples/',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Relasi Tabel Primary Key Foreign Key dan SQL JOIN',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Database Design Normalization 1NF 2NF 3NF and Joins',
      },
    ],
    selfTestCriteria: [
      'Paham fungsi Primary Key, Foreign Key, serta tabel penghubung pada relasi Many-to-Many.',
      'Paham perbedaan hasil `INNER JOIN` vs `LEFT JOIN`.',
      'Paham mengapa menumpuk banyak data berulang dalam satu tabel raksasa merusak konsistensi.',
    ],
  },
  {
    id: 'b3',
    title: 'Transaksi ACID & Optimasi Index SQL',
    flow: 'backend',
    prerequisiteIds: ['b2'],
    position: { x: 2800, y: 1610 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menjaga keutuhan operasi multi-langkah dengan Transaction serta mempercepat query lambat menggunakan B-Tree Index.',
    readingMaterial: {
      paragraphs: [
        'Bayangkan proses transfer uang: langkah 1 mengurangi saldo A, langkah 2 menambah saldo B. Bagaimana jika listrik server mati tepat setelah langkah 1? Tanpa perlindungan Transaction (`BEGIN ... COMMIT`), uang A lenyap begitu saja! Properti ACID menjamin transaksi bersifat Atomik (semua langkah sukses bersama, atau jika satu gagal maka seluruhnya dibatalkan otomatis via `ROLLBACK`) dan terisolasi saat diakses banyak orang bersamaan.',
        'Ketika tabel sudah berisi ratusan ribu baris, pencarian `WHERE email = ...` tanpa Index memaksa database membaca seluruh baris dari awal sampai akhir (Sequential / Full Table Scan). Menambahkan B-Tree Index bekerja layaknya daftar indeks halaman di akhir buku tebal: pencarian meloncat langsung ke lokasi data dalam waktu logaritmik, dengan konsekuensi sedikit tambahan ruang simpan dan waktu tulis saat `INSERT`.',
      ],
      codeExample: `BEGIN;
UPDATE akun SET saldo = saldo - 100000 WHERE id = 1;
UPDATE akun SET saldo = saldo + 100000 WHERE id = 2;
COMMIT; -- Jika terjadi error di tengah, jalankan ROLLBACK;

CREATE INDEX idx_pesanan_user_id ON pesanan(user_id);`,
      keyTakeaway:
        'Bungkus perubahan multi-tabel yang kritis dalam satu Transaction, dan pasang Index pada kolom yang paling sering dicari di WHERE atau JOIN.',
    },
    readings: [
      {
        source: 'Use The Index, Luke! (Buku Web Gratis)',
        title: 'SQL Indexing and Tuning Guide for Developers',
        url: 'https://use-the-index-luke.com/',
      },
      {
        source: 'PostgreSQL Official Docs',
        title: 'Transactions & Using EXPLAIN to Inspect Query Plans',
        url: 'https://www.postgresql.org/docs/current/tutorial-transactions.html',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Database Transaction ACID dan Cara Kerja Indexing',
      },
      {
        channel: 'Hussein Nasser',
        title: 'Database Indexing and ACID Transactions Explained Simply',
      },
    ],
    selfTestCriteria: [
      'Paham makna Atomicity dan kapan wajib memakai `BEGIN ... COMMIT / ROLLBACK`.',
      'Paham cara kerja Index mempercepat `SELECT` serta mengapa tidak semua kolom perlu di-index.',
      'Tahu kegunaan perintah `EXPLAIN` untuk mengintip apakah query memakai Index atau Full Table Scan.',
    ],
  },
  {
    id: 'b4',
    title: 'Membangun REST API, Routing & JSON',
    flow: 'backend',
    prerequisiteIds: ['b3'],
    position: { x: 2800, y: 1755 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Merancang endpoint HTTP yang bersih dan konsisten untuk melayani pertukaran data JSON dengan aplikasi klien.',
    readingMaterial: {
      paragraphs: [
        'Aplikasi frontend di browser maupun aplikasi HP tidak pernah terhubung langsung ke database—itu akan sangat berbahaya karena siapa pun bisa menghapus isi tabel. Sebagai gantinya, kita membangun layanan Backend API (Application Programming Interface) yang menjadi penjaga gerbang resmi penyedia data berformat JSON.',
        'Dalam gaya arsitektur REST, alamat URL menamai kata benda sumber dayanya (seperti `/buku` atau `/buku/42`), sedangkan kata kerja aksinya dinyatakan lewat HTTP Method: `GET` (baca), `POST` (tambah baru -> balas `201 Created`), `PATCH`/`PUT` (ubah), dan `DELETE` (hapus). Konsistensi struktur JSON dan ketepatan kode status membuat frontend sangat mudah bekerja sama dengan backend.',
      ],
      codeExample: `GET    /api/tugas       -> 200 OK         (Ambil daftar tugas)
POST   /api/tugas       -> 201 Created    (Buat tugas baru)
PATCH  /api/tugas/15    -> 200 OK         (Tandai tugas #15 selesai)
DELETE /api/tugas/15    -> 204 No Content (Hapus tugas #15)`,
      keyTakeaway:
        'Gunakan kata benda konsisten pada path URL, HTTP Method yang sesuai aksinya, dan status code yang jujur menggambarkan hasil proses.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'HTTP Request Methods & Response Status Codes Reference',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
      },
      {
        source: 'Stack Overflow Blog',
        title: 'Best Practices for REST API Design',
        url: 'https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'Apa Itu REST API dan Cara Membangunnya',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Membuat RESTful API CRUD dengan Kontrak JSON yang Rapi',
      },
    ],
    optionalChallenge:
      'Opsional: rancang kontrak JSON & 4 endpoint REST sederhana untuk aplikasi pencatat pengeluaran pribadi.',
    selfTestCriteria: [
      'Paham mengapa frontend tidak boleh mengakses database secara langsung tanpa perantara backend.',
      'Paham konvensi penamaan URL kata benda + HTTP Method pada REST API.',
      'Paham kapan mengembalikan kode status `200`, `201`, `400`, `401`, `404`, dan `500`.',
    ],
  },
  {
    id: 'b5',
    title: 'Autentikasi User, Session, Cookie & JWT',
    flow: 'backend',
    prerequisiteIds: ['b4'],
    position: { x: 2800, y: 1900 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memahami cara mengenali identitas pengguna setelah login serta memeriksa izin kepemilikan data di setiap request.',
    readingMaterial: {
      paragraphs: [
        'HTTP pada dasarnya tidak punya ingatan (stateless): setelah seorang user berhasil login di satu request, bagaimana server tetap mengenali user tersebut pada klik berikutnya? Ada dua pola populer: (1) Server Session—server menyimpan ID sesi acak di memori/DB dan menitipkannya di Cookie `HttpOnly` browser; atau (2) JWT (JSON Web Token)—server menandatangani tiket JSON digital berisi ID user dan masa berlaku, lalu memverifikasi tanda tangannya di tiap request.',
        'Jangan samakan Autentikasi ("Siapa kamu?" — gagal berarti `401 Unauthorized`) dengan Otorisasi ("Apakah kamu berhak mengubah data ini?" — gagal berarti `403 Forbidden`). Celah keamanan paling sering pada aplikasi junior bernama IDOR: user A yang sudah login mengganti angka di URL `/catatan/99` lalu berhasil membaca catatan pribadi milik user B karena server lupa mengecek `WHERE id = 99 AND pemilik_id = userLogin`!',
      ],
      codeExample: `// Pencegahan celah IDOR — SELALU sertakan pemilik_id dalam query:
const catatan = await db.query(
  "SELECT * FROM catatan WHERE id = $1 AND user_id = $2",
  [req.params.id, req.currentUser.id]
);
if (!catatan) return res.status(404).json({ pesan: "Tidak ditemukan" });`,
      keyTakeaway:
        'Sudah login (Autentikasi) belum tentu berhak mengakses data orang lain (Otorisasi); selalu periksa kepemilikan data di server.',
    },
    readings: [
      {
        source: 'OWASP Cheat Sheet Series',
        title: 'Authentication & Session Management Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
      },
      {
        source: 'MDN Web Docs',
        title: 'Using HTTP Cookies Securely (HttpOnly, Secure, SameSite)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'Konsep Autentikasi Session vs JSON Web Token JWT',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'User Authentication Sessions Cookies and JWT Explained',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan jelas antara Autentikasi (`401`) dan Otorisasi (`403`).',
      'Paham perbandingan cara kerja Session ID di server vs signed token JWT.',
      'Paham apa itu celah IDOR dan cara menutupnya dengan memfilter `user_id` pemilik.',
    ],
  },
  {
    id: 'b6',
    title: 'Validasi Input, Error Handling & Tes API',
    flow: 'backend',
    prerequisiteIds: ['b5'],
    position: { x: 2800, y: 2045 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menyaring setiap data masuk dengan validator skema, merapikan penanganan error terpusat, dan menguji endpoint secara otomatis.',
    readingMaterial: {
      paragraphs: [
        'Validasi form di browser hanyalah kenyamanan bagi pengguna baik—penyerang atau skrip luar bisa mengirim request `curl` langsung ke servermu dengan tipe data kacau, angka minus, atau payload raksasa. Karena itu setiap endpoint backend wajib memvalidasi ulang bentuk, tipe, dan batas panjang input memakai validator skema (seperti Zod di TypeScript atau Pydantic di Python) tepat di pintu masuk.',
        'Pasang juga Middleware Error Handler terpusat agar jika terjadi kegagalan tak terduga, server mencatat detail teknisnya di log internal namun hanya mengembalikan pesan JSON yang sopan dan aman ke pengguna (tanpa memamerkan isi kode atau struktur tabel). Terakhir, tambahkan beberapa Integration Test otomatis untuk skenario utama sehingga kamu berani mengubah kode tanpa takut merusak fitur lama.',
      ],
      codeExample: `// Contoh validasi skema input ringkas menggunakan Zod:
const BuatProdukSchema = z.object({
  nama: z.string().trim().min(2).max(100),
  harga: z.number().int().positive(),
});
// Jika input melanggar aturan -> otomatis tolak dengan 400 Bad Request`,
      keyTakeaway:
        'Validasi di frontend adalah untuk UX, sedangkan validasi skema di backend adalah kewajiban keamanan dan keutuhan data.',
    },
    readings: [
      {
        source: 'Zod / Schema Validation Docs',
        title: 'TypeScript-First Schema Validation Guide',
        url: 'https://zod.dev/',
      },
      {
        source: 'OWASP Cheat Sheet Series',
        title: 'Input Validation & Error Handling Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Schema Validation Error Handling Middleware dan API Testing',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'API Validation Error Handling and Automated Integration Tests',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa validasi frontend tidak pernah bisa menggantikan validasi backend.',
      'Paham mengapa error `500` tidak boleh membocorkan stack trace mentah ke respons publik.',
      'Paham manfaat menguji minimal jalur sukses (`200/201`), input salah (`400`), dan akses ditolak (`401/403`).',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 6: SKALABILITAS & SYSTEM DESIGN (x = 2050)
  // ==========================================================================
  {
    id: 'y1',
    title: 'Caching Memori (Redis) & Invalidasi Data',
    flow: 'system_design',
    prerequisiteIds: ['b4'],
    position: { x: 2440, y: 1900 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menyimpan hasil bacaan populer di memori super cepat seperti Redis agar database utama tetap ringan.',
    readingMaterial: {
      paragraphs: [
        'Membaca data dari RAM jauh lebih cepat daripada menyusun ulang query JOIN rumit dari disk database berulang-ulang. Ketika halaman depan sebuah situs dibuka 5.000 orang tiap detik untuk melihat daftar berita populer yang sama, pola Cache-Aside bekerja sangat efektif: aplikasi mengecek memori Redis lebih dulu—jika ada (Cache Hit), langsung balas dalam <2 milidetik; jika belum ada (Cache Miss), baca dari database sekali lalu titipkan salinannya ke Redis.',
        'Setiap data di cache wajib diberi batas kedaluwarsa atau TTL (Time-To-Live, misalnya 60 detik), dan dihapus/diperbarui (Invalidation) ketika data aslinya diubah. Hindari meng-cache data yang berubah tiap detik per individu atau saldo keuangan yang menuntut ketepatan waktu nyata mutlak.',
      ],
      codeExample: `1. Cek Redis: const cached = await redis.get("produk:populer")
2. Jika ada  -> langsung kembalikan JSON (hemat beban DB!)
3. Jika kosong -> query DB, lalu simpan:
   await redis.set("produk:populer", JSON.stringify(data), "EX", 60)`,
      keyTakeaway:
        'Cache sangat ampuh untuk data yang jauh lebih sering dibaca daripada diubah; selalu pasang TTL agar memori tidak penuh oleh data usang.',
    },
    readings: [
      {
        source: 'Redis Official Docs',
        title: 'Redis Caching Patterns & Data Structures Overview',
        url: 'https://redis.io/docs/latest/develop/',
      },
      {
        source: 'AWS Architecture Guide',
        title: 'Database Caching Strategies Using Redis (Cache-Aside & TTL)',
        url: 'https://docs.aws.amazon.com/whitepapers/latest/database-caching-strategies-using-redis/caching-patterns.html',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Belajar Redis Dasar dan Pola Caching Aplikasi',
      },
      {
        channel: 'ByteByteGo',
        title: 'Caching Strategies Cache-Aside TTL and Invalidation Explained',
      },
    ],
    selfTestCriteria: [
      'Paham urutan kerja pola Cache-Aside saat terjadi Cache Hit dan Cache Miss.',
      'Paham kegunaan TTL (Time-To-Live) dan kapan cache perlu dihapus (invalidation).',
      'Bisa membedakan jenis data yang cocok di-cache vs yang tidak boleh di-cache.',
    ],
  },
  {
    id: 'y2',
    title: 'Background Job & Message Queue Asinkron',
    flow: 'system_design',
    prerequisiteIds: ['y1', 'b5'],
    position: { x: 2440, y: 2045 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memindahkan pekerjaan lambat ke antrean pekerja belakang layar agar pengguna tidak menunggu layar berputar lama.',
    readingMaterial: {
      paragraphs: [
        'Saat pengguna menekan tombol "Daftar Akun" atau "Checkout", jangan paksa request HTTP mereka menunggu server selesai membuat PDF invoice, mengecilkan ukuran 3 foto, dan menghubungi server email luar yang sedang lambat! Pisahkan pekerjaan inti yang harus selesai detik itu juga (simpan pesanan) dari pekerjaan lanjutan yang bisa menyusul beberapa detik kemudian.',
        'API utama cukup menaruh pesan tugas ke dalam Message Queue (Producer), lalu langsung membalas pengguna dengan cepat. Di belakang layar, proses terpisah bernama Worker (Consumer) mengambil tugas dari antrean satu per satu sesuai kapasitasnya. Karena jaringan bisa gagal dan sebuah tugas bisa dicoba ulang (retry), rancang Worker bersifat Idempoten—artinya walau pesan yang sama tereksekusi dua kali, ia tidak sampai mendebet uang atau mengirim email ganda.',
      ],
      codeExample: `[User Checkout] -> [API Server: simpan order (30ms)] -> balas 201 Cepat!
                         |
                         +-> taruh pesan ke [Queue] -> [Worker: buat PDF & kirim Email]`,
      keyTakeaway:
        'Gunakan antrean asinkron untuk meredam lonjakan beban dan menjaga respons cepat, serta pastikan pekerja bersifat idempoten saat retry.',
    },
    readings: [
      {
        source: 'RabbitMQ Official Tutorials',
        title: 'Work Queues — Distributing Time-Consuming Tasks Among Workers',
        url: 'https://www.rabbitmq.com/tutorials/tutorial-two-python',
      },
      {
        source: 'Stripe Engineering Blog',
        title: 'Designing Robust and Predictable APIs with Idempotency',
        url: 'https://stripe.com/blog/idempotency',
      },
    ],
    videos: [
      {
        channel: 'ByteByteGo',
        title: 'Message Queues Asynchronous Processing and Retry Logic',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Konsep Message Broker dan Background Worker',
      },
    ],
    selfTestCriteria: [
      'Paham kapan suatu proses harus dilakukan sinkron vs dipindah ke background queue.',
      'Paham peran Producer, Message Queue, dan Worker/Consumer.',
      'Paham arti Idempotency dan mengapa sifat itu wajib ketika sistem memiliki fitur auto-retry.',
    ],
  },
  {
    id: 'y3',
    title: 'Load Balancing, Rate Limit & Replikasi DB',
    flow: 'system_design',
    prerequisiteIds: ['y2', 'b6', 'a2'],
    position: { x: 2440, y: 2195 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Membagi trafik ke banyak server stateless, menahan banjir request dengan Rate Limiter, dan memisahkan replika baca database.',
    readingMaterial: {
      paragraphs: [
        'Memperbesar kapasitas RAM/CPU satu mesin tunggal (Vertical Scaling) punya batas fisik dan tetap menyisakan risiko: jika satu mesin itu mati, layanan ikut padam total. Dengan Horizontal Scaling, kita menjalankan beberapa salinan server API di belakang sebuah Load Balancer yang membagi giliran trafik secara merata. Syaratnya, server API harus bersifat Stateless—tidak menyimpan data sesi/file hanya di folder lokal salah satu mesin saja.',
        'Di pintu depan, pasang Rate Limiter (misal algoritma Token Bucket) untuk membatasi jumlah request per pengguna per menit (`429 Too Many Requests`) agar satu skrip nakal tidak menghabiskan kuota server semua orang. Di sisi database yang didominasi aktivitas baca, pola Primary–Read Replica mengarahkan transaksi tulis ke DB Utama dan menyebar query baca ke salinan replika.',
      ],
      codeExample: `[Pengguna] -> [Rate Limiter & Load Balancer]
                   |---> [API Server 1 (Stateless)] ---+
                   +---> [API Server 2 (Stateless)] ---+--> Tulis ke [DB Primary]
                                                       +--> Baca dari [DB Replica]`,
      keyTakeaway:
        'Buat layanan API bersifat stateless agar mudah digandakan di belakang Load Balancer, dan lindungi pintu masuk dengan Rate Limiter.',
    },
    readings: [
      {
        source: 'Cloudflare Learning Center',
        title: 'What is Load Balancing & What is Rate Limiting?',
        url: 'https://www.cloudflare.com/learning/performance/what-is-load-balancing/',
      },
      {
        source: 'System Design Primer (Buku Terbuka GitHub)',
        title: 'Scalability, Clones, Load Balancers & Database Replication',
        url: 'https://github.com/donnemartin/system-design-primer',
      },
    ],
    videos: [
      {
        channel: 'ByteByteGo',
        title: 'Load Balancers Rate Limiting and Database Replication',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Horizontal vs Vertical Scaling Load Balancing & Sharding',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan Vertical Scaling vs Horizontal Scaling.',
      'Paham mengapa server API harus Stateless agar aman ditaruh di belakang Load Balancer.',
      'Paham fungsi Rate Limiter (`429`) dan pemisahan Primary vs Read Replica.',
    ],
  },
  {
    id: 'y4',
    title: 'Desain Arsitektur Sistem Skala Besar',
    flow: 'system_design',
    prerequisiteIds: ['y3', 'k3'],
    position: { x: 2440, y: 2500 },
    estimatedMinutes: '40–55 menit',
    summary:
      'Merangkai seluruh komponen secara proporsional: menaksir kebutuhan nyata, menemukan bottleneck, dan memilih trade-off yang masuk akal.',
    readingMaterial: {
      paragraphs: [
        'Kunci System Design yang matang bukanlah langsung menjejalkan Kubernetes, Kafka, dan 10 microservice untuk aplikasi yang penggunanya baru 200 orang! Mulailah selalu dengan menjernihkan kebutuhan: berapa perkiraan pengguna aktif? Apakah sistemnya berat di baca (seperti pemendek URL: 100 kali baca berbanding 1 kali tulis) atau berat di perebutan stok serentak (seperti war tiket konser)?',
        'Dari sana, gambarlah arsitektur paling sederhana yang bekerja baik, lalu telusuri titik sempitnya (bottleneck) dan Single Point of Failure-nya satu per satu: tambahkan CDN untuk aset gambar/statis, Redis cache untuk bacaan populer, indeks & transaksi pengunci baris untuk stok tiket, serta antrean asinkron untuk proses berat. Setiap pilihan adalah trade-off antara kesederhanaan, biaya, kecepatan, dan keketatan konsistensi.',
      ],
      codeExample: `Kerangka Berpikir System Design 4 Langkah:
1. Kebutuhan & Skala : Fitur inti apa? Rasio Baca vs Tulis? Berapa req/detik?
2. Kontrak API & Data: Endpoint utama & tabel/indeks apa yang dibutuhkan?
3. Alur Dasar        : Klien -> LB -> API -> DB
4. Atasi Bottleneck  : Tambah CDN / Cache / Queue / Replika hanya di titik sempit`,
      keyTakeaway:
        'Arsitektur terbaik adalah desain paling sederhana yang memenuhi kebutuhan saat ini sambil menutup titik rawan bottleneck secara terukur.',
    },
    readings: [
      {
        source: 'System Design Primer (ID / EN)',
        title: 'How to Approach a System Design Problem Step-by-Step',
        url: 'https://github.com/donnemartin/system-design-primer#how-to-approach-a-system-design-interview-question',
      },
      {
        source: 'architecturenotes.co',
        title: 'System Design Fundamentals — Trade-offs, Latency & Throughput',
        url: 'https://architecturenotes.co/',
      },
    ],
    videos: [
      {
        channel: 'ByteByteGo',
        title: 'System Design Framework URL Shortener & Flash Sale Architecture',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Design Software Systems Step-by-Step Capacity & Bottlenecks',
      },
    ],
    optionalChallenge:
      'Opsional: corat-coret di catatan 4 kotak komponen untuk layanan Pemendek URL (buat link pendek & redirect cepat).',
    selfTestCriteria: [
      'Paham mengapa perancangan sistem harus dimulai dari karakter beban (baca vs tulis) dan skala nyata.',
      'Bisa menunjuk komponen mana yang menjadi Single Point of Failure pada sebuah diagram sederhana.',
      'Paham kapan menambahkan CDN, Cache, atau Message Queue berdasarkan masalah spesifik yang dipecahkan.',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 8: WEB DASAR, UI/UX, FRONTEND MODERN & FULLSTACK (x = 2750 & 3080)
  // ==========================================================================
  {
    id: 'w1',
    title: 'HTML Semantik, Form & Aksesibilitas Dasar',
    flow: 'frontend',
    prerequisiteIds: ['f8'],
    position: { x: 3520, y: 1320 },
    estimatedMinutes: '25–35 menit',
    summary:
      'Menyusun kerangka halaman web yang bermakna (`header`, `main`, `nav`, `button`, `form`) agar rapi dan ramah aksesibilitas.',
    readingMaterial: {
      paragraphs: [
        'HTML bukan sekadar membungkus teks supaya tampil di layar, melainkan memberi makna struktur dokumen bagi browser, mesin pencari, dan alat bantu pembaca layar (screen reader). Membiasakan diri menulis HTML Semantik—memakai `<nav>` untuk navigasi, `<main>` untuk isi utama, `<article>` untuk konten mandiri, dan `<button>` asli untuk tombol aksi—otomatis memberikan dukungan fokus keyboard (`Tab` dan `Enter`) secara gratis tanpa kode tambahan!',
        'Saat membuat formulir, selalu ikat elemen `<label for="email">` dengan `<input id="email">` dan pilih atribut `type` yang tepat (`email`, `number`, `password`, `date`) agar keyboard HP pengguna menyesuaikan secara cerdas dan pembaca layar tahu persis fungsi kolom tersebut.',
      ],
      codeExample: `<form>
  <label for="surel">Alamat Email</label>
  <input id="surel" name="email" type="email" required />

  <button type="submit">Kirim Pendaftaran</button>
</form>`,
      keyTakeaway:
        'Gunakan tag HTML sesuai maknanya (terutama button asli dan label pada input) agar web otomatis ramah keyboard dan aksesibel.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'Structuring Content with HTML & Semantic Elements',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content',
      },
      {
        source: 'web.dev by Google',
        title: 'Learn HTML & Web Accessibility Essentials',
        url: 'https://web.dev/learn/html/semantic-html',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'HTML5 Semantik Struktur Halaman dan Form Dasar',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Semantic HTML and Web Accessibility Basics',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa aksi klik harus memakai `<button>` (atau `<a>` untuk pindah alamat), bukan `<div onclick>`.',
      'Paham cara menghubungkan `<label>` ke `<input>` serta fungsi teks `alt` pada gambar.',
      'Mengenal kerangka semantik halaman (`header`, `nav`, `main`, `section`, `footer`).',
    ],
  },
  {
    id: 'w2',
    title: 'CSS Modern: Flexbox, Grid & Responsif',
    flow: 'frontend',
    prerequisiteIds: ['w1'],
    position: { x: 3520, y: 1465 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menata tata letak satu-dimensi dengan Flexbox, dua-dimensi dengan CSS Grid, serta desain responsif lintas ukuran layar.',
    readingMaterial: {
      paragraphs: [
        'Di CSS, setiap elemen adalah sebuah kotak (Box Model) yang terdiri dari isi konten, ruang dalam (`padding`), garis tepi (`border`), dan jarak luar antar-kotak (`margin`). Mengaktifkan `box-sizing: border-box` membuat perhitungan lebar jauh lebih waras karena `padding` dan `border` sudah dihitung masuk di dalam `width` yang kamu tentukan.',
        'Untuk menyusun tata letak modern, kamu cukup mengandalkan dua senjata utama: gunakan **Flexbox** (`display: flex`) ketika ingin menjejerkan dan meratakan item dalam satu arah baris atau kolom fleksibel (seperti navbar atau deretan tombol); dan gunakan **CSS Grid** (`display: grid`) ketika ingin menyusun kisi baris-sekaligus-kolom yang presisi seperti galeri kartu responsif.',
      ],
      codeExample: `/* Kisi kartu yang otomatis menyesuaikan layar HP hingga Desktop tanpa media query rumit: */
.galeri-kartu {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}`,
      keyTakeaway:
        'Gunakan border-box di awal, Flexbox untuk barisan satu arah, dan CSS Grid untuk tata letak kisi dua dimensi yang responsif.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'CSS Layout — Flexbox, Grid, and Responsive Design',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout',
      },
      {
        source: 'CSS-Tricks (Panduan Visual)',
        title: 'A Complete Guide to Flexbox & A Complete Guide to CSS Grid',
        url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'CSS Flexbox CSS Grid dan Responsive Media Query',
      },
      {
        channel: 'Kevin Powell',
        title: 'Learn Flexbox and CSS Grid Responsive Layouts',
      },
    ],
    selfTestCriteria: [
      'Paham susunan Box Model (`content`, `padding`, `border`, `margin`) dan efek `border-box`.',
      'Paham kapan lebih tepat memilih Flexbox dibanding CSS Grid.',
      'Paham cara menjaga halaman tetap fleksibel tanpa memaksa lebar piksel kaku yang meluber di layar kecil.',
    ],
  },
  {
    id: 'w3',
    title: 'JavaScript DOM, Event & Fetch API',
    flow: 'frontend',
    prerequisiteIds: ['w2'],
    position: { x: 3520, y: 1610 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Merespons interaksi pengguna di browser dan mengambil data JSON dari server secara asinkron dengan async/await.',
    readingMaterial: {
      paragraphs: [
        'Browser mengubah dokumen HTML menjadi pohon objek hidup bernama DOM (Document Object Model). Dengan JavaScript, kita dapat mendengarkan aksi pengguna (`addEventListener("click", ...)` atau `"submit"`) lalu mengubah isi teks, atribut, atau kelas CSS secara instan tanpa memuat ulang seluruh halaman.',
        'Ketika mengambil data dari server melalui internet memakai `fetch()`, jaringan membutuhkan waktu puluhan hingga ratusan milidetik. Agar tampilan browser tidak membeku kaku selama menunggu balasan, JavaScript menjalankan `fetch` secara asinkron mengembalikan `Promise`. Gunakan sintaks `async / await` lengkap dengan blok `try / catch` untuk menyiapkan tiga keadaan antarmuka: sedang memuat, data tampil, dan pesan ramah saat koneksi gagal.',
      ],
      codeExample: `async function muatCuaca(kota) {
  statusEl.textContent = "Memuat data...";
  try {
    const res = await fetch(\`/api/cuaca?kota=\${encodeURIComponent(kota)}\`);
    if (!res.ok) throw new Error("Gagal memuat");
    const data = await res.json();
    statusEl.textContent = \`Suhu: \${data.suhu}°C\`;
  } catch {
    statusEl.textContent = "Maaf, koneksi sedang bermasalah.";
  }
}`,
      keyTakeaway:
        'Operasi jaringan di browser bersifat asinkron; selalu tangani kondisi loading, sukses, dan gagal (try/catch + cek res.ok) saat memanggil fetch.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'Fetching Data from the Server & Async JavaScript',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Network_requests',
      },
      {
        source: 'JavaScript.info (Buku Modern Gratis)',
        title: 'Document, Events, Promises, and Async/Await',
        url: 'https://javascript.info/async-await',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'JavaScript DOM Manipulation Event Listener dan Async Fetch',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'JavaScript Async Await Promise dan Fetch API',
      },
    ],
    selfTestCriteria: [
      'Paham cara memasang `addEventListener` dan mencegah reload bawaan form dengan `event.preventDefault()`.',
      'Paham alur kerja `async / await` saat memanggil `fetch()` dan `.json()`.',
      'Ingat bahwa `fetch()` tidak otomatis melempar error pada status `404/500`, sehingga `res.ok` perlu diperiksa.',
    ],
  },
  {
    id: 'w4',
    title: 'Prinsip UI/UX, User Flow & Komponen Figma',
    flow: 'frontend',
    prerequisiteIds: ['w2'],
    position: { x: 3880, y: 1610 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memahami hierarki visual, ruang napas (whitespace), kontras keterbacaan, serta konsistensi komponen antarmuka.',
    readingMaterial: {
      paragraphs: [
        'Tampilan antarmuka yang enak dilihat dan nyaman dipakai bukanlah soal bakat melukis, melainkan soal empat aturan sederhana yang sangat logis bagi programmer: (1) Hierarki Visual—judul utama, sub-informasi, dan teks pendukung harus jelas beda ukuran/ketebalannya sehingga mata langsung tahu mana yang terpenting; (2) Ruang Napas (Whitespace)—beri jarak `padding` dan `gap` yang konsisten (misal kelipatan 4px/8px) agar elemen yang berkaitan tampak berkelompok rapi dan tidak sesak.',
        '(3) Kontras & Umpan Balik—teks harus kontras jelas terhadap latar belakangnya, dan setiap aksi tombol wajib memberi sinyal instan (efek hover, loading spinner, atau notifikasi tersimpan). Di alat desain seperti Figma, fitur Auto-Layout bekerja persis seperti CSS Flexbox, sehingga merancang komponen tombol, input, dan kartu yang konsisten menjadi sangat cepat.',
      ],
      codeExample: `Skala Jarak Konsisten (8pt Grid):
Jarak rapat antar ikon & teks : 8px
Padding dalam kartu/panel     : 16px - 24px
Jarak pemisah antar bagian    : 24px - 32px
Maksimal warna aksen utama    : 1 warna aksi utama + warna status (hijau/kuning/merah)`,
      keyTakeaway:
        'UI yang rapi lahir dari skala jarak yang konsisten, kontras teks yang jelas, dan pembedaan tegas antara satu tombol aksi utama dengan aksi sekunder.',
    },
    readings: [
      {
        source: 'Laws of UX (Referensi Visual Ringkas)',
        title: 'Prinsip Psikologi UX — Hick’s Law, Fitts’s Law & Proximity',
        url: 'https://lawsofux.com/',
      },
      {
        source: 'Figma Learn Resmi',
        title: 'Explore Auto Layout Properties & Component Variants',
        url: 'https://help.figma.com/hc/en-us/articles/360040451373-Explore-auto-layout-properties',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'UI UX Design Fundamentals Visual Hierarchy & Figma Auto Layout',
      },
      {
        channel: 'Web Programming UNPAS',
        title: 'Dasar UI UX Design Hierarchy Spacing dan Warna untuk Developer',
      },
    ],
    selfTestCriteria: [
      'Paham bagaimana ukuran, kontras, dan jarak pengelompokan membentuk hierarki visual.',
      'Paham mengapa setiap tombol atau proses tunggu membutuhkan umpan balik status bagi pengguna.',
      'Mengerti kesamaan konsep Auto-Layout di Figma dengan Flexbox di CSS.',
    ],
  },
  {
    id: 'w5',
    title: 'Komponen Reaktif & TypeScript (React Dasar)',
    flow: 'frontend',
    prerequisiteIds: ['w3', 'w4'],
    position: { x: 3520, y: 1755 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Membangun antarmuka deklaratif berbasis komponen dengan state reaktif dan pemeriksaan tipe data TypeScript.',
    readingMaterial: {
      paragraphs: [
        'Mengubah-ubah belasan elemen DOM secara manual dengan JavaScript murni mudah menjadi kusut ketika aplikasi membesar. React membalik pendekatannya menjadi Deklaratif (`UI = f(state)`): kamu cukup mendeskripsikan tampilan berdasarkan kondisi data (`state`) saat ini. Setiap kali state diperbarui melalui `setState`, React otomatis menyelaraskan bagian layar yang berubah tanpa kamu perlu menyentuh DOM manual.',
        'Memasangkan React dengan TypeScript memberi jaring pengaman luar biasa: dengan mendefinisikan `interface` untuk `Props` (data masukan komponen), editor langsung memberi garis merah detik itu juga bila kamu salah mengeja nama properti atau lupa menangani nilai `null`, jauh sebelum kode sempat dijalankan di browser.',
      ],
      codeExample: `interface KartuBabProps {
  judul: string;
  selesai: boolean;
  onKlikSelesai: () => void;
}

export function KartuBab({ judul, selesai, onKlikSelesai }: KartuBabProps) {
  return (
    <button onClick={onKlikSelesai}>
      {selesai ? "✔ " : "○ "} {judul}
    </button>
  );
}`,
      keyTakeaway:
        'Di React, jangan memanipulasi DOM secara manual; ubahlah state datanya, dan biarkan komponen me-render cerminan terbarunya.',
    },
    readings: [
      {
        source: 'React.dev (Dokumentasi Resmi Modern)',
        title: 'Quick Start & Thinking in React',
        url: 'https://react.dev/learn',
      },
      {
        source: 'TypeScript Handbook Resmi',
        title: 'TypeScript for JavaScript Programmers & React Usage',
        url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'Belajar React Dasar Komponen Props dan State',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'React dan TypeScript Dasar Membuat Komponen Interaktif',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan peran `Props` (masukan dari komponen induk, read-only) dan `State` (memori internal komponen).',
      'Paham mengapa mengubah variabel biasa tanpa `useState` setter tidak memicu pembaruan layar React.',
      'Paham manfaat memberi tipe `interface` TypeScript pada props komponen dan fungsi event.',
    ],
  },
  {
    id: 'w6',
    title: 'State Management, Hooks & Routing Halaman',
    flow: 'frontend',
    prerequisiteIds: ['w5'],
    position: { x: 3520, y: 1900 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menata alur data antar-komponen, menyinkronkan sistem luar lewat useEffect, dan berpindah halaman di aplikasi web.',
    readingMaterial: {
      paragraphs: [
        'Ketika dua komponen saudara perlu berbagi data yang sama, angkat state tersebut ke komponen induk terdekat mereka (Lifting State Up) lalu turunkan nilainya lewat props. Hindari menyimpan state turunan yang sebenarnya bisa dihitung langsung dari state yang sudah ada (misal `jumlahSelesai = daftar.filter(x => x.selesai).length` cukup dihitung langsung saat render, tidak perlu `useState` dan `useEffect` tambahan!).',
        'Gunakan `useEffect` khusus untuk menyinkronkan komponen dengan sistem di luar React—seperti memasang event listener `window`, menyimpan ke `localStorage`, atau memanggil jaringan—lengkap dengan fungsi pembersih (`return () => cleanup()`). Bila logika state mulai berulang, bungkus ke dalam Custom Hook (`useLocalStorage`, `useDebounce`) agar komponen UI tetap ringkas.',
      ],
      codeExample: `// Custom Hook bersih penyimpan state otomatis ke localStorage:
function useCatatanTersimpan(kunci: string, awal: string) {
  const [teks, setTeks] = useState(() => localStorage.getItem(kunci) ?? awal);
  useEffect(() => {
    localStorage.setItem(kunci, teks);
  }, [kunci, teks]);
  return [teks, setTeks] as const;
}`,
      keyTakeaway:
        'Hitung nilai turunan langsung saat render, angkat state bersama ke induk terdekat, dan gunakan useEffect hanya untuk sinkronisasi ke sistem luar.',
    },
    readings: [
      {
        source: 'React.dev Resmi',
        title: 'Managing State & You Might Not Need an Effect (Wajib Baca!)',
        url: 'https://react.dev/learn/you-might-not-need-an-effect',
      },
      {
        source: 'React.dev Resmi',
        title: 'Reusing Logic with Custom Hooks',
        url: 'https://react.dev/learn/reusing-logic-with-custom-hooks',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'React Hooks useState useEffect Custom Hook dan Routing',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'React State Management Routing and Clean Custom Hooks',
      },
    ],
    selfTestCriteria: [
      'Paham konsep Lifting State Up ketika dua komponen membutuhkan sumber data yang sama.',
      'Paham mengapa data yang bisa dihitung langsung dari props/state lain tidak perlu ditaruh di `useEffect`.',
      'Paham fungsi cleanup function pada `useEffect` serta manfaat membuat Custom Hook.',
    ],
  },
  {
    id: 'w7',
    title: 'Integrasi Fullstack End-to-End & Deploy Web',
    flow: 'frontend',
    prerequisiteIds: ['w6', 'b6'],
    position: { x: 3160, y: 2240 },
    estimatedMinutes: '40–60 menit',
    summary:
      'Menyambungkan aplikasi frontend reaktif dengan REST API autentikasi dan database hingga tayang di internet.',
    readingMaterial: {
      paragraphs: [
        'Menyatukan frontend dan backend untuk pertama kalinya biasanya langsung mempertemukanmu dengan pesan keamanan browser bernama CORS (Cross-Origin Resource Sharing). Karena frontend berjalan misalnya di `app.contoh.id` sedangkan API di `api.contoh.id`, browser menolak permintaan lintas domain kecuali backend secara eksplisit mengizinkan origin `https://app.contoh.id` pada header CORS-nya (jangan gunakan bintang `*` jika menyertakan cookie/kredensial!).',
        'Saat bersiap rilis ke produksi, pastikan alamat URL API tidak diketik mati (`hardcoded` ke `localhost:3000`) di dalam kode frontend, melainkan dibaca lewat variabel environment build. Pastikan pula koneksi publik berjalan di atas HTTPS penuh, skema migrasi database produksi sudah dijalankan, dan halaman tetap ramah ketika sesi login pengguna habis masa berlakunya.',
      ],
      codeExample: `Alur Permintaan Fullstack Produksi:
[Browser User: https://appku.id]
   -- fetch("https://api.appku.id/tugas", credentials) -->
[Backend API : cek CORS Origin + cek Cookie/JWT + Validasi Input]
   -- Parameterized SQL Query -->
[Database Produksi Terlindungi]`,
      keyTakeaway:
        'Kunci integrasi fullstack yang mulus adalah konfigurasi CORS spesifik, environment URL yang bersih, dan penanganan status sesi habis secara anggun.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'Cross-Origin Resource Sharing (CORS) Explained Clearly',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS',
      },
      {
        source: 'Vite Official Docs',
        title: 'Env Variables, Modes & Building for Production Deployment',
        url: 'https://vite.dev/guide/build.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Fullstack Web App Integration CORS Auth & Deployment Guide',
      },
      {
        channel: 'Web Programming UNPAS',
        title: 'Menghubungkan Frontend React dengan Backend REST API dan Deploy',
      },
    ],
    optionalChallenge:
      'Ide mini-project opsional penutup: sambungkan 1 halaman UI React kecil ke 2 endpoint API buatanmu sendiri dan deploy agar bisa dibuka dari HP-mu!',
    selfTestCriteria: [
      'Paham mengapa error CORS terjadi di browser dan di sisi mana (backend!) pengaturannya diperbaiki.',
      'Paham cara memisahkan konfigurasi alamat API lokal vs produksi memakai environment variable.',
      'Mampu merunut perjalanan satu aksi klik pengguna dari komponen UI -> request HTTP -> validasi API -> query DB -> kembali ke layar.',
    ],
  },
];
