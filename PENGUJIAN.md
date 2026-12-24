# Pengujian simpang Pageraji · 25 Desember 2026

Pengujian lokal memakai Chromium headless 138.0.7204.0, Linux x86-64, host virtual AMD EPYC 9V74. Perangkat Android fisik dan GPU fisik belum diuji. Semua gambar di [screenshots](screenshots/) diambil saat menjalankan aplikasi. Foto Street View tidak disimpan dalam repositori.

## Verifikasi langsung setelah publikasi

[Deploy GitHub Pages](https://github.com/mifdha99/pageraji-explorer/actions/runs/51667493189) untuk [versi 438389a](https://github.com/mifdha99/pageraji-explorer/commit/438389ae94f316ef63cf1eb387c4b9cb976fce4f) berhasil. Pengujian tambahan dilakukan di Chrome pada [halaman publik](https://mifdha99.github.io/pageraji-explorer/?v=438389a) dengan tampilan 1366 × 585, WebGL 2, kualitas Sedang. Identitas perangkat dan GPU fisik tidak diverifikasi.

- Tombol pembanding memuat panorama resmi Jl. Gedong Papak pada sudut barat yang sama dengan tautan Juni 2015. Terlihat kebun, gang, motor dan rumah. Tampilan Google terpisah dari kamera permainan.
- Mulai Jelajah menampilkan karakter pada 5,3 m. Setelah maju dan berlari, jarak pada HUD melewati 3,9 m, 6,7 m dan 21,6 m. Karakter berhenti di 100,0 m dengan pesan batas. Reset mengembalikan jarak ke 5,3 m.
- Panel mencatat 295 penghalang, nol titik pusat jalan terblokir dan nol pemulihan. Sampel FPS terbaca 26,8 setelah berjalan, 28,0 sesudah lari dan 29,2 saat mencapai batas. Resolusi adaptif internal 1147 × 491. Ini pembacaan sesaat, bukan jaminan kecepatan berkelanjutan atau performa perangkat Android.

## Kinerja lokal

Hasil berikut berasal dari build produksi dengan perbaikan kamera di dekat tanaman. Mesin uji menjalankan jalur cadangan Canvas CPU karena GPU terdeteksi sebagai emulasi. Pengukuran menggunakan requestAnimationFrame selama sekitar 2,8 detik saat diam dan 4,8 detik saat maju setelah 950 ms pemanasan. P95 adalah waktu yang tidak terlampaui oleh 95% frame.

| Tampilan dan kualitas | FPS diam | FPS jalan | Frame jalan | Durasi jalan | P95 jalan | Resolusi saat jalan |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Desktop 1366 × 825, Sedang, uji penuh | 23,42 | 12,61 | 61 | 4,839 s | 133,0 ms | 355 × 214 |
| Desktop, uji ulang 1 | 24,57 | 25,23 | 122 | 4,835 s | 56,6 ms | 355 × 214 |
| Desktop, uji ulang 2 | 34,08 | 18,30 | 88 | 4,808 s | 103,3 ms | 355 × 214 |
| Emulasi sentuh 393 × 852, Rendah | 57,95 | 34,84 | 168 | 4,822 s | 45,3 ms | 184 × 399 |

**30 FPS stabil belum terbukti.** Angka bervariasi antarproses. Pengujian pertama bertepatan dengan penyiapan berkas publikasi. Pada iterasi sebelum perbaikan kamera, rerata jalan sempat mencapai 31,46 FPS desktop dan 34,36 FPS sentuh. Pada CPU, resolusi saat diam kembali ke 1162 × 702 dan 346 × 750. Ini menjelaskan perbedaan ketajaman ketika bergerak. Waktu sampai tombol aktif sekitar 4,1 s untuk uji penuh desktop dan 2,8 s untuk sentuh menggunakan server lokal.

Uji terpisah dengan WebGL 2 paksa pada SwiftShader, Sedang, 1366 × 825, menghasilkan 1,3 FPS pada panel saat maju. Pengujian WebGL dan simulasi API terakhir dilakukan sebelum perubahan batas kamera daun, tanpa perubahan renderer setelahnya. SwiftShader menjalankan operasi GPU dalam perangkat lunak. Angka itu tidak mengukur kemampuan perangkat dengan akselerasi GPU asli.

## Hasil

Build TypeScript dan Vite berhasil. Sebelas kelompok uji kode lulus. Tujuh skenario browser dijalankan dalam rangkaian pengembangan. Jalur desktop, sentuh dan pemeriksaan sudut diulang sesudah koreksi kamera. Tidak ditemukan pengecualian JavaScript yang menghalangi sesi akhir tersebut.

| Pengujian | Hasil dan batas |
| --- | --- |
| Identitas lokasi | Tautan rujukan dibuka di Google Maps. Label Jl. Gedong Papak dan Jun 2015 terlihat saat meninjau arah barat, utara, timur dan selatan. ID panorama dan parameter arah pada sematan cocok dengan rujukan. Pusat 100 m tetap pada pin awal. |
| Model lokasi | 31 tapak OSM di ekstrak, 23 pusat tapak di dalam lingkaran. Jalur berjalan mengikuti garis tengah OSM. Penampilan halaman rumah, kendaraan dan vegetasi adalah pendekatan artistik. Fotorealisme Google 3D belum terverifikasi. |
| Awal dan langkah | Titik awal aman di gang barat, jarak 5,3 m. Karakter 1,787 m. Idle, Walk dan Run dimuat dan telapak diperiksa selama animasi. Jalan 1,58 m/s dan lari 4,50 m/s, perputaran, rem, gravitasi serta pemulihan diuji. |
| Tumbukan | 295 volume penghalang, nol sampel garis tengah terhalang pada interval 0,1 m. Ada pengujian khusus tembok tipis, tapak, dan pemendekan kamera di depan tanaman. Daun dan dahan tidak memiliki tumbukan per helai. |
| Kamera dan pembanding | Mouse, zoom, jeda, pengaturan, kembali ke awal dan putaran model dari simpang berfungsi. Memasuki dan keluar dari pembanding menjaga posisi karakter. Sematan diotomasi dengan respons tiruan untuk memeriksa URL dan siklus iframe, tanpa menyalin citra. |
| Batas | Pengujian unit mencakup 72 arah, diagonal, jalan dan lari. Rute tengah ke utara, selatan, dan barat mencapai batas. Uji browser lari ke barat berhenti di 100,0 m dengan pesan “Batas area eksplorasi”. |
| Sentuh | Joystick dan geser kamera serentak mengubah sudut kamera dari 279,8° ke 323,1° ketika kecepatan 1,58 m/s. Lari, reset dan pemeriksaan tumpang tindih kontrol utama di 852 × 393 lulus. |
| Kegagalan | Pemutusan unduhan GLB memunculkan Coba lagi dan berhasil pulih sesudah akses kembali. Tekstur genteng yang gagal memberi peringatan. Penolakan HTTP 403 tiruan dari layanan tile menampilkan pesan dan mengaktifkan rekonstruksi. Konfigurasi kosong, layanan belum siap serta kuota diperiksa dengan uji kode. Tidak menggunakan key aktif. |

## Mengulang uji

Gunakan Node.js dan npm sesuai [README](README.md). Pasang Chromium uji dan bangun aplikasi.

```sh
npm ci
npx playwright install chromium
npm test
npm run build
python3 -m http.server 8384 --bind 127.0.0.1 --directory docs
```

Dari terminal kedua pada direktori proyek, jalankan perintah berikut.

```sh
node tests/browser.mjs study
node tests/browser.mjs desktop
node tests/browser.mjs touch
node tests/browser.mjs network
node tests/browser.mjs texture
```

Untuk menyimpan bukti, setel variabel lingkungan SHOTS ke direktori tujuan. CHROME_PATH dapat diisi dengan path Chromium uji. PERF_ONLY=1 mempersingkat pengujian desktop hingga selesai pengukuran jalan. Uji layanan memakai respons HTTP buatan dari Playwright. Jangan gunakan kredensial produksi dalam tes.

```sh
VITE_FORCE_GL=1 npx vite build --outDir .uji/gpu
VITE_MAP_SOURCE=google VITE_MAP_TILES_KEY=test-placeholder VITE_SURFACE_VERIFIED=true VITE_SURVEY_WGS84_M=1 npx vite build --outDir .uji/invalid
python3 -m http.server 8385 --bind 127.0.0.1 --directory .uji
```

Dari terminal lain di shell POSIX jalankan

```sh
APP_URL=http://127.0.0.1:8385/gpu/ node tests/browser.mjs webgl
APP_URL=http://127.0.0.1:8385/invalid/ node tests/browser.mjs invalid
```

Data ketinggian dan penanda verifikasi di blok uji adalah nilai simulasi yang tidak boleh diterbitkan.

