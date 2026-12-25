# Pageraji Senja · radius 500 m

**[Baca panduan versi terbaru](BACA-DULU.md)** sebelum menjalankan atau mengunggah proyek. HTML dan aset memuat kedua foto referensi karakter. Tangkapan layar lama belum memuat revisi ini.

**[Pembaruan Jl. Gedong Papak dan sumber survei 2024–2025](BACA-DULU.md)** · Pilih Senja di Gedong Papak di beranda untuk memulai adegan menyeberang dengan suara. Ketuk layar untuk langsung mengendalikan karakter.


**[Mulai Jelajah di GitHub Pages](https://mifdha99.github.io/pageraji-explorer/)** · [Hasil pengujian](PENGUJIAN.md) · [Arsip tampilan lama](screenshots/)

Jelajah orang pertama dan ketiga dalam radius **500 m** dari [pin Google Maps](https://maps.app.goo.gl/geyBQpmmN2dJGSGz9) di Pageraji, Cilongok, Banyumas. Aplikasi berjalan tanpa akun, API key, atau akses GPS. Pilih **Mulai Jelajah** untuk masuk ke gang barat. Maju melewati motor dan rumah berteras. Untuk kembali ke Jl. Gedong Papak, putar kamera ke belakang lalu maju melewati simpang.

## Tanaman pinggir jalan

Titik tumbuh mengikuti koordinat dunia. Detail dekat dibuat bertahap dalam petak empat meter. Angin menggerakkan ujung daun lebih jauh daripada pangkal. Tanaman dekat jalan memakai permukaan lipat dan tekstur serat, sedangkan tajuk latar memakai bidang tekstur. Pengaturan Tinggi menambah kepadatan dan jarak pandang pada WebGL. Mulai dari gang barat untuk melihat kedua sisi jalan, atau dari adegan senja untuk melihat lalu lintas.

## Pencahayaan dan aktivitas

Buka Pengaturan untuk mengubah **Cahaya alami** dan **Aktivitas desa**. Coba suasana pagi di gang, sore setelah hujan di toko simpang, serta malam cerah. Tekan speaker untuk mendengar suara yang mengikuti situasi. Versi mandiri memakai aset lokal, termasuk dua foto wajah dan audio suasana sintetis. Baca catatan privasi di [panduan](BACA-DULU.md) sebelum menerbitkan salinan.

## Bentuk lingkungan sekitar simpang

Langsung lihat [gang barat](https://mifdha99.github.io/pageraji-explorer/?lihat=gang), [rumah sudut](https://mifdha99.github.io/pageraji-explorer/?lihat=sudut), [jalan utama](https://mifdha99.github.io/pageraji-explorer/?lihat=utama) atau [rumah merah](https://mifdha99.github.io/pageraji-explorer/?lihat=merah). Pilih **Jelajah dari sini** untuk berjalan dari titik itu. Tekan **R** atau tombol reset untuk kembali ke gang.

Fokus pemodelan manual ada di mulut gang dan deretan rumah di sebelah timur Jl. Gedong Papak, hingga sekitar 40 m dari simpang. Lima tapak diberi bentuk khusus. Acuan suasana adalah panorama Juni 2015 yang dipilih pengguna. Tafsir visual tidak dapat membuktikan kesamaan 99%. Sisi belakang, bagian tertutup, ukuran, posisi tanaman dan pengaitan tampak rumah ke tapak OSM masih perlu survei. Bagian lain dalam radius 500 m tetap dapat dijelajahi.

| Tapak OSM | Rancangan yang bisa diperiksa di model |
| --- | --- |
| [869932817](https://www.openstreetmap.org/way/869932817) | Teras menghadap jalan utama. Dinding papan berjendela menghadap gang. Ada halaman tinggi dan atap tambahan di teras. |
| [851182205](https://www.openstreetmap.org/way/851182205) | Atap pelana menghadap jalan, rangka segitiga, teras merah muda, pintu dan jendela tidak simetris. Bagian belakang dimundurkan dalam tapak yang sama. |
| [851182206](https://www.openstreetmap.org/way/851182206) | Dinding bata samping, sabuk beton, dua jendela, pintu terbuka gelap dan sayap rendah. |
| [851182207](https://www.openstreetmap.org/way/851182207) | Rumah hijau pucat, teras panjang bertiang, tembok rendah dan atap seng landai. |
| [851182199](https://www.openstreetmap.org/way/851182199) | Massa terang berteras beratap genteng di utara. Detail bangunan yang tertutup pohon lebih tentatif. |

## Melihat dari ketinggian mata

Tekan **V** atau ketuk **FPP** di kiri atas saat bermain. Posisi dan arah tetap sama. Coba berjalan di gang, lalu pilih **Jalur timur** pada minimap untuk melihat kebun dan garis bukit. Tekan sekali lagi untuk melihat karakter dari belakang.

Kamera orang pertama berada 1,635 m di atas pijakan. Gerakan kepala kecil mengikuti kecepatan dan berhenti jika pengaturan sistem mengurangi gerakan. Dalam mode ini zoom mengubah sudut pandang. Kamera orang ketiga memakai jarak yang dapat disetel. Model karakter setinggi kira-kira 1,75 m memiliki kaus putih, celana gelap dan rambut panjang beraksen perak. Kemiringan telapak mengikuti bidang tanah setempat dengan penyeimbang tubuh bagian atas.

## Waktu, cuaca dan peta

- Tekan **ikon cuaca** di baris atas atau pilih **Waktu & cuaca** di Pengaturan. Coba **Sore** dan **Usai hujan** untuk melihat pantulan di aspal. Pilih **Malam** dan **Hujan deras** untuk melihat lampu jalan serta jendela. Ikon speaker mengaktifkan suara sintetis berupa langkah, burung, jangkrik, angin, hujan dan guntur sesuai kondisi. Bunyi langkah berubah menurut kecepatan, kedekatan dengan tepi jalan dan kebasahan.
- Atur jam hingga menit atau pilih Fajar, Pagi, Siang, Sore, Senja, atau Malam. **Jam tetap** mengunci waktu. **Ikuti WIB** mengikuti jam perangkat yang dikonversi ke UTC+7. Siklus otomatis berlangsung 10, 30 atau 60 menit per hari permainan saat simulasi berjalan. Menggeser jam mengembalikan mode tetap.
- Ada 12 pilihan cuaca. **Atur intensitas** mengubah tutupan awan, hujan, kabut, angin dan kebasahan aspal. Hujan menetapkan tingkat minimum basah. Parameter cuaca berlaku langsung, termasuk ketika mengganti dari hujan ke cerah. Preferensi disimpan di browser bila tersedia. **Atur ulang** mengembalikan pukul 09.15 dan cuaca cerah. Cuaca serta posisi benda langit disimulasikan secara artistik.
- Ketuk **minimap** atau pilih **Peta & pindah lokasi**. Dua belas tombol menyediakan jalan pintas ke simpang awal, utara, timur, selatan, barat, barat laut, rumah sudut, rumah merah, toko simpang, gerbang utara, pagar putih dan talud batu. Pilih **Jalur selatan**, lalu lari lurus untuk menguji batas. Nama arah adalah label navigasi. Batas geografis tetap berlaku.
- Fitur simulasi ini ada di rekonstruksi publik. Pembanding simpang mempertahankan pencahayaan pagi untuk membandingkan komposisi. Keluar dari pembanding untuk memulihkan jam dan cuaca permainan.

Semua berkas di folder screenshots merupakan arsip sebelum revisi bentuk bangunan. Gunakan tautan langsung di atas untuk melihat keadaan versi yang dipublikasikan.

## Membandingkan dengan panorama

1. Pilih **Arsip · Juni 2015** di beranda atau di pengaturan saat bermain. Pilih **Gang barat**, **Rumah sudut**, **Jalan utama** atau **Rumah merah**.
2. Geser tampilan **Model 3D** untuk mengubah arah pandang. Pilih lagi nama sudut untuk mengembalikan arah awal. Di layar tegak bidang pandang lebih sempit.
3. Pilih **Street View** untuk memuat panorama dalam sematan terpisah Google Maps. Internet diperlukan. Jika sematan tidak tampil, ikon panah membuka panorama di Google Maps. Google menentukan ketersediaan dan tanggal gambar. Pergerakan dalam panorama tidak menggerakkan model atau karakter.
4. Kembali ke **Model 3D**, lalu pilih **Jelajah dari sini** untuk berpindah ke titik jalan yang diuji. Tombol × mengembalikan posisi permainan sebelumnya.

## Ketelitian lokasi

Pusat WGS84 adalah **−7.4009092, 109.1586991**. Tautan pendek mengarah ke pin yang ditampilkan Google Maps sebagai 7°24′03,3″ LS, 109°09′31,3″ BT, kode H5X5+JFP Pageraji, Kabupaten Banyumas. Tampilan URL Google membulatkan koordinat ke enam desimal. Data pin asli disimpan di [area.json](src/area.json). Karakter mulai di gang barat sekitar **5,3 m** dari pusat, pada posisi lokal X = 4,25 m dan Z = −3,184 m, kira-kira −7.4008804, 109.1587376.

[Panorama simpang](https://www.google.com/maps/@-7.4009208,109.1587538,231a,75y,262.37h,84.53t/data=!3m8!1e1!3m6!1s5nDp1aewhBZoSSCHmh_nHQ!2e0!5s20150601T000000!7i13312!8i6656) berada di **−7.4009208, 109.1587538**, sekitar 4,48 m dari simpul jalan OSM. Jalan dan minimap mengikuti garis OSM. Kamera pembanding model di mulut gang berada di X 8,39 m dan Z −3,59 m. Azimut awal untuk ketiga tampilan simpang adalah 262,37°, 313,12° dan 3,02°. [Panorama kedua](https://www.google.com/maps/@-7.4012062,109.1587124,231a,75y,109.15h,94.226t/data=!3m8!1e1!3m6!1swL8hdFqRnHeiSLZ6k9eO6A!2e0!5s20150601T000000!7i13312!8i6656) berada di **−7.4012062, 109.1587124**. Kamera model untuk rumah merah berada di X 4,20 m dan Z 30,70 m dengan azimut 109,15°. Tinggi kamera 2,26 m dan penempatan di jalan untuk perbandingan adalah pilihan visual. Perspektif dan letak objek di layar dapat berbeda.

Acuan visual awal adalah suasana Juni 2015. Pada pandangan barat tampak tanaman pisang, andong merah, semak rapat, motor, rumah di sisi yang lebih tinggi dan bayangan pohon. Pada arah utara tampak perkerasan tanpa marka, pagar tanaman, talud, kelapa serta kabel. Versi ini mengutamakan tampilan kebun di simpang. Warung yang terlihat di panorama Mei 2026 tidak digunakan sebagai fasad rujukan 2015. Kecocokan dengan seluruh desa pada tahun tertentu belum dibuktikan. Posisi, jenis dan jumlah motor merupakan interpretasi. Empat motor statis dilengkapi penghalang sederhana. Simulasi lalu lintas menambahkan pengendara motor bergerak di Jl. Gedong Papak. Penempatan dan kegiatan mereka bersifat ilustratif.

Mode publik bertanda **Rekonstruksi · Perkiraan**. Tabel [cakupan Google Maps Platform](https://developers.google.com/maps/coverage) belum menunjukkan cakupan Maps 3D untuk Indonesia saat diperiksa pada 21 Desember 2026. [Pemeriksa cakupan](https://developers.google.com/maps/documentation/javascript/3d/coverage?hl=id) membedakan medan global dan permukaan detail. Pencarian desa pada peta interaktif tidak memberikan hasil spesifik. Belum ada verifikasi positif bangunan fotorealistis di pin atau uji akses menggunakan API key aktif. Ketersediaan dapat berubah.

| Lapisan | Data yang dipakai | Keterbatasan |
| --- | --- | --- |
| Jalan | Garis OSM di [area.json](src/area.json) dan [outer.json](src/outer.json), termasuk latar hingga 575 m | Dua ruas 626809218 dan 626856505 membentuk jalur utama. Gang 926145817 berakhir sekitar 105 m dari pin. Lebar perkiraan gang barat 2,48 m, jalan utama 4,5–5 m dan ruas lainnya 2,75–4,5 m. Angka ini tanpa bahu tanah. Pada 791331063 satu titik berimpit dengan sudut bangunan 850987561. Jalur visual dan minimap melengkung hingga sekitar 2,5 m ke selatan di sekitar titik ini untuk menjaga akses. Poligon dan jalur sumber tetap tersedia. |
| Bangunan | 393 tapak OSM termasuk latar, 288 pusat persegi panjang dalam 500 m | Minimap memakai poligon sumber. 65 bentuk tak beraturan memakai garis poligon untuk dinding dan tabrakan, 40 di antaranya berpusat di dalam radius. Lima tapak lain mendapat bentuk khusus. Sisa 323 memakai persegi panjang berorientasi dan variasi teras. Jumlah bangunan di lapangan bisa berbeda. |
| Ketinggian | Relief Copernicus GLO-30. Kisi 49 × 49 pada interval 32 m, dihaluskan dan diinterpolasi menjadi jaring segitiga setiap 4 m. Selisih tinggi dalam lingkaran kira-kira 47,65 m. | Model permukaan sekitar 30 m per sampel dapat mencakup atap atau vegetasi. Tinggi absolut perkerasan dan undakan belum disurvei. |
| Tampilan | Rumah, teras, talud, selokan, motor parkir, tanaman, kebun dan langit dibuat secara artistik. Garis bukit diperkirakan dari tiga rentang jarak Copernicus. | Fasad, penempatan tanaman, objek, tinggi, warna, cahaya dan latar merupakan interpretasi. Tidak ada klaim kecocokan foto atau inventaris usaha terkini. |
| Foto 360° | Pembanding menampilkan sematan Google Maps terpisah. Menu juga menyediakan tautan untuk melihat lokasi karakter di Google Maps | Tanggal panorama terdekat dapat berbeda. Foto tidak menjadi model, tekstur, permukaan pijak, atau sumber tumbukan. Batas radius hanya berlaku dalam aplikasi. |
| Citra satelit dan mesh Google | Tidak ada dalam build publik | Citra satelit berupa gambar permukaan. Untuk bangunan bergeometri dibutuhkan model 3D atau sumber survei. |

## Kontrol

Untuk merekam dari awal, centang **Mulai tanpa tombol** di pengaturan beranda, lalu nyalakan perekam layar perangkat. Saat bermain, ketuk ikon **mata dicoret** di sebelah ikon wajah untuk menyembunyikan antarmuka. Joystick, kamera, gerakan dan sepeda tetap aktif di posisi semula. Ketuk dua kali di tengah layar untuk kembali.

| Aksi | Komputer | Android / sentuh |
| --- | --- | --- |
| Sembunyikan atau tampilkan kontrol | H atau Esc untuk kembali | Mata dicoret atau ketuk dua kali di tengah untuk kembali |
| Lihat karakter | C | Ikon wajah |
| Naik atau turun | B | Sepeda atau Turun |
| Mengayuh dan mengerem | W dan S | Joystick ke atas dan bawah |
| Belok | A atau D | Joystick ke samping |
| Kayuh cepat | Shift | Cepat |
| Jalan relatif ke kamera | WASD atau tombol panah | Joystick kiri |
| Kamera | Seret mouse, Q dan E untuk berputar | Geser sisi kanan sambil menggunakan joystick |
| Ganti sudut pandang | V | FPP atau TPP |
| Jarak kamera | Roda mouse atau pengaturan | Cubit dua jari atau pengaturan |
| Menengok | Alt dan seret mouse | Tahan dan geser ikon mata |
| Lari | Tahan Shift | Dorong joystick jauh ke atas |
| Lari otomatis | = | Tarik ke ikon Lari, lalu lepaskan. Ketuk joystick untuk berhenti |
| Lompat | Spasi | Lompat |
| Jongkok dan tiarap | X dan Z | Ketuk Jongkok atau Tiarap, ulangi untuk berdiri |
| Tandai tujuan | Klik minimap lalu peta besar | Ketuk minimap lalu peta besar |
| Kembali ke awal | R atau ikon panah melingkar | Ikon panah melingkar |
| Jeda dan pengaturan | Esc atau ikon penggeser | Ikon penggeser |

Utara selalu di atas minimap. Panah jingga menunjukkan arah badan, sedangkan bidang transparan mengikuti arah kamera. Berlian kuning menandai tujuan. Jarak di bawah minimap dihitung lurus secara horizontal dari pemain ke tujuan. Pesan batas muncul setelah jarak 494 m. Pilih kualitas dan aktifkan FPS di Pengaturan. Kualitas disimpan di perangkat. Suara alam buatan mulai setelah ikon speaker ditekan. Layar penuh mengikuti dukungan browser.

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

Build memeriksa TypeScript dan memperbarui game utama di `docs/` dengan mempertahankan [geo100](docs/geo100/) dan [geo100-cinema](docs/geo100-cinema/). Gunakan HTTP atau HTTPS agar pemuatan ES module dan GLB berfungsi. Model sudah tersedia. Untuk membuat ulang dari kode orisinal, jalankan `npm run avatar` sebelum build.

## Struktur dan rancangan

- [src/config.ts](src/config.ts) mengatur pusat melalui [area.json](src/area.json), radius, titik awal, lebar jalan, kecepatan, kualitas, jarak kamera, dan layanan peta. Lihat [.env.example](.env.example). Radius dapat diperbesar setelah menambah data, medan, collider dan mengulang uji lintasan.
- [src/geo.ts](src/geo.ts) mengubah derajat ke meter dengan jari-jari kelengkungan WGS84 pada lintang pin. Satu unit lokal mewakili satu meter. X ke timur, Y ke atas, Z ke selatan. Jarak memakai `hypot(x,z)`. Proyeksi linier lokal hanya dimaksudkan untuk area kecil.
- [src/controller.ts](src/controller.ts) memisahkan gerak, gravitasi, tumbukan dan kamera dari tampilan. Setiap langkah dibagi menjadi interval maksimum 1/90 detik. Masukan diagonal dinormalisasi. Kandidat posisi dibatasi ke cakram, diperiksa ulang sebelum diterima, dan dapat bergeser sepanjang penghalang. Gangguan koordinat atau ketinggian dipulihkan ke posisi aman terakhir.
- [src/surface.ts](src/surface.ts) memakai sampel relatif dalam [relief.json](src/relief.json). Tanah visual dan navigasi memakai diagonal segitiga yang sama dengan penyesuaian sentimeter untuk jalan dan bahu. Kerapatan jaring 4 m adalah hasil interpolasi. Elevasi sumber berskala sekitar 30 m. Tiga lapis cakrawala dihitung dari pin setiap 0,5° pada jarak 0,68–2,2 km, 2,2–6 km, dan 6–26,5 km. Siluet mengikuti kamera dan tidak menyimulasikan paralaks lokal.
- [src/section.ts](src/section.ts) menambahkan profil lokal perkiraan di 66 sel medan yang dipecah menjadi interval 25 cm. Kedalaman rancangan selokan gang hingga 30 cm, saluran sejajar jalan utama hingga 21,5 cm dan kenaikan halaman hingga 93 cm. Interpolasi puncak jalan diuji terpisah. Model tidak mensimulasikan aliran air.
- [src/houses.js](src/houses.js) berisi volume khusus. [src/outline.js](src/outline.js) dan [src/footprint.ts](src/footprint.ts) memakai semua titik bila tapak punya lebih dari empat sudut atau kehilangan area sekurang-kurangnya 4% terhadap kotak pembungkusnya. Tinggi atap poligon ditaksir berdasarkan jarak dari tepi. Bagian terbuka di samping rumah merah memakai dua volume terpisah.
- Fondasi mengikuti lereng. Posisi awal ditahan hingga permukaan dan model siap. Penghalang memakai kotak berorientasi atau uji titik terhadap poligon dengan radius karakter 33 cm. Ada penghalang untuk rumah, teras, pagar, tiang, motor dan sebagian batang pohon. Tata letak dapat memblokir sudut kosong. Daun, rumput, kabel, sebagian ornamen dan kontur kecil tidak memiliki benturan presisi. Kamera memeriksa lintasan dari badan, memendek di dekat dinding lalu kembali perlahan. Karakter disembunyikan sementara bila kamera terlalu dekat.
- [src/world.ts](src/world.ts), [src/avatar.ts](src/avatar.ts), [src/tiles.ts](src/tiles.ts) menggunakan **Three.js** sebagai renderer utama agar kamera, GLB, geometri rekonstruksi serta dukungan 3D Tiles dapat memakai koordinat lokal dan satu konteks WebGL. Plugin 3D Tiles dimuat secara dinamis. `src/cpu.js` adalah jalur cadangan Canvas untuk geometri Three.js pada browser tanpa WebGL atau dengan GPU emulasi yang dikenali.
- `src/terrain.js`, `buildings.js`, `garden.js`, `vehicles.js`, `kit.js` membentuk lingkungan secara deterministik. Geometri statis digabung per wilayah dan material. Detail jauh dikurangi. Resolusi gerak adaptif paling rendah pada jalur CPU dan kembali tajam setelah diam. WebGL memakai peta bayangan statis berukuran 768, 1024 atau 2048 piksel per sisi. Kanopi memakai cabang 3D dan tekstur daun pada beberapa bidang bersilangan. Rumput dan semak menggunakan teknik serupa. Pengulangan tanaman dan tepi bidang bisa terlihat dari dekat. Bayangan karakter adalah proyeksi sederhana.
- [src/atmosphere.js](src/atmosphere.js), [src/climate.ts](src/climate.ts) dan [src/panel.ts](src/panel.ts) mengatur pencahayaan, atmosfer, efek hujan dan jam. Pada WebGL, [showers.js](src/showers.js) menempatkan hujan dalam ruang sekitar kamera dengan uji kedalaman. Riak mengikuti koordinat material jalan. Volume tidak mendeteksi semua kanopi atau emperan sebagai peneduh. Jalur CPU memakai lapisan layar, sehingga percikan dapat melintas di depan objek. Gerak daun di WebGL menggunakan shader. Material aspal memadukan albedo, normal, kekasaran, tambalan dan pola genangan. Pada WebGL Sedang dan Tinggi, [reflections.js](src/reflections.js) mencerminkan sebagian lingkungan terhadap bidang singgung lokal jalan dengan resolusi dan laju terbatas. Kualitas Rendah, resolusi adaptif yang turun dan jalur CPU memakai pendekatan lebih ringan. Pantulan tidak mencakup semua objek.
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
gdal_translate -projwin 109.1532 -7.3955 109.1642 -7.4064 -of XYZ DEM.tif zone.xyz
python3 tools/extend.py area500.osm zone.xyz
gdal_translate -of ENVI -ot Float32 DEM.tif surface.bin
python3 tools/relief.py surface.bin
```

Skrip pertama mereproduksi 31 tapak asli. Skrip kedua mempertahankan urutannya, menambahkan 362 tapak, memotong ruas jalan dan memperbarui gradien lama. Skrip ketiga menghasilkan relief serta cakrawala dari satu ubin asli S08 E109 ukuran 3600 × 3600, dengan keluaran ENVI little-endian. Data diperhalus untuk mengurangi pengaruh tajuk dan atap. Jika OSM berubah, tinjau ulang urutan tapak, ID, cabang, penempatan objek dan titik awal sebelum memakai hasilnya. Untuk menjalankan demo tidak perlu mengunduh data mentah.

## Deployment GitHub Pages

1. Jalankan `npm ci`, `npm test` dan `npm run build` tanpa key.
2. Sertakan `docs/` hasil build pada branch `main`, periksa perubahan dan unggah. Basis URL relatif mendukung subfolder proyek.
3. Pada **Settings → Pages** pilih **Deploy from a branch**, **main**, **/docs**, lalu **Save**. Tunggu alur Pages berhasil dan uji tautan publik. Untuk perubahan berikutnya, bangun ulang dan unggah ulang folder `docs/`.

## Data dan lisensi

- © [Kontributor OpenStreetMap](https://www.openstreetmap.org/copyright). [Ekstrak Pageraji](https://api.openstreetmap.org/api/0.6/map?bbox=109.15765,-7.40190,109.15978,-7.39995). [Ekstrak perluasan](https://api.openstreetmap.org/api/0.6/map?bbox=109.15340,-7.40620,109.16400,-7.39560). Data geografis turunan dalam [area.json](src/area.json) dan [outer.json](src/outer.json) tersedia sesuai [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- [Copernicus DEM GLO-30, S08 E109](https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S08_00_E109_00_DEM/Copernicus_DSM_COG_10_S08_00_E109_00_DEM.tif). [Kisi relief dan cakrawala](src/relief.json) serta [gradien lama](src/gradient.json) tunduk pada [lisensi Copernicus WorldDEM-30](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf). Produk turunan tidak disahkan atau dijamin oleh pemegang lisensi maupun badan Copernicus. Pengguna berikutnya juga harus memenuhi ketentuan sumber.
  
  > produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved
- Tekstur [aspal](https://polyhaven.com/a/aerial_asphalt_01), [agregat, normal dan kekasaran aspal](https://polyhaven.com/a/worn_asphalt), [tanah](https://polyhaven.com/a/brown_mud_dry), [rumput](https://polyhaven.com/a/grass_ground), [beton](https://polyhaven.com/a/concrete_moss), [serasah](https://polyhaven.com/a/leafy_grass), [batang](https://polyhaven.com/a/palm_tree_bark), [genteng](https://polyhaven.com/a/roof_tiles) dan [langit](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) dari [Poly Haven, CC0](https://polyhaven.com/license).
- [Three.js r176](public/assets/three-LICENSE.txt) dengan loader dan exporter glTF, MIT. [3D Tiles Renderer 0.4.19](public/assets/tiles-LICENSE.txt), Apache 2.0. [Plus Jakarta Sans](public/assets/jakarta-LICENSE.txt), SIL OFL. [Draco](https://github.com/google/draco/blob/main/LICENSE) diunduh saat dibutuhkan oleh mode Google.
- `kebun.webp`, `tajuk.webp`, `teras.webp`, `pematang.webp` dan `kain.webp` dibuat khusus dengan generator gambar OpenAI dari deskripsi teks, lalu dikodekan sebagai WebP. Isinya mencakup daun, tajuk, rumpun padi, rumput, pakaian, ransel, pintu, jendela, plester dan batu. Semua menggambarkan perkiraan artistik. Tidak ada materi Google yang diberikan ke generator.
- Pembanding menggunakan sematan resmi dari menu Bagikan Google Maps yang dimuat hanya ketika pengguna memilih Street View. Permintaan dan atribusi dikelola Google di dalam iframe. Permainan dapat dijalankan tanpa memuat iframe.
- Karakter, rig berbasis sendi, animasi, model prosedural, ikon, tekstur plester serta suara dibuat untuk proyek ini, termasuk pengembangan lanjutan dari [Pageraji Walk](https://github.com/mifdha99/pageraji-walk). Hak atas karya orisinal tetap pada pemegang haknya. Tidak memakai karakter atau aset dari GTA. Layanan Google tunduk pada ketentuan Google Maps Platform. Tidak ada salinan panorama atau model Google di repo.
