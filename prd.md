# PRD: VS Code Extension "Figma History Linker"

| **Dokumen** | Product Requirements Document |
| --- | --- |
| **Nama Produk** | Figma History Linker |
| **Versi** | 1.0.0 |
| **Status** | Siap untuk implementasi MVP |
| **Penulis** | OpenAI Codex |
| **Tanggal** | 21 April 2026 |

---

## 1. Ringkasan Eksekutif

**Figma History Linker** adalah ekstensi Visual Studio Code untuk membantu frontend developer membuka versi historis file Figma yang paling relevan dengan commit terakhir dari baris kode yang sedang dipilih.

Saat developer menginspeksi UI yang terasa tidak lagi sesuai dengan desain terbaru, mereka sering perlu menjawab pertanyaan: "Saat baris kode ini terakhir diubah, desain Figma-nya seperti apa?" Produk ini mengotomatisasi alur tersebut dengan menggabungkan data Git blame, mapping file kode ke file Figma, dan Figma Version History.

Output utama MVP adalah satu aksi konteks di editor: **Show Figma History**. Dalam sekali klik, ekstensi mengambil timestamp commit pada baris aktif, mencari versi Figma terdekat, lalu membuka tautan historis di browser.

---

## 2. Latar Belakang & Masalah

Perubahan desain Figma dan perubahan kode tidak selalu bergerak sinkron. Akibatnya:

- Developer sulit mengetahui apakah implementasi saat ini mengikuti desain yang berlaku ketika kode dibuat.
- Pemeriksaan visual membutuhkan perpindahan konteks antara VS Code, Git history, dan Figma.
- Pemilihan versi Figma secara manual rawan salah, terutama saat ada banyak revisi dalam rentang beberapa hari.

Alur manual saat ini:

1. Developer membuka `git blame` atau `git log` untuk mengetahui commit terakhir pada baris tertentu.
2. Developer menyalin atau mengingat tanggal commit.
3. Developer membuka file Figma yang relevan.
4. Developer masuk ke Version History.
5. Developer mencari versi yang paling mendekati secara manual.
6. Developer membandingkan versi historis dengan desain terbaru.

Masalah inti: belum ada integrasi yang menghubungkan konteks kode granular di editor dengan riwayat versi desain Figma.

---

## 3. Tujuan Produk

### 3.1. Tujuan Bisnis

- Mengurangi waktu investigasi mismatch UI antara kode dan desain.
- Meningkatkan kualitas implementasi visual di tim frontend.
- Menjadi fondasi untuk tooling internal yang menghubungkan design workflow dan engineering workflow.

### 3.2. Tujuan Pengguna

- Membuka versi Figma yang paling relevan dalam kurang dari 10 detik.
- Menghindari pencarian manual di Figma Version History.
- Mendapatkan jawaban cepat atas perubahan desain vs perubahan kode.

### 3.3. Non-Goals MVP

- Menampilkan preview Figma langsung di dalam panel VS Code.
- Melakukan diff visual otomatis antara dua versi desain.
- Menentukan mapping file kode ke node/frame Figma secara otomatis.
- Mendukung FigJam, branch-aware matching, atau multi-repo orchestration.

---

## 4. Target Pengguna

| **Persona** | **Deskripsi** | **Kebutuhan Utama** |
| --- | --- | --- |
| Frontend Developer | Implementasi UI harian dari desain Figma ke kode. | Buka histori desain tanpa meninggalkan editor terlalu lama. |
| UI Engineer | Menjaga akurasi visual dan konsistensi implementasi. | Audit cepat perubahan desain yang memengaruhi komponen. |
| Tech Lead | Mengawasi kualitas hasil slicing dan review UI. | Melacak konteks perubahan desain ketika review bug atau regression. |

---

## 5. Pernyataan Nilai

Jika developer mengetahui kapan sebuah baris kode terakhir diubah, maka developer seharusnya bisa langsung melihat versi desain yang paling dekat dengan waktu tersebut tanpa mencari manual.

Produk ini bernilai karena:

- Mengubah proses investigasi dari multi-step manual menjadi single action di editor.
- Menurunkan biaya context switching.
- Memperjelas sumber ketidaksesuaian: bug implementasi atau desain memang sudah berubah.

---

## 6. Fitur Fungsional

### 6.1. Fitur Inti MVP

| ID | Fitur | Deskripsi | Prioritas |
| --- | --- | --- | --- |
| F-01 | Menu konteks `Show Figma History` | Tersedia pada editor teks ketika file aktif berada di dalam repository Git dan ekstensi aktif. | Must |
| F-02 | Ambil informasi Git blame | Ekstensi mengambil commit hash, author timestamp, dan ringkasan commit untuk baris aktif. | Must |
| F-03 | Mapping file kode ke file Figma | Ekstensi membaca mapping berbasis `glob` dari path file relatif ke `figmaFileKey`. | Must |
| F-04 | Ambil daftar versi Figma | Ekstensi memanggil API versi file Figma menggunakan Personal Access Token milik pengguna. | Must |
| F-05 | Pencocokan waktu terdekat | Ekstensi memilih versi Figma dengan `created_at` paling dekat terhadap timestamp commit, selama masih dalam toleransi hari yang dikonfigurasi. | Must |
| F-06 | Buka URL historis | Ekstensi membentuk URL histori dan membukanya melalui browser default. | Must |
| F-07 | Error handling yang jelas | Ekstensi menampilkan notifikasi spesifik untuk token tidak ada, mapping tidak ada, file bukan repo Git, versi tidak ditemukan, dan API gagal. | Must |
| F-08 | Output log | Ekstensi memiliki output channel untuk debug proses blame, mapping, API call, dan hasil matching. | Should |

### 6.2. Fitur Pendukung MVP

| ID | Fitur | Deskripsi | Prioritas |
| --- | --- | --- | --- |
| F-09 | Simpan token secara aman | Token disimpan dan dibaca melalui `SecretStorage`, bukan `settings.json`. | Must |
| F-10 | Command untuk set token | Tersedia command seperti `Figma History Linker: Set Access Token`. | Must |
| F-11 | Command buka file terbaru | Pengguna dapat membuka file Figma versi terbaru jika ingin pembanding cepat. | Should |
| F-12 | Konfigurasi toleransi waktu | Pengguna dapat mengubah `maxDaysDifference` dari setting ekstensi. | Must |

### 6.3. Aturan Pencocokan Waktu

- Sumber waktu Git menggunakan `author date` dari commit hasil blame pada baris aktif.
- Sumber waktu Figma menggunakan `created_at` dari daftar version history.
- Algoritma memilih selisih absolut terkecil.
- Jika dua versi memiliki selisih identik, pilih versi yang lebih lama dari timestamp commit.
- Jika tidak ada versi dalam rentang toleransi, ekstensi menampilkan fallback dan tidak membuka browser.

---

## 7. Kriteria Penerimaan

### 7.1. Acceptance Criteria MVP

1. Saat pengguna memilih sebuah baris dalam file yang berada di repo Git dan mapping tersedia, aksi `Show Figma History` membuka URL versi Figma yang paling dekat dengan waktu commit baris tersebut.
2. Saat token belum tersimpan, ekstensi menampilkan pesan yang mengarahkan pengguna untuk menjalankan command penyimpanan token.
3. Saat file aktif tidak cocok dengan mapping mana pun, ekstensi menampilkan pesan yang menyebut setting yang perlu diisi.
4. Saat blame gagal didapatkan, ekstensi menampilkan error yang bisa dipahami dan menulis detail teknis ke output channel.
5. Saat API Figma gagal atau timeout, ekstensi tidak crash dan menampilkan notifikasi gagal yang dapat ditindaklanjuti.
6. Saat tidak ada versi Figma yang masih dalam toleransi waktu, ekstensi menampilkan pesan yang menyebut tanggal commit dan toleransi yang dipakai.

### 7.2. Definition of Done untuk v1.0.0

- Semua fitur `Must` selesai.
- README memuat setup, command, setting, troubleshooting, dan contoh mapping.
- Extension dapat dijalankan di VS Code stable pada macOS, Windows, dan Linux.
- Ada automated test minimal untuk mapping resolver dan time matching logic.
- Ada manual test checklist untuk alur sukses dan alur gagal utama.

---

## 8. Fitur Non-Fungsional

| ID | Kebutuhan | Target |
| --- | --- | --- |
| NF-01 | Performa | Waktu dari invoke command hingga `openExternal` dipanggil kurang dari 2 detik pada kondisi jaringan normal dan respons API cached ringan. |
| NF-02 | Keamanan | Token tidak pernah disimpan di workspace file atau tercetak ke log. Token hanya berada di `SecretStorage`. |
| NF-03 | Keandalan | Kegagalan pada Git, mapping, atau API harus ditangani tanpa menyebabkan extension host error. |
| NF-04 | Kompatibilitas | Mendukung VS Code `1.85+` pada Windows, macOS, dan Linux. |
| NF-05 | Kemudahan setup | Setup awal selesai dalam 3 langkah: instal extension, set token, isi mapping. |
| NF-06 | Observability | Log ringkas tersedia di Output Channel dan bisa diaktifkan untuk troubleshooting. |
| NF-07 | Maintainability | Modul Git, config, matching, dan Figma API dipisah agar mudah diuji dan diganti. |

---

## 9. Alur Pengguna

```mermaid
graph TD
    A[User klik kanan atau jalankan command] --> B{File aktif ada di repo Git?}
    B -->|Tidak| C[Tampilkan pesan file bukan bagian repo Git]
    B -->|Ya| D{File cocok dengan mapping?}
    D -->|Tidak| E[Tampilkan pesan mapping belum ada]
    D -->|Ya| F{Token tersedia di SecretStorage?}
    F -->|Tidak| G[Tampilkan pesan untuk set token]
    F -->|Ya| H[Ambil blame untuk baris aktif]
    H --> I[Ambil timestamp commit]
    I --> J[Request daftar versi Figma]
    J --> K{Ada versi dalam toleransi?}
    K -->|Tidak| L[Tampilkan notifikasi tidak ada versi cocok]
    K -->|Ya| M[Pilih versi dengan selisih terkecil]
    M --> N[Bentuk URL histori]
    N --> O[Buka URL di browser]
```

---

## 10. UI/UX

### 10.1. Entry Point

- Context menu: `Show Figma History`
- Command palette: `Figma History Linker: Show Figma History`
- Command palette: `Figma History Linker: Set Access Token`
- Command palette: `Figma History Linker: Open Latest Figma File`

### 10.2. Notifikasi

- Sukses: `Opening Figma version from 2026-04-18 for commit a1b2c3d`
- Mapping tidak ditemukan: `This file is not mapped to a Figma file. Update figmaHistoryLinker.fileMappings.`
- Token tidak ditemukan: `Figma access token is not set. Run "Figma History Linker: Set Access Token".`
- Versi tidak ditemukan: `No Figma version was found within 7 days of commit 2026-04-18 10:24.`
- API gagal: `Failed to load Figma version history. Check token, network, or API response.`

### 10.3. Pengaturan Ekstensi

| Setting | Tipe | Default | Deskripsi |
| --- | --- | --- | --- |
| `figmaHistoryLinker.fileMappings` | array | `[]` | Daftar objek mapping `{ filePattern, figmaFileKey }`. |
| `figmaHistoryLinker.maxDaysDifference` | number | `7` | Batas maksimum selisih hari untuk versi yang masih dianggap valid. |
| `figmaHistoryLinker.preferPastVersionOnTie` | boolean | `true` | Jika selisih sama, pilih versi sebelum waktu commit. |
| `figmaHistoryLinker.openInBrowser` | boolean | `true` | Jika `true`, URL dibuka via browser default. |
| `figmaHistoryLinker.enableDebugLogs` | boolean | `false` | Jika `true`, log detail ditulis ke Output Channel. |

Catatan: access token tidak didefinisikan sebagai setting string. Token hanya disimpan melalui command dan `SecretStorage`.

---

## 11. Persyaratan Teknis

| **Komponen** | **Spesifikasi** |
| --- | --- |
| Bahasa | TypeScript |
| Platform | VS Code Extension API |
| Git integration | VS Code built-in Git extension API bila tersedia, dengan fallback ke CLI Git untuk blame satu baris bila diperlukan |
| HTTP client | `fetch` bawaan Node runtime extension atau library ringan setara |
| Authentication | Figma Personal Access Token via `SecretStorage` |
| Logging | `vscode.OutputChannel` |
| Testing | Unit test untuk mapping resolver dan version matcher |

### 11.1. Struktur Kode yang Disarankan

```text
figma-history-linker/
├── src/
│   ├── extension.ts
│   ├── commands/
│   │   ├── setAccessToken.ts
│   │   ├── showHistory.ts
│   │   └── openLatest.ts
│   ├── core/
│   │   ├── gitBlame.ts
│   │   ├── mappingResolver.ts
│   │   ├── versionMatcher.ts
│   │   └── urlBuilder.ts
│   ├── infra/
│   │   ├── figmaApi.ts
│   │   ├── secrets.ts
│   │   └── logger.ts
│   ├── types/
│   │   └── index.ts
│   └── config.ts
├── package.json
├── tsconfig.json
├── README.md
└── CHANGELOG.md
```

### 11.2. Model Data Minimal

```ts
type FileMapping = {
  filePattern: string;
  figmaFileKey: string;
};

type GitBlameInfo = {
  commitHash: string;
  authorTimestamp: string;
  authorName?: string;
};

type FigmaVersion = {
  id: string;
  label?: string;
  created_at: string;
};
```

---

## 12. Metrik Keberhasilan

| **Metrik** | **Target Awal** | **Cara Ukur** |
| --- | --- | --- |
| Waktu dari command ke browser | < 10 detik median | Logging lokal atau telemetry opsional |
| Tingkat keberhasilan pencarian versi | > 80% pada file yang sudah dimapping | Rasio `matched / attempted` |
| Tingkat keberhasilan setup pertama | > 90% tanpa bantuan manual | Uji coba internal tim |
| Waktu investigasi mismatch UI | Turun dari 5-10 menit menjadi < 1 menit | Survei internal sebelum/sesudah |
| Kepuasan pengguna internal | Minimal 4/5 | Feedback sprint atau survey tim |

---

## 13. Asumsi, Batasan, dan Out of Scope

### 13.1. Asumsi

- Pengguna sudah menggunakan Git dan membuka proyek melalui workspace VS Code.
- Pengguna memiliki akses ke file Figma yang ditautkan.
- Tim bersedia memelihara mapping file kode ke file Figma.

### 13.2. Batasan

- Pencocokan dilakukan di level file, bukan node/frame spesifik di Figma.
- Ketepatan hasil bergantung pada kualitas version history Figma yang tersedia.
- Plugin belum mempertimbangkan branch Git, rebase history, atau cherry-pick semantics.
- Plugin belum mengatasi kasus satu file kode terkait ke banyak file Figma secara dinamis berdasarkan komponen atau route runtime.

### 13.3. Out of Scope

- Sinkronisasi dua arah antara perubahan kode dan desain.
- Analisis visual otomatis atau screenshot comparison.
- OAuth multi-user enterprise flow pada MVP.

---

## 14. Risiko & Mitigasi

| **Risiko** | **Dampak** | **Mitigasi** |
| --- | --- | --- |
| Token bocor | Tinggi | Simpan hanya di `SecretStorage`, jangan pernah tampilkan token di log atau error message |
| Mapping tidak terawat | Tinggi | Sediakan pesan error yang jelas dan dokumentasi contoh mapping yang baik |
| Figma API berubah atau respons tidak konsisten | Sedang | Bungkus akses API di adapter terpisah dan siapkan fallback error handling |
| Blame lambat di file besar | Sedang | Ambil blame hanya untuk satu baris aktif dan cache seperlunya |
| Version history tidak memiliki entry yang relevan | Sedang | Tampilkan alasan kegagalan dan izinkan buka file terbaru sebagai fallback |
| Akses Git API VS Code terbatas | Sedang | Siapkan fallback ke `git blame -L <line>,<line>` bila integrasi bawaan tidak tersedia |

---

## 15. Rencana Rilis

### 15.1. v1.0.0 (MVP)

- Command `Show Figma History`
- Command `Set Access Token`
- Mapping berbasis `glob`
- Version matching berbasis timestamp
- Buka URL di browser
- Output log dan dokumentasi dasar

### 15.2. v1.1.x

- Buka versi terbaru sebagai fallback satu klik
- Quick pick ketika satu file cocok ke beberapa mapping
- Cache version history per file Figma untuk menekan latency

### 15.3. v1.2.x+

- Auto-suggestion mapping berdasarkan nama file
- Dukungan OAuth Figma
- Side-by-side experience atau webview untuk membandingkan histori dan versi terbaru

---

## 16. Lampiran

### 16.1. Contoh `settings.json`

```json
{
  "figmaHistoryLinker.fileMappings": [
    { "filePattern": "src/components/**/*.vue", "figmaFileKey": "abc123xyz" },
    { "filePattern": "src/pages/**/*.jsx", "figmaFileKey": "def456uvw" }
  ],
  "figmaHistoryLinker.maxDaysDifference": 14,
  "figmaHistoryLinker.preferPastVersionOnTie": true,
  "figmaHistoryLinker.openInBrowser": true,
  "figmaHistoryLinker.enableDebugLogs": false
}
```

### 16.2. Contoh Command Setup

1. Install extension.
2. Jalankan `Figma History Linker: Set Access Token`.
3. Isi `figmaHistoryLinker.fileMappings` di `settings.json`.
4. Buka file kode, pilih baris, lalu jalankan `Show Figma History`.
