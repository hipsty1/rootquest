import { LearningNode } from '../types/roadmap';

export const CHAPTERS_DATA_SYSTEMS_CLOUD: LearningNode[] = [
  // ==========================================================================
  // ALUR AKAR 3: DATA, MACHINE LEARNING & AI MODERN (x = 1000)
  // ==========================================================================
  {
    id: 'd1',
    title: 'Olahan Data Python (NumPy & Pandas)',
    flow: 'data_ai',
    prerequisiteIds: ['a1', 'b1'],
    position: { x: 1000, y: 1465 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memuat data tabel ribuan baris dengan Pandas DataFrame dan menghitung ringkasannya tanpa loop manual.',
    readingMaterial: {
      paragraphs: [
        'Loop `for` bawaan Python terasa lambat jika harus mengolah jutaan angka satu per satu. NumPy dan Pandas mengatasinya dengan operasi ter-vektorisasi (vectorization) yang dijalankan oleh kode C di balik layar: kamu cukup menulis `df["harga"] * 1.11`, maka seluruh kolom langsung dikalikan serentak dalam hitungan milidetik.',
        'Struktur utama di Pandas adalah `DataFrame`, yakni tabel berbaris dan berkolom mirip lembar kerja Excel namun dapat diprogram penuh. Saat pertama kali membuka data baru, biasakan memanggil `.head()` untuk mengintip 5 baris teratas, `.info()` untuk mengecek tipe kolom & jumlah nilai kosong, serta `.groupby()` untuk menghitung ringkasan per kategori.',
      ],
      codeExample: `import pandas as pd

df = pd.read_csv("penjualan.csv")
# Saring transaksi > 50rb lalu hitung rata-rata per kota:
ringkasan = (
    df[df["nominal"] > 50_000]
    .groupby("kota")["nominal"]
    .mean()
)`,
      keyTakeaway:
        'Manfaatkan operasi kolom ter-vektorisasi dan groupby di Pandas daripada melakukan loop baris demi baris secara manual.',
    },
    readings: [
      {
        source: 'Pandas Official Docs',
        title: '10 Minutes to Pandas — Quickstart Guide',
        url: 'https://pandas.pydata.org/docs/user_guide/10min.html',
      },
      {
        source: 'NumPy Official Docs',
        title: 'NumPy Absolute Beginners Guide',
        url: 'https://numpy.org/doc/stable/user/absolute_beginners.html',
      },
    ],
    videos: [
      {
        channel: 'Indonesia Belajar',
        title: 'Belajar Python Pandas DataFrame untuk Pemula',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Data Analysis with Python NumPy and Pandas Crash Course',
      },
    ],
    optionalChallenge:
      'Opsional: buka file CSV kecil apa saja dengan Pandas, cek `.info()`, dan hitung rata-rata salah satu kolomnya.',
    selfTestCriteria: [
      'Paham mengapa operasi vektor NumPy/Pandas jauh lebih cepat dibanding loop list Python biasa.',
      'Paham fungsi dasar `.info()`, penyaringan kondisi `df[kondisi]`, dan `.groupby()`.',
      'Mengerti perbedaan antara `Series` (1 kolom) dan `DataFrame` (tabel utuh).',
    ],
  },
  {
    id: 'd2',
    title: 'Statistik Praktis & Pembersihan Dataset',
    flow: 'data_ai',
    prerequisiteIds: ['d1', 'a2'],
    position: { x: 1000, y: 1610 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menangani nilai kosong, pencilan (outlier), serta mencegah kebocoran data (data leakage) sebelum melatih model.',
    readingMaterial: {
      paragraphs: [
        'Data dunia nyata jarang bersih: sering ada kolom kosong (`NaN`), salah ketik, atau angka ekstrem (outlier). Saat ada segelintir angka ekstrem—misalnya 9 karyawan bergaji 5 juta dan 1 direktur bergaji 500 juta—nilai rata-rata (Mean = 54,5 juta) menjadi menipu, sehingga nilai tengah (Median = 5 juta) jauh lebih jujur mewakili data.',
        'Aturan terpenting sebelum masuk ke Machine Learning adalah mencegah Data Leakage (kebocoran informasi ujian). Kamu wajib membagi data menjadi `Train Set` dan `Test Set` terlebih dahulu sebelum menghitung rata-rata pengisi nilai kosong atau skala normalisasi. Jika kamu menghitung rata-rata dari gabungan seluruh data, artinya model diam-diam sudah mengintip bocoran statistik dari soal ujian (`Test Set`)!',
      ],
      codeExample: `from sklearn.model_selection import train_test_split

# 1. Pisahkan Train & Test LEBIH DULU:
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# 2. Hitung median HANYA dari X_train, lalu terapkan ke keduanya:
median_usia = X_train["usia"].median()
X_train["usia"] = X_train["usia"].fillna(median_usia)
X_test["usia"]  = X_test["usia"].fillna(median_usia)`,
      keyTakeaway:
        'Selalu pisahkan data latih dan data uji sebelum melakukan pembersihan statistik agar evaluasi model bebas dari data leakage.',
    },
    readings: [
      {
        source: 'Scikit-Learn Docs',
        title: 'Common Pitfalls in Machine Learning — Data Leakage',
        url: 'https://scikit-learn.org/stable/common_pitfalls.html',
      },
      {
        source: 'Kaggle Learn (Artikel Teks)',
        title: 'Data Cleaning & Handling Missing Values Guide',
        url: 'https://www.kaggle.com/learn/data-cleaning',
      },
    ],
    videos: [
      {
        channel: 'Indonesia Belajar',
        title: 'Data Cleaning Missing Values dan Exploratory Data Analysis',
      },
      {
        channel: 'StatQuest with Josh Starmer',
        title: 'Train Test Split and Preventing Data Leakage Clearly Explained',
      },
    ],
    selfTestCriteria: [
      'Paham kapan Median lebih aman dipakai daripada Mean saat terdapat outlier.',
      'Paham apa itu Data Leakage dan mengapa `train_test_split` harus dilakukan paling awal.',
      'Mengerti mengapa model membutuhkan encoding untuk membaca kolom berkategori teks.',
    ],
  },
  {
    id: 'd3',
    title: 'Supervised Learning: Regresi & Klasifikasi',
    flow: 'data_ai',
    prerequisiteIds: ['d2'],
    position: { x: 1000, y: 1905 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memahami bagaimana model belajar dari contoh berlabel untuk menebak angka (regresi) maupun kategori (klasifikasi).',
    readingMaterial: {
      paragraphs: [
        'Pada Supervised Learning, kita memberi komputer contoh soal beserta kunci jawabannya (`X` sebagai fitur input dan `y` sebagai target) agar ia menemukan pola matematisnya. Jika target `y` berupa angka kontinu (seperti menebak harga rumah atau suhu besok), tugasnya disebut Regresi. Jika target `y` berupa label kelompok (seperti email Spam vs Bukan Spam), tugasnya disebut Klasifikasi.',
        'Tantangan utamanya adalah keseimbangan generalisasi: model yang terlalu kaku gagal menangkap pola dasar (Underfitting), sedangkan model yang terlalu rumit justru menghafal kebisingan data latih sampai ke detail kebetulannya namun hancur saat menghadapi data baru (Overfitting). Membungkus langkah preprocessing dan model ke dalam `Pipeline` Scikit-Learn membuat alur eksperimen jauh lebih rapi.',
      ],
      codeExample: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

model = make_pipeline(StandardScaler(), LogisticRegression())
model.fit(X_train, y_train)          # Belajar pola dari data latih
prediksi = model.predict(X_test)     # Uji kemampuan di data baru`,
      keyTakeaway:
        'Tujuan melatih model bukanlah nilai sempurna di data latih (hafalan/overfitting), melainkan kemampuan menebak akurat pada data baru.',
    },
    readings: [
      {
        source: 'Scikit-Learn Official Tutorial',
        title: 'An Introduction to Machine Learning with Scikit-Learn',
        url: 'https://scikit-learn.org/stable/tutorial/basic/tutorial.html',
      },
      {
        source: 'Google ML Crash Course (Teks)',
        title: 'Linear Regression, Classification & Overfitting Concepts',
        url: 'https://developers.google.com/machine-learning/crash-course',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Scikit-Learn Machine Learning Regression and Classification',
      },
      {
        channel: 'Indonesia Belajar',
        title: 'Belajar Machine Learning Dasar dengan Scikit-Learn',
      },
    ],
    selfTestCriteria: [
      'Bisa membedakan persoalan Regresi (prediksi angka) dan Klasifikasi (prediksi kelas/label).',
      'Paham perbedaan gejala Overfitting vs Underfitting.',
      'Paham alur `.fit()` pada data latih dan `.predict()` pada data uji.',
    ],
  },
  {
    id: 'd4',
    title: 'Evaluasi Model, Metrik & Cross-Validation',
    flow: 'data_ai',
    prerequisiteIds: ['d3'],
    position: { x: 1000, y: 2050 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Membaca performa model secara jujur memakai Precision, Recall, F1-Score, RMSE, dan K-Fold Cross-Validation.',
    readingMaterial: {
      paragraphs: [
        'Mengandalkan persentase Akurasi semata bisa sangat menyesatkan pada data timpang. Bayangkan dari 1.000 transaksi hanya ada 5 penipuan: program bodoh yang selalu menebak "Aman" untuk semua transaksi akan mendapat Akurasi 99,5%, padahal gagal menangkap satu pun penipu! Di sinilah kita memakai Precision (dari yang ditebak positif, berapa yang benar-benar positif?) dan Recall (dari seluruh kasus positif asli, berapa yang berhasil tertangkap?).',
        'Untuk deteksi penyakit berbahaya atau penipuan, Recall tinggi sangat krusial agar kasus penting tidak lolos; untuk filter spam email, Precision tinggi penting agar email kerja penting tidak salah buang ke kotak spam. Gunakan juga K-Fold Cross-Validation (menguji model bergantian di beberapa lipatan potongan data) agar skor evaluasimu stabil dan tidak kebetulan.',
      ],
      codeExample: `from sklearn.metrics import classification_report
from sklearn.model_selection import cross_val_score

skor_cv = cross_val_score(model, X_train, y_train, cv=5, scoring="f1")
print("Rata-rata F1 5-lipatan:", skor_cv.mean())
print(classification_report(y_test, prediksi))`,
      keyTakeaway:
        'Jangan terpukau angka Akurasi pada data timpang; pilih Precision, Recall, atau F1 sesuai risiko kesalahan di dunia nyata.',
    },
    readings: [
      {
        source: 'Scikit-Learn User Guide',
        title: 'Cross-Validation: Evaluating Estimator Performance',
        url: 'https://scikit-learn.org/stable/modules/cross_validation.html',
      },
      {
        source: 'Google ML Crash Course (Teks)',
        title: 'Classification: Accuracy, Recall, Precision, and ROC',
        url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall',
      },
    ],
    videos: [
      {
        channel: 'StatQuest with Josh Starmer',
        title: 'Confusion Matrix Precision Recall and Cross Validation',
      },
      {
        channel: 'Indonesia Belajar',
        title: 'Evaluasi Performa Model Machine Learning Classification Metrics',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa skor Akurasi 99% bisa menipu pada dataset yang timpang (imbalanced).',
      'Paham perbedaan fokus antara Precision dan Recall.',
      'Paham kegunaan K-Fold Cross-Validation saat membandingkan kandidat model.',
    ],
  },
  {
    id: 'd5',
    title: 'Integrasi LLM API & Structured Output',
    flow: 'data_ai',
    prerequisiteIds: ['d4', 'b4'],
    position: { x: 1000, y: 2345 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memanggil model bahasa besar (LLM) lewat kode program dengan instruksi jelas dan keluaran JSON terstruktur.',
    readingMaterial: {
      paragraphs: [
        'Berbeda dengan chatting manual di web, memanggil LLM dari dalam aplikasi membutuhkan keluaran yang bisa diproses otomatis oleh kode berikutnya. Model membaca teks dalam satuan potongan kata bernama Token, dibatasi oleh kapasitas ingatan percakapan (Context Window), dan memiliki parameter Temperature (mendekati `0` untuk jawaban konsisten/faktual, lebih tinggi untuk variasi kreatif).',
        'Agar aplikasi tidak rusak ketika LLM membalas dengan kalimat pembuka basa-basi, gunakan fitur Structured Output / JSON Schema: kita mendefinisikan struktur field yang wajib dikembalikan (misal `{ kategori: string, urgensi: number }`) dan tetap memvalidasinya di sisi kode sebelum dipakai.',
      ],
      codeExample: `// Contoh skema keluaran JSON terstruktur dari LLM untuk klasifikasi tiket:
{
  "kategori": "kendala_pembayaran",
  "urgensi": "tinggi",
  "ringkasanSatuKalimat": "Saldo terpotong dua kali saat checkout."
}`,
      keyTakeaway:
        'Saat mengintegrasikan LLM ke kode aplikasi, gunakan temperature rendah dan skema JSON tervalidasi agar outputnya terprediksi.',
    },
    readings: [
      {
        source: 'Google Gemini API Docs',
        title: 'Generate Structured Outputs (JSON Schema) Guide',
        url: 'https://ai.google.dev/gemini-api/docs/structured-output',
      },
      {
        source: 'Prompting Guide (Literatur Terbuka)',
        title: 'Prompt Engineering Guide — Zero-Shot, Few-Shot & Formatting',
        url: 'https://www.promptingguide.ai/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Prompt Engineering and Structured JSON Outputs for Developers',
      },
      {
        channel: 'Fireship',
        title: 'LLM APIs Tokens Temperature and Structured Output Basics',
      },
    ],
    selfTestCriteria: [
      'Paham arti Token, Context Window, System Prompt, dan efek pengaturan Temperature.',
      'Paham mengapa fitur aplikasi memerlukan Structured Output (JSON) dibanding teks bebas.',
      'Sadar bahwa LLM memprediksi kelanjutan token paling masuk akal, sehingga tetap bisa mengarang fakta (halusinasi).',
    ],
  },
  {
    id: 'd6',
    title: 'Embedding, Vector Search & Dasar RAG',
    flow: 'data_ai',
    prerequisiteIds: ['d5'],
    position: { x: 1000, y: 2490 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengubah potongan dokumen menjadi vektor makna sehingga AI menjawab berpijak pada dokumen nyatamu lengkap dengan sumber.',
    readingMaterial: {
      paragraphs: [
        'LLM umum tidak tahu isi dokumen internal kantor atau catatan kuliahmu, dan melatih ulang model setiap ada dokumen baru sangat mahal. Arsitektur RAG (Retrieval-Augmented Generation) mengatasinya layaknya ujian buka-buku: sebelum model menjawab pertanyaan pengguna, sistem kita mencari dulu halaman referensi paling relevan lalu menyodorkannya ke dalam prompt model.',
        'Bagaimana cara mencari kalimat yang maknanya mirip walau pilihan katanya berbeda (misal "biaya kuliah" vs "uang semester")? Model Embedding mengubah setiap potongan paragraf (chunk) menjadi deretan angka koordinat makna (vektor). Dengan menghitung jarak antar-vektor (Vector Search), kita menemukan potongan dokumen paling nyambung untuk dijadikan pijakan jawaban bersitasi.',
      ],
      codeExample: `Alur Kerja RAG (Ujian Buka-Buku):
1. Indexing : Dokumen -> Potong per paragraf (Chunk) -> Ubah ke Vektor -> Simpan
2. Retrieval: Pertanyaan User -> Cari 3 Chunk terdekat maknanya
3. Answering: Kirim [Pertanyaan + 3 Chunk Sumber] ke LLM -> Jawab + Kutip Sumber`,
      keyTakeaway:
        'RAG menekan halusinasi dengan mencari potongan dokumen relevan terlebih dahulu, lalu meminta LLM menjawab hanya dari konteks tersebut.',
    },
    readings: [
      {
        source: 'Cloudflare Learning Center',
        title: 'What is Retrieval-Augmented Generation (RAG) & Vector Embeddings?',
        url: 'https://www.cloudflare.com/learning/ai/what-is-retrieval-augmented-generation/',
      },
      {
        source: 'Stack Overflow Blog / Docs',
        title: 'A Practical Guide to Chunking and Vector Similarity Search',
        url: 'https://www.pinecone.io/learn/retrieval-augmented-generation/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Retrieval Augmented Generation RAG Embeddings & Vector DB Intro',
      },
      {
        channel: 'IBM Technology',
        title: 'What is Retrieval-Augmented Generation RAG & Vector Embeddings',
      },
    ],
    selfTestCriteria: [
      'Paham fungsi model Embedding mengubah teks menjadi vektor kedekatan makna.',
      'Paham mengapa dokumen panjang perlu dipotong menjadi chunk berukuran pas sebelum diindeks.',
      'Paham mengapa kualitas jawaban RAG sangat bergantung pada ketepatan tahap pencarian (Retrieval).',
    ],
  },
  {
    id: 'd7',
    title: 'AI Agent Tool-Calling & Uji Halusinasi',
    flow: 'data_ai',
    prerequisiteIds: ['d6'],
    position: { x: 1000, y: 2635 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Memberi kemampuan pada LLM untuk meminta pemanggilan fungsi eksternal secara aman serta mengevaluasi kejujuran sistem.',
    readingMaterial: {
      paragraphs: [
        'LLM murni hebat merangkai bahasa, tetapi lemah berhitung angka presisi tinggi dan tidak bisa mengecek stok database secara langsung. Melalui mekanisme Tool-Calling (Function Calling), kita mendaftarkan spesifikasi fungsi yang boleh dipakai (misal `cek_stok(kode_barang)`). Saat dibutuhkan, LLM tidak mengeksekusi kode sendiri, melainkan mengeluarkan permintaan terstruktur agar aplikasi kitalah yang menjalankan fungsi tersebut dengan aman lalu mengembalikan hasilnya.',
        'Dua aturan keselamatan utama saat membangun AI Agent: (1) jangan pernah memberi agen akses hapus/ubah data sensitif tanpa konfirmasi manusia (waspadai Prompt Injection dari teks dokumen luar), dan (2) siapkan daftar soal uji beserta kunci jawaban (Evaluation Set) agar setiap perubahan prompt diukur dampaknya secara nyata.',
      ],
      codeExample: `Siklus Tool-Calling Aman:
User : "Berapa stok buku kode B-12?"
LLM  : -> meminta panggil fungsi: cek_stok({ kode: "B-12" })
App  : -> validasi izin, query DB -> hasil: { tersisa: 7 }
LLM  : "Stok buku B-12 saat ini tersisa 7 eksemplar."`,
      keyTakeaway:
        'Pada sistem Agent, LLM hanya mengusulkan pemanggilan alat; kode aplikasimulah yang memegang kendali validasi, izin, dan eksekusinya.',
    },
    readings: [
      {
        source: 'Anthropic Engineering',
        title: 'Building Effective Agents — Simple Patterns Over Complex Frameworks',
        url: 'https://www.anthropic.com/engineering/building-effective-agents',
      },
      {
        source: 'OWASP GenAI Project',
        title: 'OWASP Top 10 for LLM Applications (Prompt Injection & Agency)',
        url: 'https://genai.owasp.org/llm-top-10/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Agentic AI Function Calling and Evaluating RAG Accuracy',
      },
      {
        channel: 'Anthropic / AI Engineering',
        title: 'Building Reliable Tool-Using Agents & Guardrails',
      },
    ],
    selfTestCriteria: [
      'Paham bahwa pada tool-calling, kode aplikasi kita yang mengeksekusi fungsi, bukan LLM secara langsung.',
      'Paham risiko Prompt Injection dan bahaya memberi hak akses berlebih pada agen otomatis.',
      'Paham pentingnya memiliki kumpulan soal uji (eval set) untuk memantau akurasi jawaban.',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 4: LINUX, JARINGAN & KEAMANAN SIBER (x = 1350)
  // ==========================================================================
  {
    id: 's1',
    title: 'Sistem Linux: User, Permission & Proses',
    flow: 'systems_sec',
    prerequisiteIds: ['f8'],
    position: { x: 1720, y: 1320 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memahami struktur hak akses file (`rwx`), user non-root, dan pengelolaan proses layanan di server Linux.',
    readingMaterial: {
      paragraphs: [
        'Mayoritas server cloud dan container di dunia berjalan di atas Linux. Untuk mencegah satu program yang disusupi merusak seluruh isi mesin, Linux memisahkan hak akses tiap file ke dalam tiga kelompok: Owner (pemilik file), Group (kelompok tim), dan Others (orang lain). Tiap kelompok memiliki tiga izin: Read (`r` = 4), Write (`w` = 2), dan Execute (`x` = 1).',
        'Itulah arti angka seperti `chmod 750 script.sh`: pemilik mendapat `4+2+1=7` (`rwx`), grup mendapat `4+1=5` (`r-x`), dan orang luar mendapat `0` (`---`). Selain file, setiap aplikasi yang menyala berjalan sebagai sebuah Process dengan nomor PID dan identitas user tersendiri—biasakan menjalankan aplikasi web dengan user terbatas, bukan `root` penguasa segalanya.',
      ],
      codeExample: `ls -l app.sh
# -rwxr-x--- 1 budi devteam 420 Des 29 app.sh
#  ^^^ ^^^ ^^^
#   7   5   0   (Owner: rwx, Group: r-x, Others: tidak ada akses)

ps aux | grep node   # Melihat proses aplikasi yang sedang berjalan`,
      keyTakeaway:
        'Pahami pola rwx (4-2-1) untuk izin file Linux dan hindari menjalankan layanan sehari-hari menggunakan akun superuser root.',
    },
    readings: [
      {
        source: 'Linux Journey (Buku Interaktif)',
        title: 'Permissions — File Permissions, chmod & Ownership',
        url: 'https://linuxjourney.com/lesson/file-permissions',
      },
      {
        source: 'Ubuntu Server Docs',
        title: 'Users, Permissions, and Process Management Basics',
        url: 'https://ubuntu.com/tutorials/command-line-for-beginners',
      },
    ],
    videos: [
      {
        channel: 'Indonesia Belajar',
        title: 'Belajar Linux Dasar File Permission Ownership dan Process',
      },
      {
        channel: 'NetworkChuck',
        title: 'Linux File Permissions chmod chown and Processes Explained',
      },
    ],
    selfTestCriteria: [
      'Bisa membaca arti deretan izin seperti `-rwxr-xr--` atau angka `755` / `600`.',
      'Paham alasan keamanan tidak menjalankan semua aplikasi sebagai user `root`.',
      'Mengenal cara melihat proses yang sedang aktif di sistem operasi Linux.',
    ],
  },
  {
    id: 's2',
    title: 'Dasar Jaringan: IP, Port, DNS & HTTP',
    flow: 'systems_sec',
    prerequisiteIds: ['s1'],
    position: { x: 1720, y: 1465 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menelusuri perjalanan paket dari saat kamu mengetik nama domain di browser hingga server merespons lewat port tertentu.',
    readingMaterial: {
      paragraphs: [
        'Saat kamu membuka `https://contoh.id`, komputer sebenarnya tidak tahu letak nama tersebut sebelum bertanya ke DNS (Domain Name System)—buku telepon internet yang menerjemahkan nama domain menjadi Alamat IP seperti `203.0.113.10`. Jika alamat IP ibarat alamat gedung apartemen, maka nomor Port (misal `80` untuk HTTP, `443` untuk HTTPS, `5432` untuk PostgreSQL) adalah nomor pintu unit aplikasi di dalam gedung tersebut.',
        'Di atas sambungan TCP tersebut, browser dan server bertukar pesan HTTP: klien mengirim Request berisi Method (`GET` ambil data, `POST` kirim data), Header, dan Body; lalu server membalas dengan kode status (kepala `2xx` = berhasil, `3xx` = pengalihan arah, `4xx` = salah di permintaan klien seperti `404 Not Found`, dan `5xx` = gangguan di kode/mesin server).',
      ],
      codeExample: `GET /artikel/12 HTTP/1.1
Host: contoh.id
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
{"judul": "Belajar Jaringan Dasar"}`,
      keyTakeaway:
        'DNS menerjemahkan domain ke alamat IP mesin, Port mengarahkan paket ke pintu proses aplikasi, dan HTTP menjadi bahasa percakapannya.',
    },
    readings: [
      {
        source: 'MDN Web Docs',
        title: 'An Overview of HTTP & How the Web Works',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      },
      {
        source: 'Cloudflare Learning Center',
        title: 'What is DNS? & How Do IP Addresses and Ports Work?',
        url: 'https://www.cloudflare.com/learning/dns/what-is-dns/',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Pengenalan HTTP DNS IP Address dan Port untuk Developer',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Computer Networking Fundamentals IP DNS TCP and HTTP',
      },
    ],
    selfTestCriteria: [
      'Paham hubungan antara Nama Domain, DNS, Alamat IP, dan Nomor Port.',
      'Paham arti kelompok kode status HTTP `2xx`, `4xx`, dan `5xx`.',
      'Paham komponen dasar sebuah HTTP Request dan HTTP Response.',
    ],
  },
  {
    id: 's3',
    title: 'Akses SSH, Firewall & Reverse Proxy HTTPS',
    flow: 'systems_sec',
    prerequisiteIds: ['s2'],
    position: { x: 1720, y: 1610 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengamankan pintu masuk server dengan kunci SSH, firewall, serta menempatkan Reverse Proxy HTTPS di garis depan.',
    readingMaterial: {
      paragraphs: [
        'Mengelola server jarak jauh lewat terminal dilakukan menggunakan SSH. Alih-alih memakai password yang rawan ditebak robot otomatis (brute force), gunakan sepasang SSH Key: kunci publik (`id_ed25519.pub`) ditaruh di gembok server, sedangkan kunci privat tetap tersimpan rapat di laptopmu. Tambahkan juga Firewall (seperti `ufw`) yang menutup seluruh port dari internet luar kecuali port yang memang perlu dibuka (misal `22` SSH dan `443` HTTPS).',
        'Aplikasi backend biasanya berjalan di port internal seperti `localhost:3000`. Kita tidak membuka port `3000` langsung ke internet, melainkan menaruh Reverse Proxy (seperti Nginx atau Caddy) di garis depan port `443` untuk mengurus sertifikat enkripsi HTTPS/SSL lalu meneruskan permintaan bersihnya ke aplikasi lokal.',
      ],
      codeExample: `Internet (HTTPS :443)
   ---> [Firewall: hanya buka 22 & 443]
   ---> [Nginx / Caddy Reverse Proxy + Sertifikat SSL]
   ---> [Aplikasi Backend internal di 127.0.0.1:3000]`,
      keyTakeaway:
        'Lindungi server dengan kunci SSH + firewall ketat, dan biarkan Reverse Proxy di depan yang menangani enkripsi HTTPS publik.',
    },
    readings: [
      {
        source: 'DigitalOcean Community Guides',
        title: 'SSH Essentials: Working with SSH Servers, Clients, and Keys',
        url: 'https://www.digitalocean.com/community/tutorials/ssh-essentials-working-with-ssh-servers-clients-and-keys',
      },
      {
        source: 'Cloudflare Learning Center',
        title: 'What is a Reverse Proxy? (Nginx / Caddy Architecture)',
        url: 'https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/',
      },
    ],
    videos: [
      {
        channel: 'NetworkChuck',
        title: 'SSH Keys Firewall UFW and Reverse Proxy Explained',
      },
      {
        channel: 'freeCodeCamp.org',
        title: 'Nginx Reverse Proxy and HTTPS SSL Certificates Tutorial',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan peran Public Key dan Private Key pada autentikasi SSH.',
      'Paham prinsip firewall default-deny (tutup semua port masuk kecuali yang diperlukan).',
      'Paham fungsi Reverse Proxy di depan aplikasi web.',
    ],
  },
  {
    id: 's4',
    title: 'Kriptografi Praktis: Hashing, Salt & TLS',
    flow: 'systems_sec',
    prerequisiteIds: ['s3'],
    position: { x: 1720, y: 1905 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Membedakan encoding, hashing satu-arah untuk password, serta enkripsi dua-arah untuk komunikasi aman.',
    readingMaterial: {
      paragraphs: [
        'Tiga istilah ini sering tertukar padahal tujuannya sangat berbeda: (1) Encoding (seperti Base64) bukan pengamanan sama sekali—siapa pun bisa membaliknya karena tidak memakai kunci; (2) Enkripsi (seperti AES) mengubah data menjadi sandi rahasia dua-arah yang hanya bisa dibuka kembali oleh pemilik kunci rahasia; dan (3) Hashing (seperti SHA-256, bcrypt, Argon2) adalah penggiling satu-arah yang tidak bisa dikembalikan ke teks aslinya.',
        'Karena pemilik aplikasi pun tidak boleh mengetahui password asli penggunanya, password di database wajib disimpan menggunakan fungsi hash khusus password yang sengaja lambat + diberi bumbu acak unik tiap user (Salt) seperti `Argon2` atau `bcrypt`. Dengan Salt, dua pengguna yang kebetulan memakai password sama tetap menghasilkan nilai hash yang berbeda total sehingga kebal terhadap kamus tebakan massal (Rainbow Table).',
      ],
      codeExample: `Encoding  : "halo" <--> "aGFsbw=="          (Bukan keamanan, tanpa kunci)
Enkripsi  : "data" + Kunci <--> "8f9a1c..." (Bisa dibuka kembali dgn kunci)
Pass Hash : "rahasia" + Salt --> "$2b$12$..." (Satu arah, hanya bisa dicocokkan)`,
      keyTakeaway:
        'Jangan pernah menyimpan password dalam teks polos atau enkripsi biasa; gunakan selalu password hashing lambat berserta salt (bcrypt/Argon2).',
    },
    readings: [
      {
        source: 'OWASP Cheat Sheet Series',
        title: 'Password Storage Cheat Sheet (Argon2, bcrypt & Salting)',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html',
      },
      {
        source: 'Cloudflare Learning Center',
        title: 'How Does HTTPS / TLS Encryption Work?',
        url: 'https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/',
      },
    ],
    videos: [
      {
        channel: 'Harvard CS50',
        title: 'CS50 Cybersecurity Hashing Salting Encryption and TLS',
      },
      {
        channel: 'Fireship',
        title: 'Cryptography Concepts Every Developer Should Know',
      },
    ],
    selfTestCriteria: [
      'Bisa membedakan Encoding, Enkripsi dua-arah, dan Hashing satu-arah.',
      'Paham fungsi Salt dan alasan memakai `Argon2`/`bcrypt` dibanding `MD5`/`SHA` biasa untuk password.',
      'Paham apa yang dilindungi oleh HTTPS/TLS saat data melintasi jaringan Wi-Fi publik.',
    ],
  },
  {
    id: 's5',
    title: 'Celah Web OWASP (SQL Injection, XSS & CSRF)',
    flow: 'systems_sec',
    prerequisiteIds: ['s4', 'b1'],
    position: { x: 1720, y: 2200 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengenali bagaimana input berbahaya dapat membajak query database atau skrip browser, beserta cara menambalnya.',
    readingMaterial: {
      paragraphs: [
        'Mayoritas pembobolan aplikasi berakar dari satu kesalahan klasik: mencampur mentah-mentah teks ketikan pengguna ke dalam perintah sistem. Pada SQL Injection (SQLi), penggabungan string seperti `"SELECT * FROM users WHERE email = \'" + input + "\'"` membuat penyerang bisa mengetik `\' OR 1=1 --` sehingga syarat query berubah menjadi selalu benar! Solusinya mutlak: selalu gunakan Parameterized Query (Prepared Statement) agar database memperlakukan input murni sebagai data, bukan potongan perintah.',
        'Sementara itu, Cross-Site Scripting (XSS) terjadi ketika komentar atau profil yang diketik penyerang berisi `<script>...</script>` lalu ditampilkan bulat-bulat di browser pengguna lain, sehingga skrip jahat itu bisa mencuri sesi mereka. Cegah XSS dengan melakukan output escaping otomatis (bawaan framework modern seperti React, kecuali kamu memaksa `dangerouslySetInnerHTML`) dan simpan cookie sesi sensitif dengan bendera `HttpOnly` serta `SameSite`.',
      ],
      codeExample: `-- RENTAN SQL Injection (JANGAN PERNAH LAKUKAN):
query = "SELECT * FROM users WHERE id = " + userInput

-- AMAN dengan Parameterized Query:
db.query("SELECT * FROM users WHERE id = $1", [userInput])`,
      keyTakeaway:
        'Anggap seluruh input dari luar berpotensi berbahaya: gunakan Parameterized Query di database dan hindari me-render HTML mentah di browser.',
    },
    readings: [
      {
        source: 'OWASP Top 10 Resmi',
        title: 'OWASP Top 10 Web Application Security Risks',
        url: 'https://owasp.org/www-project-top-ten/',
      },
      {
        source: 'OWASP Cheat Sheet Series',
        title: 'SQL Injection Prevention & Cross-Site Scripting Prevention',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Web Security OWASP SQL Injection XSS and CSRF Explained',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Keamanan Aplikasi Web SQL Injection dan Cross Site Scripting',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa Parameterized Query menutup celah SQL Injection sepenuhnya.',
      'Paham bagaimana serangan XSS bekerja di browser korban dan cara mencegahnya.',
      'Paham kegunaan atribut cookie `HttpOnly`, `Secure`, dan `SameSite`.',
    ],
  },
  {
    id: 's6',
    title: 'Hardening Aplikasi, Audit Log & Least Privilege',
    flow: 'systems_sec',
    prerequisiteIds: ['s5'],
    position: { x: 1720, y: 2345 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Menerapkan kebiasaan pertahanan berlapis: pengelolaan secret, hak akses minimum, dan pencatatan jejak audit bersih.',
    readingMaterial: {
      paragraphs: [
        'Keamanan bukanlah fitur tambahan di akhir proyek, melainkan kebiasaan rapi sehari-hari. Pertama, terapkan Principle of Least Privilege: akun database milik aplikasi web cukup diberi izin baca/tulis tabel yang ia perlukan, tanpa izin menghapus seluruh skema (`DROP DATABASE`). Kedua, jangan pernah menaruh API key atau password database di dalam kode sumber yang di-commit ke Git—simpan selalu lewat Environment Variables atau Secret Manager.',
        'Ketiga, siapkan Audit Log untuk kejadian penting (seperti percobaan login gagal berulang, perubahan password, atau transaksi sensitif) lengkap dengan waktu dan ID pelaku. Namun berhati-hatilah: pastikan sistem logging milikmu menyensor data sensitif sehingga tidak pernah secara tak sengaja mencatat teks password, nomor kartu, atau token akses ke dalam file log!',
      ],
      codeExample: `# Baik dicatat di Audit Log:
[2026-12-29T09:15:02Z] WARN auth.login_failed user_id=482 ip=203.0.113.8

# DILARANG ikut tercatat di Log:
password="...", authorization_token="Bearer eyJ..."`,
      keyTakeaway:
        'Beri setiap komponen izin sekecil mungkin, pisahkan kunci rahasia dari kode Git, dan catat jejak audit tanpa membocorkan kredensial di log.',
    },
    readings: [
      {
        source: 'The Twelve-Factor App (ID/EN)',
        title: 'Factor III: Config — Menyimpan Konfigurasi & Secret di Environment',
        url: 'https://12factor.net/config',
      },
      {
        source: 'OWASP Cheat Sheet Series',
        title: 'Logging & Secrets Management Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Backend Security Best Practices Secrets Management & Auditing',
      },
      {
        channel: 'IBM Technology',
        title: 'Principle of Least Privilege and Defense in Depth',
      },
    ],
    selfTestCriteria: [
      'Paham contoh penerapan Principle of Least Privilege pada aplikasi dan database.',
      'Paham cara mengelola secret memakai environment variables + `.env.example`.',
      'Tahu data apa yang wajib dicatat vs dilarang tercatat di dalam log aplikasi.',
    ],
  },

  // ==========================================================================
  // ALUR AKAR 5: CONTAINER, CLOUD & DEVOPS CI/CD (x = 1700 bawah)
  // ==========================================================================
  {
    id: 'k1',
    title: 'Container Dasar dengan Dockerfile',
    flow: 'cloud_devops',
    prerequisiteIds: ['s2'],
    position: { x: 2080, y: 1610 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Membungkus aplikasi beserta versi runtime-nya ke dalam Docker Image agar bebas masalah "di laptopku jalan kok!".',
    readingMaterial: {
      paragraphs: [
        'Masalah klasik pengembangan software adalah aplikasi berjalan lancar di laptop pembuatnya, tetapi gagal di server karena beda versi bahasa, library, atau pengaturan sistem operasi. Containerization (Docker) mengemas kode aplikasi beserta seluruh dependensi yang ia butuhkan ke dalam satu paket standar ringan bernama Image. Saat Image tersebut dinyalakan, ia berjalan terisolasi sebagai Container.',
        'Resep pembuatan Image ditulis di dalam `Dockerfile` baris demi baris (disebut layer). Trik pentingnya: salin file daftar paket (`package.json` atau `requirements.txt`) dan jalankan instalasi paket lebih dulu sebelum menyalin seluruh kode sumber (`COPY . .`), sehingga Docker bisa memakai ulang cache instalasi tanpa mengunduh ulang paket setiap kali kamu hanya mengubah satu baris kode.',
      ],
      codeExample: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`,
      keyTakeaway:
        'Image adalah cetak biru paket aplikasi yang konsisten, sedangkan Container adalah proses terisolasi yang dijalankan dari Image tersebut.',
    },
    readings: [
      {
        source: 'Docker Official Docs',
        title: 'Get Started — What is a Container & Building Images',
        url: 'https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/',
      },
      {
        source: 'Docker Best Practices',
        title: 'Building Best Practices & Layer Caching in Dockerfile',
        url: 'https://docs.docker.com/build/building/best-practices/',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Belajar Docker Dasar Image Container dan Dockerfile',
      },
      {
        channel: 'Fireship',
        title: 'Docker in 100 Seconds & Dockerfile Tutorial for Beginners',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan antara Docker Image dan Docker Container.',
      'Paham mengapa urutan `COPY package.json` sebelum `COPY . .` mempercepat build cache.',
      'Paham kegunaan `.dockerignore` dan pemetaan port `-p host:container`.',
    ],
  },
  {
    id: 'k2',
    title: 'Multi-Container dengan Docker Compose',
    flow: 'cloud_devops',
    prerequisiteIds: ['k1', 's3'],
    position: { x: 2080, y: 1755 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Menghubungkan container aplikasi, database, dan penyimpanan volume persisten dalam satu file `docker-compose.yml`.',
    readingMaterial: {
      paragraphs: [
        'Aplikasi nyata jarang berdiri sendirian: biasanya ada container aplikasi web, container database PostgreSQL, dan mungkin container cache Redis. Daripada menyalakan ketiganya satu per satu dengan perintah panjang, Docker Compose mendefinisikan seluruh layanan tersebut dalam satu file `docker-compose.yml` dan menyalakannya serentak lewat `docker compose up`.',
        'Dua konsep wajib di Compose: (1) Jaringan internal otomatis—container aplikasi memanggil database bukan lewat `localhost`, melainkan langsung memakai nama service di Compose (misal `postgres://db:5432/app`); dan (2) Volume—secara bawaan penyimpanan di dalam container bersifat fana (hilang saat container dihapus), sehingga folder data milik database wajib dikaitkan ke Docker Volume agar datanya tetap abadi.',
      ],
      codeExample: `services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://user:pass@db:5432/toko
  db:
    image: postgres:16-alpine
    volumes:
      - data_pg:/var/lib/postgresql/data
volumes:
  data_pg:`,
      keyTakeaway:
        'Di Docker Compose, antar-container saling memanggil memakai nama service, dan data database wajib disimpan di dalam Volume.',
    },
    readings: [
      {
        source: 'Docker Official Docs',
        title: 'Docker Compose Quickstart & Networking/Volumes Guide',
        url: 'https://docs.docker.com/compose/gettingstarted/',
      },
      {
        source: 'Docker Docs',
        title: 'Persist Data in Docker Using Volumes',
        url: 'https://docs.docker.com/engine/storage/volumes/',
      },
    ],
    videos: [
      {
        channel: 'Programmer Zaman Now',
        title: 'Belajar Docker Compose Network Volume dan Environment',
      },
      {
        channel: 'NetworkChuck',
        title: 'Docker Compose Tutorial Run Multi-Container Apps Easily',
      },
    ],
    selfTestCriteria: [
      'Paham mengapa data database hilang jika container dihapus tanpa memasang Docker Volume.',
      'Paham mengapa di dalam jaringan Compose koneksi ke DB memakai hostname nama service (bukan `localhost`).',
      'Mengenal perintah siklus hidup `docker compose up -d`, `logs`, dan `down`.',
    ],
  },
  {
    id: 'k3',
    title: 'Otomasi Testing & Deploy (GitHub Actions)',
    flow: 'cloud_devops',
    prerequisiteIds: ['k2'],
    position: { x: 2080, y: 1905 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Membuat jalur pipa CI/CD otomatis yang memeriksa build dan menjalankan tes setiap kali kode diunggah ke GitHub.',
    readingMaterial: {
      paragraphs: [
        'Menjalankan tes dan menyalin file ke server secara manual setiap kali ada pembaruan kode sangat rawan lupa dan melelahkan. Continuous Integration (CI) mengotomasinya: setiap kali seseorang membuat Pull Request atau melakukan `git push`, server pekerja bersih milik GitHub Actions langsung menyala, menginstal dependensi, mengecek kompilasi tipe data, dan menjalankan pengujian otomatis.',
        'Jika ada satu saja tes yang gagal, tanda silang merah langsung muncul sehingga kode rusak tertahan sebelum sempat merusak server produksi. Bila seluruh pemeriksaan lulus hijau, tahap Continuous Deployment (CD) dapat melanjutkan membangun Docker image dan merilis pembaruan secara otomatis menggunakan kunci rahasia yang disimpan aman di GitHub Secrets.',
      ],
      codeExample: `name: Check Build & Test
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci && npm test && npm run build`,
      keyTakeaway:
        'Pipeline CI/CD menjadi penjaga gawang otomatis agar setiap perubahan kode teruji bersih sebelum menyentuh pengguna.',
    },
    readings: [
      {
        source: 'GitHub Actions Docs',
        title: 'Quickstart for GitHub Actions — Workflows, Jobs & Steps',
        url: 'https://docs.github.com/en/actions/writing-workflows/quickstart',
      },
      {
        source: 'GitHub Docs',
        title: 'Using Secrets in GitHub Actions Safely',
        url: 'https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'GitHub Actions CI/CD Tutorial Automate Testing and Builds',
      },
      {
        channel: 'Programmer Zaman Now',
        title: 'Pengenalan Continuous Integration & GitHub Actions',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan peran CI (integrasi & pengujian otomatis) dan CD (rilis otomatis).',
      'Paham hubungan pemicu (`on`), pekerjaan (`jobs`), dan langkah (`steps`) di file YAML workflow.',
      'Paham cara menyuntikkan kredensial server lewat Repository Secrets.',
    ],
  },
  {
    id: 'k4',
    title: 'Monitoring Layanan, Logging & Healthcheck',
    flow: 'cloud_devops',
    prerequisiteIds: ['k3'],
    position: { x: 2080, y: 2050 },
    estimatedMinutes: '30–45 menit',
    summary:
      'Memantau detak jantung aplikasi produksi melalui endpoint healthcheck, log terstruktur, dan peringatan metrik.',
    readingMaterial: {
      paragraphs: [
        'Men-deploy aplikasi ke internet barulah awal perjalanan; kita harus tahu lebih dulu dibanding pengguna ketika aplikasi mendadak lambat atau database penuh. Langkah paling sederhana namun vital adalah menyediakan endpoint Healthcheck (misal `GET /health`) yang memeriksa apakah proses aplikasi dan koneksi databasenya masih responsif, sehingga container runtime atau load balancer tahu kapan sebuah instance tidak sehat.',
        'Observabilitas modern bertumpu pada tiga pilar: Metrics (angka tren seperti lonjakan error 5xx, latensi respons, pemakaian RAM/disk), Logs (catatan kejadian terstruktur dengan timestamp dan request ID untuk menelusuri akar masalah), serta Alerts (notifikasi otomatis ketika tingkat error melewati ambang wajar).',
      ],
      codeExample: `// Contoh respons endpoint GET /health sederhana:
{
  "status": "ok",
  "database": "connected",
  "uptimeSeconds": 86420
}`,
      keyTakeaway:
        'Tanpa healthcheck, metrik, dan log terstruktur, menelusuri gangguan di server produksi ibarat mencari jarum dalam ruang gelap.',
    },
    readings: [
      {
        source: 'Docker Compose Docs',
        title: 'Defining Healthchecks in Services',
        url: 'https://docs.docker.com/reference/dockerfile/#healthcheck',
      },
      {
        source: 'Google SRE Book (Gratis)',
        title: 'Monitoring Distributed Systems — The Four Golden Signals',
        url: 'https://sre.google/sre-book/monitoring-distributed-systems/',
      },
    ],
    videos: [
      {
        channel: 'freeCodeCamp.org',
        title: 'Observability Basics Logging Metrics and Healthchecks',
      },
      {
        channel: 'IBM Technology',
        title: 'What is Observability Logs Metrics and Traces Explained',
      },
    ],
    selfTestCriteria: [
      'Paham fungsi endpoint `/health` bagi sistem pemantau dan load balancer.',
      'Mengenal 4 sinyal penting kesehatan layanan: Latensi, Trafik, Error Rate, dan Saturasi (RAM/CPU/Disk).',
      'Paham manfaat menyertakan level log (`INFO`, `WARN`, `ERROR`) dan ID request.',
    ],
  },
  {
    id: 'k5',
    title: 'Orkestrasi Container & Infrastructure-as-Code',
    flow: 'cloud_devops',
    prerequisiteIds: ['k4'],
    position: { x: 2080, y: 2195 },
    estimatedMinutes: '35–50 menit',
    summary:
      'Mengenal bagaimana banyak server dan container diatur secara deklaratif menggunakan orkestrator dan kode infrastruktur.',
    readingMaterial: {
      paragraphs: [
        'Docker Compose sangat nyaman untuk satu server tunggal. Namun ketika aplikasi harus berjalan di belasan mesin agar tetap hidup walau satu mesin mati, dibutuhkan orkestrator container seperti Kubernetes. Pendekatannya bersifat Deklaratif: kamu tidak menyuruh server langkah demi langkah, melainkan menulis kondisi akhir yang diinginkan—"jaga agar selalu ada 3 salinan container API yang sehat"—lalu Kubernetes otomatis menghidupkan pengganti setiap kali ada yang mati (self-healing) dan menggulirkan versi baru tanpa waktu henti (rolling update).',
        'Prinsip deklaratif yang sama dipakai pada Infrastructure-as-Code (IaC, seperti Terraform): jaringan cloud, database, dan izin keamanan didefinisikan dalam file kode yang disimpan di Git, sehingga lingkungan staging maupun produksi bisa dibangun ulang secara identik tanpa klik manual yang rawan terlewat.',
      ],
      codeExample: `# Inti pola pikir deklaratif pada Deployment:
spec:
  replicas: 3   # Sistem terus menjaga 3 Pod tetap hidup otomatis
  template:
    spec:
      containers:
        - name: web-api
          image: ghcr.io/tim/api:v1.4.0`,
      keyTakeaway:
        'Sistem deklaratif (Kubernetes & IaC) menjaga kondisi aktual infrastruktur selalu sesuai cetak biru kode yang tersimpan di Git.',
    },
    readings: [
      {
        source: 'Dokumentasi Resmi Kubernetes (ID)',
        title: 'Pengenalan Kubernetes — Apa Itu Kubernetes, Pod & Deployment?',
        url: 'https://kubernetes.io/id/docs/concepts/overview/what-is-kubernetes/',
      },
      {
        source: 'HashiCorp Developer Docs',
        title: 'What is Infrastructure as Code with Terraform?',
        url: 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started/infrastructure-as-code',
      },
    ],
    videos: [
      {
        channel: 'Fireship',
        title: 'Kubernetes & Terraform Explained in 100 Seconds + Core Concepts',
      },
      {
        channel: 'TechWorld with Nana',
        title: 'Kubernetes Crash Course Pods Deployments and Services',
      },
    ],
    selfTestCriteria: [
      'Paham perbedaan pendekatan Imperatif (perintah manual) vs Deklaratif (cetak biru kondisi akhir).',
      'Paham gambaran peran Pod, Deployment (penjaga jumlah replika), dan Service.',
      'Paham manfaat mengelola konfigurasi infrastruktur sebagai kode (IaC) di Git.',
    ],
  },
];
