# Pageraji Explorer • Survei 2025

[Jelajah 500 m](https://mifdha99.github.io/pageraji-explorer/survei/) · [Rumah hijau](https://mifdha99.github.io/pageraji-explorer/survei/?sta=1100) · [Toko GP](https://mifdha99.github.io/pageraji-explorer/survei/?sta=1200) · [Pagar putih](https://mifdha99.github.io/pageraji-explorer/survei/?sta=1300)

Varian ini melanjutkan versi 82915df. Kode dan keluaran Pages terpisah. Aset statis yang sudah terbit dipakai dari direktori bersama. Pusat WGS84 berada di −7.4009092, 109.1586991. Satu unit setara satu meter. X positif ke timur dan Z positif ke selatan di web.

## Menjelajah dan merekam

Gunakan joystick kiri dan geser kamera di kanan. Pada komputer gunakan WASD, seret mouse, V untuk FPP/TPP, B untuk sepeda dan H untuk menyembunyikan tombol. Ketuk dua kali di tengah untuk menampilkannya kembali. Adegan Senja, pilihan cuaca, waktu, pengaturan kualitas, penanda tujuan dan pembanding Street View Juni 2015 tetap tersedia.

Buka **Survei & sinematik** dari beranda atau pengaturan. Pilih lintasan dan geser waktu kamera ke awal untuk membandingkan komposisi dengan PDF DPU. Rasio 4:3 mengikuti lembar foto. Format 9:16 dan 16:9 memakai penyesuaian bingkai. Rekam video menjalankan lintasan dari awal dan menawarkan unduhan tanpa audio. Hasil mengikuti dukungan MediaRecorder dan laju gambar perangkat. Berkas berukuran 720 × 1280, 1280 × 720 atau 960 × 720. Resolusi detail sumber bisa lebih rendah. Avatar pemain disembunyikan selama pengambilan gambar. Pilih **Tanpa warga** untuk mencocokkan foto. Pilih **Simulasi desa** untuk menampilkan gerobak, warga dan lalu lintas, termasuk motor yang berbelok dari gang barat. Waktu dan jalur aktivitas ini merupakan ilustrasi. Beberapa kegiatan berhenti saat malam atau hujan deras. Gunakan ikon suara saat berjalan untuk mengaktifkan audio sekitar.

[Jelajah Toko GP dengan simulasi desa](https://mifdha99.github.io/pageraji-explorer/survei/?sta=1200&desa=1&rasio=16x9) memakai kamera lanskap. Parameter rasio juga menerima 9x16. Tombol **Jelajah di sini** memulai mode orang pertama pada arah kamera, waktu, cuaca dan aktivitas yang dipilih. Jika orientasi layar sama, sudut pandang vertikal juga dipertahankan. Tinggi mata kamera perlahan kembali ke tinggi pemain setelah berjalan 1,6 m. Gunakan V atau TPP untuk beralih ke orang ketiga. Pilihan sesi ini tidak menimpa preferensi aktivitas tersimpan. Tombol × menutup studio dan mengembalikan kondisi cuaca sebelumnya.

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

Jalankan npm ci dari akar repo. Masuk ke variants/survei lalu jalankan perintah berikut. Hasil build hanya ditulis ke docs/survei. Sajikan seluruh docs agar direktori assets bersama dapat dibaca.

```sh
npm test
npm run build
npm run portable
python3 -m http.server 8384 --directory ../../docs
```

Untuk pengujian browser, gunakan node tests/view.mjs dengan CHROME_PATH mengarah ke Chromium. Tetapkan REC=1 untuk menguji kedua unduhan. Mode GL dapat diuji dengan VITE_FORCE_GL=1 dan GL_URL mengarah ke URL build tersebut. Jalankan node tests/gl.mjs. Jalankan juga node tests/continuity.mjs untuk memeriksa perubahan suasana, suara dan kamera pada dua orientasi layar. Semua tes browser menyimpan gambar lokal di luar repo.

Untuk membuat ulang model gunakan Blender 3.6 LTS dan Playwright Chromium. Jalankan di variants/survei setelah dependensi akar terpasang. Skrip tidak memerlukan add-on. Semua tekstur model dipaketkan.

```sh
node tools/extract.mjs ../../../geo
blender -b --factory-startup --python-exit-code 1 -P tools/model.py -- ../../../geo ../../public/assets ../../../Pageraji-Survei.blend
```

Buka teks BACA DULU di Blender. Setiap bangunan dapat dipilih dari ID OSM. Koleksi GIS disembunyikan dari render. Gunakan tiga kamera Foto di koleksi 17 untuk melihat komposisi awal adegan survei 4:3. Tiga kamera STA lama, lima kamera animasi dan satu kamera atas juga tersedia. Koleksi 19 memisahkan detail tepi jalan. Simulasi cuaca dan karakter berjalan di web.
