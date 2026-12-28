# Pageraji Explorer • Kontur

Peta baru di [jalur kontur](https://mifdha99.github.io/pageraji-explorer/kontur/?rute=desa&jam=0). Versi lama tersedia di [jalur survei](https://mifdha99.github.io/pageraji-explorer/survei/). Untuk kompilasi, jalankan `npm ci` dari akar repositori, lalu jalankan `npm test` dan `npm run build` dari folder ini. Hasil ditempatkan di docs/kontur dengan aset bersama di docs/assets.

Di dalam radius 500 m, dasar ketinggian menggunakan [DEMNAS BIG](https://geoservices.big.go.id/raster/rest/services/DEMNAS/DEM_Indonesia/ImageServer) lapisan 5066, jarak sampel sekitar 16,6 m, dipadukan dengan Copernicus GLO-30. Perbandingan awal tren lokal 80% dan 20%. Lihat medan.json, surface.ts dan section.ts. Elevasi di pin sekitar 232 m dpl. Jalan dihaluskan mengikuti sumbu OSM. Model berinterval 4 m. Bentuk saluran, talud, halaman dan tinggi teras adalah estimasi berdasarkan foto. Data belum diperiksa langsung terhadap kontur Google Maps. Jalur alam di luar desa dipadatkan untuk permainan.

Buka Peta perjalanan untuk melihat garis setiap 5 m, profil 60 m di depan pemain dan tinggi perkiraan pada titik yang diketuk di desa. Versi ini memakai avatar generik dari proyek utama. Catatan berikut mendokumentasikan fitur dasar.

## Cahaya dan material WebGL 2

[Desa sesudah hujan](https://mifdha99.github.io/pageraji-explorer/kontur/?rute=desa&jam=2&visual=sinema&basah=1) · [Lampu malam](https://mifdha99.github.io/pageraji-explorer/kontur/?rute=desa&jam=4&visual=sinema&basah=1&kamera=fpp) · [Pagi di Logawa](https://mifdha99.github.io/pageraji-explorer/kontur/?alam=logawa&pos=2&jam=0&visual=sinema)

Di **Pengaturan → Kualitas grafis**, pilih warna Netral, Alami, Sinema atau Hangat. Pantulan, pendar lampu dan cahaya volumetrik bisa diatur sendiri. Tautan dengan `visual=sinema` mengaktifkan ketiganya dan memilih Sinema untuk sesi tersebut. Buka tautan tanpa parameter itu untuk memakai preferensi yang disimpan. Diagnostik FPS menampilkan status efek aktif. Pada mode Canvas CPU, kontrol utama menjalankan penghalusan gambar sederhana.

* Geometri berulang dari [paket Asia](ASIA.md) dikelompokkan per model. Matriks posisi, ukuran dan kemiringan asli dipertahankan. Rumpun kecil tambahan bersifat ilustratif dan mengikuti titik rumput tepi jalan, dengan pengecualian akses masuk dan penghalang. Hanya objek dalam jangkauan yang dikirim ke GPU.
* Enam set permukaan dari Poly Haven ([lisensi CC0](https://polyhaven.com/license)) mengikuti UV dan warna aset dasar. Paket `src/materials.bin` berurutan [genteng](https://polyhaven.com/a/roof_tiles), [batang palem](https://polyhaven.com/a/palm_tree_bark), [tanah](https://polyhaven.com/a/brown_mud_dry), [rumput](https://polyhaven.com/a/grass_ground), [beton](https://polyhaven.com/a/concrete_moss), [aspal](https://polyhaven.com/a/aerial_asphalt_01). Setiap pasangan menyimpan normal OpenGL dan peta gabungan oklusi sekitar di kanal merah serta kekasaran di kanal hijau. Setiap WebP didahului panjang data uint32 little-endian. Data ini tidak memakai foto survei sebagai tekstur. Jika unduhan gagal, material dasar tetap tersedia.
* Kamera pantul menggunakan bidang lokal jalan basah atau kemiringan rata-rata sungai. Pantulan merupakan pendekatan untuk permukaan bergelombang, dengan pembaruan berkala dan sisi terpanjang 192, 320 atau 512 piksel. Objek bergerak tertentu tidak masuk lapisan pantulan.
* Pendar memakai ambang intensitas sebelum pengaburan dua arah. HDR dipakai bila perangkat mendukung target render floating point. Hamburan cahaya mengikuti jarak ke permukaan, bayangan matahari dan dua lampu terdekat. Kualitas menentukan jumlah sampel sepanjang sinar, yaitu 6, 10 atau 14. Ketika skala dinamis turun hingga 67% atau lebih rendah saat berjalan, pantulan dan hamburan berhenti sementara. Target 30 FPS bergantung pada perangkat.

# Pageraji Explorer • Survei 2025

[Jelajah satu peta](https://mifdha99.github.io/pageraji-explorer/kontur/) · [Rumah hijau](https://mifdha99.github.io/pageraji-explorer/kontur/?sta=1100) · [Toko GP](https://mifdha99.github.io/pageraji-explorer/kontur/?sta=1200) · [Pagar putih](https://mifdha99.github.io/pageraji-explorer/kontur/?sta=1300)

Varian ini melanjutkan versi 82915df. Kode dan keluaran Pages terpisah. Aset statis yang sudah terbit dipakai dari direktori bersama. Pusat WGS84 berada di −7.4009092, 109.1586991. Di dalam lingkar desa satu unit setara satu meter. X positif ke timur dan Z positif ke selatan di web.

## Menjelajah dan merekam

Gunakan joystick kiri dan geser kamera di kanan. Pada komputer gunakan WASD, seret mouse, V untuk FPP/TPP, B untuk sepeda dan H untuk menyembunyikan tombol. Ketuk dua kali di tengah untuk menampilkannya kembali. Adegan Senja, pilihan cuaca, waktu, pengaturan kualitas, penanda tujuan dan pembanding Street View Juni 2015 tetap tersedia.

Buka **Survei & sinematik** dari beranda atau pengaturan. Pilih lintasan dan geser waktu kamera ke awal untuk membandingkan komposisi dengan PDF DPU. Rasio 4:3 mengikuti lembar foto. Format 9:16 dan 16:9 memakai penyesuaian bingkai. Rekam video menjalankan lintasan dari awal dan menawarkan unduhan tanpa audio. Hasil mengikuti dukungan MediaRecorder dan laju gambar perangkat. Berkas berukuran 720 × 1280, 1280 × 720 atau 960 × 720. Resolusi detail sumber bisa lebih rendah. Avatar pemain disembunyikan selama pengambilan gambar. Pilih **Tanpa warga** untuk mencocokkan foto. Pilih **Simulasi desa** untuk menampilkan gerobak, warga dan lalu lintas, termasuk motor yang berbelok dari gang barat. Waktu dan jalur aktivitas ini merupakan ilustrasi. Beberapa kegiatan berhenti saat malam atau hujan deras. Gunakan ikon suara saat berjalan untuk mengaktifkan audio sekitar.

[Jelajah Toko GP dengan simulasi desa](https://mifdha99.github.io/pageraji-explorer/kontur/?sta=1200&desa=1&rasio=16x9) memakai kamera lanskap. Parameter rasio juga menerima 9x16. Tombol **Jelajah di sini** memulai mode orang pertama pada arah kamera, waktu, cuaca dan aktivitas yang dipilih. Jika orientasi layar sama, sudut pandang vertikal juga dipertahankan. Tinggi mata kamera perlahan kembali ke tinggi pemain setelah berjalan 1,6 m. Gunakan V atau TPP untuk beralih ke orang ketiga. Pilihan sesi ini tidak menimpa preferensi aktivitas tersimpan. Tombol × menutup studio dan mengembalikan kondisi cuaca sebelumnya.

### Detail visual koridor

Di STA 1+100, model menampilkan pasangan batako, dua lubang angin, talud batu dan tanaman di dekat akses. Di STA 1+200 terdapat sambungan atap toko, lampu, motor parkir, pelepah kering dan penanda tepi. Di STA 1+300 terdapat lumut di pangkal tembok dan penutup berwarna di sisi timur. Model menaksir dimensi, tutupan vegetasi dan sambungan kabel. Pola kecil pada papan atas hanya menunjukkan susunan warna. Goresan, noda, susunan batu dan detail tekstur merupakan ilustrasi. Pengaturan lensa, cuaca dan pencahayaan memengaruhi perbedaan antara WebGL, mode cadangan Canvas dan Cycles. Web menggunakan pendekatan bayangan dan cahaya pantul yang lebih ringan.


## Penampang dan luas jalan

Stripmap DPU ruas 85 tahun 2025 mencatat aspal 4,50 m pada STA 0+100 sampai 1+700. Bagian 5 m terletak di awal ruas, di luar cakupan jelajah. Penampang diukur tegak lurus terhadap sumbu, termasuk di titik belok. Bahu, mulut gang, ambang dan halaman memiliki permukaan tersendiri. Lebar bahu diperkirakan 0,34 m tiap sisi. Lebar gang barat 2,48 m dengan bukaan nominal hingga 3,64 m sebelum dipotong mengikuti tepi miring jalan. Angka gang, profil melintang dan lebar bahu perlu pengukuran lapangan.

| Radius dari pusat | Panjang sumbu Gedong Papak | Luas aspal model |
| --- | ---: | ---: |
| 100 m | 199,45 m | 897,46 m² |
| 500 m | 966,92 m | 4.351,13 m² |

Luas proyeksi horizontal dihitung dari dua garis tepi model yang dipotong sesuai lingkaran dan ujung ruas. Nilai 500 m sudah mencakup 100 m. Keduanya mengecualikan cabang, bahu dan halaman. Di Blender, buka koleksi 14 untuk memeriksa garis tepi dan tiga dimensi melintang. Koleksi 17 berisi kamera pembanding dan koleksi 18 berisi ambang serta akses. Pemetaan lebar dan ketinggian diuji di tests/road.test.ts.

## Batas akurasi

| Acuan DPU 19 September 2025 | Yang terlihat | Interpretasi model |
| --- | --- | --- |
| STA 1+100 | Pelana hijau, talud dan semak di kanan | Kandidat tapak 851182190. Posisi teras, ventilasi dan akses belum terukur. |
| STA 1+200 | Toko di kiri simpang, papan merah, sisi abu-abu, kelompok pisang | Massa tambahan di samping rumah lama 869932817. Huruf GP mengikuti panduan. Interior generik. |
| STA 1+300 | Pagar putih di atas batu, tiang dan pohon | Segmen diperkirakan pada sisi barat. Pagar tahun 2024 tampak merah muda. |

Koordinat foto dan kamera berbeda. Lihat src/film.ts untuk kedua set data. Angka STA bukan jarak antar-GPS. Pin terproyeksi sekitar 1+212 pada garis DPU 2023. Dua koordinat anomali berikutnya dikecualikan. Sumbu 2023 dan OSM bertumpang tindih pada simpul inti. Perkerasan utama 4,5 m, kedua bahu beton. Segmen 1+200 sampai 1+400 mengikuti inventaris tanpa drainase kiri dan saluran tanah kanan. Lebar bahu, kedalaman air, gang 2,48 m dan penampang melintang ditaksir. Posisi kelompok tanaman utama di tiga tampilan ditentukan manual. Ukuran daun, rumput, pepohonan latar dan objek bergerak disimulasikan.

Terdapat 23 pusat persegi panjang tapak dalam 100 m dan 393 tapak termasuk latar. Pencocokan fasad satu per satu belum tersedia untuk semua tapak. Lima model dekat simpang tetap memanfaatkan interpretasi sebelumnya dari tahun 2015. Ketinggian berasal dari model permukaan Copernicus GLO-30. Batas desa pada peta adalah garis indikatif dari [portal desa](https://pageraji.desa.id/peta), terpisah dari cakram jelajah. Sebagian lingkungan pendukung di utara berada di luar desa. Tidak ada verifikasi kondisi 2026.

## Sumber dan lisensi

- [DPU Banyumas, ruas 85](https://dpubanyumas.anindyakarya.co.id/jalan/jalan_detail/85) dan [foto acuan 2025 hal. 3–4](https://drive.google.com/file/d/14S-GLZCGOcI5ie27oNWDeloshmxx9Rov/view). Nomor ruas dan ciri fisik dipakai karena nama pada kop lembar tidak konsisten.
- Video ruas 85 sebagai referensi visual terbatas melalui gambar pratinjau publik. [2021](https://www.youtube.com/watch?v=SbKUBn8C3TY), [2022](https://www.youtube.com/watch?v=wrrKP9Z5tcY), [2023](https://www.youtube.com/watch?v=ZBD0PnzPiiE), [2025](https://www.youtube.com/watch?v=QizuQsRh-T4). Tidak ada foto DPU, cuplikan video atau panorama yang disalin ke aset.
- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Data area.json dan outer.json disertakan. Tekstur Poly Haven CC0 dan aset asli mengikuti [kredit proyek](../../README.md). Keterangan kontrol, aset karakter dan audio ada di [panduan proyek](../../BACA-DULU.md).
- Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

## Pengembangan

Jalankan npm ci dari akar repo. Masuk ke variants/kontur lalu jalankan perintah berikut. Hasil build hanya ditulis ke docs/kontur. Sajikan seluruh docs agar direktori assets bersama dapat dibaca.

```sh
npm test
npm run build
npm run portable
python3 -m http.server 8384 --directory ../../docs
```

Untuk pengujian browser, gunakan node tests/view.mjs dengan CHROME_PATH mengarah ke Chromium. Tetapkan REC=1 untuk menguji kedua unduhan. Mode GL dapat diuji dengan VITE_FORCE_GL=1 dan GL_URL mengarah ke URL build tersebut. Jalankan node tests/gl.mjs. Jalankan juga node tests/continuity.mjs untuk memeriksa perubahan suasana, suara dan kamera pada dua orientasi layar. Semua tes browser menyimpan gambar lokal di luar repo.

Untuk membuat ulang model gunakan Blender 3.6 LTS dan Playwright Chromium. Jalankan di variants/kontur setelah dependensi akar terpasang. Skrip tidak memerlukan add-on. Semua tekstur model dipaketkan.

```sh
node tools/extract.mjs ../../../geo
blender -b --factory-startup --python-exit-code 1 -P tools/model.py -- ../../../geo ../../public/assets ../../../Pageraji-Survei.blend
```

Buka teks BACA DULU di Blender. Setiap bangunan dapat dipilih dari ID OSM. Koleksi GIS disembunyikan dari render. Gunakan tiga kamera Foto di koleksi 17 untuk melihat komposisi awal adegan survei 4:3. Tiga kamera STA lama, lima kamera animasi dan satu kamera atas juga tersedia. Koleksi 19 memisahkan detail tepi jalan. Simulasi cuaca dan karakter berjalan di web.

## Satu peta • Desa, Logawa dan Slamet

[Mulai di desa](https://mifdha99.github.io/pageraji-explorer/kontur/?rute=desa&jam=0) atau [ikuti rute otomatis](https://mifdha99.github.io/pageraji-explorer/kontur/?rute=desa&jam=0&jalan=1). Ketuk minimap untuk melihat lintasan kuning. Ikuti jalan utama ke utara sampai simpang timur. Lintasi jalan lingkungan hingga ujung aspal, ikuti jalan tanah, lalu belok kiri di ujung barat jembatan. Dari hulu, teruskan perjalanan ke hutan dan punggung gunung. Di luar lingkar 500 m, jalur keluar dan lebar ruang gerak dibatasi pada koridor simulasi. Ketuk Rute untuk berjalan kembali, memakai panorama, merekam video atau memilih pos secara langsung.

- Jarak mendatar sepanjang jalur sekitar 3.099 m. Jarak yang ditampilkan pada minimap diukur lurus dari pin. Angka ini satuan permainan. Rute, batu, vegetasi luar desa dan jembatan merupakan ilustrasi. Jalur ini tidak dapat digunakan sebagai petunjuk pendakian.
- Satu renderer dan satu pengendali melayani seluruh lintasan. Pemain dapat mengambil alih dengan joystick atau WASD kapan saja. Tombol Jalan otomatis mengarahkan kendali kaki biasa. Tidak ada pemuatan halaman saat melewati lingkar survei. Semua pintasan lama memakai dunia yang sama. Versi Google Maps 3D opsional tetap memakai batas lokalnya sendiri.
- Parameter alam menerima logawa atau slamet, pos menerima 0 hingga 4, kamera menerima tpp atau fpp, panorama=1 membuka tampilan udara, jam=0/1/2/3 memilih pagi/siang/senja/kabut. [Pemandangan puncak](https://mifdha99.github.io/pageraji-explorer/kontur/?alam=slamet&pos=4).
- Logawa berada di timur desa, di luar radius survei. Bidang koordinat sungai memakai titik lokal −7.4057948, 109.1921654. Garis tengah diinterpolasi dari [way 190012422](https://www.openstreetmap.org/way/190012422) dan [way 190012957](https://www.openstreetmap.org/way/190012957) © OpenStreetMap contributors, ODbL 1.0. Lebar air ilustratif sekitar 30–40 m. Lintasan sekitar 260 m.
- Puncak ditentukan dari nilai tertinggi pada [Copernicus GLO-30, S08 E109](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S08_00_E109_00_DEM/Copernicus_DSM_COG_10_S08_00_E109_00_DEM.tif), sekitar −7.238611°, 109.220000°, 3.425 m pada raster. Jarak lurus dari pin sekitar 19,2 km, azimut 20,7°. Ini titik piksel tertinggi pada punggung gunung. [Titik acuan kompleks vulkanik](https://volcano.si.edu/volcano.cfm?vn=263180) berbeda. Google Maps digunakan untuk pembandingan visual. Aset tidak menyertakan peta atau foto Google.
- horizon.json memuat sampel elevasi dan simpul sungai. summit.json memberi data DSM tiap 40 m dari area 8,48 km × 8,48 km. Permukaan yang sama membentuk siluet dari desa dan medan yang didaki. Desa tetap pada skala lokal. Logawa dan puncak dipindah sepanjang arah masing-masing hingga sekitar 755 m dan 1.176 m dari pin. Relief diubah untuk keterlihatan dan transisi ke kaki gunung. Ketinggian DEM pada panel Rute berasal dari raster sumber. Kabut, malam dan tajuk dapat menghalangi pemandangan.
- Desa tetap memakai skala meter. Pemeriksaan visual meliputi rangkaian gambar pratinjau 28 video YouTube, sampul video upacara di portal desa, dan tiga foto utama. Di video DPU 2023, perhatikan sekitar 03:40 untuk simpang toko. Pada video 2025, perhatikan sekitar 01:24–01:26 untuk rumah hijau dan 01:32–01:40 untuk gang, halaman dan pagar putih. Interval pratinjau tiap video berbeda. Detail tertutup, batas teras dan bentuk sisi belakang belum dapat diukur. Pergeseran posisi toko dan kamera adalah estimasi untuk kecocokan visual. Tapak rumah hijau dipertahankan, massa bangunan dan teras dipisah dari batasnya.
- Blender 3.6 LTS memuat satu scene dengan 18 kamera. Koleksi 20–22 memuat sungai, gunung dan jalur penghubung. Pilih kamera Film • Dari desa ke puncak pada koleksi 23. Penanda timeline mengikuti delapan titik di rute. Untuk uji browser, gunakan node tests/nature.mjs dengan CHROME_PATH, URL dan CAPTURES. REC=1 turut menguji ekspor. Tes dua arah di tests/trek.test.ts memeriksa jarak per langkah, tabrakan dan pemulihan posisi.

Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Kedua grid telah diolah untuk visualisasi.
