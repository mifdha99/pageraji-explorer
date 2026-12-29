# Aset desa Pageraji

Pilih **Mulai Jelajah**, buka minimap di kanan atas dan gulir ke nomor hijau 13–16. Ketuk **FPP** untuk melihat detail dari dekat.

| Nomor | Tujuan | Yang bisa dilihat |
| --- | --- | --- |
| 9 | Toko simpang | Tabung gas, galon, botol teh, mi instan dan kopi saset |
| 13 | Warung makan | Gerobak bakso, meja makan, kursi, payung, motor dan pohon mangga |
| 14 | Pos ronda | Becak, bangku, bambu dan tanaman dalam pot |
| 15 | Sawah & saung | Dua petak sawah, ikat padi, tanaman padi, kelapa dan bebatuan |
| 16 | Pasar kecil | Lapak sayur, rak dagangan, karung, peti, pikap dan motor |

Ke-34 model digunakan di 51 penempatan. Model tambahan bersifat statis dan posisi tiap objek merupakan ilustrasi. Pembaruan berlaku pada rekonstruksi utama. Varian Geo100 tetap seperti semula.

## Menjalankan dan memeriksa

Jalankan `npm ci` dan `npm run dev` dari direktori proyek. Aktifkan **Tampilkan FPS dan diagnostik** di pengaturan untuk memeriksa jumlah model. Bila paket gagal dimuat, permainan tetap berjalan dengan 12 tujuan awal dan tanpa penghalang dari paket.

Jalankan `npm test` untuk menguji model, lokasi dan jalur. Gunakan `npm run build` untuk membuat keluaran web dalam folder `docs`. Untuk versi mandiri, jalankan `node tools/portable.mjs Pageraji-Desa.html`.

## Sumber model

[Asia 3D Assets](https://github.com/PandhuWibowo/asia-3d-assets) karya PandhuWibowo menggunakan lisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Model LOD1 dan LOD2 dijadikan objek statis, material disederhanakan, tekstur diubah ke WebP dan geometri dikompresi dengan Meshopt.

- [Daftar lengkap 34 sumber dan perubahan](public/assets/asia-3d-CREDITS.txt)
- [Lisensi dekoder Meshoptimizer](public/assets/meshoptimizer-LICENSE.txt)
- [Model GLB dengan nama per objek](public/assets/desa.glb)
- [Penempatan objek dan penghalang](src/villageLayout.ts)
- [Pemuatan model Three.js](src/villageAssets.ts)
