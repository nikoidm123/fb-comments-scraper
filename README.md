# Facebook Comments Scraper Extension 🚀

Ekstensi Google Chrome ini dirancang khusus untuk mempermudah Anda dalam melakukan *scraping* (pengambilan data) komentar pada postingan Facebook secara otomatis. Ekstensi ini sangat berguna untuk mengumpulkan dataset teks, analisis sentimen, atau riset linguistik.

## ✨ Fitur Utama
- **Auto-Scroll Otomatis:** Otomatis menggulir ke bawah dan mengeklik tombol "Lihat komentar lainnya".
- **Ekspor Format JSON:** Hasil komentar yang diambil akan otomatis diunduh dalam format `.json` yang rapi dan mudah diolah.
- **Custom Delay:** Pengaturan jeda waktu (delay) yang bisa disesuaikan agar tidak diblokir oleh Facebook.
- **Pause & Resume:** Proses scraping bisa dijeda sementara dan dilanjutkan kembali kapan saja.

---

## 🛠️ Cara Pemasangan (Instalasi)

Karena ekstensi ini belum dipublikasikan di Chrome Web Store resmi, Anda harus memasangnya menggunakan mode pengembang (*Developer Mode*). Ikuti langkah-langkah mudah berikut:

1. **Unduh Ekstensi:** 
   Unduh file atau *clone repository* ini, lalu letakkan dalam satu folder (misalnya folder bernama `fb-scraper-extension`). Pastikan folder tersebut berisi file `manifest.json`, `content.js`, dll.
2. **Buka Halaman Ekstensi Chrome:**
   Buka Google Chrome, ketikkan alamat berikut di bilah URL (address bar), lalu tekan Enter:
   `chrome://extensions/`
3. **Aktifkan Developer Mode:**
   Di pojok kanan atas halaman tersebut, cari dan **aktifkan *toggle*** bertuliskan **"Developer mode"** (Mode Pengembang).
4. **Muat Ekstensi:**
   Setelah aktif, akan muncul tombol baru di sebelah kiri atas. Klik tombol **"Load unpacked"** (Muat yang belum dikemas).
5. **Pilih Folder:**
   Jendela *file explorer* akan terbuka. Cari dan pilih folder `fb-scraper-extension` milik Anda, lalu klik **Select Folder**.
6. **Selesai! 🎉**
   Ekstensi sekarang sudah terpasang. Anda bisa menyematkannya (Pin) di bar ekstensi (ikon *puzzle*) agar mudah diakses.

---

## 💡 Cara Penggunaan

1. Buka browser Chrome dan *login* ke akun Facebook Anda.
2. Buka salah satu postingan Facebook yang komentarnya ingin Anda kumpulkan.
3. Klik ikon ekstensi **Facebook Scraper** di pojok kanan atas Chrome.
4. Masukkan **Target Jumlah Komentar** yang ingin Anda ambil (misalnya: 1000).
5. Atur **Jeda Waktu (Detik)**. Disarankan menggunakan jeda 1-3 detik agar lebih aman.
6. Klik tombol **"Mulai Scraping"**.
7. Biarkan ekstensi bekerja secara otomatis (menggulir dan membuka komentar).
8. Setelah mencapai target (atau jika tidak ada lagi komentar yang bisa dimuat), ekstensi akan otomatis mengunduh file hasil scraping (misalnya `fb_comments.json`).

---

**⚠️ Peringatan Penggunaan:**
- *Gunakan alat ini secara bijak dan bertanggung jawab.*
- *Terlalu agresif melakukan scraping tanpa delay yang cukup berisiko menyebabkan akun Facebook Anda dibatasi sementara (Rate Limited) oleh sistem keamanan Facebook.*
