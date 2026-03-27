export const PC = ['#e81c24','#f05a28','#f7941d','#fbc00e','#fff200','#d9e021','#8cc63f','#00a651','#00a99d','#0072bc','#2e3192','#662d91','#92278f','#b05b9e','#c373a8'];
export const PX = ['Asam Kuat','Asam Kuat','Asam Kuat','Asam Lemah','Asam Lemah','Asam Lemah','Asam Lemah','Netral','Basa Lemah','Basa Lemah','Basa Lemah','Basa Lemah','Basa Kuat','Basa Kuat','Basa Sangat Kuat'];

export const SUBSTANCES = [
  {id:0, name:'Baterai',            formula:'H₂SO₄',         ph:0,  type:'strong-acid', desc:'Asam sulfat pekat yang digunakan dalam aki kendaraan.',                          usage:'Penyimpanan energi listrik.',            color:'#e81c24', icon:'🔋'},
  {id:1, name:'Asam Lambung',       formula:'HCl',            ph:1,  type:'strong-acid', desc:'Asam kuat yang diproduksi di lambung untuk membantu pencernaan protein.',          usage:'Pencernaan makanan, aktivasi enzim pepsin.', color:'#f05a28', icon:'🤢'},
  {id:2, name:'Lemon',              formula:'C₆H₈O₇',        ph:2,  type:'weak-acid',   desc:'Mengandung asam sitrat yang memberikan rasa asam khas buah sitrus.',              usage:'Bahan makanan, pengawet alami, pembersih.',  color:'#f7941d', icon:'🍋'},
  {id:3, name:'Cuka',               formula:'CH₃COOH',        ph:3,  type:'weak-acid',   desc:'Larutan asam asetat encer yang dihasilkan melalui fermentasi etanol.',            usage:'Penyedap masakan, pengawet, pembersih.',    color:'#fbc00e', icon:'🍶'},
  {id:4, name:'Tomat',              formula:'C₆H₈O₇',        ph:4,  type:'weak-acid',   desc:'Mengandung asam sitrat dan asam malat.',                                         usage:'Sumber nutrisi, bahan masakan.',           color:'#fff200', icon:'🍅'},
  {id:5, name:'Kopi Hitam',         formula:'C₈H₁₀N₄O₂',    ph:5,  type:'weak-acid',   desc:'Minuman yang mengandung kafein dan berbagai asam organik.',                       usage:'Minuman penyegar.',                        color:'#d9e021', icon:'☕'},
  {id:6, name:'Susu',               formula:'C₃H₆O₃',        ph:6,  type:'weak-acid',   desc:'Cairan bergizi yang mengandung asam laktat dalam jumlah kecil.',                  usage:'Sumber kalsium dan protein.',              color:'#8cc63f', icon:'🥛'},
  {id:7, name:'Air Murni',          formula:'H₂O',            ph:7,  type:'neutral',     desc:'Zat netral sempurna pada suhu 25°C.',                                             usage:'Pelarut universal, kebutuhan dasar makhluk hidup.', color:'#00a651', icon:'💧'},
  {id:8, name:'Darah Manusia',      formula:'Buffer',         ph:8,  type:'weak-base',   desc:'Sedikit basa dan dijaga ketat oleh sistem penyangga tubuh.',                     usage:'Transportasi oksigen dan nutrisi.',        color:'#00a99d', icon:'🩸'},
  {id:9, name:'Baking Soda',        formula:'NaHCO₃',        ph:9,  type:'weak-base',   desc:'Natrium bikarbonat, sering digunakan sebagai pengembang kue.',                   usage:'Memasak, antasida, pembersih.',            color:'#0072bc', icon:'🧂'},
  {id:10,name:'Obat Maag',          formula:'Mg(OH)₂',       ph:10, type:'weak-base',   desc:'Magnesium hidroksida, digunakan untuk menetralkan asam lambung berlebih.',        usage:'Kesehatan pencernaan.',                   color:'#2e3192', icon:'💊'},
  {id:11,name:'Amonia',             formula:'NH₃',            ph:11, type:'weak-base',   desc:'Gas tak berwarna dengan bau menyengat, larutannya bersifat basa.',               usage:'Pembersih kaca, pupuk.',                  color:'#662d91', icon:'🧪'},
  {id:12,name:'Air Sabun',          formula:'C₁₇H₃₅COONa',  ph:12, type:'strong-base',  desc:'Larutan garam dari asam lemak yang bersifat basa.',                              usage:'Kebersihan, emulsifikasi lemak.',         color:'#92278f', icon:'🧼'},
  {id:13,name:'Pemutih Pakaian',    formula:'NaClO',          ph:13, type:'strong-base',  desc:'Natrium hipoklorit, zat oksidator kuat yang bersifat sangat basa.',              usage:'Disinfektan, pemutih tekstil.',           color:'#b05b9e', icon:'🧴'},
  {id:14,name:'Pembersih Saluran',  formula:'NaOH',           ph:14, type:'strong-base',  desc:'Natrium hidroksida (soda api), basa sangat kuat yang korosif.',                  usage:'Melarutkan sumbatan lemak di pipa.',       color:'#c373a8', icon:'🪠'},
];

export const GOALS = [
  {icon:'🧪', title:'Konsep & Teori Asam Basa',   bg:'#ffdfe4', detail:'Mempelajari teori Arrhenius, Bronsted-Lowry, dan Lewis.'},
  {icon:'⚖️', title:'Kekuatan & Kesetimbangan Ion', bg:'#d2edff', detail:'Memahami ionisasi air dan tetapan kesetimbangan.'},
  {icon:'📊', title:'Perhitungan pH',            bg:'#d7f3e1', detail:'Menghitung derajat keasaman berbagai jenis larutan.'},
  {icon:'💧', title:'Reaksi Netralisasi',        bg:'#fef9c3', detail:'Mempelajari pembentukan garam dari asam dan basa.'},
  {icon:'🧂', title:'Hidrolisis Garam',          bg:'#f5f3ff', detail:'Menganalisis sifat asam-basa dari larutan garam.'},
  {icon:'🛡️', title:'Larutan Penyangga (Buffer)', bg:'#fff7ed', detail:'Memahami sistem penyangga pH dalam tubuh dan industri.'},
];

export const IND = [
  {n:'Indikator Universal',s:'Universal',g:'linear-gradient(135deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#7c3aed)',
   info:'Campuran indikator untuk pH 0–14. Paling umum di lab sekolah.',
   c:['#ef4444','#ef4444','#ef4444','#f97316','#f97316','#eab308','#eab308','#22c55e','#06b6d4','#06b6d4','#3b82f6','#3b82f6','#7c3aed','#7c3aed','#7c3aed'],
   cn:['Merah','Merah','Merah','Jingga','Jingga','Kuning','Kuning','Hijau','Biru-Hijau','Biru-Hijau','Biru','Biru','Ungu','Ungu','Ungu'],
   ip:['Asam sangat kuat','Asam sangat kuat','Asam kuat','Asam lemah','Asam lemah','Sedikit asam','Sedikit asam','Netral','Sedikit basa','Sedikit basa','Basa sedang','Basa sedang','Sangat basa','Sangat basa','Basa sangat kuat'],
   cl:['ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','NETRAL','BASA','BASA','BASA','BASA','BASA','BASA','BASA']},
  {n:'Kertas Lakmus',s:'Lakmus',g:'linear-gradient(135deg,#ef4444,#a855f7,#3b82f6)',
   info:'Merah di asam, biru di basa, ungu transisi di pH ~7.',
   c:['#ef4444','#ef4444','#ef4444','#ef4444','#ef4444','#ef4444','#ef4444','#a855f7','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6'],
   cn:['Merah','Merah','Merah','Merah','Merah','Merah','Merah','Ungu','Biru','Biru','Biru','Biru','Biru','Biru','Biru'],
   ip:['Asam','Asam','Asam','Asam','Asam','Asam','Asam (dekat netral)','Netral/transisi','Basa','Basa','Basa','Basa','Basa','Basa','Basa sangat kuat'],
   cl:['ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','NETRAL','BASA','BASA','BASA','BASA','BASA','BASA','BASA']},
  {n:'Fenolftalein (PP)',s:'PP',g:'linear-gradient(135deg,#f1f5f9 35%,#f9a8d4,#ec4899)',
   info:'Tak berwarna di asam (pH<8.2), merah muda–magenta di basa.',
   c:['#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9','#f1f5f9','#f9a8d4','#f9a8d4','#ec4899','#ec4899','#ec4899','#ec4899','#ec4899'],
   cn:['Tak Berwarna','Tak Berwarna','Tak Berwarna','Tak Berwarna','Tak Berwarna','Tak Berwarna','Tak Berwarna','Tak Berwarna','Merah Muda','Merah Muda','Merah Terang','Merah Terang','Merah Terang','Merah Terang','Merah Terang'],
   ip:['Asam','Asam','Asam','Asam','Asam','Asam','Asam','Mendekati netral','Basa lemah','Basa lemah','Basa kuat','Basa kuat','Basa kuat','Basa kuat','Basa sangat kuat'],
   cl:['ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','BASA','BASA','BASA','BASA','BASA','BASA','BASA']},
  {n:'Bromtimol Biru (BTB)',s:'BTB',g:'linear-gradient(135deg,#eab308,#84cc16,#3b82f6)',
   info:'Kuning di asam, hijau di netral (pH 6–7.6), biru di basa.',
   c:['#eab308','#eab308','#eab308','#eab308','#eab308','#eab308','#84cc16','#84cc16','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6','#3b82f6'],
   cn:['Kuning','Kuning','Kuning','Kuning','Kuning','Kuning','Hijau','Hijau','Biru','Biru','Biru','Biru','Biru','Biru','Biru'],
   ip:['Asam kuat','Asam kuat','Asam','Asam','Asam','Asam (dekat transisi)','Transisi netral','Netral','Basa','Basa','Basa','Basa','Basa kuat','Basa kuat','Basa sangat kuat'],
   cl:['ASAM','ASAM','ASAM','ASAM','ASAM','ASAM','NETRAL','NETRAL','BASA','BASA','BASA','BASA','BASA','BASA','BASA']},
  {n:'Metil Jingga (MO)',s:'MO',g:'linear-gradient(135deg,#ef4444,#f97316,#eab308)',
   info:'Merah di asam kuat (<3.1), jingga transisi (3.1–4.4), kuning di basa/netral.',
   c:['#ef4444','#ef4444','#ef4444','#ef4444','#f97316','#eab308','#eab308','#eab308','#eab308','#eab308','#eab308','#eab308','#eab308','#eab308','#eab308'],
   cn:['Merah','Merah','Merah','Merah','Jingga','Kuning','Kuning','Kuning','Kuning','Kuning','Kuning','Kuning','Kuning','Kuning','Kuning'],
   ip:['Asam sangat kuat','Asam sangat kuat','Asam kuat','Asam (dekat transisi)','Zona transisi','Basa/netral','Netral','Basa','Basa','Basa','Basa','Basa','Basa kuat','Basa kuat','Basa sangat kuat'],
   cl:['ASAM','ASAM','ASAM','ASAM','ASAM','BASA','BASA','BASA','BASA','BASA','BASA','BASA','BASA','BASA','BASA']},
];

export const SACIDS=[{l:'HCl (Asam Kuat)',c:0.1,st:true},{l:'CH₃COOH (Asam Lemah)',c:0.1,st:false}];
export const SBASES=[{l:'NaOH (Basa Kuat)',c:0.1,st:true},{l:'NH₃ (Basa Lemah)',c:0.1,st:false}];
export const SINDS=[
  {l:'Fenolftalein',g:(ph: number)=>ph<8.2?{b:'#f1f5f9',n:'Tak Berwarna',d:true}:ph<10?{b:'#f9a8d4',n:'Merah Muda',d:false}:{b:'#ec4899',n:'Merah Terang',d:false}},
  {l:'Bromtimol Biru',g:(ph: number)=>ph<6?{b:'#eab308',n:'Kuning',d:false}:ph<7.6?{b:'#84cc16',n:'Hijau',d:false}:{b:'#3b82f6',n:'Biru',d:false}},
  {l:'Metil Jingga',g:(ph: number)=>ph<3.1?{b:'#ef4444',n:'Merah',d:false}:ph<4.4?{b:'#f97316',n:'Jingga',d:false}:{b:'#eab308',n:'Kuning',d:false}},
];

export const TCAP=[{l:'HCl',fl:'HCl (Asam Kuat)',st:true},{l:'CH₃COOH',fl:'CH₃COOH (Asam Lemah)',st:false},{l:'HNO₃',fl:'HNO₃ (Asam Kuat)',st:true}];
export const TCBP=[{l:'NaOH',fl:'NaOH (Basa Kuat)',st:true},{l:'KOH',fl:'KOH (Basa Kuat)',st:true},{l:'NH₃',fl:'NH₃ (Basa Lemah)',st:false}];
export const LVCFG: Record<string, any> = {
  easy:{em:'🟢',lb:'Mudah',tm:180,ms:100,co:[[0.1,0.1]],sa:true,sb:true,hi:false,col:'#22c55e'},
  medium:{em:'🟡',lb:'Sedang',tm:120,ms:150,co:[[0.1,0.15],[0.15,0.1]],sa:null,sb:null,hi:false,col:'#f59e0b'},
  hard:{em:'🔴',lb:'Sulit',tm:90,ms:200,co:[[0.1,0.15],[0.2,0.1]],sa:false,sb:false,hi:true,col:'#ef4444'},
};

export const PISA_SCENARIOS = [
  {
    em:'🧃', ttl:'Kontrol Kualitas Minuman', ctx:'Industri Pangan · Keamanan Konsumen',
    story:'Seorang analis di pabrik minuman jus jeruk mendapati bahwa kadar asam produk batch terbaru berbeda dari standar. Kandungan asam sitrat yang terlalu tinggi memengaruhi rasa, sedangkan yang terlalu rendah berisiko terhadap daya simpan. Ia perlu menentukan kadar asam tepat menggunakan titrasi netralisasi.',
    task:'Lakukan titrasi untuk menentukan titik ekuivalen dan tentukan apakah kadar asam dalam sampel memenuhi standar pabrik (pH ekuivalen 7–8.5).',
    indHint:'Untuk titrasi asam lemah–basa kuat dengan titik ekuivalen di atas pH 7, indikator yang paling tepat adalah...',
    correctInd: 0, // PP
    wrongReason: {1:'Lakmus terlalu kasar — tidak bisa mendeteksi perubahan warna dengan presisi di sekitar pH 7–8.5.', 2:'BTB bisa dipakai, tapi perubahan warnanya tidak setajam PP di zona transisi ekuivalen ini.', 3:'MO hanya cocok untuk asam kuat — titik transisinya di pH 3.1–4.4, jauh dari ekuivalen sini.'},
  },
  {
    em:'💊', ttl:'Analisis Obat Antasida', ctx:'Farmasi · Pengendalian Mutu',
    story:'Di laboratorium farmasi, seorang apoteker perlu memverifikasi kandungan basa aktif (Mg(OH)₂) dalam tablet antasida. Kandungan yang terlalu rendah membuat obat tidak efektif, sedangkan terlalu tinggi berisiko bagi pasien. Ia melarutkan tablet dalam air dan menitrasi dengan asam standar.',
    task:'Titrasi larutan antasida dengan asam standar. Hentikan tepat di titik ekuivalen untuk menghitung kadar basa aktif yang sesungguhnya.',
    indHint:'Untuk titrasi basa lemah–asam kuat, titik ekuivalen sedikit di bawah pH 7. Indikator yang paling tepat adalah...',
    correctInd: 2, // MO
    wrongReason: {0:'PP bekerja di pH 8.2–10 — tidak akan berubah warna di titik ekuivalen titrasi basa lemah–asam kuat.', 1:'Lakmus tidak presisi cukup untuk perubahan warna yang halus di sekitar pH 5–6.', 3:'BTB bisa dipakai, namun zona transisinya (pH 6–7.6) sedikit tinggi untuk titrasi ini.'},
  },
  {
    em:'🌊', ttl:'Pemantauan Kualitas Air Sungai', ctx:'Lingkungan Hidup · Ekologi',
    story:'Tim peneliti lingkungan mengambil sampel air dari sungai yang diduga tercemar limbah industri. Mereka perlu mengukur alkalinitas air (kandungan basa) secara tepat untuk menentukan apakah air masih aman bagi ekosistem akuatik. pH ekuivalen diperkirakan tepat di angka 7.',
    task:'Titrasi sampel air (basa) dengan larutan HCl standar. Hentikan tepat ketika larutan mencapai titik netral untuk mendapatkan data alkalinitas yang akurat.',
    indHint:'Untuk titrasi yang titik ekuivalennya tepat di pH 7 (netral), indikator terbaik adalah yang bertransisi tepat di zona netral...',
    correctInd: 1, // BTB
    wrongReason: {0:'PP hanya berubah warna di pH 8.2–10, tidak akan mendeteksi titik ekuivalen di pH 7.', 2:'MO hanya untuk asam kuat — transisinya di pH 3.1–4.4, jauh dari titik ekuivalen yang kita cari.', 3:'Lakmus tidak memberikan perubahan warna yang tajam dan kuantitatif.'},
  },
  {
    em:'🏭', ttl:'Pengolahan Air Limbah Pabrik', ctx:'Teknik Lingkungan · Industri',
    story:'Sebuah pabrik tekstil wajib memastikan pH air limbah berada di kisaran netral sebelum dibuang ke lingkungan. Operator laboratorium mengambil sampel air limbah yang bersifat asam kuat dan harus menitrasinya dengan larutan NaOH untuk menentukan jumlah basa yang diperlukan untuk netralisasi.',
    task:'Titrasi air limbah asam kuat dengan NaOH. Tentukan volume NaOH yang tepat untuk menetralkan asam — titik ekuivalen berada tepat di pH 7.',
    indHint:'Titrasi asam kuat–basa kuat memiliki titik ekuivalen sangat tepat di pH 7. Indikator apa yang paling sensitif di zona ini?',
    correctInd: 1, // BTB
    wrongReason: {0:'PP tidak akan berubah warna di pH 7 — ia baru aktif di pH 8.2.', 2:'MO berubah warna di pH 3.1–4.4, sudah lewat jauh sebelum titik ekuivalen pH 7.', 3:'Lakmus memang berubah di pH 7, tapi perubahan warnanya (merah→biru) tidak setajam BTB untuk titrasi kuantitatif.'},
  },
];

export const REFLEKSI_QS: { q: string; image?: string; opts: string[]; correct: number; explain: string }[] = [
  {
    q: 'Hujan asam terjadi ketika gas sulfur dioksida (SO₂) dan nitrogen oksida (NOx) dari emisi pabrik bereaksi dengan air di atmosfer membentuk asam sulfat dan asam nitrat. Hujan normal memiliki pH sekitar 5.6 karena karbon dioksida terlarut, sedangkan hujan asam memiliki pH di bawah 5.0.\n\nTabel Pengukuran pH Danau di Kawasan Industri:\n| Lokasi | pH Awal | Kondisi Ekosistem |\n|---|---|---|\n| Danau A | 4.5 | Banyak ikan mati |\n| Danau B | 5.2 | Populasi ikan menurun |\n| Danau C | 6.8 | Ekosistem sehat |\n\nUntuk memulihkan ekosistem Danau A agar pH kembali mendekati netral (pH 7), tindakan apa yang paling tepat secara kimiawi?',
    opts: [
      'Menambahkan larutan natrium klorida (NaCl) ke dalam danau.',
      'Menaburkan serbuk batu kapur (CaCO₃) ke permukaan danau.',
      'Mengalirkan gas oksigen (O₂) ke dasar danau.',
      'Menambahkan asam asetat (CH₃COOH) encer.'
    ],
    correct: 1,
    explain: 'Batu kapur (CaCO₃) bersifat basa lemah yang dapat menetralkan kelebihan asam di danau tanpa membuat pH melonjak terlalu tinggi secara drastis, sehingga aman bagi ekosistem.'
  },
  {
    q: 'Obat maag (antasida) bekerja dengan cara menetralkan kelebihan asam lambung (HCl). Salah satu bahan aktif yang sering digunakan adalah Magnesium Hidroksida (Mg(OH)₂).\n\nTabel Pengukuran pH Lambung Pasien Setelah Minum Antasida:\n| Waktu (Menit) | pH Lambung |\n|---|---|\n| 0 (Sebelum minum) | 2.0 |\n| 15 | 3.5 |\n| 30 | 5.5 |\n| 60 | 5.2 |\n| 120 | 4.8 |\n\nBerdasarkan data tabel di atas, pernyataan mana yang paling tepat menggambarkan mekanisme kerja antasida di dalam lambung?',
    opts: [
      'Antasida menaikkan pH lambung menjadi basa kuat (pH > 7) secara permanen.',
      'Antasida menetralkan sebagian asam, menaikkan pH ke tingkat yang lebih nyaman (pH 5-6), lalu pH perlahan turun kembali.',
      'Antasida mengubah seluruh asam lambung menjadi air murni (pH 7.0) dalam waktu 30 menit.',
      'Antasida tidak berpengaruh pada pH lambung karena lambung terus memproduksi asam.'
    ],
    correct: 1,
    explain: 'Antasida menetralkan sebagian asam lambung, menaikkan pH dari kondisi sangat asam (pH ~2) menjadi sedikit lebih netral (pH 5-6) untuk meredakan nyeri, namun tidak sampai basa kuat (pH 14). Setelah beberapa jam, lambung akan kembali memproduksi asam sehingga pH perlahan turun.'
  },
  {
    q: 'Email gigi sebagian besar terdiri dari mineral hidroksiapatit. Bakteri di mulut memfermentasi sisa gula menjadi asam laktat. Jika pH mulut turun di bawah 5.5, mineral gigi mulai larut (demineralisasi), menyebabkan gigi berlubang. Pasta gigi sering mengandung senyawa basa lemah.\n\nTabel Pengukuran pH Mulut Setelah Mengonsumsi Makanan Manis:\n| Waktu (Menit) | pH Mulut (Tanpa Sikat Gigi) | pH Mulut (Setelah Sikat Gigi) |\n|---|---|---|\n| 0 (Makan) | 7.0 | 7.0 |\n| 10 | 5.2 | 6.8 |\n| 30 | 4.8 | 7.2 |\n| 60 | 5.0 | 7.1 |\n\nBerdasarkan data tabel di atas, mengapa menyikat gigi dengan pasta gigi dapat mencegah gigi berlubang?',
    opts: [
      'Pasta gigi membunuh semua bakteri di mulut secara permanen sehingga pH tidak pernah turun.',
      'Pasta gigi menetralkan asam laktat yang terbentuk dan menjaga pH mulut tetap di atas batas kritis 5.5.',
      'Pasta gigi melapisi gigi dengan lapisan asam pelindung yang mencegah demineralisasi.',
      'Pasta gigi mengubah sisa gula menjadi mineral hidroksiapatit secara langsung.'
    ],
    correct: 1,
    explain: 'Tabel menunjukkan tanpa sikat gigi, pH turun di bawah 5.5 (kritis). Senyawa basa lemah dalam pasta gigi bereaksi dengan asam laktat (reaksi netralisasi), menaikkan pH mulut kembali di atas batas kritis 5.5 sehingga mencegah pelarutan email gigi.'
  },
  {
    q: 'Terumbu karang di Kepulauan Raja Ampat merupakan salah satu pusat keanekaragaman hayati laut dunia. Namun, peningkatan emisi gas karbon dioksida (CO₂) global mulai mengancam ekosistem ini. Sebagian besar CO₂ di atmosfer diserap oleh lautan, yang kemudian bereaksi dengan air membentuk asam karbonat (H₂CO₃).\n\nReaksi yang terjadi di lautan:\n1) CO₂ (g) + H₂O (l) ⇌ H₂CO₃ (aq)\n2) H₂CO₃ (aq) ⇌ H⁺ (aq) + HCO₃⁻ (aq)\n3) HCO₃⁻ (aq) ⇌ H⁺ (aq) + CO₃²⁻ (aq)\n\nKoral dan hewan laut bercangkang membutuhkan ion karbonat (CO₃²⁻) dan kalsium (Ca²⁺) untuk membentuk cangkang kalsium karbonat (CaCO₃). Namun, peningkatan ion H⁺ di lautan memicu reaksi: H⁺ + CO₃²⁻ ⇌ HCO₃⁻.\n\nBerdasarkan prinsip kesetimbangan asam-basa dan data di atas, apa dampak utama dari peningkatan penyerapan CO₂ oleh lautan terhadap hewan bercangkang di Raja Ampat?',
    opts: [
      'Hewan bercangkang akan tumbuh lebih cepat karena ketersediaan HCO₃⁻ yang melimpah sebagai bahan baku utama cangkang.',
      'Pembentukan cangkang akan terhambat karena ion H⁺ bereaksi dengan CO₃²⁻, sehingga mengurangi ketersediaan ion karbonat untuk membentuk CaCO₃.',
      'pH air laut akan meningkat secara drastis, menyebabkan cangkang kalsium karbonat melarut menjadi gas CO₂.',
      'Asam karbonat (H₂CO₃) akan langsung mengendap di dasar laut dan menutupi terumbu karang sehingga menghambat fotosintesis alga.'
    ],
    correct: 1,
    explain: 'Peningkatan CO₂ menghasilkan lebih banyak ion H⁺ (menurunkan pH/pengasaman laut). Ion H⁺ berlebih ini akan bereaksi dengan ion karbonat (CO₃²⁻) membentuk bikarbonat (HCO₃⁻). Akibatnya, ketersediaan ion karbonat bebas yang dibutuhkan hewan laut untuk membangun cangkang (CaCO₃) menjadi sangat berkurang.'
  },
  {
    q: 'Sungai Citarum menjadi sumber air bagi lebih dari 27 juta jiwa dan irigasi ratusan ribu hektar sawah. Sayangnya, beberapa kawasan industri tekstil membuang limbah cair yang mengandung asam kuat seperti asam sulfat (H₂SO₄) langsung ke sungai tanpa pengolahan yang memadai.\n\nTim lingkungan mengambil sampel air di Titik Pembuangan (T1) dan menemukan pH air adalah 3,0. Ikan air tawar endemik di sungai tersebut hanya dapat bertahan hidup pada kisaran pH 6,5 hingga 8,5.\n\nBerapa kali lipat perbedaan konsentrasi ion hidrogen [H⁺] antara air di Titik T1 dibandingkan dengan batas minimum pH agar ikan dapat bertahan hidup (pH 6,0)?',
    opts: [
      'Konsentrasi [H⁺] di T1 adalah 2 kali lipat lebih tinggi dibandingkan pada pH 6,0.',
      'Konsentrasi [H⁺] di T1 adalah 3 kali lipat lebih tinggi dibandingkan pada pH 6,0.',
      'Konsentrasi [H⁺] di T1 adalah 100 kali lipat lebih tinggi dibandingkan pada pH 6,0.',
      'Konsentrasi [H⁺] di T1 adalah 1.000 kali lipat lebih tinggi dibandingkan pada pH 6,0.'
    ],
    correct: 3,
    explain: 'Skala pH bersifat logaritmik (basis 10). Pada pH 3,0, [H⁺] = 10⁻³ M. Pada batas pH 6,0, [H⁺] = 10⁻⁶ M. Perbedaannya adalah 10⁻³ / 10⁻⁶ = 10³ = 1.000 kali lipat. Ini menunjukkan betapa drastisnya peningkatan keasaman akibat limbah industri.'
  },
  {
    q: 'Pak Budi, seorang petani jagung di lahan gambut Kalimantan, menghadapi masalah gagal panen. Oksidasi mineral pirit di lahan gambutnya menghasilkan asam sulfat (H₂SO₄) yang membuat tanah menjadi sangat asam. Tanaman jagung membutuhkan pH tanah sekitar 6,0 - 7,0 untuk menyerap nutrisi secara optimal.\n\nPak Budi disarankan oleh penyuluh pertanian untuk melakukan "pengapuran" menggunakan kapur tohor (CaO) atau batu kapur (CaCO₃).\n\nBerdasarkan konsep reaksi asam-basa, bagaimana mekanisme kapur tohor (CaO) dalam memperbaiki kualitas tanah Pak Budi?',
    opts: [
      'CaO bersifat asam, sehingga akan menetralkan basa di dalam tanah dan melepaskan gas oksigen untuk akar tanaman.',
      'CaO bereaksi dengan air tanah membentuk Ca(OH)₂ yang bersifat basa, kemudian ion OH⁻ akan menetralkan ion H⁺ dari asam sulfat membentuk air.',
      'CaO akan membungkus akar tanaman jagung sehingga terlindungi dari paparan ion H⁺ yang korosif.',
      'CaO bereaksi langsung dengan unsur hara di tanah, mengubahnya menjadi bentuk cair yang mudah diserap tanpa mengubah pH tanah.'
    ],
    correct: 1,
    explain: 'Kapur tohor (CaO) adalah oksida basa. Saat terkena air tanah, ia membentuk kalsium hidroksida (Ca(OH)₂). Ion hidroksida (OH⁻) yang dihasilkan akan bereaksi dengan ion hidrogen (H⁺) penyebab keasaman dari asam sulfat, menetralkannya menjadi air (H₂O), sehingga pH tanah naik.'
  },
  {
    q: 'Di sebuah kota industri, emisi gas SO₂ dan NO₂ dari pabrik bereaksi dengan uap air di udara membentuk hujan asam. PDAM setempat harus terus memantau pH air waduk yang menjadi sumber air baku karena hujan asam dapat melarutkan logam berat berbahaya dari tanah ke dalam air.\n\nAnalis PDAM melakukan titrasi pada 50 mL sampel air waduk menggunakan larutan standar NaOH 0,01 M. Untuk mencapai titik akhir titrasi, diperlukan 20 mL larutan NaOH.\n\nJika diasumsikan seluruh keasaman air waduk disebabkan oleh asam kuat monoprotik (HA), berapakah konsentrasi ion H⁺ dalam sampel air waduk tersebut, dan apakah air tersebut tergolong hujan asam (pH < 5,6)?',
    opts: [
      '[H⁺] = 0,004 M (pH ≈ 2,4); Ya, tergolong hujan asam yang sangat pekat.',
      '[H⁺] = 0,010 M (pH = 2,0); Ya, tergolong hujan asam.',
      '[H⁺] = 0,002 M (pH ≈ 2,7); Ya, tergolong hujan asam.',
      '[H⁺] = 0,025 M (pH ≈ 1,6); Ya, tergolong hujan asam ekstrim.'
    ],
    correct: 0,
    explain: 'Pada titik ekuivalen titrasi asam-basa: Mol Asam = Mol Basa. \nMol NaOH = M × V = 0,01 M × 20 mL = 0,2 mmol. \nKarena asam monoprotik (HA), mol HA = 0,2 mmol. \nKonsentrasi HA = mol / Volume sampel = 0,2 mmol / 50 mL = 0,004 M. \nKarena asam kuat, [H⁺] = 0,004 M. pH = -log(4×10⁻³) ≈ 3 - 0,6 = 2,4. Ini jauh di bawah batas 5,6, sehingga tergolong hujan asam.'
  },
  {
    q: 'Saat kamu berlari sprint, otot memecah glukosa tanpa oksigen yang cukup, menghasilkan asam laktat. Asam laktat ini masuk ke aliran darah dan melepaskan ion H⁺. Jika pH darah turun di bawah 7,35 (asidosis), tubuh bisa mengalami koma.\n\nDarah manusia memiliki sistem penyangga (buffer) utama berupa pasangan asam karbonat (H₂CO₃) dan ion bikarbonat (HCO₃⁻). Perbandingan normal [HCO₃⁻] : [H₂CO₃] dalam darah adalah sekitar 20 : 1.\n\nBerdasarkan prinsip kerja larutan penyangga, apa yang terjadi secara kimiawi di dalam darah untuk mencegah penurunan pH yang drastis akibat masuknya asam laktat?',
    opts: [
      'Ion H⁺ dari asam laktat akan bereaksi dengan H₂CO₃ membentuk lebih banyak asam, yang kemudian dinetralkan oleh ginjal.',
      'Ion H⁺ dari asam laktat akan bereaksi dengan ion bikarbonat (HCO₃⁻) membentuk asam karbonat (H₂CO₃) yang lemah, yang kemudian dapat diurai menjadi CO₂ dan dibuang lewat napas.',
      'Asam laktat akan langsung menguap melalui pori-pori kulit bersama keringat sebelum sempat mengubah pH darah.',
      'Ion bikarbonat (HCO₃⁻) akan melepaskan ion OH⁻ untuk menetralkan asam laktat secara langsung menjadi air.'
    ],
    correct: 1,
    explain: 'Sistem buffer bekerja dengan menetralisir penambahan asam atau basa. Saat asam (H⁺) masuk, komponen basa konjugasi dari buffer (yaitu HCO₃⁻) akan "menangkap" H⁺ tersebut dan mengubahnya menjadi asam lemah (H₂CO₃). H₂CO₃ kemudian terurai menjadi H₂O dan CO₂, di mana CO₂ dibuang melalui paru-paru saat menghembuskan napas.'
  },
  {
    q: 'Sebuah desa mengalami masalah dengan kualitas air sumur mereka. Warga mengeluhkan air yang terasa agak asam dan menyebabkan korosi pada pipa logam. Tim kesehatan lingkungan melakukan pengujian pH pada 4 sumur berbeda.\n\nTabel Hasil Pengujian pH Air Sumur:\n| Sumur | Lokasi | pH |\n|---|---|---|\n| A | Dekat pabrik tahu | 4,2 |\n| B | Dekat area persawahan | 6,5 |\n| C | Dekat pemukiman padat | 5,8 |\n| D | Dekat hutan lindung | 7,1 |\n\nBerdasarkan tabel di atas, sumur manakah yang memiliki konsentrasi ion hidrogen [H⁺] paling tinggi, dan berapa kali lipat perbedaannya dibandingkan dengan sumur yang paling netral?',
    opts: [
      'Sumur A; konsentrasi [H⁺] sekitar 1000 kali lebih tinggi dibandingkan Sumur D.',
      'Sumur D; konsentrasi [H⁺] sekitar 1000 kali lebih tinggi dibandingkan Sumur A.',
      'Sumur A; konsentrasi [H⁺] sekitar 3 kali lebih tinggi dibandingkan Sumur D.',
      'Sumur C; konsentrasi [H⁺] sekitar 10 kali lebih tinggi dibandingkan Sumur B.'
    ],
    correct: 0,
    explain: 'Semakin rendah pH, semakin tinggi konsentrasi [H⁺]. Sumur A memiliki pH terendah (4,2), sehingga [H⁺]-nya paling tinggi. Sumur D paling netral (pH 7,1). Selisih pH = 7,1 - 4,2 = 2,9 (mendekati 3). Karena skala pH logaritmik basis 10, perbedaan konsentrasinya adalah 10^2,9 atau hampir 1000 kali lipat.'
  },
  {
    q: 'Asam lambung mengandung HCl yang berfungsi membunuh kuman dan membantu pencernaan. Namun, produksi HCl yang berlebihan dapat menyebabkan nyeri lambung (maag). Obat antasida digunakan untuk mengatasi masalah ini.\n\nTabel Komposisi Bahan Aktif Beberapa Merek Antasida:\n| Merek | Bahan Aktif Utama | Sifat Asam/Basa |\n|---|---|---|\n| Promaag | Mg(OH)₂ dan Al(OH)₃ | Basa Lemah |\n| Mylantaa | CaCO₃ dan Mg(OH)₂ | Basa Lemah |\n| Asam-X | Asam Sitrat | Asam Lemah |\n\nMengapa produsen obat antasida menggunakan senyawa basa lemah seperti Mg(OH)₂ dan bukan basa kuat seperti NaOH untuk menetralkan kelebihan asam lambung?',
    opts: [
      'Karena basa kuat seperti NaOH akan bereaksi terlalu lambat dengan HCl di lambung.',
      'Karena basa kuat bersifat sangat korosif dan dapat merusak jaringan lambung, sedangkan basa lemah menetralkan asam secara bertahap tanpa membahayakan lambung.',
      'Karena basa lemah dapat menghasilkan gas oksigen yang melegakan perut kembung.',
      'Karena basa kuat akan mengubah pH lambung menjadi sangat asam.'
    ],
    correct: 1,
    explain: 'Basa kuat seperti NaOH bersifat kaustik/korosif dan dapat merusak jaringan tubuh (termasuk dinding lambung). Basa lemah seperti Mg(OH)₂ cukup kuat untuk menetralkan kelebihan HCl, tetapi aman dikonsumsi dan tidak akan membuat pH lambung melonjak menjadi basa ekstrem.'
  },
  {
    q: 'Air sadah adalah air yang mengandung ion kalsium (Ca²⁺) dan magnesium (Mg²⁺) dalam jumlah tinggi. Air ini sering membuat sabun sulit berbusa dan meninggalkan kerak pada pipa.\n\nReaksi sabun (natrium stearat, C₁₇H₃₅COONa) dalam air sadah:\n2 C₁₇H₃₅COONa (aq) + Ca²⁺ (aq) → (C₁₇H₃₅COO)₂Ca (s) + 2 Na⁺ (aq)\nEndapan (C₁₇H₃₅COO)₂Ca inilah yang disebut "scum" atau kerak sabun.\n\nSabun mandi terbuat dari reaksi antara asam lemak (asam lemah) dan NaOH (basa kuat). Berdasarkan sifat hidrolisisnya, mengapa penambahan sedikit asam sitrat (asam lemah) ke dalam air sadah dapat membantu sabun bekerja lebih baik?',
    opts: [
      'Asam sitrat akan bereaksi dengan sabun membentuk basa kuat yang melarutkan kerak.',
      'Asam sitrat dapat mengikat ion Ca²⁺ dan Mg²⁺ (membentuk senyawa kompleks), sehingga ion-ion tersebut tidak bereaksi dengan sabun, dan sabun tetap dapat berbusa.',
      'Asam sitrat akan menaikkan pH air sadah menjadi sangat basa sehingga sabun lebih mudah larut.',
      'Asam sitrat akan mengendapkan ion Na⁺ dari sabun sehingga busa menjadi lebih banyak.'
    ],
    correct: 1,
    explain: 'Asam sitrat sering digunakan sebagai agen "chelating" (pengkelat). Ia akan mengikat ion Ca²⁺ dan Mg²⁺ dalam air sadah. Dengan terikatnya ion-ion penyebab kesadahan ini, molekul sabun (stearat) bebas untuk membentuk misel dan berbusa tanpa mengendap menjadi kerak.'
  },
  {
    q: 'Kadar asam asetat (CH₃COOH) dalam cuka perdagangan harus sesuai dengan label kemasan (biasanya sekitar 5-25%). Seorang analis mutu melakukan titrasi asam-basa untuk memverifikasi kadar ini.\n\nTabel Hasil Titrasi 10 mL cuka (yang telah diencerkan 10 kali) dengan NaOH 0,1 M:\n| Percobaan | Volume NaOH yang terpakai (mL) |\n|---|---|\n| 1 | 15,1 |\n| 2 | 14,9 |\n| 3 | 15,0 |\n\nBerdasarkan data tabel di atas, berapakah konsentrasi asam asetat dalam cuka murni (sebelum diencerkan)? (Asumsikan reaksi 1:1)',
    opts: [
      '0,15 M',
      '1,5 M',
      '0,015 M',
      '15 M'
    ],
    correct: 1,
    explain: 'Rata-rata volume NaOH = (15,1 + 14,9 + 15,0) / 3 = 15,0 mL.\nMol NaOH = M × V = 0,1 M × 15 mL = 1,5 mmol.\nKarena reaksi 1:1, mol CH₃COOH dalam sampel encer = 1,5 mmol.\nKonsentrasi cuka encer = 1,5 mmol / 10 mL = 0,15 M.\nKarena cuka murni telah diencerkan 10 kali, maka konsentrasi cuka murni = 0,15 M × 10 = 1,5 M.'
  },
  {
    q: 'Bunga Hortensia (Hydrangea macrophylla) memiliki keunikan karena warna bunganya dapat berubah tergantung pada pH tanah tempat ia ditanam.\n\nTabel Hubungan pH Tanah dan Warna Bunga Hortensia:\n| pH Tanah | Ketersediaan Ion Aluminium (Al³⁺) | Warna Bunga |\n|---|---|---|\n| < 5,5 (Asam) | Tinggi (mudah diserap akar) | Biru |\n| 5,5 - 6,5 | Sedang | Ungu / Campuran |\n| > 6,5 (Basa) | Rendah (membentuk endapan) | Merah Muda |\n\nSeorang tukang kebun memiliki tanaman Hortensia berbunga merah muda, namun ia ingin mengubahnya menjadi biru untuk kontes tanaman hias. Tindakan kimiawi apa yang paling tepat untuk mencapai tujuan tersebut?',
    opts: [
      'Menambahkan kapur pertanian (CaCO₃) ke dalam tanah untuk menaikkan pH.',
      'Menambahkan pupuk urea dalam jumlah sangat besar agar tanaman cepat berbunga.',
      'Menambahkan bubuk belerang (sulfur) atau aluminium sulfat ke dalam tanah untuk menurunkan pH.',
      'Menyiram tanaman dengan air sabun setiap hari.'
    ],
    correct: 2,
    explain: 'Untuk mendapatkan bunga berwarna biru, pH tanah harus diturunkan menjadi asam (< 5,5) agar ion Aluminium (Al³⁺) dapat diserap oleh tanaman. Penambahan bubuk belerang (yang akan dioksidasi bakteri menjadi asam sulfat) atau aluminium sulfat bersifat asam dan akan menurunkan pH tanah, memungkinkan perubahan warna bunga menjadi biru.'
  }
];
