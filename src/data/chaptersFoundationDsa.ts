import { LearningNode } from '../types/roadmap';

export const CHAPTERS_FOUNDATION_DSA_EMBEDDED: LearningNode[] = [
  // ==========================================================================
  // AKAR UTAMA (8 BAB FONDASI DASAR)
  // ==========================================================================
  {
    id: 'f1',
    title: 'Cara Kerja Komputer, Biner & Memori',
    flow: 'foundation',
    prerequisiteIds: [],
    position: { x: 2080, y: 280 },
    estimatedMinutes: '20–30 menit',
    summary:
      'Mengenal bagaimana komputer menyimpan angka, huruf, dan instruksi di dalam RAM serta diproses oleh CPU.',
    readingMaterial: {
      paragraphs: [
        'Pada tingkat fisik, chip komputer tersusun dari miliaran sakelar transistor mikroskopis yang hanya memiliki dua keadaan: dialiri listrik (1) atau mati (0). Itulah sebabnya seluruh angka, teks, warna gambar, hingga suara direpresentasikan dalam sistem bilangan biner (basis-2). Satu digit 0/1 disebut 1 bit, dan 8 bit dikelompokkan menjadi 1 byte (mampu mewakili nilai 0 hingga 255).',
        'Ketika kamu menjalankan program, kode dan datanya dimuat ke dalam RAM (Random Access Memory). Bayangkan RAM seperti deretan loker bernomor urut (alamat memori), di mana setiap loker menyimpan 1 byte data. CPU kemudian bekerja dalam siklus cepat: mengambil instruksi dari alamat RAM (fetch), menerjemahkannya (decode), lalu menghitung atau memindahkan datanya (execute).',
      ],
      codeExample: `Desimal 13 dalam biner 8-bit:
Nilai posisi : 128  64  32  16   8   4   2   1
Bit menyala  :   0   0   0   0   1   1   0   1  -> (8 + 4 + 1 = 13)

Huruf 'A' -> Kode ASCII 65 -> 01000001`,
      keyTakeaway:
        'Semua tipe data hanyalah deretan bit 0 dan 1 di alamat RAM; konteks tipe datalah yang menentukan apakah bit itu dibaca sebagai angka, huruf, atau instruksi.',
    },
    readings: [
      {
        source: 'CS50 Notes (Harvard)',
        title: 'Lecture 0 Notes — Binary, ASCII, Unicode & Memory Basics',
        url: 'https://cs50.harvard.edu/x/notes/0/',
      },
      {
        source: 'MDN Web Docs',
        title: 'How Computers Store Data & Character Encodings',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/Character_encoding',
      },
    ],
    videos: [
      {
        channel: 'Harvard CS50',
        title: 'CS50 Lecture 0 Computational Thinking Binary & Representation',
      },
      {
        channel: 'Kelas Terbuka',
        title: 'Pengenalan Pemrograman dan Cara Kerja Komputer',
      },
    ],
    optionalChallenge:
      'Coba ubah 2 huruf inisial namamu ke angka ASCII (A=65, B=66, dst.) lalu hitung bentuk biner 8-bit-nya di kertas.',
    selfTestCriteria: [
      'Paham mengapa komputer memakai sistem biner (0 dan 1) untuk menyimpan informasi.',
      'Paham perbedaan peran CPU (pemroses instruksi) dan RAM (loker penyimpanan sementara).',
      'Paham bagaimana angka desimal kecil atau huruf ASCII dipetakan menjadi deretan 8-bit (1 byte).',
    ],
  },
  {
    id: 'f2',
    title: 'Variabel, Tipe Data & Input/Output',
    flow: 'foundation',
    prerequisiteIds: ['f1'],
    position: { x: 2080, y: 415 },
    estimatedMinutes: '25–40 menit',
    summary:
      'Memberi nama pada data di memori (variabel), mengenali tipe data dasar, dan membaca ketikan pengguna.',
    readingMaterial: {
      paragraphs: [
        'Daripada menghafal alamat loker RAM yang rumit seperti 0x7ffee2, bahasa pemrograman menyediakan variabel: label bernama yang menampung nilai. Setiap nilai memiliki tipe data dasar yang memberi tahu komputer cara mengolahnya: Integer (bilangan bulat), Float (pecahan desimal), String (teks dalam tanda kutip), dan Boolean (True/False).',
        'Hal paling sering menjebak pemula saat membaca input dari keyboard adalah: hampir semua fungsi input membaca ketikan pengguna sebagai teks (String). Jika pengguna mengetik "20", itu adalah teks dua-puluh, bukan angka 20. Sebelum dijumlahkan atau dikurangi, kamu perlu mengonversinya (type casting) ke Integer atau Float.',
      ],
      codeExample: `# Contoh di Python:
nama = input("Siapa namamu? ")          # String (teks)
tahun_lahir = int(input("Tahun lahir: ")) # Konversi String -> Integer
usia = 2026 - tahun_lahir

print(f"Halo {nama}, usiamu sekitar {usia} tahun.")`,
      keyTakeaway:
        'Variabel adalah label penampung nilai di memori, dan input mentah berupa teks wajib dikonversi ke tipe angka sebelum dihitung.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Pengenalan Informal Python — Angka dan Teks (String)',
        url: 'https://docs.python.org/id/3/tutorial/introduction.html',
      },
      {
        source: 'W3Schools',
        title: 'Variables, Data Types, Casting & User Input',
        url: 'https://www.w3schools.com/python/python_datatypes.asp',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'Belajar Python Dasar Variabel Tipe Data dan Input User',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Pemrograman Dasar Variabel dan Tipe Data Primitif',
      },
    ],
    optionalChallenge:
      'Jika ingin latihan kecil: buat skrip penghitung kembalian belanja sederhana yang meminta total harga dan uang dibayar.',
    selfTestCriteria: [
      'Paham perbedaan tipe data Integer, Float, String, dan Boolean.',
      'Paham mengapa teks `"10" + "5"` menjadi `"105"`, sedangkan angka `10 + 5` menjadi `15`.',
      'Paham cara mengubah input teks menjadi angka (type casting).',
    ],
  },
  {
    id: 'f3',
    title: 'Percabangan & Logika Boolean',
    flow: 'foundation',
    prerequisiteIds: ['f2'],
    position: { x: 2080, y: 550 },
    estimatedMinutes: '25–40 menit',
    summary:
      'Mengatur alur keputusan program menggunakan if, else if, else, serta operator logika AND, OR, dan NOT.',
    readingMaterial: {
      paragraphs: [
        'Program tidak selalu berjalan lurus dari baris atas ke bawah. Dengan struktur percabangan (if / elif / else), program mengevaluasi sebuah ekspresi perbandingan (seperti `nilai >= 75`) yang menghasilkan nilai Boolean: `True` atau `False`. Komputer memeriksa cabang dari atas ke bawah dan hanya menjalankan cabang pertama yang bernilai `True`.',
        'Untuk menggabungkan beberapa syarat sekaligus, gunakan operator logika: `AND` bernilai benar hanya jika kedua syarat benar, `OR` bernilai benar cukup jika salah satu syarat benar, dan `NOT` membalikkan nilai benar menjadi salah. Urutan pengecekan sangat penting: letakkan syarat yang paling spesifik atau batas tidak valid di paling atas.',
      ],
      codeExample: `skor = 82

if skor < 0 or skor > 100:
    print("Skor tidak valid")
elif skor >= 85:
    print("Predikat A")
elif skor >= 70:
    print("Predikat B")  # Cabang ini yang dieksekusi
else:
    print("Perlu belajar lagi")`,
      keyTakeaway:
        'Komputer mengecek blok if/else-if berurutan dari atas ke bawah dan berhenti di kondisi pertama yang bernilai True.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Alur Kontrol — Pernyataan if dan Operator Perbandingan',
        url: 'https://docs.python.org/id/3/tutorial/controlflow.html#if-statements',
      },
      {
        source: 'MDN Web Docs',
        title: 'Making Decisions in Your Code — Conditionals',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'Operasi Logika Komparasi serta If dan Else Statement',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'If Expression dan Operasi Boolean',
      },
    ],
    optionalChallenge:
      'Ide latihan ringan: buat pengecek tahun kabisat atau penentu tarif tiket berdasarkan usia & status pelajar.',
    selfTestCriteria: [
      'Paham hasil kombinasi `True` dan `False` pada operator `AND`, `OR`, dan `NOT`.',
      'Paham perbedaan tanda pengisian nilai (`=`) dengan tanda perbandingan kesamaan (`==`).',
      'Paham pentingnya urutan syarat pada rangkaian `if -> else if -> else`.',
    ],
  },
  {
    id: 'f4',
    title: 'Perulangan & Pola Iterasi',
    flow: 'foundation',
    prerequisiteIds: ['f3'],
    position: { x: 2080, y: 685 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Mengulang perintah secara terukur menggunakan for dan while tanpa terjebak infinite loop.',
    readingMaterial: {
      paragraphs: [
        'Kekuatan utama komputer adalah mengulang ribuan pekerjaan serupa tanpa lelah. Ada dua bentuk perulangan utama: `for` digunakan saat kita sudah tahu koleksi atau rentang jumlah putarannya (misal mengulang angka 1 sampai 10 atau membaca setiap item dalam daftar), sedangkan `while` digunakan saat perulangan terus berjalan selama suatu kondisi masih `True` (misal menunggu input valid dari pengguna).',
        'Pada perulangan `while`, pastikan selalu ada variabel yang berubah mendekati kondisi berhenti di dalam bloknya; jika tidak, program akan terkunci dalam perulangan tak berujung (infinite loop). Kamu juga bisa mengendalikan putaran secara presisi dengan `break` (keluar paksa dari loop) dan `continue` (lompat langsung ke putaran berikutnya).',
      ],
      codeExample: `total_genap = 0
for angka in range(1, 11):
    if angka % 2 != 0:
        continue          # Lewati angka ganjil
    total_genap += angka  # Tambahkan 2 + 4 + 6 + 8 + 10

print("Jumlah genap:", total_genap) # 30`,
      keyTakeaway:
        'Gunakan for untuk rentang/koleksi yang jelas ukurannya, dan pastikan kondisi pada while selalu bergerak menuju titik berhenti.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Pernyataan for, range(), break, dan continue',
        url: 'https://docs.python.org/id/3/tutorial/controlflow.html#for-statements',
      },
      {
        source: 'MDN Web Docs',
        title: 'Looping Code — For, While, Break & Continue',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'For Loop While Loop Continue dan Break',
      },
      {
        channel: 'Web Programming UNPAS',
        title: 'Pengulangan dan Pengkondisian Bersarang',
      },
    ],
    optionalChallenge:
      'Ide mini-challenge: cetak deret angka 1–20 di mana kelipatan 3 diganti kata "Fizz" dan kelipatan 5 diganti "Buzz".',
    selfTestCriteria: [
      'Paham kapan lebih cocok memakai `for` dibanding `while`.',
      'Paham perbedaan perilaku `break` dan `continue` di tengah perulangan.',
      'Bisa menelusuri perubahan nilai variabel akumulator (seperti `total += angka`) tiap putaran.',
    ],
  },
  {
    id: 'f5',
    title: 'Fungsi, Parameter & Debugging Dasar',
    flow: 'foundation',
    prerequisiteIds: ['f4'],
    position: { x: 2080, y: 820 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memecah program menjadi fungsi-fungsi kecil yang rapi serta cara membaca pesan error (stack trace) dengan tenang.',
    readingMaterial: {
      paragraphs: [
        'Seiring bertambahnya baris kode, menumpuk semuanya dalam satu urutan panjang membuat program sulit dibaca dan rawan bug. Fungsi membungkus satu tugas spesifik dengan input yang jelas (parameter) dan hasil keluaran yang dikembalikan memakai `return`. Bedakan antara `print()` yang hanya menampilkan teks ke layar manusia dengan `return` yang menyerahkan nilai kembali ke kode pemanggil agar bisa diolah lebih lanjut.',
        'Variabel yang dibuat di dalam fungsi bersifat lokal (local scope) sehingga aman dan tidak mengacaukan variabel di fungsi lain. Saat terjadi error, jangan langsung menebak-nebak: baca pesan stack trace dari bawah ke atas—di sana tertulis jenis error, nama file, dan nomor baris persis tempat masalah muncul.',
      ],
      codeExample: `def hitung_diskon(harga: int, persen: int) -> int:
    potongan = (harga * persen) // 100
    return harga - potongan  # Mengembalikan nilai, bukan sekadar print

total_akhir = hitung_diskon(100_000, 15) + 10_000 # Bisa dihitung lagi`,
      keyTakeaway:
        'Fungsi yang baik mengerjakan satu tanggung jawab jelas, menerima parameter, dan mengembalikan nilai lewat return.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Mendefinisikan Fungsi, Parameter & Nilai Kembalian',
        url: 'https://docs.python.org/id/3/tutorial/controlflow.html#defining-functions',
      },
      {
        source: 'CS50 Notes',
        title: 'Functions, Scope, and Debugging Techniques',
        url: 'https://cs50.harvard.edu/x/notes/2/',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'Fungsi dengan Argument dan Return Value',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Functions Scope and How to Read Error Messages',
      },
    ],
    optionalChallenge:
      'Opsional: ubah salah satu skrip latihan lamamu menjadi 2–3 fungsi kecil terpisah yang rapi.',
    selfTestCriteria: [
      'Paham perbedaan krusial antara `print()` dan `return` di dalam fungsi.',
      'Paham konsep variabel lokal (scope) di dalam fungsi.',
      'Tahu cara membaca nomor baris dan jenis kesalahan dari pesan traceback/error.',
    ],
  },
  {
    id: 'f6',
    title: 'Terminal CLI & Navigasi File',
    flow: 'foundation',
    prerequisiteIds: ['f5'],
    position: { x: 1890, y: 960 },
    estimatedMinutes: '20–30 menit',
    summary:
      'Membiasakan diri berpindah folder, membuat file, dan menjalankan skrip langsung lewat terminal.',
    readingMaterial: {
      paragraphs: [
        'Hampir semua kakas developer modern—mulai dari Git, server backend, hingga Docker—dikendalikan lewat Command Line Interface (CLI) atau Terminal. Terminal bukanlah sesuatu yang menakutkan; ia hanyalah File Explorer versi teks yang selalu berada di satu folder aktif (working directory).',
        'Lima perintah inti yang akan kamu pakai setiap hari: melihat posisi folder saat ini (`pwd`), melihat daftar isi folder (`ls`), berpindah folder (`cd nama_folder` atau `cd ..` untuk naik satu tingkat), membuat folder baru (`mkdir`), serta menghentikan proses yang sedang berjalan dengan `Ctrl + C`. Gunakan tombol `Tab` di keyboard untuk melengkapi nama file/folder secara otomatis agar tidak salah ketik.',
      ],
      codeExample: `pwd                 # Cek lokasi folder saat ini
mkdir latihan-cli   # Buat folder baru
cd latihan-cli      # Masuk ke folder tersebut
ls -la              # Lihat semua isi folder (termasuk file tersembunyi)
cd ..               # Naik kembali satu folder ke atas`,
      keyTakeaway:
        'Terminal selalu bekerja relatif terhadap folder aktif saat ini; manfaatkan tombol Tab untuk auto-complete path dengan cepat.',
    },
    readings: [
      {
        source: 'Linux Journey',
        title: 'Command Line — The Shell, pwd, cd, ls, mkdir',
        url: 'https://linuxjourney.com/lesson/the-shell',
      },
      {
        source: 'MDN Web Docs',
        title: 'Command Line Crash Course for Developers',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Belajar Terminal Command Line Dasar untuk Pemula',
      },
      {
        channel: 'NetworkChuck',
        title: 'Linux & Terminal Commands You Need to Know',
      },
    ],
    selfTestCriteria: [
      'Paham fungsi perintah dasar `pwd`, `ls`, `cd`, dan `mkdir`.',
      'Paham arti tanda titik `.` (folder saat ini) dan `..` (folder induk di atasnya).',
      'Tahu cara memakai `Tab` untuk auto-complete dan `Ctrl+C` untuk menghentikan proses.',
    ],
  },
  {
    id: 'f7',
    title: 'Git Dasar: Commit & Riwayat Kode',
    flow: 'foundation',
    prerequisiteIds: ['f5'],
    position: { x: 2270, y: 960 },
    estimatedMinutes: '25–40 menit',
    summary:
      'Menyimpan titik riwayat perubahan kodemu menggunakan Git agar selalu aman saat bereksperimen.',
    readingMaterial: {
      paragraphs: [
        'Pernah menyimpan file bernama `tugas_final_revisi_fix_banget2.zip`? Git menggantikan kebiasaan itu dengan sistem pencatat riwayat perubahan (Version Control) seperti fitur Save Checkpoint di dalam game. Setiap checkpoint disebut Commit, lengkap dengan catatan apa yang berubah dan kapan dibuatnya.',
        'Git bekerja melalui tiga tahap: (1) Working Directory—folder tempat kamu mengedit file seperti biasa; (2) Staging Area (`git add`)—keranjang persiapan untuk memilih file mana saja yang ingin dimasukkan ke checkpoint berikutnya; dan (3) Repository (`git commit -m "pesan"`)—tempat riwayat perubahan dikunci permanen. Jangan lupa menyiapkan file `.gitignore` agar folder berat (seperti `node_modules`) atau file rahasia (`.env`) tidak ikut terekam.',
      ],
      codeExample: `git init                              # Aktifkan Git di folder proyek
git status                            # Cek file apa yang baru diubah
git add .                             # Masukkan perubahan ke Staging Area
git commit -m "Tambah fungsi diskon"  # Simpan sebagai checkpoint
git log --oneline                     # Lihat daftar riwayat commit`,
      keyTakeaway:
        'Biasakan alur kecil dan rutin: cek perubahan dengan git status -> pilih dengan git add -> kunci checkpoint dengan git commit.',
    },
    readings: [
      {
        source: 'Pro Git Book (Resmi)',
        title: 'Bab 1 & 2 — Dasar-Dasar Git & Merekam Perubahan ke Repositori',
        url: 'https://git-scm.com/book/id/v2',
      },
      {
        source: 'GitHub Docs',
        title: 'About Git & Ignoring Files (.gitignore)',
        url: 'https://docs.github.com/en/get-started/using-git/about-git',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'Belajar Git untuk Pemula Init Add Commit dan Log',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Git Dasar Working Directory Staging Index dan Repository',
      },
    ],
    optionalChallenge:
      'Opsional: jalankan `git init` pada satu folder belajar lokalmu dan buat 2 commit pertamamu.',
    selfTestCriteria: [
      'Paham perbedaan Working Directory, Staging Area (`git add`), dan Commit (`git commit`).',
      'Paham kegunaan file `.gitignore` sejak awal proyek dibuat.',
      'Paham cara memeriksa kondisi file saat ini memakai `git status` dan `git diff`.',
    ],
  },
  {
    id: 'f8',
    title: 'Git Branching, Merge & GitHub',
    flow: 'foundation',
    prerequisiteIds: ['f6', 'f7'],
    position: { x: 2080, y: 1100 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Membuat cabang fitur terpisah, mengunggah repositori ke GitHub, dan menyatukan perubahan dengan aman.',
    readingMaterial: {
      paragraphs: [
        'Bayangkan kode utamamu di cabang `main` sudah berjalan baik, lalu kamu ingin mencoba merombak fitur besar. Dengan membuat Branch baru (`git switch -c fitur-baru`), kamu mendapatkan jalur eksperimen terpisah tanpa merusak `main`. Setelah eksperimennya berhasil, barulah cabang itu digabungkan kembali (`git merge` atau lewat Pull Request di GitHub).',
        'GitHub adalah rumah penyimpanan repositori Git di internet (remote) agar kodemu aman dan bisa dikerjakan bersama tim. Jika dua cabang kebetulan mengedit baris yang sama persis, Git akan berhenti sejenak dan menandai Merge Conflict (`<<<<<<<` hingga `>>>>>>>`). Kamu cukup memilih kode mana yang ingin dipertahankan, menghapus penanda tersebut, lalu membuat commit penggabungan.',
      ],
      codeExample: `git switch -c fitur-pencarian        # Buat & pindah ke branch baru
# ... edit kode & git commit ...
git push -u origin fitur-pencarian   # Unggah branch ke GitHub
git switch main                      # Kembali ke branch utama
git merge fitur-pencarian            # Gabungkan hasil fitur ke main`,
      keyTakeaway:
        'Gunakan branch terpisah setiap kali mencoba fitur baru agar jalur utama (main) selalu bersih dan stabil.',
    },
    readings: [
      {
        source: 'Pro Git Book (Resmi)',
        title: 'Bab 3 — Percabangan Git (Branching & Merging Dasar)',
        url: 'https://git-scm.com/book/id/v2/Percabangan-Git-Sekilas-Percabangan',
      },
      {
        source: 'GitHub Skills / Docs',
        title: 'GitHub Flow — Branches, Commits, and Pull Requests',
        url: 'https://docs.github.com/en/get-started/using-github/github-flow',
      },
    ],
    videos: [
      {
        channel: 'Web Programming UNPAS',
        title: 'Git Branch Merge Conflict dan GitHub Remote',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Git Branching Merging and Pull Requests Tutorial',
      },
    ],
    optionalChallenge:
      'Opsional: buat 1 branch latihan, ubah 1 baris teks, lalu gabungkan kembali ke `main` untuk merasakan alurnya.',
    selfTestCriteria: [
      'Paham manfaat membuat branch baru sebelum mengubah fitur.',
      'Paham fungsi `git push`, `git pull`, dan `git clone` saat berinteraksi dengan GitHub.',
      'Paham arti penanda `<<<<<<<` dan `>>>>>>>` ketika menyelesaikan merge conflict.',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 2: ALGORITMA & STRUKTUR DATA (x = 650)
  // ==========================================================================
  {
    id: 'a1',
    title: 'Array, String & Konsep Efisiensi Big-O',
    flow: 'dsa',
    prerequisiteIds: ['f8'],
    position: { x: 640, y: 1320 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memahami bagaimana kumpulan data berurutan disimpan di memori dan cara menilai cepat-lambatnya algoritma (Big-O).',
    readingMaterial: {
      paragraphs: [
        'Notasi Big-O tidak mengukur waktu dalam detik (karena tiap laptop berbeda kecepatannya), melainkan mengukur seberapa cepat jumlah langkah program membengkak ketika ukuran data (`n`) membesar. `O(1)` berarti langkahnya tetap instan berapapun banyak datanya; `O(n)` berarti langkahnya tumbuh sebanding jumlah data (1 kali loop); sedangkan `O(n²)` tumbuh berlipat ganda (loop di dalam loop—jika data 10.000, langkahnya mencapai 100 juta!).',
        'Array menyimpan elemen secara bersebelahan di memori. Karena posisinya berurutan rapi, mengambil elemen ke-500 (`arr[500]`) sangat instan yaitu `O(1)`. Namun menyisipkan elemen baru di paling depan array membutuhkan waktu `O(n)` karena seluruh elemen di belakangnya harus digeser satu kotak ke kanan.',
      ],
      codeExample: `# Teknik Two-Pointers O(n) untuk mengecek kata palindrom (misal "katak"):
def is_palindrome(teks: str) -> bool:
    kiri, kanan = 0, len(teks) - 1
    while kiri < kanan:
        if teks[kiri] != teks[kanan]:
            return False
        kiri += 1
        kanan -= 1
    return True`,
      keyTakeaway:
        'Big-O menilai laju pertumbuhan langkah saat data membesar; waspadai loop bersarang O(n²) pada data berukuran ribuan.',
    },
    readings: [
      {
        source: 'freeCodeCamp News',
        title: 'Big O Cheat Sheet — Time Complexity Chart Explained',
        url: 'https://www.freecodecamp.org/news/big-o-cheat-sheet-time-complexity-chart/',
      },
      {
        source: 'Python Wiki',
        title: 'Time Complexity of Built-in Operations',
        url: 'https://wiki.python.org/moin/TimeComplexity',
      },
    ],
    videos: [
      {
        channel: 'NeetCode',
        title: 'Big O Notation Full Course & Arrays Explained Visually',
      },
      {
        channel: 'Indonesia Belajar',
        title: 'Struktur Data Array dan Kompleksitas Algoritma Big O',
      },
    ],
    optionalChallenge:
      'Opsional: coba balik urutan sebuah array atau periksa palindrom memakai 2 penunjuk indeks (kiri & kanan).',
    selfTestCriteria: [
      'Paham perbedaan skala pertumbuhan `O(1)`, `O(n)`, dan `O(n²)` saat data membesar.',
      'Paham mengapa baca indeks array bersifat `O(1)` sedangkan sisip di awal bersifat `O(n)`.',
      'Mengenal pola dua penunjuk (two-pointers) untuk menelusuri array/string secara efisien.',
    ],
  },
  {
    id: 'a2',
    title: 'Hash Map, Set & Pencarian Instan',
    flow: 'dsa',
    prerequisiteIds: ['a1'],
    position: { x: 640, y: 1465 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memanfaatkan pasangan kunci-nilai (Dictionary/Map) dan himpunan unik (Set) agar pencarian data tidak perlu loop berulang.',
    readingMaterial: {
      paragraphs: [
        'Mencari apakah sebuah nama ada di dalam Array berukuran 1 juta item menuntut kita mengeceknya satu per satu (`O(n)`). Hash Map (disebut `dict` di Python atau `Map`/Object di JS) memecahkan masalah ini dengan fungsi hash: mengubah kunci teks seperti `"budi"` langsung menjadi nomor indeks loker memori sehingga pencariannya rata-rata instan `O(1)`.',
        'Sementara itu, `Set` adalah saudara Hash Map yang hanya menyimpan kumpulan nilai unik tanpa duplikat. Kapan pun kamu menemui masalah yang sering bertanya "apakah item X sudah pernah muncul sebelumnya?" atau "berapa kali tiap kata muncul?", mengganti pencarian Array dengan Set/Hash Map hampir selalu mempercepat kode dari `O(n²)` menjadi `O(n)`.',
      ],
      codeExample: `# Menghitung frekuensi kata dalam O(n) menggunakan Hash Map (dict):
frekuensi = {}
for kata in ["apel", "jeruk", "apel", "mangga", "apel"]:
    frekuensi[kata] = frekuensi.get(kata, 0) + 1
# Hasil: {'apel': 3, 'jeruk': 1, 'mangga': 1}`,
      keyTakeaway:
        'Gunakan Set untuk cek keberadaan/keunikan instan O(1), dan Hash Map untuk memasangkan kunci ke nilai atau frekuensi.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Struktur Data — Himpunan (Sets) dan Kamus (Dictionaries)',
        url: 'https://docs.python.org/id/3/tutorial/datastructures.html#dictionaries',
      },
      {
        source: 'MDN Web Docs',
        title: 'Keyed Collections — Map and Set Objects',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections',
      },
    ],
    videos: [
      {
        channel: 'NeetCode',
        title: 'HashMaps and HashSets Data Structures Crash Course',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Struktur Data Map Dictionary dan Set',
      },
    ],
    optionalChallenge:
      'Opsional: deteksi apakah sebuah daftar angka mengandung angka kembar hanya dengan 1 kali loop memakai `Set`.',
    selfTestCriteria: [
      'Paham bagaimana fungsi hash membuat pencarian kunci di Map/Set rata-rata `O(1)`.',
      'Paham perbedaan kegunaan `Map` (key -> value) dengan `Set` (kumpulan elemen unik).',
      'Tahu kapan mengganti loop bersarang dengan penyimpanan Hash Map.',
    ],
  },
  {
    id: 'a3',
    title: 'Stack, Queue & Linked List',
    flow: 'dsa',
    prerequisiteIds: ['a2'],
    position: { x: 640, y: 1610 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengenal struktur tumpukan LIFO (undo/redo), antrean FIFO, serta simpul data berantai (Linked List).',
    readingMaterial: {
      paragraphs: [
        'Stack (tumpukan) bekerja seperti tumpukan piring: piring terakhir yang ditaruh di atas (`push`) adalah piring pertama yang diambil (`pop`)—prinsip ini disebut LIFO (Last-In, First-Out) dan dipakai pada fitur Undo editor maupun riwayat tombol Back browser. Sebaliknya, Queue (antrean) mengikuti prinsip FIFO (First-In, First-Out): yang datang pertama dilayani pertama, persis seperti antrean cetak printer atau antrean pesan server.',
        'Linked List menyimpan data dalam simpul-simpul (node) terpisah di memori, di mana tiap simpul menyimpan nilainya beserta penunjuk (`next`) ke simpul berikutnya. Menyisipkan atau melepas simpul di ujung yang sudah diketahui sangat cepat `O(1)` tanpa perlu menggeser elemen lain, meski untuk mencari elemen tengah tetap harus menelusuri rantainya `O(n)`.',
      ],
      codeExample: `# Contoh Stack untuk mengecek tanda kurung seimbang "([])":
pasangan = {')': '(', ']': '['}
stack = []
for ch in "([])":
    if ch in "([":
        stack.append(ch)            # push ke tumpukan
    elif not stack or stack.pop() != pasangan[ch]:
        print("Tidak seimbang!")`,
      keyTakeaway:
        'Stack (LIFO) cocok untuk pembatalan/pasangan bersarang, sedangkan Queue (FIFO) cocok untuk urutan pelayanan adil.',
    },
    readings: [
      {
        source: 'Tutorial Resmi Python (ID)',
        title: 'Menggunakan List sebagai Stack dan collections.deque sebagai Queue',
        url: 'https://docs.python.org/id/3/tutorial/datastructures.html#using-lists-as-stacks',
      },
      {
        source: 'freeCodeCamp News',
        title: 'Stacks, Queues, and Linked Lists Explained with Illustrations',
        url: 'https://www.freecodecamp.org/news/linear-data-structures-linked-lists-stacks-and-queues-explained/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Stacks Queues and Linked Lists Explained Visually',
      },
      {
        channel: 'Kelas Terbuka',
        title: 'Konsep Stack dan Queue dalam Pemrograman',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan LIFO (Stack) dan FIFO (Queue) beserta contoh pemakaiannya di aplikasi nyata.',
      'Paham struktur dasar sebuah node Linked List (`value` + referensi `next`).',
      'Mengerti mengapa Queue sebaiknya tidak memakai `pop(0)` pada Array biasa (karena menggeser seluruh isi).',
    ],
  },
  {
    id: 'a4',
    title: 'Rekursi, Sorting & Binary Search',
    flow: 'dsa',
    prerequisiteIds: ['a3'],
    position: { x: 640, y: 1755 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memahami pemecahan masalah terbagi-dua, pengurutan data, serta pencarian super cepat O(log n) dengan Binary Search.',
    readingMaterial: {
      paragraphs: [
        'Rekursi terjadi saat sebuah fungsi menyelesaikan masalah besar dengan memecahnya menjadi masalah sejenis yang lebih kecil hingga menyentuh titik berhenti paling dasar (Base Case). Tanpa base case yang jelas, fungsi akan memanggil dirinya tanpa henti hingga memori Call Stack penuh. Prinsip pecah-belah (Divide and Conquer) ini juga menjadi jantung algoritma pengurutan efisien seperti Merge Sort (`O(n log n)`).',
        'Ketika sebuah Array sudah terurut, kita tidak perlu lagi mencari angka dari ujung kiri satu per satu. Binary Search langsung menebak nilai tengah: jika target lebih besar, buang separuh kiri; jika lebih kecil, buang separuh kanan. Membuang separuh ruang pencarian di tiap langkah menghasilkan kompleksitas `O(log n)`—untuk 1 juta data terurut, Binary Search paling banyak hanya butuh ~20 tebakan!',
      ],
      codeExample: `def binary_search(data: list[int], target: int) -> int:
    kiri, kanan = 0, len(data) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if data[tengah] == target:
            return tengah
        elif data[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1`,
      keyTakeaway:
        'Pada data yang sudah terurut, Binary Search memangkas separuh pencarian tiap langkah sehingga berjalan super cepat O(log n).',
    },
    readings: [
      {
        source: 'Khan Academy Computing',
        title: 'Binary Search & Asymptotic Logarithmic Time Explained',
        url: 'https://www.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search',
      },
      {
        source: 'freeCodeCamp News',
        title: 'Recursion & Divide-and-Conquer Sorting Explained Simply',
        url: 'https://www.freecodecamp.org/news/how-recursion-works-explained-with-flowcharts-and-a-video-de61f40cb7f9/',
      },
    ],
    videos: [
      {
        channel: 'NeetCode',
        title: 'Binary Search and Recursion Visual Guide',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Sorting Algorithms and Binary Search Explained',
      },
    ],
    optionalChallenge:
      'Opsional: telusuri di kertas berapa langkah tebakan Binary Search menemukan angka 73 dari daftar angka terurut 1–100.',
    selfTestCriteria: [
      'Paham fungsi Base Case pada rekursi agar tidak terjadi Stack Overflow.',
      'Paham mengapa Binary Search wajib dijalankan pada data yang sudah berurutan.',
      'Paham gambaran kecepatan `O(log n)` dan `O(n log n)` dibanding `O(n²)`.',
    ],
  },
  {
    id: 'a5',
    title: 'Tree & Penelusuran Graph (BFS / DFS)',
    flow: 'dsa',
    prerequisiteIds: ['a4'],
    position: { x: 640, y: 1900 },
    estimatedMinutes: '40–55 menit',
    summary:
      'Merepresentasikan data bercabang seperti folder, DOM HTML, atau peta jaringan dan menelusurinya dengan BFS atau DFS.',
    readingMaterial: {
      paragraphs: [
        'Tidak semua data berbentuk barisan lurus. Struktur folder di laptopmu, elemen HTML di web, hingga pohon akar RootQuest ini berbentuk Tree (pohon berinduk tunggal tanpa siklus) dan Graph (jaringan simpul/vertex yang terhubung oleh garis/edge, seperti peta kota atau jejaring pertemanan).',
        'Ada dua cara utama menjelajahi Tree dan Graph: DFS (Depth-First Search) menyelam sedalam mungkin mengikuti satu cabang sampai ujung sebelum mundur mencoba cabang lain (memakai rekursi/Stack), sedangkan BFS (Breadth-First Search) menyapu rata lapis demi lapis dari jarak terdekat menggunakan Queue. Karena menyapu lapis demi lapis, BFS dijamin menemukan jumlah langkah terpendek pada graph tak berbobot!',
      ],
      codeExample: `from collections import deque

# Kerangka BFS mencari rute dari simpul 'awal':
antrean = deque(["awal"])
dikunjungi = {"awal"}
while antrean:
    simpul = antrean.popleft()
    for tetangga in peta_graph[simpul]:
        if tetangga not in dikunjungi:
            dikunjungi.add(tetangga)
            antrean.append(tetangga)`,
      keyTakeaway:
        'Gunakan DFS untuk menelusuri kedalaman cabang, dan BFS (dengan Queue + set dikunjungi) untuk mencari jarak langkah terpendek.',
    },
    readings: [
      {
        source: 'freeCodeCamp News',
        title: 'Tree and Graph Traversal — BFS vs DFS Visual Guide',
        url: 'https://www.freecodecamp.org/news/bfs-and-dfs-explained/',
      },
      {
        source: 'Red Blob Games',
        title: 'Introduction to Pathfinding & Breadth-First Search',
        url: 'https://www.redblobgames.com/pathfinding/a-star/introduction.html',
      },
    ],
    videos: [
      {
        channel: 'NeetCode',
        title: 'Binary Trees BFS and DFS Graph Traversal Tutorial',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Graph Algorithms for Technical Interviews',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan Tree (hierarki tanpa putaran balik) dan Graph umum.',
      'Paham perbedaan urutan jelajah DFS (mendalam) vs BFS (melebar per lapis).',
      'Paham mengapa pada Graph kita wajib menyimpan `visited` set agar tidak berputar selamanya.',
    ],
  },
  {
    id: 'a6',
    title: 'Memoization & Dynamic Programming Dasar',
    flow: 'dsa',
    prerequisiteIds: ['a5'],
    position: { x: 640, y: 2045 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menyimpan hasil perhitungan sub-masalah yang berulang agar rekursi lambat berubah menjadi sangat cepat.',
    readingMaterial: {
      paragraphs: [
        'Nama "Dynamic Programming" (DP) terdengar rumit, padahal ide intinya sangat sederhana: jangan menghitung ulang sub-masalah yang persis sama berkali-kali! Misalnya saat menghitung deret Fibonacci secara rekursif polos `fib(n) = fib(n-1) + fib(n-2)`, komputer menghitung `fib(5)` ratusan kali secara mubazir sehingga waktunya meledak eksponensial `O(2ⁿ)`.',
        'Dengan menambahkan sebuah kamus penyimpanan hasil sementara (disebut Memoization / Top-Down DP), setiap kali sub-masalah selesai dihitung sekali, hasilnya dicatat. Saat dibutuhkan lagi, fungsi langsung mengambil catatan tersebut dalam `O(1)`. Waktu eksekusi pun langsung anjlok drastis menjadi lurus `O(n)`!',
      ],
      codeExample: `memo = {}
def jumlah_cara_tangga(n: int) -> int:
    if n <= 2:
        return n
    if n not in memo:
        memo[n] = jumlah_cara_tangga(n - 1) + jumlah_cara_tangga(n - 2)
    return memo[n]  # Ambil instan dari catatan tanpa hitung ulang`,
      keyTakeaway:
        'Dynamic Programming pada dasarnya adalah rekursi cerdas yang mencatat hasil sub-masalah agar tidak pernah dihitung dua kali.',
    },
    readings: [
      {
        source: 'freeCodeCamp News',
        title: 'Demystifying Dynamic Programming — Memoization & Tabulation',
        url: 'https://www.freecodecamp.org/news/demystifying-dynamic-programming-3efafb8d4296/',
      },
      {
        source: 'Python Docs',
        title: 'functools.cache — Simple Lightweight Function Memoization',
        url: 'https://docs.python.org/3/library/functools.html#functools.cache',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Dynamic Programming Learn to Solve Algorithmic Problems',
      },
      {
        channel: 'NeetCode',
        title: '1-D Dynamic Programming Memoization Made Simple',
      },
    ],
    selfTestCriteria: [
      'Paham apa yang dimaksud sub-masalah berulang (overlapping subproblems).',
      'Paham bagaimana memoization memangkas pohon rekursi berulang menjadi `O(n)`.',
      'Mengerti gambaran pendekatan Top-Down (rekursi + cache) vs Bottom-Up (mengisi tabel dari kecil ke besar).',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 1: LOW-LEVEL C/C++ & EMBEDDED IoT (x = 300)
  // ==========================================================================
  {
    id: 'e1',
    title: 'Pointer, Struct & Memori Manual C/C++',
    flow: 'embedded',
    prerequisiteIds: ['a1'],
    position: { x: 280, y: 1465 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Melihat langsung alamat memori variabel, cara kerja pointer, serta pengelompokan data dengan struct di C/C++.',
    readingMaterial: {
      paragraphs: [
        'Pada perangkat kecil seperti mikrokontroler yang RAM-nya hanya beberapa ratus kilobyte, kita menggunakan C/C++ agar dapat mengatur memori secara langsung tanpa beban Garbage Collector. Sebuah Pointer adalah variabel khusus yang tidak menyimpan angka biasa, melainkan menyimpan alamat loker RAM milik variabel lain. Operator `&x` mengambil alamat memori `x`, sedangkan `*ptr` membaca atau mengubah isi di alamat yang ditunjuk `ptr`.',
        'Untuk merapikan beberapa data yang saling berkaitan (misalnya suhu, kelembapan, dan ID sensor), C menyediakan `struct` yang menempatkan field-field tersebut berdampingan rapi di memori. Mengirim pointer ke sebuah `struct` besar ke dalam fungsi jauh lebih hemat memori daripada menyalin seluruh isinya.',
      ],
      codeExample: `struct DataSensor {
    int id;
    float suhu;
};

void kalibrasi(struct DataSensor *s) {
    s->suhu += 0.5f; // Mengubah langsung data asli lewat pointer
}`,
      keyTakeaway:
        'Pointer menyimpan alamat memori sehingga fungsi dapat mengakses atau memodifikasi data besar secara langsung tanpa menyalinnya.',
    },
    readings: [
      {
        source: 'CS50 Notes',
        title: 'Lecture 4 — Memory, Hexadecimal, Pointers & Malloc',
        url: 'https://cs50.harvard.edu/x/notes/4/',
      },
      {
        source: 'Learn-C.org',
        title: 'Interactive C Tutorial — Pointers and Structures',
        url: 'https://www.learn-c.org/en/Pointers',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'Belajar C++ Pointer Reference dan Struct',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Pointers in C / C++ Full Course Visualized',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan operator alamat (`&`) dan operator dereference (`*`).',
      'Paham kegunaan `struct` untuk mengelompokkan beberapa atribut data.',
      'Sadar akan bahaya mengakses pointer kosong (`NULL`) atau memori yang sudah dibebaskan.',
    ],
  },
  {
    id: 'e2',
    title: 'Operasi Bitwise & Komunikasi Serial',
    flow: 'embedded',
    prerequisiteIds: ['e1'],
    position: { x: 280, y: 1610 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memanipulasi bit register hardware serta memahami jalur komunikasi antar-chip (UART, I2C, SPI).',
    readingMaterial: {
      paragraphs: [
        'Di dunia hardware, satu byte konfigurasi register sering mengatur 8 sakelar fitur sekaligus. Agar kita bisa menyalakan bit ke-3 tanpa mengganggu 7 bit lainnya, digunakan operasi Bitwise: `|` (OR) dengan bitmask `1 << 3` untuk menyalakan bit, `& ~` (AND NOT) untuk mematikan bit, dan `^` (XOR) untuk membalik status bit.',
        'Untuk mengobrol dengan modul sensor di papan rangkaian, mikrokontroler memakai protokol serial hemat kabel: UART (2 kabel TX/RX antar 2 alat dengan kecepatan baud rate yang disepakati), I2C (2 kabel SDA/SCL yang bisa dipakai ramai-ramai puluhan sensor menggunakan alamat unik), dan SPI (4 kabel berkecepatan tinggi untuk layar atau kartu SD).',
      ],
      codeExample: `uint8_t reg = 0b00000001;
reg |= (1 << 3);   // Nyalakan bit ke-3 -> 0b00001001
reg &= ~(1 << 0);  // Matikan bit ke-0  -> 0b00001000
reg ^= (1 << 3);   // Toggle bit ke-3   -> 0b00000000`,
      keyTakeaway:
        'Operasi bitwise mengendalikan bit individual pada register, sedangkan I2C/SPI/UART menjadi jalur komunikasi mikrokontroler ke sensor.',
    },
    readings: [
      {
        source: 'SparkFun Learn',
        title: 'Serial Communication, I2C, and SPI Visual Guide',
        url: 'https://learn.sparkfun.com/tutorials/i2c/all',
      },
      {
        source: 'Arduino Docs',
        title: 'Bit Math Tutorial for Microcontrollers',
        url: 'https://docs.arduino.cc/learn/programming/bit-math/',
      },
    ],
    videos: [
      {
        channel: 'Kelas Terbuka',
        title: 'Bitwise Operator C++ dan Manipulasi Bit',
      },
      {
        channel: 'DroneBot Workshop',
        title: 'I2C SPI and UART Serial Communication Explained',
      },
    ],
    selfTestCriteria: [
      'Paham cara menyalakan dan mematikan 1 bit spesifik menggunakan shift (`1 << n`) dan mask.',
      'Paham perbedaan kegunaan utama UART, I2C (beralamat, hemat pin), dan SPI (kecepatan tinggi).',
      'Paham mengapa pengirim dan penerima UART harus menyetel angka Baud Rate yang sama.',
    ],
  },
  {
    id: 'e3',
    title: 'Mikrokontroler ESP32, GPIO & Sensor',
    flow: 'embedded',
    prerequisiteIds: ['e2'],
    position: { x: 280, y: 1755 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memahami pin input/output GPIO, sinyal digital vs analog, serta cara mencoba ESP32 gratis lewat simulator browser Wokwi.',
    readingMaterial: {
      paragraphs: [
        'Kamu tidak wajib membeli perangkat fisik untuk mulai belajar IoT: simulator gratis seperti Wokwi di browser menjalankan kode firmware ESP32 lengkap dengan sensor suhu, tombol, dan layar OLED virtual. Kaki-kaki logam pada chip disebut pin GPIO (General Purpose Input/Output) yang dapat diprogram untuk membaca sinyal masuk atau mengirim tegangan keluar (3.3V pada ESP32).',
        'Sinyal Digital hanya mengenal dua nilai (`HIGH` / `LOW`, misalnya tombol ditekan atau lampu LED menyala), sedangkan sensor dunia nyata seperti cahaya atau kelembapan tanah sering menghasilkan tegangan kontinu yang diubah oleh ADC (Analog-to-Digital Converter) menjadi angka (misal `0` sampai `4095`). Hindari memakai `delay(5000)` panjang di dalam `loop()` agar perangkat tetap responsif membaca tombol atau koneksi.',
      ],
      codeExample: `const int PIN_LED = 2;
unsigned long waktuTerakhir = 0;

void setup() { pinMode(PIN_LED, OUTPUT); }

void loop() {
  // Pola non-blocking millis() pengganti delay() panjang:
  if (millis() - waktuTerakhir >= 1000) {
    waktuTerakhir = millis();
    digitalWrite(PIN_LED, !digitalRead(PIN_LED));
  }
}`,
      keyTakeaway:
        'Pin GPIO menjembatani kode dengan dunia fisik; gunakan pewaktu non-blocking (millis) agar mikrokontroler tidak membeku.',
    },
    readings: [
      {
        source: 'Wokwi Docs',
        title: 'ESP32 Simulation Guide & Interactive Examples in Browser',
        url: 'https://docs.wokwi.com/guides/esp32',
      },
      {
        source: 'Espressif / Arduino-ESP32',
        title: 'ESP32 GPIO & ADC Official Reference',
        url: 'https://docs.espressif.com/projects/arduino-esp32/en/latest/api/gpio.html',
      },
    ],
    videos: [
      {
        channel: 'Embedded System',
        title: 'ESP32 Projects From Zero Wokwi Simulator & GPIO',
      },
      {
        channel: 'Random Nerd Tutorials',
        title: 'Getting Started with ESP32 GPIO Inputs Outputs and Sensors',
      },
    ],
    optionalChallenge:
      'Opsional: buka wokwi.com, pilih template ESP32, dan coba nyalakan 1 LED virtual berdasarkan pembacaan sensor.',
    selfTestCriteria: [
      'Paham perbedaan fungsi `setup()` (jalan sekali) dan `loop()` (berulang terus-menerus).',
      'Paham perbedaan pembacaan sinyal Digital dan Analog (ADC).',
      'Paham mengapa `delay()` panjang dapat menghambat pembacaan sensor/tombol lain.',
    ],
  },
  {
    id: 'e4',
    title: 'Protokol MQTT & Telemetri IoT Tahan Putus',
    flow: 'embedded',
    prerequisiteIds: ['e3'],
    position: { x: 280, y: 1900 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengirim data sensor ke internet memakai protokol ringan publish/subscribe MQTT serta merancang perilaku aman saat sinyal putus.',
    readingMaterial: {
      paragraphs: [
        'Mengirim data sensor setiap detik memakai HTTP biasa cukup boros daya dan bandwidth bagi perangkat kecil. Karena itu perangkat IoT umumnya memakai MQTT: protokol super ringan berpola Publish / Subscribe melalui perantara bernama Broker. Sensor cukup mengirim (publish) pesan kecil ke alamat topik seperti `kebun/sensor1/suhu`, lalu dashboard HP atau server yang berlangganan (subscribe) topik tersebut langsung menerimanya seketika.',
        'Prinsip emas rekayasa IoT adalah menganggap koneksi Wi-Fi pasti suatu saat terputus. Firmware yang baik selalu mengecek status koneksi secara berkala untuk menyambung ulang otomatis (auto-reconnect) dan menjalankan aturan aman lokal (fail-safe)—misalnya tetap mematikan pompa air otomatis saat tangki penuh meskipun internet sedang mati.',
      ],
      codeExample: `Alur Publish/Subscribe MQTT:
[ESP32 Sensor] -- publish("rumah/suhu", "28.4") --> [MQTT Broker]
                                                         |
[Dashboard Web / Server] <------ subscribe("rumah/#") ---+`,
      keyTakeaway:
        'MQTT menghemat daya lewat arsitektur Publish/Subscribe ringan, namun kendali keselamatan kritis wajib tetap berjalan lokal saat internet putus.',
    },
    readings: [
      {
        source: 'MQTT.org Resmi',
        title: 'MQTT Getting Started — Broker, Topics, and QoS Basics',
        url: 'https://mqtt.org/getting-started/',
      },
      {
        source: 'HiveMQ Guide',
        title: 'MQTT Essentials — Publish/Subscribe & Quality of Service',
        url: 'https://www.hivemq.com/mqtt/mqtt-protocol/',
      },
    ],
    videos: [
      {
        channel: 'Education is Life (joed goh)',
        title: 'Easy IoT Project with ESP32 and MQTT Broker',
      },
      {
        channel: 'HiveMQ',
        title: 'MQTT Essentials Publish Subscribe Topics and QoS',
      },
    ],
    selfTestCriteria: [
      'Paham peran Publisher, Subscriber, Topic, dan Broker pada protokol MQTT.',
      'Paham keunggulan ukuran paket MQTT dibanding polling HTTP terus-menerus pada perangkat hemat daya.',
      'Paham pentingnya logika fail-safe lokal ketika perangkat IoT kehilangan koneksi Wi-Fi.',
    ],
  },
];
