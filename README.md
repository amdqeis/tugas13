# Tugas 13 SaaS Nomor 4

**Kelompok Josjis · Komputasi Awan dan Terdistribusi**

Daftar Tugas adalah aplikasi web sederhana untuk menambah tugas dan menandainya selesai. Frontend menggunakan HTML, CSS, dan JavaScript dengan Vite. Backend memakai Node.js dan Express, dengan satu file JSON untuk menyimpan data demo.

## Menjalankan aplikasi

Gunakan Node.js 22.12 atau versi lebih baru dan npm. Dari folder utama, buka dua terminal.

**Terminal 1 (backend)**

```sh
cd backend
cp .env.example .env
npm ci
npm run dev
```

**Terminal 2 (frontend)**

```sh
cd frontend
cp .env.example .env
npm ci
npm run dev
```

Untuk Windows PowerShell, ganti `cp .env.example .env` dengan `Copy-Item .env.example .env`. Buka `http://localhost:5173`, tambahkan tugas, centang tugas tersebut, lalu muat ulang halaman untuk melihat status yang tersimpan.

## Penerapan Twelve-Factor App

| Prinsip | Frontend | Backend |
| --- | --- | --- |
| Codebase | Kode di `frontend/`, dilacak Git bersama backend dalam satu repositori. | Kode di `backend/`, memakai repositori yang sama ketika dijalankan untuk pengembangan atau menyajikan hasil build. |
| Dependencies | Vite dideklarasikan di `frontend/package.json` dan versinya dikunci oleh `frontend/package-lock.json`. | Express dideklarasikan di `backend/package.json` dan versinya dikunci oleh `backend/package-lock.json`. |
| Development Configuration | `frontend/.env` mengatur `FRONTEND_PORT` dan `API_TARGET`, yaitu alamat backend untuk proxy pengembangan Vite. | `backend/.env` mengatur `PORT` dan `TASKS_FILE`. Program membaca keduanya dari environment. |

`npm ci` memasang dependensi tiap bagian ke `node_modules` lokal. Git menyimpan contoh konfigurasi `.env.example`, sedangkan `.env` dan data demo diabaikan. Saat mengubah `PORT` backend, sesuaikan `API_TARGET` frontend dan jalankan ulang kedua server.

## Menjalankan hasil build

Setelah dependensi terpasang, jalankan `npm run build` dari `frontend/`. Jalankan `npm start` dari `backend/` dengan `.env` yang sama, atau isi variabel environment langsung. Buka alamat backend. Express menyajikan frontend hasil build dan API dari alamat yang sama.

Referensi Twelve-Factor App: [Codebase](https://12factor.net/codebase), [Dependencies](https://12factor.net/dependencies), [Config](https://12factor.net/config).
