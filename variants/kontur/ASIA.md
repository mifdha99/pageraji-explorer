# Aset dan batas rekonstruksi

[Asia 3D Assets](https://github.com/PandhuWibowo/asia-3d-assets/tree/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462) karya PandhuWibowo digunakan di bawah [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tekstur alam dan bahan dari Poly Haven berlisensi CC0. Lihat [kredit pembuat](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/CREDITS.md). Perubahan mencakup seleksi bagian, penggabungan mesh statis, kuantisasi atribut, penyesuaian warna dan skala, atlas WebP serta gerak daun.

- STA 1+100. Pisang di kanan talud dan kelapa di belakang halaman. Struktur rumah hijau mengikuti model terdahulu.
- STA 1+200. Parkir motor di depan toko, bukaan toko di kiri dan daun pisang di kanan mengikuti foto. Model kendaraan, barang jualan dan merek rekaan bersifat ilustratif. Peralatan gerobak dan tempat duduk menyertai simulasi. Matikan aktivitas saat membandingkan dengan foto DPU.
- STA 1+300. Vegetasi di balik pagar dan sisi berlawanan mengikuti kelompok yang terlihat. Komponen kelistrikan dipasang di tiang lama agar rentang kabel tetap mengikuti jalan.
- Foto survei DPU ruas 85 tanggal 19 September 2025 dan cuplikan video yang tersedia membantu menyelaraskan posisi relatif. Tidak ada klaim spesies, dimensi atau letak setiap barang terukur. GPS 1+400 dan 1+500 tetap dikecualikan.
- Vegetasi tepi Kali Logawa dan kelompok batu adalah ilustrasi pada rute yang dipadatkan. Tidak ada bangunan baru yang dianggap terverifikasi. Tapak, jembatan, profil tanah dan jalur pendakian tetap memakai rekonstruksi Kontur.

Paket menggunakan dua sumber lokal, satu atlas dan satu berkas geometri terkompresi. Setiap jenis menggunakan satu buffer bersama dengan jarak pandang menurut ukuran dan profil. Saat unduhan gagal, bentuk lama digunakan. Lihat src/asia.js untuk susunan data dan titik penempatan. Jalankan npm test dan npm run build dari direktori ini.

## Daftar model sumber

| Model | Segitiga per salinan |
|---|---:|
| [banana_plant](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/banana_plant/banana_plant_lod1.glb) | 5156 |
| [coconut_palm](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/coconut_palm/coconut_palm_lod2.glb) | 3264 |
| [grass_clump](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/grass_clump/grass_clump_lod2.glb) | 224 |
| [mango_tree](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/mango_tree/mango_tree_lod1.glb) | 5044 |
| [rain_tree](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/rain_tree/rain_tree_lod2.glb) | 2604 |
| [bamboo_clump](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/bamboo_clump/bamboo_clump_lod1.glb) | 2880 |
| [boulders](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/nature/boulders/boulders_lod1.glb) | 1920 |
| [utility_pole](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/street/utility_pole/utility_pole_lod1.glb) | 8521 |
| [underbone_motorcycle](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/vehicles/underbone_motorcycle/underbone_motorcycle_lod2.glb) | 8556 |
| [maxi_scooter_elegant](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/vehicles/maxi_scooter_elegant/maxi_scooter_elegant_lod2.glb) | 12259 |
| [store_shelf](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/store_shelf/store_shelf_lod1.glb) | 13108 |
| [wooden_crate](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/market/wooden_crate/wooden_crate_lod1.glb) | 1992 |
| [goods_sack](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/market/goods_sack/goods_sack_lod2.glb) | 416 |
| [potted_plant](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/interiors/potted_plant/potted_plant_lod1.glb) | 496 |
| [plastic_stool](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/furniture/plastic_stool/plastic_stool_lod1.glb) | 1396 |
| [coffee_sachets](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/coffee_sachets/coffee_sachets_lod1.glb) | 1000 |
| [water_gallon](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/water_gallon/water_gallon_lod1.glb) | 972 |
| [tea_bottle](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/tea_bottle/tea_bottle_lod1.glb) | 1012 |
| [instant_noodle_pack](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/instant_noodle_pack/instant_noodle_pack_lod1.glb) | 196 |
| [condensed_milk](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/condensed_milk/condensed_milk_lod1.glb) | 338 |
| [gas_cylinder](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/gas_cylinder/gas_cylinder_lod1.glb) | 872 |
| [bakso_cart_aluminium](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/vehicles/bakso_cart_aluminium/bakso_cart_aluminium_lod1.glb) | 8350 |
| [wooden_table](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/furniture/wooden_table/wooden_table_lod2.glb) | 156 |
| [plastic_chair](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/furniture/plastic_chair/plastic_chair_lod1.glb) | 828 |
| [energy_drink](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/energy_drink/energy_drink_lod1.glb) | 392 |
| [instant_noodle_cup](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/instant_noodle_cup/instant_noodle_cup_lod1.glb) | 250 |
| [fish_sauce](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/fish_sauce/fish_sauce_lod1.glb) | 496 |
| [chili_sauce](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/products/chili_sauce/chili_sauce_lod1.glb) | 524 |
| [ojol_helmet](https://github.com/PandhuWibowo/asia-3d-assets/blob/b795ce474f2ae35a3019d78a6f4ad2a45a9b3462/assets/gear/ojol_helmet/ojol_helmet_lod2.glb) | 2754 |
