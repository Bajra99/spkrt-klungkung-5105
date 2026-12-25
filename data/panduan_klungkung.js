// Basis Data Panduan Lapangan & Anti-Anomali SPKRT 2027
// Disusun mengacu pada Buku 2 (21 Okt 2026), Buku 4 (23 Okt 2026), dan Buku 5 resmi BPS RI
// Disesuaikan untuk BPS Kabupaten Klungkung (5105)

window.SPKRT_DATA = {
  meta: {
    wilayah: "BPS Kabupaten Klungkung",
    kodeWilayah: "5105",
    pedoman: "Buku 2 (21 Okt 2026), Buku 4 (23 Okt 2026), Buku 5 Master Kode SPKRT 2027",
    tahun: 2027
  },

  categories: [
    { id: "lokal", label: "Khas Bali & Klungkung" },
    { id: "rutin", label: "Rumah Tangga & Wajib" },
    { id: "perumahan", label: "Perumahan, Listrik & Air" },
    { id: "wanita", label: "Kebutuhan Wanita (>=10 thn)" },
    { id: "pria", label: "Pria Dewasa" },
    { id: "anak", label: "Anak & Bayi" },
    { id: "pendidikan", label: "Pendidikan & Sekolah" },
    { id: "kesehatan", label: "Kesehatan" },
    { id: "transportasi", label: "Transportasi & Kendaraan" },
    { id: "digital", label: "Komunikasi, Digital & Bank" },
    { id: "pakaian", label: "Pakaian & Alas Kaki" },
    { id: "jasa", label: "Rekreasi & Jasa Lain" },
    { id: "nonkonsumsi", label: "Bukan Konsumsi & Pengecualian" }
  ],

  statusMeta: {
    konsumsi: { label: "Masuk BL/BLp (Konsumsi)", short: "BL/BLp Konsumsi", tone: "ok" },
    bukan_konsumsi: { label: "Bukan Konsumsi (Tetap BL/BLp)", short: "Bukan Konsumsi", tone: "info" },
    hr: { label: "Tidak di BL (Masuk HR/HRp)", short: "Masuk HR/HRp", tone: "warn" },
    tidak_dicatat: { label: "Tidak Dicatat", short: "Tidak Dicatat", tone: "danger" }
  },

  // ~125 item kurasi lengkap mencakup kasus Buku 2 §5.5, Buku 4, dan komoditas lokal Klungkung (terverifikasi Buku 5)
  items: [
    // === KHAS BALI & KLUNGKUNG (Terverifikasi Buku 5) ===
    {
      id: "canang-sari", nama: "Canang Sari (Sembahyang Harian)", alias: "canang, banten saiban, sesajen harian, bunga sembahyang, ceper",
      status: "konsumsi", rawan: true, lokal: true, kategori: "lokal", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Canang sari biasa", satuan: "buah / bungkus",
      kode10: "1122013001", kode89: "1 / 1 atau 3",
      catatan: "Tercatat resmi di Buku 5 kode 1122013001 (Kelompok 11). Dicatat penuh selama 1 bulan. Jika membeli eceran harian, tulis total pembelian tiap tanggal transaksi atau rekap harian yang jelas."
    },
    {
      id: "hio-dupa", nama: "Hio / Dupa Sembahyang", alias: "dupa aromaterapi, dupa bali, hio, dupa harum, dupa renteng",
      status: "konsumsi", rawan: true, lokal: true, kategori: "lokal", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Hio/dupa harum kemasan isi 50 batang", satuan: "bungkus / batang",
      kode10: "1122008001", kode89: "1 / 1 atau 3",
      catatan: "Masuk Kelompok 11 (kode 1122008xxx). Hindari satuan renteng/pack besar tanpa rincian, konversi ke bungkus atau batang standar."
    },
    {
      id: "endek-klungkung", nama: "Kain Endek Bali Klungkung", alias: "kain tenun endek, endek bali, endek klungkung, kain rangrang",
      status: "konsumsi", rawan: false, lokal: true, kategori: "lokal", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kain batik tenun Endek Bali Klungkung 2 meter", satuan: "meter / potong",
      kode10: "0211008020", kode89: "1 / 1 atau 3",
      catatan: "Memiliki kode kualitas resmi sendiri di Buku 5: 0211008020 (KAIN BATIK - ENDEK BALI KLUNGKUNG). Catat dalam satuan meter atau potong."
    },
    {
      id: "kain-kamen", nama: "Kain Kamen (Pakaian Adat Bali)", alias: "kamen bali, kamen endek, kamen batik, kamen jadi, saput",
      status: "konsumsi", rawan: false, lokal: true, kategori: "lokal", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kain kamen motif batik Bali", satuan: "buah / potong",
      kode10: "0211014001", kode89: "1 / 1 atau 3",
      catatan: "Tercatat resmi di Buku 5 kode 0211014001 s.d. 0211014004 (Kain Kamen). Tulis motif/bahan pada Kolom [4]."
    },
    {
      id: "kain-kebaya", nama: "Kain Kebaya / Brokat & Pakaian Adat", alias: "kebaya bali, brokat, udeng, destar, selendang, baju adat, pakaian adat",
      status: "konsumsi", rawan: false, lokal: true, kategori: "lokal", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kain bahan brokat kebaya / pakaian adat Bali", satuan: "meter / stel / buah",
      kode10: "0211005001", kode89: "1 / 1 atau 3",
      catatan: "Kain bahan kebaya/brokat masuk kode 0211005xxx; pakaian adat jadi masuk kode 0212120xxx. Untuk udeng/destar gunakan istilah nasional (ikat kepala/pakaian adat)."
    },
    {
      id: "kain-songket", nama: "Kain Songket Bali", alias: "songket klungkung, songket sidemen, saput songket",
      status: "konsumsi", rawan: false, lokal: true, kategori: "lokal", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kain songket kombinasi", satuan: "potong / buah",
      kode10: "0211021001", kode89: "1 / 3",
      catatan: "Tercatat di Buku 5 kode 0211021xxx (Kelompok 02). Dicatat saat barang diterima (konsep akuisisi), termasuk jika dibeli mencicil (Kolom 8 kode 2)."
    },
    {
      id: "banten-upakara", nama: "Banten / Perlengkapan Upakara (Odalan, Galungan, Kuningan)", alias: "pejati, daksina, janur, busung, slepan, penjor, banten piodalan",
      status: "konsumsi", rawan: true, lokal: true, kategori: "lokal", kel: "11",
      lokasi: "BL (Non-Makanan) & HR (Jika Makanan Dikonsumsi)", contoh: "Perlengkapan sembahyang / canang dan janur upakara", satuan: "paket / buah",
      kode10: "1122013001", kode89: "1 / 1 atau 3",
      catatan: "Pisahkan komponennya: unsur perlengkapan sembahyang non-makanan (canang, dupa, janur/penjor, bokor) masuk BL Kelompok 11. Buah, jajan, atau daging yang benar-benar dimakan RT dicatat di HR pada minggu pendataan HR."
    },
    {
      id: "punia-sumbangan-adat", nama: "Dana Punia / Sumbangan Adat / Patus / Kematian", alias: "punia pura, patus banjar, sumbangan ngaben, sumbangan nikah, metulung, nyumbang",
      status: "bukan_konsumsi", rawan: true, lokal: true, kategori: "lokal", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi)", contoh: "Sumbangan / dana punia upacara adat (tanpa balas jasa)", satuan: "kali / paket",
      kode10: "1211020001", kode89: "5 / 3",
      catatan: "Sumbangan/pemberian kepada pihak lain tanpa balas jasa wajib Kolom (8) = 5, kode Kolom (3) = 1211020001, dan disalin ke VPKRT27-S Blok VII.1."
    },
    {
      id: "iuran-banjar-sampah", nama: "Iuran Kebersihan / Sampah & Keamanan Banjar/Desa", alias: "iuran banjar, iuran sampah, iuran pecalang, iuran keamanan, iuran rt rw",
      status: "konsumsi", rawan: true, lokal: true, kategori: "lokal", kel: "03",
      lokasi: "VPKRT27-BL", contoh: "Iuran kebersihan dan sampah bulanan desa/banjar", satuan: "bulan",
      kode10: "0322014001", kode89: "1 / 3",
      catatan: "Iuran rutin yang memiliki balas jasa layanan (angkut sampah, kebersihan, keamanan) masuk konsumsi Kelompok 03 (kode 0322014001 / 0332001002). Jenis pasar = 3 (Outlet/penyedia jasa)."
    },
    {
      id: "tuak-arak", nama: "Tuak / Arak Bali / Minuman Beralkohol", alias: "tuak kelapa, tuak manis, arak bali, brem, bir bintang",
      status: "hr", rawan: true, lokal: true, kategori: "lokal", kel: "01",
      lokasi: "VPKRT27-HR / HRp (BUKAN BL)", contoh: "Tuak kelapa (dicatat di HR pada minggu makanan)", satuan: "botol / liter",
      kode10: "0131001001", kode89: "1 / 1 atau 3",
      catatan: "Tuak (0131001xxx) dan minuman beralkohol masuk Kelompok 01 sehingga TIDAK dicatat di VPKRT27-BL/BLp. Catat hanya di VPKRT27-HR/HRp saat minggu pendataan makanan."
    },
    {
      id: "babi-guling-lawar", nama: "Babi Guling / Lawar / Sate Lilit / Tipat Cantok", alias: "nasi babi guling, lawar bali, sate lilit, serombotan klungkung, tipat cantok",
      status: "hr", rawan: true, lokal: true, kategori: "lokal", kel: "10",
      lokasi: "VPKRT27-HR / HRp (BUKAN BL)", contoh: "Makanan jadi (catat di HR/HRp, bukan BL)", satuan: "porsi / bungkus",
      kode10: "", kode89: "1 / 3",
      catatan: "Semua makanan jadi (termasuk Serombotan Klungkung, Sate Lilit, Babi Guling) dicatat di HR/HRp, BUKAN di BL. Jika beli lewat GoFood/GrabFood, ONGKIR dan biaya layanannya tetap masuk BL!"
    },
    {
      id: "sewa-boat-nusa-penida", nama: "Tiket Fast Boat / Kapal Penyeberangan (Nusa Penida - Kusamba/Sanur)", alias: "fast boat nusa penida, kapal kusamba, sampalan, roro padangbai, penyeberangan laut",
      status: "konsumsi", rawan: false, lokal: true, kategori: "lokal", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Tiket kapal penyeberangan Kusamba - Nusa Penida", satuan: "kali / tiket",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Masuk Kelompok 06 (Transportasi Laut/Penyeberangan). Jika beli langsung di pelabuhan/loket kode pasar = 3; jika lewat aplikasi/web online kode pasar = 5."
    },

    // === PERUMAHAN, LISTRIK & AIR (WAJIB TIAP BULAN) ===
    {
      id: "imputasi-sewa-rumah", nama: "Imputasi Sewa Rumah Milik Sendiri", alias: "perkiraan sewa rumah sendiri, rumah sendiri, kontrakan perkiraan",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Perkiraan sewa rumah milik sendiri", satuan: "bulan",
      kode10: "0313001001", kode89: "6 / 3",
      catatan: "WAJIB ada tiap bulan untuk rumah milik sendiri (Buku 2 §5.5 no. 5). Estimasi berdasarkan tarif sewa wajar rumah serupa di lingkungan sekitar. Kolom (8) = 6 (Lainnya), jelaskan di Kolom (10)."
    },
    {
      id: "sewa-kontrak-rumah", nama: "Sewa / Kontrak Rumah atau Indekos", alias: "kontrakan, biaya kos, bayar sewa rumah bulanan, tahunan",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Sewa rumah kontrakan bulanan", satuan: "bulan",
      kode10: "0311002001", kode89: "1 / 3",
      catatan: "Jika bayar sewa tahunan sekaligus, bagi rata per bulan (1/12) agar tercatat setiap bulan sesuai periode pemakaian."
    },
    {
      id: "rumah-dinas-bebas-sewa", nama: "Perkiraan Sewa Rumah Dinas / Bebas Sewa", alias: "rumah dinas, rumah orang tua gratis, numpang rumah",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Perkiraan sewa rumah bebas sewa / dinas", satuan: "bulan",
      kode10: "0314001001", kode89: "3 atau 4 / 3",
      catatan: "Tetap wajib diimputasi tiap bulan! Dari keluarga/RT lain gunakan Kolom (8) = 3; dari instansi/perusahaan gunakan Kolom (8) = 4."
    },
    {
      id: "listrik-token", nama: "Listrik Prabayar (Token PLN)", alias: "token listrik, pulsa pln, listrik prabayar, daya 900va, 1300va, 2200va",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Token listrik PLN prabayar 1300 VA (nilai kWh + admin)", satuan: "kWh / kali",
      kode10: "0341001001", kode89: "1 / 4 atau 5",
      catatan: "Wajib tercatat setiap bulan (Buku 2 §5.5 no. 5). Jika beli di PLN Mobile/m-banking/e-commerce kode pasar = 5; di minimarket kode 4; di loket/konter kode 3. Catat juga biaya admin jika terpisah."
    },
    {
      id: "listrik-pascabayar", nama: "Tagihan Listrik Pascabayar (PLN)", alias: "bayar listrik bulanan, rekening listrik pln",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Tagihan listrik PLN pascabayar 1300 VA", satuan: "bulan / kWh",
      kode10: "0341001001", kode89: "1 / 5",
      catatan: "Dicatat sebesar total tagihan bulanan yang dibayar. Biaya admin pembayaran dicatat terpisah atau sesuai rincian struk."
    },
    {
      id: "air-pdam", nama: "Tagihan Air PDAM / PAM / PAMSIMAS", alias: "air pam, pdam klungkung, rekening air, air bersih bulanan",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL (WAJIB TIAP BULAN)", contoh: "Tagihan air bersih PDAM bulanan", satuan: "m3 / bulan",
      kode10: "0331001001", kode89: "1 / 3 atau 5",
      catatan: "Wajib ada tiap bulan jika RT menggunakan PDAM. Jika memakai sumur bor/pompa sendiri, tidak perlu imputasi air, tapi konsumsi listrik pompanya sudah masuk tagihan listrik."
    },
    {
      id: "gas-lpg", nama: "Gas LPG (3 kg / Bright Gas 5,5 kg / 12 kg)", alias: "elpiji, gas melon, tabung gas isi ulang, bright gas",
      status: "konsumsi", rawan: true, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL", contoh: "Isi ulang gas LPG 3 kg (melon)", satuan: "tabung / kg",
      kode10: "0342002007", kode89: "1 / 3",
      catatan: "Catat nilai isi ulang gas saja. Jika membeli tabung perdana berupa uang jaminan/deposit yang bisa kembali, depositnya TIDAK dicatat (Buku 2 §5.5 no. 17)."
    },
    {
      id: "air-galon-isi-ulang", nama: "Air Minum Galon Isi Ulang / Kemasan", alias: "aqua galon, le minerale galon, depot air isi ulang",
      status: "hr", rawan: true, kategori: "rutin", kel: "01",
      lokasi: "VPKRT27-HR / HRp (BUKAN BL)", contoh: "Air minum galon masuk HR/HRp (Kelompok 01 Minuman)", satuan: "galon / liter",
      kode10: "", kode89: "1 / 3",
      catatan: "Perhatian: Air minum kemasan/galon adalah minuman (Kelompok 01) sehingga dicatat di HR/HRp. Deposit tabung galon yang dapat dikembalikan tidak dicatat."
    },
    {
      id: "perbaikan-rumah", nama: "Perbaikan Ringan Rumah & Bahan Bangunan", alias: "cat tembok, semen, kran air, saklar, upah tukang bangunan, perbaikan genteng",
      status: "konsumsi", rawan: false, kategori: "perumahan", kel: "03",
      lokasi: "VPKRT27-BL", contoh: "Cat tembok Dulux 5 kg / Upah tukang perbaikan atap", satuan: "kaleng / hari",
      kode10: "", kode89: "1 / 3",
      catatan: "Perbaikan/pemeliharaan ringan rumah masuk konsumsi Kelompok 03. Pembangunan rumah baru atau renovasi besar penambah aset masuk Kelompok 12 (bukan konsumsi)."
    },
    {
      id: "lampu-led", nama: "Lampu LED / Alat Listrik Rumah Tangga", alias: "bohlam philips, lampu hannochs, kabel stop kontak, baterai",
      status: "konsumsi", rawan: false, kategori: "perumahan", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Lampu LED Philips Essential 12 watt", satuan: "buah",
      kode10: "", kode89: "1 / 3 atau 4",
      catatan: "Masuk Kelompok 04 (Perlengkapan Rumah Tangga). Tulis merek dan daya watt di Kolom [4]."
    },

    // === RUMAH TANGGA & KEBUTUHAN RUTIN ===
    {
      id: "sabun-mandi", nama: "Sabun Mandi (Batang / Cair)", alias: "lifebuoy, lux, nuvo, dettol, biore, giv, sabun anak",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Sabun mandi batang Lifebuoy Total 10 70 gram", satuan: "batang / ml",
      kode10: "", kode89: "1 / 2 atau 4",
      catatan: "Item wajib cek tiap bulan. Jika beli 1 pack isi 4 batang, tulis jumlah 4 batang (bukan 1 pack)."
    },
    {
      id: "sampo", nama: "Sampo / Kondisioner Rambut", alias: "pantene, sunsillk, clear, head shoulders, lifebuoy sampo, zinc, zwitsal",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Sampo Pantene Anti Lepek 160 ml", satuan: "botol / sachet",
      kode10: "", kode89: "1 / 4",
      catatan: "Jangan tulis satuan renteng! Konversi 1 renteng isi 12 sachet menjadi 12 sachet."
    },
    {
      id: "pasta-sikat-gigi", nama: "Pasta Gigi (Odol) & Sikat Gigi", alias: "odol, pepsodent, ciptadent, sensodyne, formula, oral-b",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Pasta gigi Pepsodent Pencegah Gigi Berlubang 225 gram", satuan: "tube / buah",
      kode10: "", kode89: "1 / 4",
      catatan: "Gunakan istilah nasional 'Pasta gigi', bukan 'Odol'. Sikat gigi elektrik juga masuk Kelompok 11."
    },
    {
      id: "detergen-pewangi", nama: "Detergen, Pelembut & Pewangi Pakaian", alias: "rinso, attack, daia, soklin, molto, downy, kispray, sabun cuci baju",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Detergen cair Rinso Anti Noda 750 ml", satuan: "bungkus / botol / ml",
      kode10: "", kode89: "1 / 2 atau 4",
      catatan: "Masuk Kelompok 04 (Pemeliharaan Rutin RT). Sangat rawan anomali bila kosong selama 1 bulan tanpa alasan stok."
    },
    {
      id: "sabun-cuci-piring", nama: "Sabun Cuci Piring & Pembersih Lantai", alias: "sunlight, mama lemon, wipol, superpell, vixal, harpic, stella pengharum",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Sabun cuci piring Sunlight jeruk nipis 755 ml", satuan: "bungkus / botol",
      kode10: "", kode89: "1 / 2 atau 4",
      catatan: "Masuk Kelompok 04. Tulis ukuran kemasan (ml/gram) dan merek secara jelas di Kolom [4]."
    },
    {
      id: "tisu-kapas", nama: "Tisu Wajah, Tisu Toilet & Tisu Basah", alias: "paseo, nice, tessa, jolly, mitu baby wipes",
      status: "konsumsi", rawan: false, kategori: "rutin", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Tisu wajah Paseo Smart 250 lembar", satuan: "bungkus / gulung",
      kode10: "", kode89: "1 / 4",
      catatan: "Jika beli tisu toilet 1 pack isi 12 gulung, catat 12 gulung."
    },
    {
      id: "obat-nyamuk", nama: "Obat Nyamuk (Bakar, Semprot, Elektrik, Losion)", alias: "baygon, hit, vape, autan, soffell, obat serangga",
      status: "konsumsi", rawan: false, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Obat nyamuk semprot HIT 600 ml", satuan: "kaleng / kotak / sachet",
      kode10: "", kode89: "1 / 4",
      catatan: "Masuk Kelompok 04 (barang pemeliharaan rutin rumah tangga)."
    },
    {
      id: "upah-art-menginap", nama: "Gaji / Upah ART Menginap (ARTL)", alias: "pembantu menginap, baby sitter menginap, sopir menginap, satpam menginap",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL (Wajib cocok Subblok IV.2)", contoh: "Gaji bulanan asisten rumah tangga menginap", satuan: "bulan",
      kode10: "", kode89: "1 / 3",
      catatan: "ARTL dicatat di Subblok IV.2. Gaji bulanan yang dibayar majikan dicatat di Blok V sebagai jasa RT. Belanja pribadi ARTL dari gajinya sendiri TIDAK dicatat."
    },
    {
      id: "upah-art-pulang-pergi", nama: "Upah ART Tidak Menginap (Bukan ART)", alias: "pembantu pulang pergi, tukang cuci gosok, tukang kebun harian",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL (Cek Subblok IV.3)", contoh: "Upah asisten rumah tangga harian / bulanan tidak menginap", satuan: "bulan / hari",
      kode10: "", kode89: "1 / 3",
      catatan: "Jika mendapat makan tetapi tidak menginap, isikan di Subblok IV.3. Upahnya tetap dicatat di Blok V Kelompok 04."
    },
    {
      id: "elektronik-rt", nama: "Elektronik & Perabot RT (Mesin Cuci, Kulkas, TV, Vacuum, Kipas)", alias: "ac, kulkas, rice cooker, blender, setrika, dispenser, kasur, meja",
      status: "konsumsi", rawan: true, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Vacuum cleaner cordless Deerma VC20 Plus", satuan: "unit",
      kode10: "", kode89: "1 atau 2 / 3 atau 5",
      catatan: "Dicatat penuh saat barang diterima (konsep akuisisi). Jika beli cicilan/kartu kredit, catat harga penuh di Kolom (7) dengan Kolom (8) = 2."
    },
    {
      id: "servis-ac-elektronik", nama: "Jasa Servis AC / Mesin Cuci / Elektronik", alias: "cuci ac, isi freon, servis kulkas, reparasi tv, servis kipas",
      status: "konsumsi", rawan: false, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL", contoh: "Jasa cuci dan servis ringan AC 2 unit", satuan: "unit / kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Sering terlupa responden (Buku 2 §5.5 no. 15). Gali aktif jasa teknisi/servis yang dipanggil ke rumah."
    },
    {
      id: "laundry", nama: "Jasa Laundry / Cuci Setrika Kiloan", alias: "binatu, cuci karpet, cuci bedcover, dry clean",
      status: "konsumsi", rawan: false, kategori: "rutin", kel: "04",
      lokasi: "VPKRT27-BL / BLp", contoh: "Jasa laundry cuci setrika kiloan 8 kg", satuan: "kg / potong",
      kode10: "", kode89: "1 / 3",
      catatan: "Masuk Kelompok 04 (jasa rumah tangga). Catat berat kg atau jumlah potong."
    },

    // === KEBUTUHAN WANITA (>=10 THN) ===
    {
      id: "pembalut-wanita", nama: "Pembalut Wanita / Pantyliner", alias: "charm, laurier, softex, kotex, pembalut malam",
      status: "konsumsi", rawan: true, kategori: "wanita", kel: "11",
      lokasi: "VPKRT27-BL / BLp (Wajib Cek Buku 4)", contoh: "Pembalut wanita Laurier Relax Night isi 16", satuan: "bungkus",
      kode10: "1112003001", kode89: "1 / 4",
      catatan: "Buku 4 hal. 29: Jika Blok IV ada perempuan umur >=10 tahun, PML wajib memeriksa pengeluaran kebutuhan wanita di Blok V. Jika tidak beli bulan ini, beri alasan di Blok III."
    },
    {
      id: "skincare-kosmetik", nama: "Skincare & Kosmetik (Sunscreen, Serum, Bedak, Lipstik)", alias: "skintific, wardah, azarine, garnier, ponds, nivea, lip balm, micellar water, facial wash",
      status: "konsumsi", rawan: true, kategori: "wanita", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Sunscreen Azarine Hydrasoothe SPF45 50 ml", satuan: "botol / tube / buah",
      kode10: "", kode89: "1 atau 2 / 3 atau 5",
      catatan: "Sering dibeli via Shopee/TikTok Shop dengan PayLater. Jika pakai PayLater, Kolom (8) = 2 dan Kolom (9) = 5. Catat ongkir di baris terpisah!"
    },
    {
      id: "salon-kecantikan", nama: "Salon, Creambath, Potong Rambut Wanita, Facial & Spa", alias: "potong rambut wanita, cat rambut, smoothing, lulur, manicure",
      status: "konsumsi", rawan: false, kategori: "wanita", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Potong rambut dan creambath salon wanita", satuan: "kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Masuk Kelompok 11 (Perawatan Pribadi). Gali aktif pengeluaran perawatan tubuh/salon."
    },
    {
      id: "parfum-deodoran", nama: "Parfum, Body Lotion & Deodoran", alias: "rexona, nivea roll on, marina, vaseline, citra, minyak wangi",
      status: "konsumsi", rawan: false, kategori: "wanita", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Deodoran roll-on Rexona 45 ml", satuan: "botol / buah",
      kode10: "", kode89: "1 / 4",
      catatan: "Masuk Kelompok 11. Dapat dicatat di BL maupun BLp (ART >=13 tahun)."
    },

    // === PRIA DEWASA ===
    {
      id: "cukur-rambut-pria", nama: "Pangkas Rambut / Barbershop Pria", alias: "potong rambut bapak, barbershop, cukur rambut anak laki",
      status: "konsumsi", rawan: true, kategori: "pria", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Jasa potong rambut pria barbershop", satuan: "kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Buku 4 hal. 34: Konsistensi wajib dicek jika ada ART pria dewasa. Sering dicatat di BLp lalu direkap ke BL."
    },
    {
      id: "pisau-cukur-pomade", nama: "Pisau Cukur, Minyak Rambut / Pomade Pria", alias: "gillette, gatsby, kahf, sabun muka pria, gel rambut",
      status: "konsumsi", rawan: false, kategori: "pria", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Alat cukur Gillette Goal / Pomade Gatsby", satuan: "buah / tube",
      kode10: "", kode89: "1 / 4",
      catatan: "Masuk Kelompok 11 (Perawatan Pribadi)."
    },

    // === ANAK & BAYI ===
    {
      id: "popok-bayi", nama: "Popok Sekali Pakai (Diapers / Pampers)", alias: "mamypoko, sweety, merries, makuku, pampers bayi",
      status: "konsumsi", rawan: true, kategori: "anak", kel: "11",
      lokasi: "VPKRT27-BL (Wajib Cek jika ada bayi)", contoh: "Popok bayi sekali pakai MamyPoko ukuran M isi 34", satuan: "bungkus / buah",
      kode10: "", kode89: "1 / 4 atau 5",
      catatan: "Buku 4 hal. 34: Jika ada balita/bayi di Blok IV, wajib pastikan ada pengeluaran popok/minyak telon/perlengkapan bayi atau tulis alasannya di Blok III."
    },
    {
      id: "minyak-telon-bayi", nama: "Minyak Telon, Bedak & Sabun Bayi", alias: "my baby, zwitsal, cussons baby, minyak kayu putih, cap lang",
      status: "konsumsi", rawan: false, kategori: "anak", kel: "11",
      lokasi: "VPKRT27-BL", contoh: "Minyak telon My Baby Plus 90 ml", satuan: "botol",
      kode10: "", kode89: "1 / 4",
      catatan: "Minyak telon & toiletries bayi masuk Kelompok 11; minyak kayu putih/obat gosok masuk Kelompok 05 (Kesehatan)."
    },
    {
      id: "susu-formula-bayi", nama: "Susu Formula Bayi / Bubur Bayi", alias: "sgm, bebelac, lactogen, dancow, promina, sun bubur",
      status: "hr", rawan: true, kategori: "anak", kel: "01",
      lokasi: "VPKRT27-HR / HRp (BUKAN BL)", contoh: "Susu formula masuk HR/HRp (Kelompok 01 Makanan/Minuman)", satuan: "kotak / kaleng",
      kode10: "", kode89: "1 / 4",
      catatan: "Meski dibeli bulanan, susu formula & makanan bayi adalah komoditas makanan/minuman (Kelompok 01), sehingga TIDAK dicatat di BL!"
    },

    // === PENDIDIKAN & SEKOLAH ===
    {
      id: "spp-sekolah", nama: "SPP Sekolah (TK, SD, SMP, SMA/SMK)", alias: "uang sekolah, iuran komite bulanan, spp swasta",
      status: "konsumsi", rawan: true, kategori: "pendidikan", kel: "09",
      lokasi: "VPKRT27-BL", contoh: "SPP sekolah SMP bulan Januari", satuan: "bulan",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 3: Dicatat tiap bulan sesuai periode pemakaian (meski bayar rapel beberapa bulan). Sekolah negeri gratis TIDAK perlu imputasi, tapi tulis alasan di Blok III!"
    },
    {
      id: "ukt-kuliah", nama: "UKT / Biaya Kuliah Semester & Praktikum", alias: "uang kuliah tunggal, spp kuliah, biaya praktikum, uang gedung, biaya wisuda",
      status: "konsumsi", rawan: true, kategori: "pendidikan", kel: "09",
      lokasi: "VPKRT27-BL", contoh: "Uang Kuliah Tunggal (UKT) semester genap", satuan: "semester / kali",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 4: Biaya pendidikan tidak rutin (UKT, uang gedung, uang komite, field trip) dicatat penuh pada bulan saat dibayarkan."
    },
    {
      id: "les-kursus-ekskul", nama: "Les Privat, Bimbel, Kursus & Ekstrakurikuler", alias: "ruangguru, les bahasa inggris, les matematika, kursus renang, sanggar tari bali, ekskul futsal",
      status: "konsumsi", rawan: false, kategori: "pendidikan", kel: "09",
      lokasi: "VPKRT27-BL / BLp", contoh: "Biaya les privat matematika / sanggar tari bulanan", satuan: "bulan",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Guru les privat/sanggar kode pasar = 3; aplikasi belajar online (Ruangguru/Zenius) kode pasar = 5."
    },
    {
      id: "buku-atk-fotokopi", nama: "Buku Pelajaran, Alat Tulis (ATK) & Fotokopi/Print", alias: "buku tulis sidu, pulpen, pensil, krayon, kertas hvs, tinta printer, fotokopi tugas, print warna",
      status: "konsumsi", rawan: false, kategori: "pendidikan", kel: "08",
      lokasi: "VPKRT27-BL / BLp", contoh: "Buku tulis Sinar Dunia 38 lembar / Biaya fotokopi tugas", satuan: "buah / lembar / rim",
      kode10: "1191002002", kode89: "1 / 3",
      catatan: "Buku & ATK masuk Kelompok 08; biaya print warna/fotokopi masuk Kelompok 11 (contoh Buku 4: biaya print warna kode 1191002002). Hindari satuan pack/lusin untuk buku/pulpen."
    },
    {
      id: "bos-kip-beasiswa", nama: "Bantuan Sekolah Pemerintah (BOS, KIP Kuliah, PIP, KJP)", alias: "dana bos, kip kuliah, pip, sekolah gratis pemerintah, beasiswa pemerintah",
      status: "tidak_dicatat", rawan: true, kategori: "pendidikan", kel: "-",
      lokasi: "TIDAK DICATAT (Wajib Catat Alasan di Blok III)", contoh: "Tidak dicatat di Blok V; tulis keterangan di Blok III Catatan", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Buku 2 §5.5 no. 8: Bantuan pemerintah (BOS, KIP Kuliah, PIP) adalah pengeluaran Pemerintah, BUKAN pengeluaran RT. Namun wajib ditulis di Blok III jika ada anak sekolah dengan biaya pendidikan Rp0."
    },
    {
      id: "uang-saku-anak-kos", nama: "Kiriman Uang untuk Anak Kuliah Kos di Luar Daerah", alias: "transfer anak kuliah denpasar, uang bulanan anak rantau",
      status: "bukan_konsumsi", rawan: true, kategori: "pendidikan", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi)", contoh: "Pengiriman uang untuk anak kuliah kos di luar daerah", satuan: "kali / bulan",
      kode10: "1211020001", kode89: "5 / 3",
      catatan: "Anak kuliah yang kos di luar daerah BUKAN ART di rumah orang tua (Buku 2). Uang kiriman dicatat sebagai pengiriman kepada pihak lain (Kolom 8 = 5, kode 1211020001). Berbeda dengan anak SD/SMP/SMA asrama yang masih ARTE."
    },

    // === KESEHATAN ===
    {
      id: "obat-apotek", nama: "Obat-obatan Bebas / Resep & Vitamin", alias: "parasetamol, sanmol, panadol, bodrex, tolak angin, antangin, hansaplast, betadine, vitamin c",
      status: "konsumsi", rawan: false, kategori: "kesehatan", kel: "05",
      lokasi: "VPKRT27-BL / BLp", contoh: "Obat demam Sanmol sirup 60 ml", satuan: "botol / strip / tablet",
      kode10: "", kode89: "1 / 3 atau 4",
      catatan: "Apotek termasuk Jenis Pasar kode 3 (Outlet/Toko Khusus). Beli di minimarket kode 4; di Halodoc/marketplace kode 5."
    },
    {
      id: "dokter-klinik-gigi", nama: "Biaya Dokter, Puskesmas, Rumah Sakit & Klinik Gigi", alias: "berobat dokter umum, dokter anak, scaling gigi, cek lab, bidan, rawat inap",
      status: "konsumsi", rawan: false, kategori: "kesehatan", kel: "05",
      lokasi: "VPKRT27-BL / BLp", contoh: "Biaya pemeriksaan dan scaling gigi di klinik", satuan: "kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Catat hanya biaya yang benar-benar dibayar sendiri oleh rumah tangga (out-of-pocket). Jika ditanggung penuh BPJS/asuransi, biaya pengobatan Rp0 tidak dicatat."
    },
    {
      id: "kacamata-alat-kesehatan", nama: "Kacamata Baca/Minus, Masker & Alat Kesehatan", alias: "optik melawai, lensa kacamata, tensimeter, termometer, masker medis",
      status: "konsumsi", rawan: false, kategori: "kesehatan", kel: "05",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kacamata baca lensa antiradiasi", satuan: "buah / kotak",
      kode10: "", kode89: "1 / 3",
      catatan: "Masuk Kelompok 05 (Kesehatan). Optik termasuk Jenis Pasar kode 3."
    },
    {
      id: "cek-kesehatan-gratis", nama: "Cek Kesehatan Gratis (CKG) / Imunisasi Gratis Pemerintah", alias: "ckg puskesmas, posyandu gratis, vaksin gratis, bpjs pbi",
      status: "tidak_dicatat", rawan: true, kategori: "kesehatan", kel: "-",
      lokasi: "TIDAK DICATAT", contoh: "Program pemerintah gratis tidak dicatat di Blok V", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Buku 2 §5.5 no. 8: CKG dan layanan kesehatan gratis dari pemerintah adalah pengeluaran pemerintah, bukan konsumsi rumah tangga."
    },
    {
      id: "bpjs-perusahaan", nama: "Iuran BPJS Dibayar Langsung oleh Perusahaan", alias: "bpjs kesehatan kantor, bpjs ketenagakerjaan ditanggung perusahaan, asuransi kantor",
      status: "tidak_dicatat", rawan: true, kategori: "nonkonsumsi", kel: "-",
      lokasi: "TIDAK DICATAT", contoh: "Tidak dicatat (dibayar langsung pemberi kerja)", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Buku 2 §5.5 no. 6: Iuran BPJS Kesehatan/Ketenagakerjaan yang dibayarkan langsung oleh perusahaan/pemberi kerja TIDAK dicatat sebagai pengeluaran RT."
    },
    {
      id: "bpjs-pns-mandiri", nama: "Iuran BPJS Mandiri & Potongan Gaji PNS/PPPK", alias: "bpjs mandiri kelas 1 2 3, potongan bpjs pns, iuran bpjs bayar sendiri",
      status: "bukan_konsumsi", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi - Kel. 12)", contoh: "Iuran BPJS Kesehatan Mandiri / Potongan BPJS PNS", satuan: "bulan",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 7: Potongan BPJS PNS (sesuai slip gaji) dan BPJS Mandiri (sesuai tagihan bulanan) dicatat sebagai PENGELUARAN BUKAN KONSUMSI (Kelompok 12)."
    },

    // === TRANSPORTASI & KENDARAAN ===
    {
      id: "bensin-bbm", nama: "Bensin / BBM (Pertalite, Pertamax, Dexlite, Solar)", alias: "bbm motor, bbm mobil, spbu pertamina, pertamini, pom bensin, bensin eceran",
      status: "konsumsi", rawan: true, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Bensin Pertalite sepeda motor", satuan: "liter",
      kode10: "0622003001", kode89: "1 / 3",
      catatan: "WAJIB cek jika rumah tangga punya motor/mobil! SPBU Pertamina dan Pertamini masuk Jenis Pasar kode 3. Konversi nominal rupiah ke perkiraan liter bila perlu."
    },
    {
      id: "oli-servis-kendaraan", nama: "Oli Mesin, Servis Motor/Mobil & Suku Cadang", alias: "ganti oli, bengkel ahass, shop and drive, ban motor, aki, busi, kampas rem, tambal ban",
      status: "konsumsi", rawan: true, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Oli mesin motor MPX2 0,8 liter / Jasa servis motor", satuan: "botol / kali / buah",
      kode10: "", kode89: "1 / 3",
      catatan: "Pisahkan baris barang (oli/suku cadang) dengan baris jasa (jasa ganti oli/servis) seperti contoh resmi di Buku 2 hal. 111-112."
    },
    {
      id: "cuci-kendaraan", nama: "Jasa Cuci Motor / Cuci Mobil", alias: "car wash, doorsmeer, cuci salju motor",
      status: "konsumsi", rawan: false, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Jasa cuci sepeda motor / mobil", satuan: "kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Masuk Kelompok 06 (Transportasi). Sering terlupa saat wawancara."
    },
    {
      id: "parkir-tol", nama: "Biaya Parkir & Tarif Jalan Tol", alias: "parkir pasar, parkir mall, parkir motor, tol bali mandara, e-toll flazz",
      status: "konsumsi", rawan: true, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Biaya parkir motor / Tarif Tol Bali Mandara", satuan: "kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Buku 2 §5.5 no. 15: Parkir & tol sering terlewat! Catat saat dipakai melintas/parkir, BUKAN saat top-up kartu e-Money/Flazz."
    },
    {
      id: "ojol-transportasi", nama: "Ojek Online (GoRide/GrabBike), Taksi Online & Angkutan Umum", alias: "gojek, grab, maxim, indrive, trans metro dewata, bus, angkot",
      status: "konsumsi", rawan: false, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp", contoh: "Jasa ojek online GoRide", satuan: "kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Pemesanan lewat aplikasi Gojek/Grab/Maxim menggunakan Jenis Pasar kode 5 (Aplikasi Online). Angkutan umum/ojek pangkalan kode 3."
    },
    {
      id: "pajak-stnk-swdkllj", nama: "Pajak Kendaraan (PKB), SWDKLLJ & Admin Samsat/Signal", alias: "bayar stnk, pajak motor, pajak mobil, jasa raharja, samsat bali, aplikasi signal",
      status: "bukan_konsumsi", rawan: true, kategori: "transportasi", kel: "12",
      lokasi: "VPKRT27-BL (Pisahkan PKB, SWDKLLJ, Admin)", contoh: "PKB motor (Kel.12) + SWDKLLJ (Kel.06/asuransi) + Admin Signal (Kel.07)", satuan: "tahun / kali",
      kode10: "1211033001", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 11: Pisahkan PKB (pajak/bukan konsumsi), SWDKLLJ, dan biaya admin pembayaran. Jika responden tidak tahu rinciannya, catat total pajak kendaraan."
    },
    {
      id: "asuransi-kendaraan", nama: "Premi Asuransi Kendaraan (Mobil / Motor)", alias: "asuransi all risk, tlo, asuransi mobil bulanan",
      status: "konsumsi", rawan: false, kategori: "transportasi", kel: "07",
      lokasi: "VPKRT27-BL", contoh: "Premi asuransi mobil Toyota Avanza", satuan: "bulan / tahun",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Dicatat pada bulan saat dibayarkan (lihat contoh Buku 2 hal. 110)."
    },
    {
      id: "tiket-pesawat-kereta", nama: "Tiket Pesawat / Kereta Api / Travel (Konsep Akuisisi!)", alias: "tiket pesawat ngurah rai, kai access, traveloka, tiket.com, biaya layanan tiket",
      status: "konsumsi", rawan: true, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL / BLp (Hanya jika keberangkatan di bulan survei)", contoh: "Tiket pesawat rute Denpasar-Surabaya", satuan: "tiket / kali",
      kode10: "", kode89: "1 / 5",
      catatan: "WASPADA AKUISISI JASA (Buku 2): Tiket yang dibeli bulan Maret untuk keberangkatan bulan Mei TIDAK dicatat di Triwulan I! Hanya dicatat bila jadwal pemakaian jasa jatuh di periode pendataan."
    },
    {
      id: "beli-kendaraan-kredit", nama: "Pembelian Sepeda, Motor atau Mobil (Tunai / Kredit)", alias: "beli motor baru, kredit motor leasing, sepeda polygon, dp motor, cicilan motor",
      status: "konsumsi", rawan: true, kategori: "transportasi", kel: "06",
      lokasi: "VPKRT27-BL (Harga Penuh saat Terima Barang)", contoh: "Sepeda baru Polygon (kode 0613001039) / Sepeda motor baru", satuan: "unit",
      kode10: "0613001039", kode89: "1 atau 2 / 3",
      catatan: "Beli kredit dicatat HARGA PENUH saat kendaraan diterima (Kolom 8 = 2). Sementara pembayaran DP dan angsuran/cicilan rutin tiap bulan dicatat di Kelompok 12 (Bukan Konsumsi, Kolom 8 = 1)."
    },

    // === KOMUNIKASI, DIGITAL & BANK ===
    {
      id: "pulsa-paket-data", nama: "Pulsa HP & Paket Data Internet", alias: "kuota telkomsel, xl, indosat, tri, smartfren, by.u, mytelkomsel, myxl",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp", contoh: "Paket data Telkomsel 25 GB", satuan: "paket / kali",
      kode10: "0722001001", kode89: "1 / 3, 4, atau 5",
      catatan: "WAJIB cek tiap bulan untuk semua ART pemilik HP! Beli lewat aplikasi operator/m-banking/e-commerce = kode pasar 5; di konter pulsa = kode 3; di minimarket = kode 4."
    },
    {
      id: "wifi-rumah", nama: "Internet Rumah / WiFi (IndiHome, Biznet, Iconnet, GlobalXtreme)", alias: "indihome, biznet, iconnet, myrepublic, wifi bulanan, tv kabel",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL", contoh: "Langganan internet WiFi rumah IndiHome 50 Mbps", satuan: "bulan",
      kode10: "", kode89: "1 / 5",
      catatan: "Dicatat tiap bulan sesuai tagihan bulanan (termasuk biaya admin jika dibayar lewat aplikasi)."
    },
    {
      id: "topup-ewallet", nama: "Top-Up Saldo e-Wallet & Kartu e-Money (GoPay, OVO, DANA, ShopeePay, Flazz)", alias: "isi saldo gopay, topup dana, isi ovo, topup shopeepay, isi e-toll, flazz, brizzi",
      status: "tidak_dicatat", rawan: true, kategori: "digital", kel: "-",
      lokasi: "SALDO TIDAK DICATAT (Biaya Adminnya DICATAT di BL!)", contoh: "Top-up saldo tidak dicatat; catat biaya admin top-up Rp1.000-2.500 di BL", satuan: "kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Buku 2 §5.5 no. 9 & 20: Isi saldo dompet digital hanya pemindahan dana sehingga TIDAK dicatat sebagai pengeluaran maupun tabungan. Pengeluaran baru dicatat saat saldo dipakai belanja. BIAYA ADMIN top-up & harga beli kartu tetap dicatat sebagai konsumsi!"
    },
    {
      id: "dana-goals-gopay-tabungan", nama: "DANA Goals / GoPay Tabungan by Jago (Fitur Khusus Menabung)", alias: "gopay tabungan, dana goals, kantong jago, tabungan e-wallet",
      status: "bukan_konsumsi", rawan: true, kategori: "digital", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi - Tabungan)", contoh: "Simpanan/tabungan GoPay Tabungan by Jago / DANA Goals", satuan: "kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Buku 2 §5.5 no. 20: Berbeda dengan top-up biasa, jika RT menyatakan dana disisihkan untuk menabung lewat produk khusus (GoPay Tabungan by Jago, DANA Goals), dicatat sebagai Tabungan/Simpanan (Kelompok 12)."
    },
    {
      id: "ongkir-makanan", nama: "Ongkos Kirim & Biaya Layanan Pesan-Antar Makanan (GoFood, GrabFood, ShopeeFood)", alias: "ongkir gofood, ongkir grabfood, biaya layanan shopeefood, biaya platform makanan",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp (MESKI MAKANANNYA DI HR/LUAR HR!)", contoh: "Biaya pengiriman dan layanan pesanan GoFood", satuan: "kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Buku 2 §5.5 no. 14: Ongkir & biaya layanan pesan-antar makanan TETAP dicatat di VPKRT27-BL sepanjang bulan, meskipun pembelian makanannya terjadi di luar periode HR! Jika Rp0 karena voucher gratis ongkir, tidak dicatat."
    },
    {
      id: "ongkir-marketplace", nama: "Ongkos Kirim Belanja Online (Shopee, Tokopedia, TikTok Shop)", alias: "ongkir shopee, jne, j&t, sicepat, spx, anteraja, biaya proteksi/layanan",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp (Baris Terpisah dari Barangnya)", contoh: "Ongkos kirim ekspedisi J&T Express pembelian skincare", satuan: "kali",
      kode10: "", kode89: "1 atau 2 / 5",
      catatan: "Pisahkan baris ongkir dari harga barangnya (contoh Buku 2 hal. 110, 112, 115). Jika gratis ongkir (Rp0), tidak perlu dicatat."
    },
    {
      id: "biaya-admin-bank", nama: "Biaya Admin Bank Bulanan & Biaya Transfer Antar Bank", alias: "admin rekening bri bca bni mandiri, bpd bali, biaya bi-fast 2500, biaya transfer",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp", contoh: "Biaya administrasi rekening BRI BritAma / Biaya transfer BI-Fast", satuan: "bulan / kali",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 10 & 15: Sering lupa! Cek mutasi m-banking tanggal 1/akhir bulan untuk potongan admin rekening dan biaya transfer Rp2.500/Rp6.500."
    },
    {
      id: "langganan-digital", nama: "Langganan Digital (Netflix, Spotify, YouTube Premium, ChatGPT, iCloud, Microsoft 365)", alias: "netflix, spotify, disney+, vidio, viu, google one, canva, chatgpt, cloud storage",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp", contoh: "Langganan Netflix Premium / Spotify Family bulanan", satuan: "bulan",
      kode10: "", kode89: "1 / 5",
      catatan: "Buku 2 §5.5 no. 19: Dicatat pada bulan saat jasa digunakan atau saat tagihan menjadi beban rumah tangga. Jenis pasar = 5."
    },
    {
      id: "voucher-game", nama: "Top-Up Voucher Game Online (Mobile Legends, Free Fire, Roblox, Steam)", alias: "diamond ml, codashop, unipin, robux, topup ff, pubg uc",
      status: "konsumsi", rawan: false, kategori: "digital", kel: "08",
      lokasi: "VPKRT27-BLp / BL", contoh: "Voucher game Mobile Legends 257 diamonds", satuan: "paket / kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Sering muncul di BLp remaja (>=13 thn), lihat contoh resmi Buku 2 hal. 119. Masuk Kelompok 08 (Rekreasi/Hiburan), Jenis Pasar kode 5."
    },
    {
      id: "hp-aksesoris", nama: "Handphone, Laptop, Powerbank, Mouse & Casing HP", alias: "beli hp baru, charger, powerbank anker, earphone, mouse wireless, casing iphone, pulsa",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL / BLp", contoh: "Powerbank Anker 20.000 mAh / Casing handphone silikon", satuan: "unit / buah",
      kode10: "", kode89: "1 atau 2 / 3 atau 5",
      catatan: "Jika beli HP lewat TUKAR TAMBAH (trade-in), catat HARGA PENUH HP baru, bukan selisih yang dibayar (Buku 2 §5.5 no. 18)!"
    },
    {
      id: "trade-in", nama: "Transaksi Tukar Tambah (Trade-In HP, Laptop, Kendaraan, Emas)", alias: "tukar tambah hp, trade in samsung iphone, tukar tambah motor",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "07",
      lokasi: "VPKRT27-BL (Catat HARGA PENUH Barang Baru)", contoh: "Handphone baru (catat harga penuh sebelum potongan barang lama)", satuan: "unit",
      kode10: "", kode89: "1 atau 2 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 18: Nilai yang dicatat adalah HARGA PENUH barang baru, BUKAN hanya selisih uang yang dibayarkan setelah dikurangi nilai barang lama."
    },

    // === PAKAIAN & ALAS KAKI ===
    {
      id: "pakaian-dewasa-anak", nama: "Pakaian Jadi (Kemeja, Kaos, Celana, Daster, Jilbab, Seragam)", alias: "baju kerja, kemeja batik, kaos olahraga, celana jeans, baju anak, seragam sekolah, pakaian dalam",
      status: "konsumsi", rawan: false, kategori: "pakaian", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Kemeja kerja pria lengan panjang merek Executive", satuan: "potong / stel / buah",
      kode10: "", kode89: "1 / 1, 3, atau 5",
      catatan: "WASPADA KODE PASAR: Beli baju di Department Store (Matahari, Ramayana, Centro) menggunakan Jenis Pasar kode 3 (Outlet/Toko Khusus), BUKAN kode 2!"
    },
    {
      id: "sepatu-sandal", nama: "Sepatu, Sandal & Kaus Kaki", alias: "sepatu sekolah bata, sepatu kerja, sandal jepit swallow, sepatu olahraga, kaus kaki",
      status: "konsumsi", rawan: false, kategori: "pakaian", kel: "02",
      lokasi: "VPKRT27-BL / BLp", contoh: "Sepatu sekolah anak merek Bata ukuran 35", satuan: "pasang",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Gunakan satuan standar 'pasang'. Jika beli 3 pasang kaus kaki, tulis 3 pasang beserta harga per pasang dan total nilainya."
    },
    {
      id: "tas-koper-dompet", nama: "Tas Sekolah, Tote Bag, Koper & Dompet", alias: "tas ransel, koper kabin polo, tas wanita, dompet kulit",
      status: "konsumsi", rawan: false, kategori: "pakaian", kel: "11",
      lokasi: "VPKRT27-BL / BLp", contoh: "Koper kabin Polo Team ukuran 20 inci", satuan: "buah",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Tas, koper, dan dompet masuk Kelompok 11 (Perlengkapan Pribadi), bukan Kelompok 02."
    },

    // === REKREASI, JASA LAIN & EMAS ===
    {
      id: "emas-perhiasan", nama: "Emas Perhiasan (Cincin, Kalung, Gelang, Anting)", alias: "beli kalung emas, cincin kawin, anting emas, perhiasan emas",
      status: "konsumsi", rawan: true, kategori: "jasa", kel: "11",
      lokasi: "VPKRT27-BL (Konsumsi - Kel. 11)", contoh: "Kalung emas perhiasan 24 karat 5 gram", satuan: "gram / buah",
      kode10: "1121001001", kode89: "1 / 3",
      catatan: "Buku 2 §5.5 no. 12: Emas PERHIASAN dicatat sebagai pengeluaran KONSUMSI (Kelompok 11). Konfirmasi tujuan utama ke responden bila ragu."
    },
    {
      id: "emas-batangan-investasi", nama: "Emas Batangan / Logam Mulia Antam / Tabungan Emas Investasi", alias: "emas antam, ubs logam mulia, tabungan emas pegadaian, cicilan emas bsi, emas digital pluang",
      status: "bukan_konsumsi", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi - Investasi)", contoh: "Pembelian emas batangan Antam 1 gram untuk investasi", satuan: "gram / keping",
      kode10: "1211056001", kode89: "1 atau 2 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 12: Emas batangan, logam mulia, atau tabungan/cicilan emas dengan tujuan investasi dicatat sebagai PENGELUARAN BUKAN KONSUMSI (Kelompok 12)."
    },
    {
      id: "tiket-wisata-bioskop", nama: "Tiket Wisata, Bioskop, Kolam Renang & Hotel", alias: "nonton xxi, tiket masuk pantai, hotel staycation, tiket konser",
      status: "konsumsi", rawan: true, kategori: "jasa", kel: "08",
      lokasi: "VPKRT27-BL / BLp (Ikuti Akuisisi Jasa)", contoh: "Tiket nonton bioskop XXI / Sewa kamar hotel 2 malam", satuan: "tiket / malam",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Konsep Akuisisi Jasa: Pesan hotel 2 malam tapi hanya menginap 1 malam tetap dicatat penuh 2 malam. Tiket konser yang jadwal acaranya bulan depan belum dicatat bulan ini."
    },
    {
      id: "pakan-hewan", nama: "Makanan Hewan Peliharaan (Kucing, Anjing, Burung, Ayam Hias)", alias: "whiskas, bolt, pakan anjing, voer burung, pasir kucing, dokter hewan",
      status: "konsumsi", rawan: false, kategori: "jasa", kel: "08",
      lokasi: "VPKRT27-BL", contoh: "Makanan kucing kering Bolt 1 kg", satuan: "kg / bungkus",
      kode10: "", kode89: "1 / 3",
      catatan: "Pakan hewan peliharaan (bukan ternak usaha!) masuk Kelompok 08 (Rekreasi & Hewan Peliharaan). Pakan ternak untuk usaha/dijual TIDAK dicatat di BL."
    },

    // === BUKAN KONSUMSI & PENGECUALIAN (RAWAN ANOMALI) ===
    {
      id: "pbb-pajak-rumah", nama: "Pajak Bumi dan Bangunan (PBB)", alias: "bayar pbb tahunan, pajak tanah rumah, admin pbb",
      status: "bukan_konsumsi", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi - Kel. 12)", contoh: "Pajak Bumi dan Bangunan (PBB) tahun 2027", satuan: "tahun",
      kode10: "1211031001", kode89: "1 / 3 atau 5",
      catatan: "Buku 2 §5.5 no. 4: Dicatat penuh pada bulan saat dibayarkan (Kelompok 12). Biaya administrasi pembayaran PBB (mis. Rp3.000) dicatat terpisah di Kelompok 07."
    },
    {
      id: "kirim-uang-ortu-sumbangan", nama: "Kiriman Uang Orang Tua, Zakat, Sedekah & Sumbangan Nikah", alias: "transfer orang tua, bantuan saudara, amplop kondangan, infak, perpuluhan, sumbangan duka",
      status: "bukan_konsumsi", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "VPKRT27-BL (Wajib Kode 1211020001)", contoh: "Bantuan rutin kepada orang tua / Sumbangan pernikahan", satuan: "kali",
      kode10: "1211020001", kode89: "5 / 3",
      catatan: "Buku 4 hal. 32: Kolom (8) = 5 (diberikan kepada pihak lain), kode wajib Kolom (3) = 1211020001, dan disalin ke VPKRT27-S Blok VII.1. Biaya transfer antar bank dicatat di baris tersendiri sebagai konsumsi."
    },
    {
      id: "cicilan-utang-arisan", nama: "Angsuran KPR, Cicilan Pinjaman Bank/Koperasi/LPD & Bayar Kartu Kredit", alias: "cicilan kur, angsuran lpd bali, kredit bank, bayar tagihan paylater, arisan",
      status: "bukan_konsumsi", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "VPKRT27-BL (Bukan Konsumsi - Kel. 12)", contoh: "Pembayaran angsuran cicilan pinjaman LPD/Bank", satuan: "bulan / kali",
      kode10: "", kode89: "1 / 3",
      catatan: "Pembayaran cicilan utang/KPR/paylater masuk Kelompok 12 agar tidak double counting dengan barang yang sudah dicatat penuh saat diterima."
    },
    {
      id: "preorder-belum-datang", nama: "Barang Pre-Order (PO) yang Belum Diterima di Bulan Survei", alias: "po baju, pesanan online belum sampai, barang dikirim bulan depan",
      status: "tidak_dicatat", rawan: true, kategori: "nonkonsumsi", kel: "-",
      lokasi: "TIDAK DICATAT di Bulan Ini", contoh: "Baru dicatat pada bulan saat barang diterima secara fisik", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Konsep Akuisisi Barang (Buku 2): Barang yang dibayar Maret tetapi baru tiba bulan Mei TIDAK dicatat di Triwulan I."
    },
    {
      id: "refund-batal", nama: "Pesanan Dibatalkan / Refund & Denda Pembatalan", alias: "cancel pesanan shopee, refund tiket, biaya admin pembatalan",
      status: "tidak_dicatat", rawan: true, kategori: "nonkonsumsi", kel: "12",
      lokasi: "Barang Batal TIDAK Dicatat; Potongan Hangus = Kel. 12 (Denda)", contoh: "Biaya pembatalan tidak dikembalikan (denda non-konsumsi)", satuan: "kali",
      kode10: "", kode89: "1 / 5",
      catatan: "Buku 2 §5.5 no. 16: Barang/jasa yang batal & dana kembali tidak dicatat. Biaya potongan yang tidak dikembalikan dicatat sebagai bukan konsumsi (denda)."
    },
    {
      id: "deposit-jaminan", nama: "Uang Jaminan / Deposit (Galon, Tabung Gas, Hotel, Sewa)", alias: "deposit kamar hotel, jaminan tabung lpg, uang jaminan kontrakan",
      status: "tidak_dicatat", rawan: true, kategori: "nonkonsumsi", kel: "-",
      lokasi: "TIDAK DICATAT (Kecuali Hangus/Dipotong)", contoh: "Tidak dicatat selama masih bisa dikembalikan", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Buku 2 §5.5 no. 17: Deposit yang bersifat titipan/bisa kembali tidak dicatat. Jika deposit hangus/dipotong untuk biaya, nilai yang jadi beban RT baru dicatat sesuai jenisnya."
    },
    {
      id: "modal-usaha", nama: "Belanja Bahan Baku / Modal Usaha / Barang Dagangan Warung", alias: "kulakan warung, pakan ternak dijual, bensin ojek untuk cari nafkah, pupuk sawah usaha",
      status: "tidak_dicatat", rawan: true, kategori: "nonkonsumsi", kel: "-",
      lokasi: "TIDAK DICATAT (Bukan Pengeluaran Rumah Tangga)", contoh: "Pisahkan porsi usaha; catat hanya porsi konsumsi rumah tangga", satuan: "-",
      kode10: "-", kode89: "-",
      catatan: "Pengeluaran murni untuk usaha/produksi yang dijual TIDAK dicatat di SPKRT. Jika dipakai campur (mis. bensin motor usaha & pribadi atau listrik rumah + warung), perkirakan proporsi pemakaian rumah tangga saja."
    },
    {
      id: "kopi-boba-rokok", nama: "Es Kopi Susu, Boba, Rokok & Bahan Makanan", alias: "kopi kenangan, janji jiwa, starbucks, mixue, rokok sampoerna, beras, sayur, buah, mie instan",
      status: "hr", rawan: true, kategori: "nonkonsumsi", kel: "01",
      lokasi: "VPKRT27-HR / HRp (BUKAN BL!)", contoh: "Dicatat di HR/HRp pada minggu pendataan makanan (Bulan 3)", satuan: "gelas / bungkus",
      kode10: "", kode89: "1 / 3 atau 5",
      catatan: "Aturan BLp (Buku 2 hal. 107): Jika responden terlanjur menulis es kopi/boba/makanan di BLp pada Bulan 1 & 2, JANGAN salin ke BL (coret + beri catatan). Jika di Bulan 3, pindahkan ke VPKRT27-HR!"
    },
    {
      id: "diskon-vs-cashback", nama: "Barang dengan Diskon Langsung vs Cashback Koin/Saldo", alias: "voucher diskon shopee, promo potongan harga, cashback gopay coins, ovo points",
      status: "konsumsi", rawan: true, kategori: "digital", kel: "04",
      lokasi: "VPKRT27-BL (Cek Nilai yang Dicatat)", contoh: "Diskon langsung: catat harga setelah diskon. Cashback: catat harga penuh.", satuan: "buah",
      kode10: "", kode89: "1 / 5",
      catatan: "Diskon/voucher yang langsung memotong tagihan: catat nilai bayar bersih. Cashback yang diterima belakangan berupa poin/saldo: tetap catat nilai penuh saat bayar."
    }
  ],

  // 29 item Anti-Anomali sesuai Buku 2 §5.5 & matriks konsistensi Buku 4 (hal. 29-34)
  antiAnomali: [
    { id: "aa01", label: "Sewa / Imputasi Sewa Rumah (Milik Sendiri / Dinas / Kontrak)", kel: "03", req: "always", wajib: true, tip: "Wajib ada tiap bulan di Blok V (Buku 2 §5.5 no. 5)." },
    { id: "aa02", label: "Listrik PLN (Token Prabayar / Tagihan Pascabayar)", kel: "03", req: "listrik_pln", wajib: true, tip: "Wajib ada tiap bulan jika sumber listrik PLN." },
    { id: "aa03", label: "Air PDAM / PAM / PAMSIMAS", kel: "03", req: "air_pdam", wajib: true, tip: "Wajib ada tiap bulan jika sumber air PDAM." },
    { id: "aa04", label: "Bahan Bakar Memasak (Gas LPG 3/5,5/12 kg / Kayu / Minyak)", kel: "03", req: "always", wajib: true, tip: "Pastikan pengisian gas LPG bulanan tercatat." },
    { id: "aa05", label: "Iuran Sampah / Kebersihan / Keamanan Banjar atau RT", kel: "03", req: "always", wajib: false, tip: "Cek iuran rutin banjar/lingkungan/keamanan." },
    { id: "aa06", label: "Sabun Mandi, Sampo & Pasta Gigi", kel: "11", req: "always", wajib: true, tip: "Kebutuhan dasar rutin rumah tangga." },
    { id: "aa07", label: "Detergen, Pewangi Pakaian & Sabun Cuci Piring", kel: "04", req: "always", wajib: true, tip: "Rawan anomali bila kosong 1 bulan tanpa alasan stok." },
    { id: "aa08", label: "Canang Sari & Hio/Dupa (Sembahyang Rutin)", kel: "11", req: "hindu_bali", wajib: false, tip: "Sangat umum pada RT Hindu di Klungkung (Kode 1122013001 & 1122008001)." },
    { id: "aa09", label: "Pulsa HP & Paket Data Internet", kel: "07", req: "always", wajib: true, tip: "Cek seluruh ART pemilik HP, termasuk yang tercatat di BLp." },
    { id: "aa10", label: "WiFi Rumah / TV Berbayar", kel: "07", req: "wifi", wajib: false, tip: "Catat tagihan bulanan IndiHome/Biznet/Iconnet." },
    { id: "aa11", label: "Biaya Admin Bank & Biaya Transfer Antar Bank", kel: "07", req: "bank_digital", wajib: false, tip: "Gali dari mutasi m-banking tanggal 1/akhir bulan (Buku 2 §5.5 no. 15)." },
    { id: "aa12", label: "Ongkir & Biaya Layanan Pesanan Online / GoFood", kel: "07", req: "bank_digital", wajib: false, tip: "Ongkir pesan makanan tetap masuk BL meski makanan di luar HR." },
    { id: "aa13", label: "Langganan Digital (Netflix, Spotify, Cloud, AI, Game)", kel: "07/08", req: "bank_digital", wajib: false, tip: "Cek tagihan autodebet kartu/e-wallet." },
    { id: "aa14", label: "Bensin / BBM Kendaraan (Pertalite/Pertamax/Solar)", kel: "06", req: "kendaraan", wajib: true, tip: "Wajib cek jika memiliki motor/mobil (Buku 4 hal. 33)." },
    { id: "aa15", label: "Oli, Servis Berkala, Cuci Kendaraan & Parkir/Tol", kel: "06", req: "kendaraan", wajib: false, tip: "Gali parkir pasar/mall, tol Bali Mandara, tambal ban." },
    { id: "aa16", label: "Pajak STNK (PKB) & SWDKLLJ (jika jatuh tempo bulan ini)", kel: "12/06", req: "kendaraan", wajib: false, tip: "Pisahkan PKB, SWDKLLJ, dan biaya admin Signal/Samsat." },
    { id: "aa17", label: "Pembalut Wanita & Perawatan Diri Wanita", kel: "11", req: "wanita", wajib: true, tip: "Wajib periksa jika Blok IV ada perempuan >=10 thn (Buku 4 hal. 29)." },
    { id: "aa18", label: "Skincare, Kosmetik & Salon Wanita", kel: "11", req: "wanita", wajib: false, tip: "Cek transaksi e-commerce/PayLater & salon." },
    { id: "aa19", label: "Pangkas Rambut / Barbershop & Perlengkapan Pria", kel: "11", req: "pria", wajib: false, tip: "Cek BLp anggota pria dewasa (Buku 4 hal. 34)." },
    { id: "aa20", label: "SPP / UKT / Uang Komite / Les & Ekstrakurikuler", kel: "09", req: "sekolah", wajib: true, tip: "Jika ada ARTE masih sekolah (kode 2) tapi biaya Rp0, WAJIB tulis alasan (BOS/KIP/gratis) di Blok III!" },
    { id: "aa21", label: "Buku, Alat Tulis, Fotokopi/Print & Seragam Sekolah", kel: "08/02", req: "sekolah", wajib: false, tip: "Periksa juga BLp pelajar/mahasiswa usia >=13 thn." },
    { id: "aa22", label: "Popok Sekali Pakai, Minyak Telon & Perlengkapan Bayi", kel: "11", req: "bayi", wajib: true, tip: "Wajib periksa jika ada anak/bayi di Blok IV (Buku 4 hal. 34)." },
    { id: "aa23", label: "Obat-obatan Apotek, Dokter/Klinik & Vitamin", kel: "05", req: "kesehatan", wajib: false, tip: "Catat yang dibayar sendiri; CKG/BPJS gratis tidak dicatat." },
    { id: "aa24", label: "Iuran BPJS Mandiri / Potongan BPJS PNS (Bukan Perusahaan)", kel: "12", req: "bpjs_mandiri", wajib: true, tip: "Masuk Kelompok 12 (Bukan Konsumsi). BPJS perusahaan tidak dicatat." },
    { id: "aa25", label: "Upah / Gaji ART Menginap (ARTL) atau Pulang Pergi", kel: "04", req: "art", wajib: true, tip: "Harus konsisten dengan Subblok IV.2 / IV.3 Blok IV." },
    { id: "aa26", label: "Pakaian, Alas Kaki & Pakaian Adat (Kamen/Kebaya/Endek)", kel: "02", req: "always", wajib: false, tip: "Periksa apakah ada pembelian baju/sandal/kain bulan ini." },
    { id: "aa27", label: "Punia / Sumbangan Adat / Kiriman ke Pihak Lain", kel: "12", req: "always", wajib: false, tip: "Jika ada, wajib Kolom (8) = 5 dan kode 1211020001." },
    { id: "aa28", label: "PBB / Cicilan Pinjaman / Arisan / Investasi Emas Batangan", kel: "12", req: "always", wajib: false, tip: "Catat di Kelompok 12 saat dibayarkan pada bulan survei." },
    { id: "aa29", label: "Rekap BLp Semua ARTE >=13 Tahun Sudah Disalin ke BL", kel: "ALL", req: "remaja_blp", wajib: true, tip: "Pastikan makanan di BLp Bulan 1-2 dicoret (tidak masuk BL) & Bulan 3 dipindah ke HR." }
  ],

  profileOptions: [
    { id: "hindu_bali", label: "RT Hindu Bali (Canang/Upakara)", defaultOn: true },
    { id: "kendaraan", label: "Punya Motor / Mobil", defaultOn: true },
    { id: "wanita", label: "Ada Wanita >=10 thn", defaultOn: true },
    { id: "pria", label: "Ada Pria Dewasa", defaultOn: true },
    { id: "sekolah", label: "Ada ARTE Masih Sekolah/Kuliah", defaultOn: true },
    { id: "remaja_blp", label: "Ada ARTE >=13 thn (Pegang BLp)", defaultOn: true },
    { id: "bank_digital", label: "Pakai m-Banking / e-Wallet / Belanja Online", defaultOn: true },
    { id: "bayi", label: "Ada Anak Balita / Bayi", defaultOn: false },
    { id: "wifi", label: "Langganan WiFi / TV Kabel", defaultOn: false },
    { id: "bpjs_mandiri", label: "Bayar BPJS Mandiri / PNS", defaultOn: false },
    { id: "art", label: "Punya ART / Babysitter / Sopir", defaultOn: false },
    { id: "kesehatan", label: "Ada Riwayat Berobat / Obat Rutin", defaultOn: false }
  ],

  presetReasons: [
    "Stok pembelian bulan lalu masih mencukupi",
    "Gratis / ditanggung pemerintah (BOS, KIP, PBI, sekolah negeri)",
    "Ditanggung langsung perusahaan / kantor",
    "Tidak ada kebutuhan / transaksi pada bulan berjalan",
    "Menggunakan fasilitas bersama / milik sendiri tanpa biaya bulanan"
  ],

  goldenRules: [
    { no: 1, title: "Prinsip Akuisisi Barang & Jasa", body: "Barang dicatat saat diterima/dikuasai fisik (PO belum datang tidak dicatat). Jasa dicatat saat hak jasa berlaku di bulan survei (tiket berangkat bulan depan belum dicatat)." },
    { no: 2, title: "Tiga Komponen Wajib Ada Tiap Bulan", body: "Imputasi sewa rumah milik sendiri (atau sewa/kontrak/dinas), listrik (prabayar/pascabayar), dan PDAM (jika berlangganan) wajib tercatat setiap bulan." },
    { no: 3, title: "Salin BLp ke BL & Aturan Makanan Nyasar", body: "BLp (1)->BL(1), (2)->(4), (3)->(5), (4)->(7), (5)->(8), (6)->(9). Makanan di BLp Bulan 1-2: coret (jangan pindah ke BL). Bulan 3: pindahkan ke VPKRT27-HR." },
    { no: 4, title: "Kode Cara Perolehan (1-6) Tidak Bedakan Online/Offline", body: "Kode 1 = Lunas (tunai, transfer, debit, VA, QRIS, saldo e-wallet). Kode 2 = Kredit (CC, PayLater, leasing, cicilan)." },
    { no: 5, title: "Pemberian ke Pihak Lain Wajib Kode 1211020001", body: "Sumbangan, punia, atau kiriman uang tanpa balas jasa: Kolom (8) = 5, Kolom (3) = 1211020001, dan salin ke VPKRT27-S Blok VII.1." },
    { no: 6, title: "Department Store Masuk Kode Pasar 3", body: "Matahari, Ramayana, Centro, apotek, SPBU, warung kelontong, dan tukang panggilan masuk Jenis Pasar kode 3 (Outlet/Toko Khusus), bukan kode 2." },
    { no: 7, title: "Top-Up e-Wallet Tidak Dicatat; Adminnya Dicatat", body: "Isi saldo GoPay/OVO/DANA/Flazz hanya pindah dana. Catat saat dibelanjakan. Biaya admin top-up & fitur tabungan khusus (DANA Goals/GoPay Tabungan) tetap dicatat." },
    { no: 8, title: "Ongkir Makanan Tetap Masuk BL", body: "Ongkos kirim dan biaya layanan GoFood/GrabFood/ShopeeFood tetap dicatat di VPKRT27-BL meski pembelian makanannya di luar minggu HR." },
    { no: 9, title: "Emas Perhiasan vs Emas Batangan", body: "Emas perhiasan masuk Konsumsi (Kel. 11). Emas batangan/Antam/tabungan emas investasi masuk Bukan Konsumsi (Kel. 12) sesuai tujuan pengakuan responden." },
    { no: 10, title: "BPJS Perusahaan vs PNS/Mandiri", body: "BPJS dibayar perusahaan tidak dicatat. Potongan gaji BPJS PNS & iuran BPJS Mandiri dicatat sebagai Bukan Konsumsi (Kelompok 12)." },
    { no: 11, title: "Bantuan Pemerintah Tidak Dicatat", body: "BOS, KIP Kuliah, PIP, dan Cek Kesehatan Gratis (CKG) adalah pengeluaran pemerintah. Jika anak sekolah biaya Rp0, wajib beri alasan di Blok III." },
    { no: 12, title: "Trade-In Catat Harga Penuh Barang Baru", body: "Dalam tukar tambah (HP/kendaraan/barang), catat harga penuh barang baru, bukan selisih yang dibayarkan." },
    { no: 13, title: "Pisahkan PKB, SWDKLLJ & Admin Pajak Kendaraan", body: "Pajak kendaraan dipisah menjadi PKB, SWDKLLJ, dan biaya admin. Jika responden tidak tahu rincian, catat sebesar total yang dibayarkan." },
    { no: 14, title: "Satuan Standar & Istilah Nasional", body: "Kolom (4) wajib istilah nasional (Pasta gigi, bukan Odol). Kolom (5) wajib satuan standar (gram, kg, liter, buah, pasang, unit; dilarang dus/pack/lusin/renteng)." },
    { no: 15, title: "Cek Silang Wajib PML (Buku 4)", body: "Pastikan Blok I Rincian 11 sama persis dengan jumlah baris terisi Blok V, kode petugas 5 digit (2 PML + 3 PPL), dan cek konsistensi wanita >=10 thn & ARTE bersekolah." }
  ],

  quiz: [
    {
      q: "Rumah tangga di Semarapura membeli Canang Sari Rp15.000 di pasar tradisional secara tunai. Dicatat di mana dan apa kodenya?",
      opts: ["VPKRT27-BL (Konsumsi Kel. 11, kode 1122013001)", "VPKRT27-HR (Makanan Kel. 01)", "VPKRT27-BL Bukan Konsumsi (Kel. 12)", "Tidak dicatat"],
      ans: 0,
      exp: "Canang Sari tercatat resmi di Buku 5 kode 1122013001 (Kelompok 11: Perawatan Pribadi & Jasa Lainnya), masuk VPKRT27-BL dengan Kolom (8)=1 dan Kolom (9)=1."
    },
    {
      q: "Ibu membeli Kain Endek Bali Klungkung di toko tenun seharga Rp250.000 via QRIS (saldo rekening). Kode Kolom (8) & (9) yang benar?",
      opts: ["Kolom (8)=1 (Lunas), Kolom (9)=3 (Outlet/Toko Khusus)", "Kolom (8)=1 (Lunas), Kolom (9)=5 (Online)", "Kolom (8)=2 (Kredit), Kolom (9)=3", "Kolom (8)=1 (Lunas), Kolom (9)=2 (Pasar Modern)"],
      ans: 0,
      exp: "QRIS saldo rekening = pembelian lunas (Kolom 8 = 1). Toko tenun fisik = Outlet/Toko Khusus (Kolom 9 = 3). Kode Buku 5 resminya 0211008020."
    },
    {
      q: "Bapak mengisi saldo GoPay Rp500.000 via m-banking (biaya admin Rp1.000), namun saldonya belum dibelanjakan. Apa yang dicatat di BL?",
      opts: ["Hanya biaya admin Rp1.000 (Konsumsi)", "Rp501.000 sebagai Konsumsi", "Rp500.000 sebagai Tabungan Kel. 12", "Tidak ada yang dicatat sama sekali"],
      ans: 0,
      exp: "Buku 2 §5.5 no. 9 & 20: Top-up e-wallet hanya pemindahan dana sehingga tidak dicatat, kecuali biaya adminnya (Rp1.000) yang tetap dicatat sebagai konsumsi."
    },
    {
      q: "Anak memesan Sate Lilit lewat GoFood pada Bulan 1 (di luar periode HR), dengan ongkir + biaya layanan Rp14.000. Bagaimana pencatatannya?",
      opts: ["Ongkir & biaya layanan Rp14.000 dicatat di VPKRT27-BL", "Sate lilit dan ongkir semua masuk BL", "Tidak dicatat karena di luar periode HR", "Masuk Kel. 12 Bukan Konsumsi"],
      ans: 0,
      exp: "Buku 2 §5.5 no. 14: Biaya pengiriman dan biaya layanan dari pembelian makanan TETAP dicatat di VPKRT27-BL meskipun makanannya di luar periode HR."
    },
    {
      q: "Keluarga menyerahkan dana punia upacara adat Rp100.000 kepada panitia pura tanpa balas jasa. Bagaimana pengisian Kolom (3) & (8)?",
      opts: ["Kolom (8)=5 dan kode Kolom (3)=1211020001 (Kel. 12)", "Kolom (8)=1 dan kode Kel. 11", "Kolom (8)=4 dan kode Kel. 11", "Tidak dicatat"],
      ans: 0,
      exp: "Buku 4 hal. 32: Pemberian/sumbangan kepada pihak lain tanpa balas jasa wajib Kolom (8)=5, kode 1211020001, dan disalin ke VPKRT27-S Blok VII.1."
    },
    {
      q: "Responden membeli emas batangan Antam 2 gram untuk tujuan investasi/simpanan jangka panjang. Masuk mana?",
      opts: ["VPKRT27-BL Bukan Konsumsi (Kel. 12 Investasi)", "VPKRT27-BL Konsumsi (Kel. 11 Perhiasan)", "Tidak dicatat karena berupa aset", "VPKRT27-HR"],
      ans: 0,
      exp: "Buku 2 §5.5 no. 12: Emas batangan/logam mulia untuk investasi dicatat sebagai Bukan Konsumsi (Kel. 12). Berbeda dengan emas perhiasan yang masuk Konsumsi (Kel. 11)."
    },
    {
      q: "Responden melakukan tukar tambah (trade-in) HP lama Rp2.000.000 dengan HP baru harga Rp6.000.000, sehingga hanya bayar selisih Rp4.000.000. Nilai yang dicatat?",
      opts: ["Rp6.000.000 (harga penuh barang baru)", "Rp4.000.000 (selisih yang dibayar)", "Rp2.000.000 (nilai barang lama)", "Tidak dicatat"],
      ans: 0,
      exp: "Buku 2 §5.5 no. 18: Dalam transaksi trade-in, nilai yang dicatat adalah harga penuh barang baru (Rp6.000.000), bukan selisihnya."
    },
    {
      q: "Di buku BLp remaja pada Bulan ke-3, ditemukan catatan pembelian Es Kopi Susu Rp25.000. Apa tindakan PPL?",
      opts: ["Jangan salin ke BL; pindahkan ke VPKRT27-HR pada tanggal yang sesuai", "Salin ke BL Kelompok 10", "Coret saja tanpa dipindahkan ke mana pun", "Biarkan di BLp"],
      ans: 0,
      exp: "Buku 2 hal. 107: Makanan/minuman yang terlanjur tercatat di BLp pada Bulan 1-2 dicoret dengan catatan. Pada Bulan 3, pindahkan ke VPKRT27-HR di tanggal yang sesuai."
    }
  ],

  w5h1: [
    { key: "APA", q: "Apa itu SPKRT 2027 dan dokumen VPKRT27-BL / BLp?", a: "Survei Pola Konsumsi Rumah Tangga (SPKRT) 2027 adalah survei 5 tahunan BPS RI di 514 kab/kota untuk menyusun tahun dasar IHK 2027=100 dan diagram timbang inflasi. VPKRT27-BL mencatat pengeluaran bulanan bukan makanan & bukan konsumsi rumah tangga; VPKRT27-BLp adalah buku catatan pribadi untuk ARTE usia >=13 tahun." },
    { key: "MENGAPA", q: "Mengapa pencatatan anti-anomali sangat penting?", a: "Kesalahan umum seperti lupa imputasi sewa rumah, terlewat listrik/BBM/admin bank, salah satuan (pack/renteng), atau tercampurnya makanan di BL akan mendistorsi diagram timbang inflasi Kabupaten Klungkung dan nasional." },
    { key: "SIAPA", q: "Siapa yang dicatat pengeluarannya?", a: "Seluruh Anggota Rumah Tangga Ekonomi (ARTE, Subblok IV.1). ARTE usia >=13 tahun yang punya belanja mandiri diberi VPKRT27-BLp. ARTL (menginap karena kerja, Subblok IV.2) hanya dicatat gajinya sebagai jasa RT, bukan belanja pribadinya." },
    { key: "KAPAN", q: "Kapan pendataan dan kunjungan dilakukan?", a: "Setiap rumah tangga sampel didata selama 1 triwulan (3 bulan) dengan 6 kali kunjungan PPL (K1-K6): awal & pertengahan Bulan 1, awal & pertengahan Bulan 2, awal Bulan 3, serta penutupan di awal bulan triwulan berikutnya." },
    { key: "DI MANA", q: "Di mana data dicatat dan diperiksa?", a: "Responden mencatat harian di VPKRT27-BL dan VPKRT27-BLp. PPL menyalin BLp ke BL dan memeriksa kelengkapan/alasan di Blok III. PML memeriksa konsistensi dan mengisi Kode 10 Digit Buku 5 pada Kolom (3)." },
    { key: "BAGAIMANA", q: "Bagaimana prinsip pencatatan yang benar?", a: "Gunakan Konsep Akuisisi (barang saat diterima, jasa saat hak berlaku), tulis istilah nasional dan satuan standar, manfaatkan riwayat m-banking/e-wallet/marketplace responden agar tidak ada biaya jasa yang terlewat, dan jaga kerahasiaan data." }
  ],

  faq: [
    { q: "Apakah data SPKRT 2027 digunakan untuk pajak?", a: "Tidak. Sesuai UU No. 16 Tahun 1997 tentang Statistik, seluruh data responden dijamin kerahasiaannya oleh BPS dan hanya dipakai untuk penghitungan statistik IHK/inflasi." },
    { q: "Bagaimana jika responden lupa nota belanja atau bayar pakai QRIS/e-wallet?", a: "Sesuai Buku 2 §5.5 no. 13, ajak responden mengecek riwayat transaksi di m-banking, GoPay/OVO/DANA, Shopee/Tokopedia, atau kartu kredit agar item kecil (admin bank, ongkir, parkir, langganan) tidak terlewat." },
    { q: "Jika ada barang/merek lokal Klungkung tidak ada di Buku 5, bagaimana kode Kolom (3)?", a: "Sesuai Buku 4 hal. 31, PML melaporkan kualitas/merek baru ke penanggung jawab kegiatan BPS Kabupaten Klungkung (5105) untuk diusulkan di web pengolahan SPKRT 2027 hingga mendapat kode sementara/persetujuan BPS RI." },
    { q: "Mengapa Kolom (6) Harga per Satuan di VPKRT27-BL boleh kosong?", a: "Sesuai Buku 4 hal. 32, Kolom (6) boleh tidak terisi apabila baris tersebut merupakan hasil salinan/rekap dari VPKRT27-BLp (karena BLp hanya memiliki 6 kolom tanpa kolom harga satuan)." },
    { q: "Apakah nilai Kolom (7) harus selalu sama dengan Kolom (5) dikali Kolom (6)?", a: "Tidak harus. Buku 4 hal. 32 menegaskan nilai di Kolom (7) dapat berbeda dari perkalian Kolom (5) x (6), misalnya pada pembelian harga paket atau diskon langsung." },
    { q: "Bagaimana mencatat pembelian barang dari pemberian jika responden tidak tahu tempat belinya?", a: "Untuk Kolom (8) berkode 3 (pemberian RT lain) atau 4 (pemberian pihak lain), jika responden tidak mengetahui asal pembeliannya, isi Kolom (9) Jenis Pasar dengan kode 3 (Outlet/Toko Khusus)." },
    { q: "Anak kuliah kos di Denpasar/luar daerah, apakah masih dicatat sebagai ARTE?", a: "Tidak. Mahasiswa yang kos dan tinggal di luar daerah bukan ART di rumah orang tua. Uang kiriman orang tua dicatat sebagai pengiriman kepada pihak lain (Kolom 8 = 5, kode 1211020001). Anak SD/SMP/SMA di asrama/boarding school tetap ARTE." },
    { q: "Apakah iuran BPJS PNS dan BPJS Mandiri dicatat?", a: "Ya, dicatat di VPKRT27-BL sebagai Pengeluaran Bukan Konsumsi (Kelompok 12). Sedangkan BPJS yang dibayar langsung perusahaan/pemberi kerja TIDAK dicatat." },
    { q: "Bagaimana jika responden membeli tiket pesawat bulan Maret untuk liburan bulan Juni?", a: "Belum dicatat di bulan Maret (Triwulan I) karena berdasarkan konsep akuisisi jasa, jasa penerbangan baru berlaku/dinikmati pada bulan Juni." },
    { q: "Bagaimana format kode petugas di Blok II Keterangan Petugas?", a: "Buku 4 hal. 28-29: Kode petugas terdiri dari 5 digit, yaitu 2 digit pertama kode PML dan 3 digit berikutnya kode PPL. Contoh: PML kode 01000 membawahi PPL kode 01001 dan 01002." }
  ],

  caraIsi: {
    blCols: [
      { col: "[1]", nama: "Tanggal", isi: "Tanggal terjadinya perolehan barang/jasa (01 s.d. 31)." },
      { col: "[2]", nama: "Nomor Urut", isi: "Urutan baris 1, 2, 3, ... sampai akhir bulan. Jumlah baris terisi wajib sama dengan Blok I Rincian 11." },
      { col: "[3]", nama: "Kode (10 Digit)", isi: "Diisi oleh PML dari Buku 5: [2 Kelompok][1 Subkelompok][1 Kelas][3 Komoditas][3 Kualitas]. Jika Kolom (8)=5, wajib 1211020001." },
      { col: "[4]", nama: "Jenis Barang / Jasa", isi: "Tulis lengkap (nama nasional, merek, ukuran/tipe, tujuan bila perlu). Contoh: 'Sabun mandi batang Lifebuoy Total 10 70 gram'." },
      { col: "[5]", nama: "Jumlah & Satuan", isi: "Wajib satuan standar (buah, batang, gram, kg, liter, ml, meter, pasang, unit, kali, bulan). Dilarang dus/pack/karton/lusin/renteng." },
      { col: "[6]", nama: "Harga per Satuan (Rp)", isi: "Harga 1 satuan. Boleh kosong jika baris adalah hasil salinan dari VPKRT27-BLp (Buku 4 hal. 32)." },
      { col: "[7]", nama: "Nilai (Rp)", isi: "Nilai total tanpa titik pemisah, ditulis RATA KANAN pada kotak angka. Tidak harus sama dengan Kolom (5) x (6)." },
      { col: "[8]", nama: "Cara Perolehan (1-6)", isi: "1=Lunas, 2=Kredit, 3=Pemberian RT lain, 4=Pemberian pihak lain, 5=Diberikan pihak lain, 6=Lainnya." },
      { col: "[9]", nama: "Jenis Pasar (1-5)", isi: "1=Pasar Tradisional, 2=Pasar Modern, 3=Outlet/Toko Khusus/Dept Store, 4=Minimarket fisik, 5=Marketplace/Aplikasi Online." },
      { col: "[10]", nama: "Keterangan", isi: "Penjelasan tambahan jika diperlukan (mis. wajib diisi bila Kolom 8 = 6 Lainnya, atau keterangan imputasi/rincian khusus)." }
    ],
    blpCols: [
      { col: "[1]", nama: "Tanggal", isi: "Tanggal belanja/perolehan pribadi oleh ARTE usia >=13 tahun. Disalin ke BL Kolom [1]." },
      { col: "[2]", nama: "Uraian Jenis & Kualitas Barang/Jasa", isi: "Nama barang/jasa, merek, ukuran. Disalin ke BL Kolom [4]." },
      { col: "[3]", nama: "Jumlah & Satuan", isi: "Banyaknya barang/jasa dengan satuan standar. Disalin ke BL Kolom [5]." },
      { col: "[4]", nama: "Nilai (Rp)", isi: "Total rupiah yang dibayarkan/diperkirakan. Disalin ke BL Kolom [7]." },
      { col: "[5]", nama: "Cara Perolehan (Kode)", isi: "Kode 1 s.d. 6 sesuai cara perolehan. Disalin ke BL Kolom [8]." },
      { col: "[6]", nama: "Jenis Pasar (Kode)", isi: "Kode 1 s.d. 5 sesuai tempat transaksi. Disalin ke BL Kolom [9]." }
    ],
    caraPerolehan: [
      { kode: "1", label: "Pembelian, dibayar lunas", ket: "Tunai, transfer bank, kartu debit, Virtual Account, saldo e-wallet (GoPay/OVO/DANA/ShopeePay), dan QRIS saldo. Tidak membedakan online/offline." },
      { kode: "2", label: "Pembelian, dibayar kredit", ket: "Kartu kredit, PayLater (ShopeePayLater/GoPayLater/Kredivo), cicilan toko, leasing, QRIS PayLater. Catat harga penuh barang saat diterima." },
      { kode: "3", label: "Pemberian dari rumah tangga lain", ket: "Hadiah, oleh-oleh, barang bekas diberi keluarga/tetangga. Nilai diestimasi harga pasar setempat." },
      { kode: "4", label: "Pemberian dari pihak lain selain RT", ket: "Dari perusahaan, sekolah, tempat ibadah, lembaga, atau parpol (bukan program bantuan pemerintah seperti BOS/KIP/CKG)." },
      { kode: "5", label: "Diberikan kepada pihak lain", ket: "Pemberian/sumbangan/punia tanpa balas jasa. WAJIB diberi kode Kolom (3) = 1211020001 dan disalin ke VPKRT27-S Blok VII.1." },
      { kode: "6", label: "Lainnya", ket: "Produksi sendiri (kayu bakar/barang kerajinan dipakai sendiri), barang temuan, barter, atau imputasi sewa rumah sendiri. Wajib jelaskan di Kolom (10)." }
    ],
    jenisPasar: [
      { kode: "1", label: "Pasar Tradisional", ket: "Tempat jual beli tradisional yang umumnya terdapat proses tawar-menawar (mis. Pasar Galiran, Pasar Kusamba, Pasar Semarapura)." },
      { kode: "2", label: "Pasar Modern", ket: "Supermarket, hypermarket, dan perkulakan/grosir modern (mis. Tiara Dewata, Hypermart, Transmart, Lotte Grosir, Hardy's/Clandys supermarket)." },
      { kode: "3", label: "Outlet / Toko Khusus", ket: "Warung kelontong, toko khusus, apotek, SPBU, optik, salon, bengkel, Department Store (Matahari/Ramayana), tukang/jasa panggilan, iuran banjar/RT. Juga default jika Kolom (8)=3/4 dan asal beli tidak diketahui." },
      { kode: "4", label: "Minimarket (Gerai Fisik)", ket: "Alfamart, Indomaret, Circle K, M-Mart, Coco Mart yang dibeli langsung di toko fisik." },
      { kode: "5", label: "Marketplace / Aplikasi / Website Online", ket: "Shopee, Tokopedia, TikTok Shop, Lazada, Gojek, Grab, PLN Mobile, MyTelkomsel, Alfagift, Klik Indomaret, Access by KAI, Traveloka, dan transaksi aplikasi daring lainnya." }
    ],
    blok4: [
      { sub: "Subblok IV.1", nama: "ARTE (Anggota Rumah Tangga Ekonomi)", definisi: "Ada hubungan keluarga (kode 1-7) dengan KRT/pasangan, tinggal & makan satu dapur. Anak SD/SMP/SMA asrama tetap ARTE; mahasiswa kos luar daerah BUKAN ART. Seluruh pengeluaran konsumsinya dicatat." },
      { sub: "Subblok IV.2", nama: "ARTL (Anggota Rumah Tangga Lainnya)", definisi: "Bukan keluarga (atau famili digaji) yang menginap & makan di rumah tangga (ART, babysitter, sopir, satpam, anak kos makan <10 org; kode 1-5). Nomor urut melanjutkan ARTE. Hanya gaji yang dibayar majikan dicatat; belanja pribadi ARTL tidak dicatat." },
      { sub: "Subblok IV.3", nama: "Bukan ART", definisi: "ART, babysitter, sopir, satpam, atau pekerja RT lain yang mendapat makan tetapi TIDAK menginap. Jika ada (kode 1), isikan jumlahnya dan pastikan upahnya tercatat di Blok V." }
    ],
    satuanKonversi: [
      { salah: "1 renteng sampo", benar: "12 sachet sampo", catatan: "Hitung jumlah sachet di dalam renteng." },
      { salah: "1 pack sabun mandi", benar: "4 batang sabun mandi", catatan: "Uraikan ke jumlah batang/buah." },
      { salah: "1 lusin buku tulis", benar: "12 buah buku tulis", catatan: "Konversi lusin/kodi/gross ke buah." },
      { salah: "1 pack tisu toilet", benar: "12 gulung tisu toilet", catatan: "Gunakan satuan gulung (roll)." },
      { salah: "1 kotak kaus kaki", benar: "3 pasang kaus kaki", catatan: "Alas kaki & kaus kaki pakai satuan pasang." },
      { salah: "1 ikat / 1 bungkus canang (tidak jelas)", benar: "10 buah canang sari", catatan: "Sebutkan jumlah buah/tanding yang jelas." }
    ]
  },

  petugas: {
    jadwal: {
      1: [
        { k: "K1", tgl: "1-5 Januari 2027", tugas: "Serah terima BL & BLp Bulan 1, isi Blok I & Blok IV, jelaskan cara catat & akuisisi." },
        { k: "K2", tgl: "14-16 Januari 2027", tugas: "Monitoring tengah Bulan 1, bantu rekap BLp, cek barang wajib (sewa, listrik, PDAM, BBM)." },
        { k: "K3", tgl: "1-3 Februari 2027", tugas: "Tarik BL/BLp Bulan 1, bagikan BL/BLp Bulan 2, lengkapi Catatan Blok III & hitung Rincian 11." },
        { k: "K4", tgl: "14-16 Februari 2027", tugas: "Monitoring tengah Bulan 2, gali pengeluaran jasa/online/m-banking yang sering terlewat." },
        { k: "K5", tgl: "1-3 Maret 2027", tugas: "Tarik BL/BLp Bulan 2, bagikan BL/BLp Bulan 3 + persiapan pencatatan harian (HR/HRp)." },
        { k: "K6", tgl: "1-3 April 2027", tugas: "Tarik seluruh dokumen Bulan 3 (BL, BLp, HR, HRp), pindahkan makanan BLp Bln 3 ke HR, finalisasi ke PML." }
      ],
      2: [
        { k: "K1", tgl: "1-5 April 2027", tugas: "Serah terima BL & BLp Bulan 1 (April), isi Blok I & Blok IV, jelaskan cara catat." },
        { k: "K2", tgl: "14-16 April 2027", tugas: "Monitoring tengah April, bantu rekap BLp & cek item rutin." },
        { k: "K3", tgl: "1-3 Mei 2027", tugas: "Tarik dokumen April, bagikan BL/BLp Mei, cek Blok III & Rincian 11." },
        { k: "K4", tgl: "14-16 Mei 2027", tugas: "Monitoring tengah Mei, gali transaksi digital/admin bank/upakara." },
        { k: "K5", tgl: "1-3 Juni 2027", tugas: "Tarik dokumen Mei, bagikan BL/BLp Juni + persiapan HR/HRp." },
        { k: "K6", tgl: "1-3 Juli 2027", tugas: "Tarik seluruh dokumen Juni, pindahkan makanan BLp Juni ke HR, serahkan ke PML." }
      ],
      3: [
        { k: "K1", tgl: "1-5 Juli 2027", tugas: "Serah terima BL & BLp Bulan 1 (Juli), isi Blok I & Blok IV." },
        { k: "K2", tgl: "14-16 Juli 2027", tugas: "Monitoring tengah Juli, cek biaya tahun ajaran baru sekolah/UKT/seragam." },
        { k: "K3", tgl: "1-3 Agustus 2027", tugas: "Tarik dokumen Juli, bagikan BL/BLp Agustus, cek Blok III & Rincian 11." },
        { k: "K4", tgl: "14-16 Agustus 2027", tugas: "Monitoring tengah Agustus, gali biaya jasa & transaksi aplikasi." },
        { k: "K5", tgl: "1-3 September 2027", tugas: "Tarik dokumen Agustus, bagikan BL/BLp September + persiapan HR/HRp." },
        { k: "K6", tgl: "1-3 Oktober 2027", tugas: "Tarik seluruh dokumen September, pindahkan makanan BLp ke HR, finalisasi ke PML." }
      ],
      4: [
        { k: "K1", tgl: "1-5 Oktober 2027", tugas: "Serah terima BL & BLp Bulan 1 (Oktober), isi Blok I & Blok IV." },
        { k: "K2", tgl: "14-16 Oktober 2027", tugas: "Monitoring tengah Oktober, cek item wajib bulanan & rekap BLp." },
        { k: "K3", tgl: "1-3 November 2027", tugas: "Tarik dokumen Oktober, bagikan BL/BLp November, cek Blok III & Rincian 11." },
        { k: "K4", tgl: "14-16 November 2027", tugas: "Monitoring tengah November, gali transaksi digital, kendaraan, & upakara." },
        { k: "K5", tgl: "1-3 Desember 2027", tugas: "Tarik dokumen November, bagikan BL/BLp Desember + persiapan HR/HRp." },
        { k: "K6", tgl: "1-3 Januari 2028", tugas: "Tarik seluruh dokumen Desember, pindahkan makanan BLp ke HR, serahkan ke PML." }
      ]
    },
    konsistensiPml: [
      "Kode bulan dan triwulan di pojok kanan atas BL & BLp sesuai waktu pelaksanaan.",
      "Blok I Rincian 1-4 sama persis dengan DSRTU / DSRTP (Provinsi 51, Kab. Klungkung 05).",
      "Blok I Rincian 11 (Jumlah Baris Terisi Blok V) sama persis dengan hitungan baris di Blok V.",
      "Blok II terisi lengkap: nama, kode petugas 5 digit (2 digit PML + 3 digit PPL), tanggal, tanda tangan.",
      "Subblok IV.1 urut benar: baris pertama KRT (kode 1, umur >=10 thn), tanpa nomor urut lompat/ganda.",
      "Subblok IV.2 nomor urut melanjutkan ARTE; jika ada ARTL/Bukan ART (IV.3), upahnya tercatat di Blok V.",
      "Item wajib bulanan tercatat: imputasi/sewa rumah, listrik (PLN), dan PDAM (jika berlangganan).",
      "Jika ada perempuan >=10 thn di Blok IV, pengeluaran kebutuhan wanita sudah dicek (atau ada alasan di Blok III).",
      "Jika ada ARTE masih bersekolah (kode 2) tanpa biaya pendidikan, alasan (BOS/KIP/gratis) tertulis di Blok III.",
      "Seluruh baris BLp (ARTE >=13 thn) sudah disalin ke BL; tidak ada makanan/minuman masuk ke Blok V BL.",
      "Semua baris Kolom (8) = 5 (diberikan pihak lain) sudah diberi kode 1211020001 dan disalin ke VPKRT27-S Blok VII.1.",
      "Kolom (3) 10 digit sudah dikodekan PML sesuai Buku 5; merek baru yang belum ada sudah diusulkan ke BPS Kab. Klungkung.",
      "Kolom (4) memakai istilah nasional, Kolom (5) memakai satuan standar, dan Kolom (7) rata kanan tanpa titik."
    ],
    skripPpl: [
      "Om Swastyastu / Selamat pagi/siang Bapak/Ibu. Saya [Nama PPL], petugas resmi dari BPS Kabupaten Klungkung untuk kegiatan SPKRT 2027.",
      "Data pengeluaran rumah tangga ini sepenuhnya RAHASIA dilindungi UU Statistik, bukan untuk pajak atau bansos, melainkan untuk menghitung inflasi dan kondisi ekonomi daerah kita.",
      "Di buku ini (VPKRT27-BL), Bapak/Ibu cukup mencatat belanja selain makanan dan rokok setiap hari: mulai dari canang/dupa, sabun, bensin, token listrik, kuota, ongkir, sampai biaya admin bank.",
      "Untuk anggota keluarga usia 13 tahun ke atas yang pegang uang sendiri, silakan pakai buku saku kecil (BLp) ini supaya tidak repot saling tanya.",
      "Nanti saat kunjungan tengah bulan, kita bisa buka riwayat m-banking atau aplikasi belanja online bersama agar tidak ada pengeluaran kecil yang terlupa. Terima kasih banyak atas bantuannya."
    ]
  }
};
