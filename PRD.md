# PRD: RootQuest — 8-Bit Informatics Skill Tree & Personal Learning Tracker

> **Agent Execution Notice (For Antigravity):**
> Read this entire specification before generating an implementation plan. Build this as a **100% client-side, local-first Desktop Web Application** with zero backend dependencies. Do not replace Indonesian UI copy or seed data with placeholder text. Use a modular, readable architecture where standalone helper functions are explicitly defined before being bound or invoked.

---

## 1. Product Overview

- **Product Name:** RootQuest
- **Version:** v1.0 (Complete Personal Release)
- **Target User:** Single personal user (Solo Learner in Informatics / Computer Science)
- **Target Platform:** Desktop Browser (`min-width: 1280px`)
- **Theme & Metaphor:** 8-Bit Retro Pixel Forest & Giant Banyan Tree (*Pohon Beringin*).
  - **Surface Layer:** Pixel forest sky, canopy, grass, and a giant Banyan trunk (`Jenjang 1`).
  - **Underground Layers:** As the user scrolls downward or pans across the canvas, thick organic pixelated roots branch out, intersect at shared mandatory hubs (`Jenjang 2`), split into specializations (`Jenjang 3`), and reach underground treasures (`Jenjang 4`: gold chests, emerald gems, mossy cracked artifacts, and rusty fossils representing modern vs. legacy tech careers).
- **Primary Value Proposition:**
  1. Immediate top-down structured learning without forcing career selection upfront.
  2. Gamified **Progressive Unlocking** so deeper nodes remain sealed until prerequisite paths above are mastered.
  3. Flexible personal study tracker with curated YouTube channel/title references, hands-on challenges, self-test criteria, and personal notes.

---

## 2. Core User Flow (Top-Down Progressive Exploration)

1. **Immediate Entry (No Forced Career Selection):**
   - On launch, the camera centers on the Banyan Tree surface and the starting root node **`N1`**.
   - The user does **not** need to pick a career first; they can immediately click `N1` and start learning from the top downward.
2. **Progressive Unlock Mechanics (Gating):**
   - Lower nodes (`N2`–`N13` and Careers `C1`–`C10`) start in a **`locked`** state.
   - A locked node **cannot be opened** into the full Quest Log Drawer.
   - Clicking a locked node triggers a subtle shake animation and displays a retro pixel tooltip/modal stating: *"Terkunci! Selesaikan jalur sebelumnya terlebih dahulu: [List of incomplete prerequisite node IDs & titles]"*.
   - Once the user marks all prerequisite parent nodes as **`completed`**, child nodes automatically transition to **`unlocked`** with an unlock glow animation and visual toast notification.
3. **Optional Career Route Preview ("Google Maps Mode"):**
   - At any time, the user may optionally select a Career Treasure from the HUD dropdown (or click **"Intip Rute"** on a locked treasure) to highlight the full ancestor route from `N1` to that career with glowing dashed root lines—allowing them to see the big picture *without* bypassing the lock on incomplete study nodes.
4. **Learn, Self-Test & Take Notes:**
   - Clicking an `unlocked`, `in_progress`, or `completed` node opens the right-side **Quest Log Drawer**.
   - The user views flexible YouTube references (channel + title + "Cari di YouTube" search button), works on the hands-on challenge, checks off 3 self-test checkboxes, writes personal notes, optionally attaches a GitHub/project proof URL, and clicks **"Selesaikan Node"** to unlock the next roots below.

---

## 3. Deterministic State Machine & Unlock Logic

### 3.1 Node States
Every learning node (`N1`–`N13`) has a computed/persisted state:
1. **`locked`**: At least one node in `prerequisiteIds` is NOT `completed`. Drawer cannot be opened. Visual: stone-sealed / darkened sprite + pixel padlock icon.
2. **`unlocked`**: All nodes in `prerequisiteIds` are `completed` (or `prerequisiteIds` is empty, i.e., `N1`), and user has 0 progress on it. Visual: lit pixel node with subtle pulsing beacon.
3. **`in_progress`**: Unlocked AND user has checked at least 1 self-test criterion OR written notes OR explicitly set status to In Progress. Visual: warm amber glow along incoming root.
4. **`completed`**: User explicitly marks node as completed (enabled once unlocked; recommended when all 3 self-test criteria are checked, with a confirmation prompt if criteria are unchecked). Visual: bright emerald/cyan illuminated root + pixel checkmark badge.

### 3.2 Career Treasure States (`C1`–`C10`)
1. **`sealed` (Locked):** Not all `prerequisiteIds` (and their ancestors) are `completed`. Clicking displays a compact **Career Info & Route Preview Popover** (showing career summary, relevance warning if evolving/declining, readiness %, and a button to highlight its root path on the map).
2. **`claimed` (Unlocked/Ready):** All ancestor nodes along its route are `completed`. Treasure sprite transforms into an opened sparkling chest/gem.

### 3.3 Single Source of Truth Rule (DAG Integrity)
- Both the **rendered root edges** and the **unlock validation logic** MUST be derived from the same `prerequisiteIds` array on each node and career.
- **Unchecking / Reverting a Completed Node:** If a user reverts a `completed` node back to `in_progress`, child nodes that depend on it return to `locked` visually, **WITHOUT deleting** any saved personal notes or checked criteria stored in `localStorage`.

---

## 4. Functional Requirements

### F1. Interactive 8-Bit Canvas (Pan, Zoom, Scroll & Pixel Hand Cursor)
- **Viewport Controls:**
  - **Drag-to-Pan:** Left-click + drag moves the world smoothly in all directions (left, right, up, down).
  - **Wheel / Trackpad Navigation:**
    - Vertical scroll moves down/up the soil layers (or zooms when `Ctrl` is held / via zoom toggle).
    - Horizontal scroll (`Shift + Scroll` or trackpad horizontal swipe) pans left/right.
  - **Zoom Controls:** Smooth zoom between `0.35x` and `2.0x` centered on cursor or viewport center, plus HUD pixel buttons: `+`, `-`, `Reset ke Pohon (N1)`, and `Fit All`.
- **Animated Pixel Hand Cursor:**
  - Default on empty canvas: custom 8-bit **open pixel hand** SVG data-URI cursor (`cursor: url(...) 12 12, grab`).
  - While dragging (`isPanning === true`): switches immediately to custom 8-bit **closed/grabbing pixel hand** cursor (`grabbing`) + subtle pixelated dust particles spawned near cursor during drag motion.
  - On interactive unlocked nodes/buttons: 8-bit pointing finger cursor.
  - On locked nodes: pixel padlock / `not-allowed` cursor.
- **Background Ground Strata:**
  - Visually layered vertical world rendered behind the SVG roots:
    1. **Sky & Forest Canopy (`y: 0–220`):** Deep pixel forest atmosphere, Banyan tree foliage & thick trunk.
    2. **Topsoil (`y: 220–560`):** Rich pixel soil layer housing Jenjang 1 & Jenjang 2 Convergence Hubs.
    3. **Subsoil & Rocky Clay (`y: 560–980`):** Deeper earth with scattered pixel pebbles & fossils housing Jenjang 3.
    4. **Deep Treasure Cavern (`y: 980–1350`):** Dark cavern floor glowing with gems, chests, bronze relics, and fossils for Jenjang 4.

### F2. Relevance Color & Treasure Coding
- **`hub` (🔵 Fondasi / Titik Temu Wajib):** Glowing Cyan/Blue Rune Stone (`#38BDF8`).
- **`high` (🟢 Relevan Tinggi & Tumbuh Pesat):** Gold Chest / Emerald Crystal (`#22C55E` / `#FACC15`) with idle pixel sparkle animation.
- **`evolving` (🟡 Berevolusi — Wajib Naik Level):** Mossy Cracked Bronze Artifact (`#F59E0B`). Displays an evolution warning note and a **"Lihat Jalur Upgrade →"** button that smoothly pans camera to the target `upgradeTo` career and highlights its route.
- **`declining` (🔴 Banyak Tergantikan — Legacy):** Dim Rusty Fossil (`#EF4444` / muted gray). Displays legacy note and **"Lihat Jalur Upgrade →"** jump button.

### F3. Quest Log Drawer (Node Inspection Panel)
Slides in from the right (`width: 420px`) when clicking any unlocked node (`N1`–`N13`):
1. **Header:** Node ID badge, Title, Tier label, Status badge, and pills listing which Careers depend on this node.
2. **Flexible Video References:**
   - Displays list of `{ channel, title }` (no embedded YouTube iframe).
   - Each item has a **"Cari di YouTube"** button opening `https://www.youtube.com/results?search_query=<encoded channel + title>` in a new tab, plus a **"Salin Judul"** button.
3. **Hands-On Challenge Box:** Styled like an RPG quest scroll with the practical challenge description.
4. **Self-Test Validation Checklist (3 Criteria):** Interactive checkboxes allowing the user to verify mastery before marking complete.
5. **Status Toggle & Completion Action:**
   - Buttons: `Sedang Dipelajari` / `Tandai Selesai (Buka Jalur Bawah)`.
6. **Personal Notes & Proof:**
   - Auto-saving `<textarea>` for personal study notes/summaries.
   - Input field for Proof/Portfolio URL (e.g., GitHub repo link) with quick open link icon.
   - Displays last updated date.

### F4. Top RPG HUD & Route Controls
Fixed compact bar at top of screen:
- **Left:** Game Title (`ROOTQUEST`) + Global Mastery Progress Bar (`X / 13 Node Selesai`, `%`, and Rank badge: `Apprentice` -> `Explorer` -> `Specialist` -> `Architect`).
- **Center:**
  - Optional **"Intip Rute Karir"** Dropdown (`Semua Peta` + `C1`–`C10`). When active, displays career readiness score (e.g., `Kesiapan: 2/8 Node`) and highlights ancestor roots.
  - Relevance Filter Pills (`Semua`, `Hub Wajib`, `Relevan Tinggi`, `Berevolusi`, `Legacy`).
- **Right:**
  - **Export JSON** button (downloads `rootquest-backup-YYYY-MM-DD.json`).
  - **Import JSON** button (restores progress with schema validation).
  - **Reset Progress** button (with double confirmation modal).

### F5. Local-First Persistence
- Persist all user progress automatically to `localStorage` under key `rootquest_state_v1`.
- Separate static roadmap data (`src/data/roadmapData.ts`) from user progress state so content updates never overwrite user notes.

---

## 5. Technical Architecture & Project Structure

### Tech Stack
- **Framework:** React 18+ with TypeScript & Vite
- **Styling:** Tailwind CSS + Custom Pixel Art CSS utilities (`box-shadow` stepped pixel borders, `image-rendering: pixelated`)
- **Fonts (Google Fonts):** `'Press Start 2P'` (headings, HUD, badges) + `'JetBrains Mono'` (readable body, checklists, personal notes)
- **Graph Rendering:** Custom Interactive SVG Layer inside a GPU-accelerated transformed container (`transform: translate3d(x, y, 0) scale(z)`) for crisp zooming and animated pixel/stepped root paths.

### Required Directory Structure
```text
rootquest/
├── index.html
├── package.json
├── tailwind.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── styles/
    │   └── pixel.css            # Pixel borders, strata textures, animations, SVG hand cursors
    ├── types/
    │   └── roadmap.ts           # TypeScript interfaces for Nodes, Careers, Progress, Viewport
    ├── data/
    │   └── roadmapData.ts       # Complete curated seed data (N1-N13, C1-C10)
    ├── utils/
    │   ├── graphLogic.ts        # Standalone functions: isNodeUnlocked, getAncestorRoute, getUnlockableChildren, computeCareerReadiness
    │   └── storage.ts           # Standalone functions: loadProgress, saveProgress, exportBackupJson, parseImportJson
    └── components/
        ├── HudBar.tsx           # Top RPG HUD, Mastery Bar, Career Route Dropdown, Filters, Export/Import
        ├── TreeCanvas.tsx       # Pan/Zoom container, dust particles, soil strata, Banyan SVG, roots & nodes
        ├── PixelSprites.tsx     # Reusable inline 8-bit SVG sprites (Banyan tree, Rune, Gold Chest, Artifact, Fossil, Padlock)
        ├── QuestDrawer.tsx      # Right slide-over drawer for unlocked learning nodes
        ├── CareerPopover.tsx    # Compact preview card for clicking Career treasures & Upgrade Jump
        └── LockedToast.tsx      # Feedback notification when clicking a locked node or unlocking new nodes
```

---

## 6. TypeScript Data Contract

```ts
export type RelevanceStatus = 'hub' | 'high' | 'evolving' | 'declining';
export type NodeState = 'locked' | 'unlocked' | 'in_progress' | 'completed';

export interface VideoRef {
  channel: string;
  title: string;
}

export interface LearningNode {
  id: string;                 // "N1" .. "N13"
  title: string;
  tier: 1 | 2 | 3;
  status: RelevanceStatus;
  prerequisiteIds: string[];  // Direct parent node IDs required to unlock this node
  position: { x: number; y: number };
  videos: VideoRef[];
  challenge: string;
  selfTestCriteria: [string, string, string];
}

export interface CareerNode {
  id: string;                 // "C1" .. "C10"
  title: string;
  status: Exclude<RelevanceStatus, 'hub'>;
  sprite: 'gold_chest' | 'emerald_gem' | 'bronze_artifact' | 'rusty_fossil';
  prerequisiteIds: string[];  // Direct Tier 2/3 nodes connecting into this career
  upgradeTo?: string;         // Target Career ID for evolving/declining careers
  position: { x: number; y: number };
  summary: string;
  careerNote: string;
}

export interface NodeProgressEntry {
  status: 'none' | 'in_progress' | 'completed';
  checkedCriteria: [boolean, boolean, boolean];
  personalNotes: string;
  proofLink: string;
  updatedAt: string | null;
}

export interface UserProgressState {
  version: 1;
  nodes: Record<string, NodeProgressEntry>;
}
```

---

## 7. Complete Curated Seed Data (`src/data/roadmapData.ts`)

Implement **all 13 Learning Nodes** and **all 10 Career Treasures** below verbatim in Indonesian. Canvas coordinate space recommended: `width: 2200`, `height: 1450` (centered around `x = 1100`).

### 7.1 Learning Nodes (`N1`–`N13`)

| ID | Tier | Status | `prerequisiteIds` | Judul Node | Referensi Video (`Channel` — `Judul`) | Challenge Praktik |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **N1** | 1 | `hub` | `[]` *(Terbuka Awal)* | Logika Komputer & Pemrograman Dasar | `freeCodeCamp.org` — Harvard CS50 (2026) Full Computer Science University Course | Buat program enkripsi teks di C tanpa library eksternal, lalu buat ulang versi CLI-nya di Python. |
| **N2** | 1 | `hub` | `["N1"]` | Version Control & Kolaborasi (Git & GitHub) | `freeCodeCamp.org` — Git & GitHub Crash Course for Beginners [2026]; `freeCodeCamp.org` — Learn Git Full Course | Buat 1 repo dengan 2 branch yang mengedit baris sama, selesaikan merge conflict manual lewat terminal, lalu buat Pull Request. |
| **N3** | 2 | `hub` | `["N2"]` | Struktur Data & Algoritma (DSA) | `freeCodeCamp.org` — Data Structures and Algorithms in Python Full Course; `freeCodeCamp.org` — Learn DSA Visually Crash Course | Implementasikan Hash Map, Binary Search Tree, dan Shortest Path (BFS/Dijkstra) dari nol + selesaikan 30 soal Easy–Medium LeetCode/NeetCode. |
| **N4** | 2 | `hub` | `["N2"]` | Sistem Operasi (Linux) & Jaringan Komputer | `freeCodeCamp.org` — Introduction to Linux Full Course; `freeCodeCamp.org` — Computer Networking Fundamentals Course | Setup Ubuntu Server (VM/WSL), atur SSH & permission, jalankan layanan web lokal, lalu lacak paket HTTP/DNS memakai Wireshark. |
| **N5** | 2 | `hub` | `["N2"]` | Basis Data Relasional, Pemodelan & SQL | `freeCodeCamp.org` — Harvard CS50 Intro to Databases with SQL; `freeCodeCamp.org` — Database Design Course for Beginners | Rancang skema database sistem tiket (min. 5 tabel 3NF), isi 10.000 data dummy, lalu bandingkan kecepatan JOIN sebelum & sesudah INDEX. |
| **N6** | 3 | `high` | `["N5"]` | Rekayasa Web Fullstack & API | `freeCodeCamp.org` — Become a Fullstack Developer from Scratch Full Tutorial | Bangun aplikasi web CRUD end-to-end dengan autentikasi JWT/Session, validasi input, dan tampilan responsif lalu deploy. |
| **N7** | 3 | `high` | `["N3", "N4", "N5", "N6"]` | System Design & Arsitektur Skala Besar | `freeCodeCamp.org` — System Design Course APIs, Databases, Caching & Load Balancing; `freeCodeCamp.org` — Design Software Systems Like a Senior Engineer | Buat dokumen arsitektur (diagram alur, estimasi kapasitas, Redis caching, rate limiting, sharding) untuk URL Shortener / Ticketing Flash Sale 10rb req/detik. |
| **N8** | 3 | `high` | `["N3", "N5"]` | Machine Learning & Data Science | `freeCodeCamp.org` — Machine Learning with Python and Scikit-Learn Full Course; `freeCodeCamp.org` — Harvard CS50 Artificial Intelligence with Python | Ambil 1 dataset publik Kaggle, bangun pipeline ML bebas data leakage, bandingkan 3 model dengan cross-validation, dan sajikan metrik evaluasinya. |
| **N9** | 3 | `high` | `["N6", "N8"]` | AI Engineering Modern (LLM, RAG & Agents) | `freeCodeCamp.org` — Production RAG with LangChain & Vector Databases; `freeCodeCamp.org` — Agentic AI Complete Course for Beginners | Bangun asisten dokumen PDF berbasis Vector DB + Hybrid Search dengan sitasi halaman sumber dan evaluasi akurasi untuk menekan halusinasi. |
| **N10** | 3 | `high` | `["N4", "N6"]` | Cloud, Containerization & DevOps CI/CD | `freeCodeCamp.org` — Learn Docker Full DevOps Course; `freeCodeCamp.org` — Docker Containers and Kubernetes Fundamentals; `freeCodeCamp.org` — How to Deploy, Secure, and Automate Full-Stack Web Apps | Bungkus aplikasi web + database dalam docker-compose dan buat pipeline GitHub Actions yang otomatis menjalankan tes & deploy ke Linux dengan HTTPS. |
| **N11** | 3 | `high` | `["N4", "N5", "N6"]` | Cybersecurity, AppSec & Kriptografi | `freeCodeCamp.org` — Harvard CS50 Intro to Cybersecurity; `freeCodeCamp.org` — Hands-On Cybersecurity and Ethical Hacking; `freeCodeCamp.org` — Cybersecurity for Back End Developers | Jalankan OWASP Juice Shop di Docker lokal, temukan & eksploitasi celah SQL Injection serta XSS di lab, lalu tulis tambalan kodenya. |
| **N12** | 3 | `high` | `["N3", "N4"]` | Low-Level (C/C++), Embedded & IoT | `freeCodeCamp.org` — C Programming Tutorial for Beginners; `Embedded System` — 5 ESP32 Projects From Zero; `Education is Life (joed goh)` — Easy IoT Project w/ ESP32 | Buat prototipe pemantau lingkungan (Wokwi/ESP32) yang membaca sensor, mengirim data via MQTT/HTTP, dan memiliki mekanisme fail-safe saat Wi-Fi putus. |
| **N13** | 3 | `evolving` | `["N2"]` | UI/UX Design & Design Systems | `freeCodeCamp.org` — Learn Figma in 6 Hours Full Course 2026; `freeCodeCamp.org` — Create a Design System with Figma Full Course | Audit 1 aplikasi lokal, bangun ulang user flow dan Design System (token warna, tipografi, komponen varian auto-layout) di Figma, lalu uji ke 3 pengguna. |

*(Each node's `selfTestCriteria` should include 3 specific Indonesian milestones tailored to that node: 1. Memahami konsep inti & referensi video, 2. Menyelesaikan challenge praktik secara mandiri, 3. Mendokumentasikan hasil / mampu menjelaskan ulang konsepnya).*

### 7.2 Career Treasures (`C1`–`C10`)

| ID | Status | Sprite | `prerequisiteIds` | `upgradeTo` | Judul Karir | Catatan Relevansi |
| :--- | :---: | :---: | :--- | :---: | :--- | :--- |
| **C1** | `high` | `emerald_gem` | `["N9", "N10"]` | `null` | AI & Agentic Systems Engineer | Tumbuh pesat: menggabungkan SWE, orkestrasi LLM/RAG, evaluasi akurasi, dan deployment produksi. |
| **C2** | `high` | `gold_chest` | `["N7", "N10"]` | `null` | Software Engineer (Fullstack / Backend) | Relevan tinggi: fokus pada arsitektur sistem tangguh, skalabilitas, dan kualitas rekayasa. |
| **C3** | `high` | `gold_chest` | `["N7", "N10", "N11"]` | `null` | Cloud / DevOps / Platform Engineer | Relevan tinggi: tulang punggung infrastruktur modern, Kubernetes, IaC, dan keamanan cloud. |
| **C4** | `high` | `emerald_gem` | `["N10", "N11"]` | `null` | Cybersecurity Engineer (AppSec / Red-Blue) | Tumbuh pesat: kebutuhan audit API, pertahanan cloud, dan respon insiden meningkat tajam. |
| **C5** | `high` | `gold_chest` | `["N7", "N8", "N10"]` | `null` | Data & Machine Learning Engineer | Relevan tinggi: membangun pipa data skala besar, kualitas data, dan MLOps produksi. |
| **C6** | `high` | `gold_chest` | `["N8", "N12"]` | `null` | Embedded / IoT & Edge AI Engineer | Relevan tinggi: menyentuh kendala fisik (hardware, daya, sensor, real-time latency) sehingga sulit digantikan AI murni. |
| **C7** | `high` | `gold_chest` | `["N6", "N13"]` | `null` | Product / Design Engineer | Relevan tinggi: evolusi UI/UX yang merancang Design System sekaligus mengimplementasikannya langsung ke kode produksi. |
| **C8** | `evolving` | `bronze_artifact` | `["N6"]` | `"C2"` | Junior Frontend Slicing / QA Manual | Berevolusi: slicing UI dasar & tes klik manual mulai diambil AI. Wajib naik kelas ke Fullstack (`C2`), Design Engineer (`C7`), atau QA Automation. |
| **C9** | `evolving` | `bronze_artifact` | `["N5"]` | `"C5"` | Data Analyst (Dashboard Statis) | Berevolusi: query & grafik standar mulai terotomasi AI BI. Wajib naik ke Analytics/Data Engineering (`C5`). |
| **C10** | `declining` | `rusty_fossil` | `["N4"]` | `"C3"` | On-Prem SysAdmin Manual / Static Webmaster | Banyak tergantikan: konfigurasi server manual & web template diserap Cloud IaC & AI builder. Transformasi ke Cloud/DevOps (`C3`). |

---

## 8. Visual & Pixel-Art Design Guidelines

- **Color Palette (Retro Night Forest & Underground):**
  - Forest Sky / Canopy Background: `#0B1519` → `#122329`
  - Topsoil Layer: `#2A1D17` with pixel dirt speckles `#3A2820`
  - Subsoil Layer: `#1F1614` with rock clusters `#2D2220`
  - Deep Cavern Layer: `#110E14` with subtle crystalline ambient specks
  - Inactive Root Color: `#4A3728` (dark bark)
  - Unlocked Root Color: `#8C6239` (warm bark)
  - Completed Root Color: `#22C55E` / `#38BDF8` with animated flowing pixel dashes (`stroke-dashoffset` animation)
  - UI Panel Surface: `#141B24` with crisp `3px` stepped pixel borders (`#334155` / `#E2E8F0` highlights)
- **Root Rendering Style:** Render organic Banyan roots as stepped/branching SVG paths between parent `(x, y)` and child `(x, y)` with thick primary roots near `N1`–`N5` tapering slightly as they branch deeper.
- **Desktop Guard:** If viewport width `< 1024px`, display a clean retro banner recommending desktop mode while keeping layout intact.

---

## 9. Agent Verification Checklist (Definition of Done)

Before declaring the build complete, verify every item in the live browser:
1. [ ] **Zero Console / TypeScript Errors:** `npm run build` succeeds cleanly with zero runtime console errors.
2. [ ] **Initial State & Top-Down Entry:** On fresh load (empty `localStorage`), ONLY `N1` is `unlocked`. `N2`–`N13` and `C1`–`C10` are `locked`/`sealed`. Camera starts focused on the Banyan Tree & `N1`.
3. [ ] **Strict Lock Enforcement:** Clicking `N2` or `N3` while `N1` is incomplete does NOT open `QuestDrawer`; it triggers a shake animation + locked toast naming the missing prerequisite (`N1`).
4. [ ] **Progressive Unlock Cascade:** Opening `N1`, checking criteria, writing a note, and clicking **"Tandai Selesai"** marks `N1` as `completed` AND automatically unlocks `N2` with visual root illumination. Completing `N2` unlocks `N3`, `N4`, and `N5` simultaneously.
5. [ ] **Canvas Navigation & Pixel Hand Cursor:** Dragging pans smoothly left/right/up/down; cursor switches between open pixel hand (idle) and grabbing pixel hand (dragging) with subtle dust particles; zoom buttons (`+`, `-`, `Fit All`) and scroll-zoom work cleanly.
6. [ ] **Flexible Video Links:** Inside `QuestDrawer`, clicking **"Cari di YouTube"** opens a valid YouTube search URL in a new tab matching the channel + video title.
7. [ ] **Optional Career Route Preview & Upgrade Jump:** Selecting a career in HUD highlights its full ancestor route without unlocking locked study drawers. Clicking **"Lihat Jalur Upgrade"** on `C8`, `C9`, or `C10` pans to and highlights the recommended target career.
8. [ ] **Persistence & Backup:** Reloading the page retains completed nodes, checked self-test boxes, notes, and proof links. Export JSON downloads a valid file, and Import JSON restores state accurately after a Reset.