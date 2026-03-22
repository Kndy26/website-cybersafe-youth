# CyberSafe Youth: Waspada Risiko Online Relationships 🛡️

CyberSafe Youth adalah sebuah *Single Page Application* (SPA) berbasis React yang dirancang sebagai kampanye edukasi interaktif. Aplikasi ini bertujuan untuk membekali remaja dengan kesadaran dan taktik perlindungan diri terhadap manipulasi psikologis, *cyber grooming*, dan *catfishing* di platform komunitas daring (seperti Discord dan Roblox).

Proyek ini dikembangkan untuk memenuhi tugas akademik di program studi Informatika, Universitas Bunda Mulia.

## ✨ Fitur Utama
- **Interactive Grooming Simulator:** Replika antarmuka Discord yang mensimulasikan skenario manipulasi secara *real-time* dengan alur percakapan dinamis (termasuk simulasi pengiriman gambar/foto).
- **Educational Modules:** Panduan interaktif untuk mengenali *Red Flags* (Mitos vs Fakta) dan langkah-langkah pelaporan (Block & Report).
- **Integrated Assessment:** Evaluasi *Pre-Test* dan *Post-Test* terintegrasi untuk mengukur peningkatan pemahaman audiens secara kuantitatif.
- **Smart Session Management:** Menggunakan `localStorage` untuk mencegah duplikasi pengisian tes oleh pengguna yang sama.
- **Secure Data Collection:** Hasil evaluasi dikirim secara asinkron ke Firebase Firestore dengan pengamanan *Security Rules* ketat.

## 🛠️ Tech Stack & Libraries
- **Frontend Framework:** React.js (via Vite)
- **Styling:** Tailwind CSS (Utility-first CSS framework)
- **Database & Backend as a Service:** Firebase Firestore
- **Deployment & Hosting:** Firebase Hosting
- **Icons & Avatars:** DiceBear API (untuk avatar pengguna dan stranger)

## 📂 Struktur Komponen
Aplikasi ini dibangun menggunakan arsitektur komponen modular:
- `App.jsx` — Komponen induk penampung logika *routing* SPA, manajemen `localStorage`, dan sinkronisasi Firebase.
- `LandingPage.jsx` — Beranda utama kampanye dengan *Hero Section* dan *Overview*.
- `ChatSimulator.jsx` — Inti aplikasi (Discord-clone) yang memproses `chatScripts.js`.
- `PreTest.jsx` & `PostTest.jsx` — Form evaluasi pengetahuan pengguna.
- `PreventionGuide.jsx`, `RisikoSection.jsx`, `CaraLaporSection.jsx` — Modul materi edukasi.
- `ExitPage.jsx` — Halaman rapor hasil simulasi dan *Call to Action* akhir.
- `Modal.jsx` & `WarningModal.jsx` — Komponen pop-up *reusable* untuk atribusi dan peringatan taktik manipulasi.

---

## 🚀 Cara Setup & Instalasi Lokal

Untuk menjalankan proyek ini di komputermu sendiri, ikuti langkah-langkah berikut:

### 1. Clone Repositori
```bash
git clone https://github.com/Kndy26/website-cybersafe-youth.git
cd website-cybersafe-youth
```

### 2. Install Dependensi
Pastikan kamu sudah menginstal Node.js, lalu jalankan:
```bash
npm install
```

### 3. Konfigurasi Environment Variables (Firebase)
Proyek ini menggunakan Firebase Firestore. Untuk alasan keamanan, API Keys tidak disertakan di repositori. Kamu harus membuat file `.env` di *root* direktori proyek:

1. Buat file bernama `.env`.
2. Salin *template* di bawah ini dan masukkan kredensial dari Firebase Console kamu:
```env
VITE_FIREBASE_API_KEY="masukkan_api_key_kamu_di_sini"
VITE_FIREBASE_AUTH_DOMAIN="namaproyek.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="namaproyek"
VITE_FIREBASE_STORAGE_BUCKET="namaproyek.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
VITE_FIREBASE_APP_ID="1:1234567890:web:abcdef123456"
```

### 4. Jalankan Development Server
```bash
npm run dev
```
Buka `http://localhost:5173` di browser.

---

## 📦 Build & Deployment

Aplikasi ini di-hosting menggunakan Firebase Hosting. Jika kamu ingin melakukan *deploy* ulang setelah melakukan perubahan pada kode:

1. Kompilasi kode untuk *production*:
   ```bash
   npm run build
   ```
2. Kirim ke Firebase Hosting:
   ```bash
   firebase deploy --only hosting
   ```

---

## 👥 Tim Pengembang
Dikembangkan oleh Mahasiswa Informatika Universitas Bunda Mulia:
- [32230119] - **Kennedy Wang**

*Disclaimer: Aplikasi ini dibuat murni untuk keperluan riset akademis. Jika Anda atau seseorang yang Anda kenal mengalami situasi berbahaya secara online, segera hubungi TePSA (1500-771) atau pihak berwajib.*