<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AuraSnap - AI Portrait Studio Web

AuraSnap adalah web aplikasi photobooth digital berbasis AI untuk mengambil, mengedit, dan menyimpan foto portrait dengan tampilan modern seperti studio.

View app in AI Studio: https://ai.studio/apps/c945092b-3de4-40a5-bb7b-484075fa57e6

## Fitur Utama

- Login menggunakan Google dan GitHub (Firebase Authentication).
- Halaman landing modern dengan preview fitur AI (Beauty Engine, Studio Effects, Background Magic).
- Dashboard user untuk melihat ringkasan aktivitas dan foto terbaru.
- Kamera langsung di browser untuk mengambil foto.
- Editor foto dengan:
  - Skin smoothing (beauty level)
  - Artistic filters (soft-glow, cinematic, vintage, dll)
  - Pilihan environment/background
- Simpan hasil edit ke gallery (Firebase Firestore).
- Gallery pribadi: lihat detail foto, download JPG, dan hapus foto.
- Halaman profile user dan fitur sign out.

## Isi Web (Halaman yang Tersedia)

- `/` - Landing page (intro aplikasi dan CTA ke studio/gallery).
- `/login` - Halaman autentikasi (Google/GitHub).
- `/dashboard` - Ringkasan akun dan snapshot terbaru (protected route).
- `/camera` - Halaman pengambilan foto (protected route).
- `/editor` - Halaman edit foto dan simpan hasil (protected route).
- `/gallery` - Arsip/gallery foto pengguna (protected route).
- `/profile` - Data profil pengguna (protected route).

## Teknologi yang Digunakan

- React + TypeScript
- React Router
- Firebase (Auth + Firestore)
- Tailwind CSS
- Motion / Framer-style animation

## Menjalankan Project Secara Lokal

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Atur environment variable pada file `.env.local` (contoh: kredensial Firebase, API key jika dibutuhkan).
3. Jalankan aplikasi:
   `npm run dev`

Lisensi
Proyek ini dilisensikan di bawah 

[Reyhan Resha Sasmita].