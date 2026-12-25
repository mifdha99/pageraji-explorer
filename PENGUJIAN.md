# Pageraji Senja · 26 Desember 2026

Build TypeScript dan Vite berhasil. Sebanyak **32 tes** lulus. Enam tes gerak memeriksa delapan arah gerak, arah kamera saat menengok, gravitasi dan pendaratan, perubahan postur, pijakan pada rig serta batas penanda peta.

Satu uji tambahan memastikan mobil mengerem di depan pemain dan berangkat kembali. Adegan senja diperiksa dengan Canvas CPU dan WebGL 2 melalui perender perangkat lunak. Tangkapan layar WebGL pada resolusi 3840 × 2160 memakai kualitas Tinggi dan antarmuka disembunyikan. Video contoh merekam mode sentuh melalui jalur Canvas dengan suara permainan.

Pengujian Chromium memakai emulasi sentuhan dan Canvas CPU. Kontrol diperiksa pada 393 × 852 dan 852 × 393. Tampilan kecil juga diperiksa pada 568 × 320. Belum diuji pada perangkat Android fisik. Kecepatan bingkai di ponsel dan perilaku input produsen tertentu dapat berbeda.

- `node tests/recording.mjs` memeriksa penghapusan kompas, tombol mata dicoret, gerak dan kamera dua jempol saat tampilan bersih, jongkok, ketuk dua kali, H, Esc, jarak tujuan di bawah minimap, serta adegan pembuka tanpa tombol. Jalankan dengan server di port 8384 atau setel `APP_URL` ke HTML mandiri.
- `controls` memeriksa geser kanan, joystick mengambang pada sentuhan kedua, kunci lari, menengok sambil bergerak, berhenti, jongkok, tiarap, lompat serta pasang dan hapus tujuan.
- `touch` memeriksa dua jempol, sprint 4,50 m/s, reset dan tata letak mendatar. `ride` memeriksa potret, naik sepeda, mengayuh dan mengerem.
- `desktop` memeriksa berjalan, Shift, putar kamera, pindah lokasi dan batas area.
- Untuk mengulang, jalankan `npm test`. Sajikan folder docs di port 8384 dan jalankan `node tests/browser.mjs controls`. Ulangi dengan mode yang diinginkan. Gunakan `CHROME_PATH` bila perlu. `APP_URL` menerima alamat HTML mandiri untuk mode controls dan ride.

Catatan di bawah merupakan arsip versi sebelumnya dan sebagian rute maupun nilai pengujiannya telah berubah.

# Pengujian Pageraji 500 m · 25 Desember 2026

[Mainkan](https://mifdha99.github.io/pageraji-explorer/) · [Panduan](README.md) · [Arsip tampilan terdahulu](screenshots/)

## Revisi bentuk lingkungan

[Gang barat](https://mifdha99.github.io/pageraji-explorer/?lihat=gang) · [Rumah sudut](https://mifdha99.github.io/pageraji-explorer/?lihat=sudut) · [Jalan utama](https://mifdha99.github.io/pageraji-explorer/?lihat=utama) · [Rumah merah](https://mifdha99.github.io/pageraji-explorer/?lihat=merah)

Pengecekan bentuk mengacu pada arah pandang panorama Juni 2015 dan poligon OSM. Lima bangunan ditata khusus. Tidak ada pengukuran muka rumah, persentase kesamaan atau inventaris semua tanaman. Kerapatan jaring adalah pilihan simulasi.

- Dinding dan tabrakan mengikuti 65 poligon tak beraturan. Uji lima posisi per sisi memeriksa tepi, serta empat cekungan yang seharusnya terbuka.
- Pada 66 sel dekat gang, permukaan dan pijakan memakai interval 25 cm. Uji lintasan memeriksa turunan ke selokan dan kenaikan ke halaman, tanpa pemulihan otomatis. Lebar rancangan gang 2,48 m dan jalan utama 3,55 m.
- Empat arah model diperiksa pada desktop dan layar sentuh. Tautan rumah merah membuka pilihan yang benar. Tombol Jelajah dari sini memulai permainan pada jarak 31 m dari pin. Jalan maju dan reset ke jarak 5,3 m diuji. Pengujian otomatis menggunakan tiruan iframe. Pada GitHub Pages, pengujian manual membuka panorama Google di titik rumah merah, kembali ke model, memulai permainan dan menggerakkan karakter.

## Pengujian permainan

Build TypeScript dan Vite berhasil. Semua **18 kelompok uji** lulus. Lingkungan rekonstruksi diukur dalam meter lokal dari pin awal **−7.4009092, 109.1586991**. Batas dan rute diuji di model. Kecocokan geometri dengan survei lapangan atau foto setiap bangunan belum dibuktikan.

| Pemeriksaan | Hasil dan batas |
| --- | --- |
| Data | Ada 393 tapak OSM termasuk latar. Pusat 288 bangunan hasil pemodelan berada di dalam lingkaran. Ketinggian dan tiga rentang cakrawala memakai GLO-30. Posisi pohon, lampu, sawah, detail bangunan, kendaraan dan perkerasan adalah perkiraan. |
| Permukaan | Sampel uji berjarak 2 m mencakup 196.313 titik di dalam radius. Nilai relatif pada titik tersebut −26,57 sampai +21,08 m. Pada titik tengah subdivisi garis jalan, perbedaan tinggi antara interpolasi memanjang dan permukaan dasar di bawah jalan kurang dari 6 mm. Ini pemeriksaan konsistensi numerik, tanpa pengukuran lapangan. |
| Navigasi | Panjang garis tengah model di dalam lingkaran sekitar 3,96 km, termasuk cabang. Pada satu ruas timur, jalur dipindahkan secara lokal hingga sekitar 2,5 m untuk menghindari benturan dengan bangunan OSM 850987561. |
| Penghalang | Dalam aplikasi ada 3.568 volume penghalang. Nol dari 15.877 sampel garis tengah pada interval 25 cm terhalang setelah koreksi. Hitungan sampel memasukkan awal setiap segmen. Ini tidak menguji seluruh lebar jalan. Uji kode juga memeriksa setiap tapak, tembok tipis, lengan kamera dan tajuk. |
| Karakter | Tinggi GLB 1,752 m. Mulai 5,3 m dari pin di gang barat. Idle, Walk, Run, posisi kaki, perubahan arah, gravitasi, pemulihan dan reset diuji. Gerak ditahan hingga permukaan siap. Kecepatan jalan 1,58 m/s dan lari 4,50 m/s. |
| Batas | Uji 72 sudut di cakram bebas mencakup diagonal serta lari. Karakter juga melintasi koridor utama ke pertigaan utara dan batas selatan dengan penghalang rumah. Uji Chromium melalui Jalur selatan berhenti di **500,0 m** pada X 61,01 m dan Z 496,26 m, menampilkan “Batas area eksplorasi” dan mencatat nol pemulihan. |
| Kamera | Tombol V dan sentuhan ikon mata diuji di Chromium. Dalam mode ini karakter disembunyikan, arah dipertahankan dan posisi kamera diam 1,635 m di atas pijakan. Uji kode memeriksa 850 langkah simulasi serta perpindahan tempat. Uji browser memeriksa bergerak dan kembali ke awal dalam mode yang sama. |
| Minimap | Delapan posisi pindah diuji terhadap fondasi. Browser menguji jalur utara dan timur, reset, serta jalur selatan dengan penghalang adegan lengkap. |
| Atmosfer | Pemeriksaan pilihan 12 cuaca, jam 23.59, siklus otomatis, WIB, kabut khusus, penyimpanan saat dimuat ulang dan pengembalian ke 09.15. Uji kode menguji waktu melewati tengah malam dan kebasahan aspal saat hujan berhenti. |
| Visual | WebGL 2 lewat SwiftShader diuji untuk gambar lingkungan, empat arah model dan gerak jalan. Cuaca, minimap, rute, penyimpanan preferensi dan latihan pergantian mode juga diuji melalui Canvas CPU. Folder screenshots hanya memuat arsip versi sebelumnya. |
| Input | WASD, panah, Shift, perputaran dan zoom mouse, Esc, R, kualitas grafis, serta kontrol sentuh diperiksa. Gerak serentak joystick dan kamera mengubah arah dari 279,8° ke 323,1° sambil berjalan. Lari mencapai 4,50 m/s. Kontrol utama lolos pemeriksaan tumpang tindih di 852 × 393. |
| Suara | Tombol audio diaktifkan saat bergerak dalam uji sentuh dan desktop tanpa kesalahan JavaScript. Belum ada pengukuran akustik atau rekaman suara di lokasi. |
| Akses | Pembanding menguji ID, URL serta pelepasan iframe melalui respons tiruan. Pengujian mencakup GLB terputus dan coba ulang, tekstur gagal, kunci kosong, HTTP 403 simulasi, kuota, dan jaringan. Tidak ada permintaan Map Tiles berbayar atau uji Google 3D dengan kunci aktif. |

## Kinerja

Chromium headless 138.0.7204.0 di Linux x86-64, lingkungan virtual Intel Xeon Platinum 8573C. Jalur Canvas CPU dipilih saat emulator GPU terdeteksi. Rata-rata diperoleh dari requestAnimationFrame selama 2,8 detik diam dan 4,8 detik berjalan sesudah pemanasan 950 ms. Jam 09.15, cerah, server lokal. Kolom terakhir menunjukkan resolusi internal saat bergerak. Resolusi turun untuk menjaga kelancaran jalur perangkat lunak.

| Tampilan | Waktu hingga siap | FPS diam | FPS jalan | Frame jalan | P95 jalan | Resolusi gerak |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Desktop 1366 × 825, Sedang | 5,23 dtk | 22,69 | 23,65 | 114 dalam 4,820 dtk | 49,6 ms | 355 × 214 |
| Emulasi sentuh 393 × 852, Rendah | 4,39 dtk | 50,50 | 30,66 | 148 dalam 4,828 dtk | 37,6 ms | 184 × 399 |

Saat diam, resolusi kembali ke 1162 × 702 atau 346 × 750. WebGL paksa pada SwiftShader menunjukkan 1,4 FPS saat awal dan 3,0 FPS saat berjalan pada panel. Ini uji fungsi memakai GPU emulasi. Pengunjung dengan SwiftShader memakai jalur CPU secara otomatis. **30 FPS stabil belum terbukti** dan perangkat Android serta GPU fisik belum diuji.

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
node tests/browser.mjs bentuk
node tests/browser.mjs tautan
node tests/browser.mjs study
node tests/browser.mjs desktop
node tests/browser.mjs touch
node tests/browser.mjs weather
node tests/browser.mjs weatherTouch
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
APP_URL=http://127.0.0.1:8385/gpu/ node tests/browser.mjs weatherGL
APP_URL=http://127.0.0.1:8385/gpu/ node tests/browser.mjs webgl
APP_URL=http://127.0.0.1:8385/invalid/ node tests/browser.mjs invalid
```

Data ketinggian dan penanda verifikasi di blok uji adalah nilai simulasi yang tidak boleh diterbitkan.
