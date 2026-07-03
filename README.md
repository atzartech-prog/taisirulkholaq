# 📖 Aplikasi Belajar Kitab Taisirul Kholaq (Interaktif)

Aplikasi berbasis **HTML5, CSS3, dan Vanilla JavaScript** ini dirancang secara khusus untuk membantu murid, santri, dan masyarakat umum dalam mempelajari nilai-nilai luhur moral Islam dari **Kitab Taisirul Kholaq** (*Penyederhanaan Akhlak Mulia*) karya **Syaikh Hafizh Hasan Al-Mas'udi**.

Aplikasi ini menyederhanakan proses belajar dengan antarmuka modern yang responsif, visualisasi progres belajar, kuis interaktif, serta buku catatan refleksi diri harian.

---

## 🎨 Fitur Utama

Aplikasi ini dilengkapi dengan berbagai fitur interaktif untuk memudahkan pembelajaran akhlak:

1. **Struktur Pelajaran Terpadu (10 Bab Esensial)**:
   * **Teks Arab**: Teks asli berharakat dengan font [Amiri](https://fonts.google.com/specimen/Amiri) yang jelas dan nyaman dibaca.
   * **Transliterasi**: Ejaan latin bahasa Indonesia untuk memudahkan pemula yang sedang belajar membaca huruf Arab.
   * **Terjemahan**: Terjemahan bahasa Indonesia yang kontekstual dan mudah dipahami.

2. **Penjelasan Syarah & Praktik Nyata**:
   * Poin-poin penjelasan penting untuk mendalami makna teoretis setiap bab.
   * **Amalan Harian**: Panduan konkret berupa daftar tindakan praktis untuk menerapkan akhlak tersebut dalam kehidupan nyata.

3. **Kuis Kilat & Kuis Utama**:
   * **Kuis Kilat**: 2 soal pilihan ganda di setiap akhir bab dilengkapi pembahasan instan untuk mengetes pemahaman membaca.
   * **Kuis Utama (Global Quiz)**: Kuis komprehensif berisi 10 soal acak dari seluruh bab untuk menguji daya serap secara menyeluruh.
   * **Sistem Skor & Poin**: Kumpulkan poin dari jawaban benar untuk meningkatkan progres profil belajar Anda.

4. **Buku Refleksi Akhlak (Jurnal Digital)**:
   * Kolom menulis untuk mencatat pencapaian, evaluasi diri, dan tantangan yang dihadapi dalam menerapkan akhlak harian.
   * Data disimpan di memori peramban Anda (`localStorage`) sehingga catatan Anda tetap aman saat halaman dimuat ulang.

5. **Kamus Istilah Akhlak (Glossary)**:
   * Indeks kosakata istilah akhlak penting (seperti *Tawadhu*, *Hasad*, *Ghibah*, dll.) lengkap dengan kolom pencarian instan.

6. **Desain Premium & Mode Gelap (Dark Mode)**:
   * Tampilan estetis bertema hijau/emerald islami yang modern dan bersih.
   * Transisi yang halus, efek glassmorphism, dan dukungan Mode Gelap yang ramah mata.

---

## 📂 Struktur Berkas Proyek

Aplikasi dikemas dalam berkas-berkas minimalis yang terorganisasi dengan baik:

* 📄 `index.html` - Struktur utama antarmuka pengguna, tata letak grid responsif, ikon inline SVG, dan form refleksi.
* 📄 `style.css` - Desain visual, variabel warna HSL untuk mode terang/gelap, tata letak tata rias (layout), dan animasi transisi.
* 📄 `data.js` - Database teks lengkap kitab (bahasa Arab, transliterasi, terjemahan, syarah, soal kuis, serta glosarium).
* 📄 `app.js` - Logika utama aplikasi (rute navigasi, pencarian teks, modul kuis, manipulasi DOM, dan manajemen penyimpanan data `localStorage`).
* 📄 `README.md` - Panduan dokumentasi lengkap ini.

---

## 🚀 Cara Menjalankan Aplikasi

Ada beberapa cara mudah untuk menjalankan aplikasi ini di komputer atau HP Anda (Termux):

### Cara 1: Menggunakan Bash Script (Rekomendasi di Termux)
Di terminal Termux Anda, jalankan perintah berikut:
```bash
./start_taisirul_kholaq.sh
```
Script akan otomatis mencari server lokal yang tersedia di perangkat Anda (Python, Node.js `npx`, PHP, atau Busybox) lalu menjalankannya pada port **`8082`**. 

Setelah berjalan, buka peramban internet (browser) Anda dan akses alamat:
👉 **`http://localhost:8082`**

### Cara 2: Membuka File HTML Langsung
Jika perangkat Anda tidak memiliki interpreter server lokal, Anda dapat langsung mengeklik berkas [index.html](file:///data/data/com.termux/files/home/taisirul-kholaq-app/index.html) atau membuka peramban dan menuliskan alamat lokal berkas tersebut:
👉 **`file:///data/data/com.termux/files/home/taisirul-kholaq-app/index.html`**

---

## 🛠️ Pengembangan Lebih Lanjut (Peta Jalan)

Aplikasi ini dapat dikembangkan lebih lanjut dengan menambahkan fitur-fitur seperti:
- [ ] Integrasi audio murottal atau pembacaan teks Arab secara otomatis (Text-to-Speech).
- [ ] Sinkronisasi cloud server menggunakan database eksternal (seperti Firebase/Supabase) agar catatan refleksi dapat dibuka lintas perangkat.
- [ ] Penambahan bab-bab lain secara lengkap sesuai isi utuh Kitab Taisirul Kholaq asli.
- [ ] Fitur unduh laporan refleksi mingguan dalam format PDF.

---

## 📄 Lisensi

Aplikasi ini didistribusikan secara bebas untuk tujuan pembelajaran (Edukasi). Anda diperbolehkan memodifikasi, mendistribusikan, dan membagikan aplikasi ini secara gratis. Semoga bermanfaat dan membawa berkah akhlak bagi kita semua.
