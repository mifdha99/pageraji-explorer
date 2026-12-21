# Verifikasi Pageraji Explorer

Pengujian lokal pada 21 Desember 2026, terhadap build produksi Vite dengan Chromium headless 138.0.7204.0 di Linux x86-64 pada host virtual AMD EPYC 9V74. Tidak ada ponsel Android fisik atau GPU fisik terverifikasi dalam pengujian ini. Angka di bawah hanya berlaku untuk mesin dan jalur rendering yang dicatat.

## Hasil pengukuran

| Jendela Chromium | Kualitas | Jalur | Diam | Berjalan | Waktu frame p95 saat jalan | Resolusi internal selama jalan |
| --- | --- | --- | ---: | ---: | ---: | --- |
| 1366 × 825 | Sedang | Canvas CPU | 43,93 FPS | 24,86 FPS | 48,5 ms | 403 × 243 |
| 393 × 852, emulasi sentuh | Rendah | Canvas CPU | 58,28 FPS | 28,09 FPS | 42,6 ms | 206 × 447 |

Pengukuran menghitung callback requestAnimationFrame dengan satu render per frame selama sekitar 2,8 detik saat diam dan 4,8 detik saat berjalan setelah pemanasan 950 ms. Di desktop ada 120 frame selama 4,828 detik berjalan. Di jendela sentuh ada 135 frame selama 4,806 detik. Resolusi internal saat diam masing-masing 1162 × 702 dan 346 × 750. Tangkapan layar saat diam lebih tajam daripada saat bergerak di jalur CPU. Tombol aktif setelah sekitar 3,3 dan 3,4 detik lewat server lokal. Kecepatan unduh publik bisa berbeda.

**Target 30 FPS stabil belum tercapai pada dua uji tersebut.** Uji WebGL 2 paksa memakai SwiftShader, kualitas Sedang, 1366 × 825. Aplikasi dapat dimainkan secara fungsional dan langkah bergerak, namun panel mencatat hanya sekitar 2,1 FPS saat bergerak dengan emulasi GPU ini. Inilah alasan rilis memilih Canvas bila mendeteksi SwiftShader. WebGL 2 tetap jalur utama di GPU yang didukung. Uji ulang pada perangkat nyata dengan panel Pengaturan → Tampilkan FPS dan diagnostik. Pengujian perangkat nyata diperlukan untuk menilai performa grafis dan suhu.

## Pemeriksaan dan bukti

Hasil akhir menunjukkan **9 dari 9** grup pengujian kode lulus. Enam skenario browser lulus. Proses `tsc --noEmit` dan `vite build` selesai. Tidak ada pengecualian JavaScript tak tertangani yang menghalangi sesi browser akhir.

| Pemeriksaan | Hasil |
| --- | --- |
| Pin dan sumber | Pin Google Maps Pageraji, Banyumas sesuai [tautan masukan](https://maps.app.goo.gl/geyBQpmmN2dJGSGz9). Pusat −7.4009092, 109.1586991. Uji arah utara, konversi balik WGS84, persimpangan OSM dan matriks ECEF lulus. Data bangunan visual Google di pin belum terverifikasi. |
| Skala dan titik awal | Jalan utama di X 7,55 dan Z 5,00, jarak tampil 9,1 m. Gerak tertahan sebelum tanah dan collider siap. Aplikasi memeriksa posisi sebelum mengaktifkan tombol. |
| Karakter | GLB dimuat oleh GLTFLoader, tinggi sekitar 1,80 m dengan topi. Klip Idle, Walk dan Run disampel pada 60 titik per klip. Batas toleransi pengujian kaki terendah dari −2 cm hingga +8 cm termasuk fase melayang singkat ketika lari. |
| Gerak | Kamera relatif, orientasi, pengereman, jalan 1,58 m/detik dan lari 4,50 m/detik, tombol panah, W, Shift, gerak mouse dan pengaturan kualitas berfungsi. Reset R dan tombol sentuh mengembalikan 9,1 m. Esc menjeda dan menutup menu. |
| Tumbukan | Terdapat 371 kotak penghalang termasuk bagian yang tumpang tindih. Cek pusat dan sudut 31 tapak, penghalang tipis, pemendekan kamera, gravitasi dan pemulihan dari NaN, posisi jauh, dan ketinggian ilegal lulus. Seluruh garis tengah jalan dalam lingkaran disampel setiap 0,1 m termasuk gang barat dengan nol sampel terhalang. |
| Batas | 72 arah setiap 5°, campuran lurus dan diagonal, jalan dan lari, tetap ≤100 m dengan toleransi hitung 10⁻⁹ m. Uji mengikuti jalur utara dan selatan sampai batas. Uji browser menahan Shift+W ke utara hingga muncul “Batas area eksplorasi”, dilanjutkan 3,2 detik dan jarak tetap tampil 100,0 m. |
| Multisentuh | Dua kontak simultan lewat Chromium mengubah arah dari 7,2° ke 50,5° ketika kecepatan masih 1,58 m/detik. Tombol lari mencapai 4,50 m/detik pada jalan kosong. Uji lanskap 852 × 393 memeriksa tumpang tindih minimap, joystick, lari, reset, dan atribusi. |
| Jaringan | Putusnya unduhan GLB menampilkan Coba lagi. Setelah koneksi simulasi dikembalikan, aplikasi dapat dimulai. Hilangnya tekstur genteng menampilkan peringatan dan material cadangan. |
| Layanan peta | Uji konfigurasi tanpa key, tinggi belum disurvei, tanpa WebGL, offline, kuota dan waktu tunggu. Pada build uji terpisah, Playwright mencegat satu permintaan root sebelum keluar dan mengembalikan 403 tiruan. Pesan penolakan kunci dan mode rekonstruksi muncul. Build publik tidak meminta tile Google. Tidak ada pengujian streaming berbayar atau verifikasi atribusi dinamis dengan data Google aktual. |

Saat iterasi pengujian, koreksi dilakukan pada orientasi kamera ketika melintasi arah selatan, rotasi telapak kaki saat idle, penanganan geometri cadangan, klasifikasi 403 dan pemilihan ukuran buffer CPU. Kecepatan lari diuji pada jalur kosong setelah reset karena kemajuan saat membentur objek dapat lebih rendah.

## Tangkapan layar aktual

- [Halaman awal WebGL](screenshots/webgl-awal.jpg) dan [karakter di jalan](screenshots/webgl-jalan.jpg).
- [Halaman awal sentuh](screenshots/touch-awal.jpg), [joystick potret](screenshots/touch-jalan.jpg) dan [lanskap setelah reset](screenshots/touch-lanskap.jpg).
- [Batas utara 100,0 m](screenshots/desktop-batas.jpg).

## Menjalankan ulang

Gunakan Node.js dan npm sesuai README. Setelah `npm ci`, jalankan perintah berikut. Bila Chromium telah tersedia, atur `CHROME_PATH` ke executable atau gunakan instalasi bawaan Playwright.

```sh
npm test
npm run build
npx playwright install chromium
python3 -m http.server 8384 --bind 127.0.0.1 --directory docs
```

Dari terminal lain jalankan

```sh
npm run browser -- desktop
npm run browser -- touch
npm run browser -- network
npm run browser -- texture
```

Untuk pengujian khusus, buat output sementara di luar repo. Gunakan nilai contoh tiruan di bawah hanya pada server tes lokal. Skenario invalid menggunakan intersepsi sehingga tidak memerlukan kunci asli.

```sh
VITE_FORCE_GL=1 npx vite build --outDir ../test-build/gpu
VITE_MAP_SOURCE=google VITE_MAP_TILES_KEY=test-placeholder VITE_SURFACE_VERIFIED=true VITE_SURVEY_WGS84_M=1 npx vite build --outDir ../test-build/invalid
python3 -m http.server 8385 --bind 127.0.0.1 --directory ../test-build
```

Jalankan dua skenario di terminal lain

```sh
APP_URL=http://127.0.0.1:8385/invalid/ npm run browser -- invalid
APP_URL=http://127.0.0.1:8385/gpu/ npm run browser -- webgl
```

Perintah variabel di atas memakai shell POSIX. Atur `SHOTS` ke direktori kosong saat menjalankan pengujian untuk menyimpan JPEG. Jalankan langsung tanpa pengalihan bila ingin mengamati status keluar setiap skenario.
