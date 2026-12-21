# Langkah 3D · Pageraji

**[Mulai Jelajah di GitHub Pages](https://mifdha99.github.io/pageraji-explorer/)** · [Hasil pengujian](PENGUJIAN.md) · [Tangkapan layar](screenshots/)

Jelajah orang ketiga sejauh 100 m dari [pin Google Maps](https://maps.app.goo.gl/geyBQpmmN2dJGSGz9) di Pageraji, Cilongok, Banyumas. Aplikasi berjalan tanpa akun, API key, atau akses GPS. Pilih **Mulai Jelajah** lalu maju mengikuti jalan utama. Di pertigaan, belok kiri untuk melihat gang barat.

![Tampilan permainan aktual di Chromium](screenshots/webgl-jalan.jpg)

## Ketelitian lokasi

Pusat WGS84 adalah **−7.4009092, 109.1586991**. Tautan pendek mengarah ke pin yang ditampilkan Google Maps sebagai 7°24′03,3″ LS, 109°09′31,3″ BT, kode H5X5+JFP Pageraji, Kabupaten Banyumas. Tampilan URL Google membulatkan koordinat ke enam desimal. Data pin asli disimpan di [area.json](src/area.json). Karakter mulai di jalan utama sekitar **9,1 m** dari pusat, pada posisi lokal X = 7,55 m, Z = 5,00 m, kira-kira −7.4009544, 109.1587675. Pusat radius tetap pada pin.

Mode publik bertanda **Rekonstruksi · Perkiraan**. Tabel [cakupan Google Maps Platform](https://developers.google.com/maps/coverage) belum menunjukkan cakupan Maps 3D untuk Indonesia saat diperiksa pada 21 Desember 2026. [Pemeriksa cakupan](https://developers.google.com/maps/documentation/javascript/3d/coverage?hl=id) membedakan medan global dan permukaan detail. Pencarian desa pada peta interaktif tidak memberikan hasil spesifik. Belum ada verifikasi positif bangunan fotorealistis di pin atau uji akses menggunakan API key aktif. Ketersediaan dapat berubah.

| Lapisan | Data yang dipakai | Keterbatasan |
| --- | --- | --- |
| Jalan | Tiga ruas OpenStreetMap 626809218, 626856505 dan 926145817, membentuk dua jalur | Garis tengah dipertahankan. Lebar aspal 4,25 dan 2,72 m diperkirakan. Nama ruas utama mengikuti petunjuk sekitar. Gang barat adalah label arah. |
| Bangunan | 31 tapak dari ekstrak OSM, 23 pusat persegi panjang di dalam radius | Minimap memakai poligon sumber. Bentuk 3D mengikuti persegi panjang berorientasi luas minimum. Ada sudut yang disederhanakan. Jumlah bangunan di lapangan bisa berbeda. |
| Ketinggian | Gradien bidang dari 45 sampel Copernicus GLO-30 dalam 115 m | Model permukaan sekitar 30 m per sampel dapat mencakup atap atau vegetasi. Tinggi absolut perkerasan dan undakan belum disurvei. |
| Tampilan | Rumah, kios, sekolah, papan, motor parkir, tanaman, sawah, langit dan perbukitan dibuat secara artistik | Fasad, nama dan penempatan usaha, objek, tinggi, warna, cahaya dan latar merupakan interpretasi. Tidak ada klaim kecocokan foto atau inventaris usaha terkini. |
| Foto 360° | Tombol Street View membuka Google Maps di tab tersendiri, dekat posisi dan arah kamera saat menu dibuka | Google menentukan panorama terdekat. Foto tidak menjadi model, tekstur, permukaan pijak, atau sumber tumbukan. Batas radius hanya berlaku dalam aplikasi. |
| Citra satelit dan mesh Google | Tidak ada dalam build publik | Citra satelit berupa gambar permukaan. Untuk bangunan bergeometri dibutuhkan model 3D atau sumber survei. |

## Kontrol

| Aksi | Komputer | Android / sentuh |
| --- | --- | --- |
| Jalan relatif ke kamera | WASD atau tombol panah | Joystick kiri |
| Kamera | Seret mouse, Q dan E untuk berputar | Geser sisi kanan sambil menggunakan joystick |
| Jarak kamera | Roda mouse atau pengaturan | Cubit dua jari atau pengaturan |
| Lari | Tahan Shift | Ketuk Lari untuk mengaktifkan atau mematikan |
| Kembali ke awal | R atau ikon panah melingkar | Ikon panah melingkar |
| Jeda dan pengaturan | Esc atau ikon penggeser | Ikon penggeser |

Utara selalu di atas minimap. Panah jingga mengikuti kamera. Angka meter adalah jarak horizontal lurus dari pin. Pesan batas muncul mulai jarak 94 m. Pilih kualitas dan aktifkan FPS di Pengaturan. Kualitas disimpan di perangkat. Suara alam buatan mulai setelah ikon speaker ditekan. Layar penuh mengikuti dukungan browser.

## Menjalankan dan membangun

Gunakan Node.js 22.12+ atau 24, serta npm. Di direktori proyek jalankan

```sh
npm ci
npm run dev
```

Buka alamat yang dicetak Vite. Untuk pengembangan di jaringan tepercaya gunakan `npm run dev -- --host 0.0.0.0`. Untuk menguji dan membuat versi statis jalankan

```sh
npm test
npm run build
npm run preview
```

Build memeriksa TypeScript dan membuat ulang `docs/`. Gunakan HTTP atau HTTPS agar pemuatan ES module dan GLB berfungsi. Model sudah tersedia. Untuk membuat ulang dari kode orisinal, jalankan `npm run avatar` sebelum build.

## Struktur dan rancangan

- [src/config.ts](src/config.ts) mengatur pusat melalui [area.json](src/area.json), radius, titik awal, lebar jalan, kecepatan, kualitas, jarak kamera, dan layanan peta. Lihat [.env.example](.env.example). Radius dapat diperbesar setelah menambah data, medan, collider dan mengulang uji lintasan.
- [src/geo.ts](src/geo.ts) mengubah derajat ke meter dengan jari-jari kelengkungan WGS84 pada lintang pin. Satu unit lokal mewakili satu meter. X ke timur, Y ke atas, Z ke selatan. Jarak memakai `hypot(x,z)`. Proyeksi linier lokal hanya dimaksudkan untuk area kecil.
- [src/controller.ts](src/controller.ts) memisahkan gerak, gravitasi, tumbukan dan kamera dari tampilan. Setiap langkah dibagi menjadi interval maksimum 1/90 detik. Masukan diagonal dinormalisasi. Kandidat posisi dibatasi ke cakram, diperiksa ulang sebelum diterima, dan dapat bergeser sepanjang penghalang. Gangguan koordinat atau ketinggian dipulihkan ke posisi aman terakhir.
- Pijakan memakai bidang miring dengan penyesuaian sentimeter untuk jalan dan bahu. Posisi awal ditahan hingga permukaan dan model siap. Collider berbentuk kotak berorientasi dengan jarak aman 33 cm. Ada penghalang untuk rumah, teras, pagar, tiang, motor dan sebagian batang pohon. Tata letak dapat memblokir sudut kosong. Daun, rumput, kabel, sebagian ornamen dan kontur kecil tidak memiliki benturan presisi. Kamera memeriksa lintasan dari badan, memendek di dekat dinding lalu kembali perlahan. Karakter disembunyikan sementara bila kamera terlalu dekat.
- [src/world.ts](src/world.ts), [src/avatar.ts](src/avatar.ts), [src/tiles.ts](src/tiles.ts) menggunakan **Three.js** sebagai renderer utama agar kamera, GLB, geometri rekonstruksi serta dukungan 3D Tiles dapat memakai koordinat lokal dan satu konteks WebGL. Plugin 3D Tiles dimuat secara dinamis. `src/cpu.js` adalah jalur cadangan Canvas untuk geometri Three.js pada browser tanpa WebGL atau dengan GPU emulasi yang dikenali.
- `src/terrain.js`, `buildings.js`, `garden.js`, `kit.js` membentuk lingkungan secara deterministik. Geometri statis digabung per wilayah dan material. Detail jauh dikurangi. Resolusi gerak adaptif paling rendah pada jalur CPU dan kembali tajam setelah diam. Mode Rendah WebGL meniadakan peta bayangan lingkungan. Bayangan karakter adalah proyeksi sederhana.
- `src/main.ts`, `input.ts`, `radar.ts`, `style.css`, `audio.js` mengatur layar, input multipointer, minimap dan suara sintetis.
- `tools/` berisi pembuat data dan karakter. `tests/` berisi uji fisika, model dan interaksi Chromium. `public/assets/` berisi aset yang dipublikasikan. `screenshots/` menyimpan tangkapan layar asli.

## Integrasi Google Photorealistic 3D Tiles

Versi publik memakai konfigurasi rekonstruksi tanpa permintaan layanan Map Tiles. Uji penolakan API dilakukan dengan respons tiruan. Keberhasilan streaming nyata dan keselarasan vertikal belum diuji. Menambah key saja belum menjamin data bangunan tersedia.

1. Konfirmasikan cakupan permukaan pada pin dan cocokkan ketentuan penggunaan untuk proyek dan wilayah penagihan. Ukur tinggi **elipsoid WGS84** permukaan referensi pada pin serta validasi jalur dan penghalang secara independen. Ketinggian model Copernicus mengacu pada geoid dan tidak dapat langsung dipakai untuk nilai ini.
2. Di proyek Google Cloud milik pengelola, [aktifkan billing dan Map Tiles API](https://developers.google.com/maps/documentation/tile/get-api-key). Gunakan kunci browser terpisah. Batasi API hanya pada **Map Tiles API** dan pembatasan aplikasi **Websites** ke asal produksi yang benar, misalnya `https://mifdha99.github.io/*`. Semua proyek di host tersebut berbagi asal, pertimbangkan domain khusus. Pisahkan pengembangan lokal. Jangan gunakan wildcard lintas domain.
3. Atur batas kuota dan pantau biaya lewat [penggunaan dan penagihan](https://developers.google.com/maps/documentation/tile/usage-and-billing). Siapkan peringatan anggaran. Akses bisa menimbulkan biaya.
4. Salin `.env.example` menjadi `.env.local`. Isi `VITE_MAP_SOURCE=google`, `VITE_MAP_TILES_KEY` dengan key browser yang dibatasi dan `VITE_SURVEY_WGS84_M` dengan tinggi referensi hasil pengukuran. Ubah `VITE_SURFACE_VERIFIED=true` hanya setelah validasi di langkah pertama. Mulai ulang Vite. `VITE_QUALITY` menerima auto, Rendah, Sedang atau Tinggi.
5. Semua nilai `VITE_*` dapat dibaca publik termasuk dalam berkas hasil build. Jangan masukkan token privat atau kredensial server. Jangan commit build yang menyertakan key. Untuk hosting dengan key, buat artefak terpisah saat deployment dan terapkan pembatasan browser. Repo ini hanya menyimpan build rekonstruksi tanpa key.

Integrasi menggunakan [endpoint resmi](https://developers.google.com/maps/documentation/tile/3d-tiles) `https://tile.googleapis.com/v1/3dtiles/root.json` melalui GoogleCloudAuthPlugin dan Draco. Plugin mengelola sesi dan kredit penyedia berdasarkan tile terlihat. Mode Google memakai scene terpisah dan diagram posisi tanpa peta dasar pihak ketiga. Atribusi teks Google Maps serta kredit penyedia ada di tepi layar. Periksa kembali [ketentuan atribusi](https://developers.google.com/maps/documentation/tile/policies) di semua ukuran layar sebelum rilis berlayanan. Tidak ada ekspor tile, penyimpanan offline atau pembuatan navmesh dari Google. Aplikasi memakai transformasi ECEF ke koordinat lokal dan collider independen. Bila data belum siap, karakter ditahan. Kegagalan kembali ke mode rekonstruksi dengan keterangan.

## Meningkatkan kecocokan lapangan

Simpan foto milik sendiri yang berizin, arah pandang, jarak dan pengukuran tinggi sebagai bahan survei terpisah. Cocokkan fasad dengan ID tapak pada `area.json`, ganti bentuk perkiraan dengan model GLB berlisensi dan buat collider berdasarkan ukuran survei. Koreksi elevasi menggunakan titik jalan terukur. Gunakan kembali pengujian tiga jalur dan sudut kamera. Jangan menggunakan foto Google sebagai tekstur.

Untuk mereproduksi data awal gunakan Python 3, NumPy dan GDAL. Unduh ekstrak OSM dan raster GLO-30 yang ditautkan di bawah. Jalankan dari akar proyek

```sh
gdal_translate -projwin 109.1573 -7.39952 109.1601 -7.40230 -of XYZ DEM.tif points.xyz
python3 tools/geo.py area.osm points.xyz
```

Skrip ditujukan untuk snapshot dengan 31 bangunan dan tiga ID ruas yang sama. Jika OSM berubah, tinjau ulang urutan tapak, ID, cabang, penempatan objek dan titik awal sebelum memakai hasilnya. Untuk menjalankan demo tidak perlu mengunduh data mentah.

## Deployment GitHub Pages

1. Jalankan `npm ci`, `npm test` dan `npm run build` tanpa key.
2. Sertakan `docs/` hasil build pada branch `main`, periksa perubahan dan unggah. Basis URL relatif mendukung subfolder proyek.
3. Pada **Settings → Pages** pilih **Deploy from a branch**, **main**, **/docs**, lalu **Save**. Tunggu alur Pages berhasil dan uji tautan publik. Untuk perubahan berikutnya, bangun ulang dan unggah ulang folder `docs/`.

## Data dan lisensi

- © [Kontributor OpenStreetMap](https://www.openstreetmap.org/copyright). [Ekstrak Pageraji](https://api.openstreetmap.org/api/0.6/map?bbox=109.15765,-7.40190,109.15978,-7.39995). Data geografis turunan dalam [area.json](src/area.json) tersedia sesuai [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- [Copernicus DEM GLO-30, S08 E109](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S08_00_E109_00_DEM/Copernicus_DSM_COG_10_S08_00_E109_00_DEM.tif). [Koefisien turunan](src/gradient.json) tunduk pada [lisensi Copernicus WorldDEM-30](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf). Produk turunan tidak disahkan atau dijamin oleh pemegang lisensi maupun badan Copernicus. Pengguna berikutnya juga harus memenuhi ketentuan sumber.
  
  > produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved
- Tekstur [aspal](https://polyhaven.com/a/aerial_asphalt_01), [tanah](https://polyhaven.com/a/brown_mud_dry), [rumput](https://polyhaven.com/a/grass_ground), [batang](https://polyhaven.com/a/palm_tree_bark), [genteng](https://polyhaven.com/a/roof_tiles) dan [langit](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) dari [Poly Haven, CC0](https://polyhaven.com/license).
- [Three.js r176](public/assets/three-LICENSE.txt) dengan loader dan exporter glTF, MIT. [3D Tiles Renderer 0.4.19](public/assets/tiles-LICENSE.txt), Apache 2.0. [Plus Jakarta Sans](public/assets/jakarta-LICENSE.txt), SIL OFL. [Draco](https://github.com/google/draco/blob/main/LICENSE) diunduh saat dibutuhkan oleh mode Google.
- Karakter, rig berbasis sendi, animasi, model prosedural, ikon, tekstur plester serta suara dibuat untuk proyek ini, termasuk pengembangan lanjutan dari [Pageraji Walk](https://github.com/mifdha99/pageraji-walk). Hak atas karya orisinal tetap pada pemegang haknya. Tidak memakai karakter atau aset dari GTA. Layanan Google tunduk pada ketentuan Google Maps Platform. Tidak ada salinan panorama atau model Google di repo.

