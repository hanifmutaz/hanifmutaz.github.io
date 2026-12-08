/* HM Engineering bilingual content. No translation service or network request. */
const HM_I18N = (() => {
  const KEY = 'hm-portfolio-language';
  let lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'id' ? 'id' : 'en'; } catch (_) {}
  let bound = null;
  let originals = null;
  const projectID = {
    'production-dashboard-production-department': { title:'Dashboard Produksi Departemen Produksi',kind:'UNGGULAN / ANALISIS PRODUKSI',desc:'Monitoring produksi terpusat untuk beberapa lokasi, mencakup target dan aktual, kinerja line, laporan, serta pembatasan akses berdasarkan lokasi.',problem:'Tim produksi membutuhkan ringkasan output dari berbagai lokasi tanpa membuka laporan ConMas satu per satu. Validasi laporan dan pembatasan akses tiap lokasi harus konsisten.',approach:'Frontend React dan TypeScript, API Node.js, PostgreSQL, serta integrasi ConMas i-Reporter. Sistem menerapkan validasi laporan produksi, pembatasan akses di API, dan fitur ekspor.',features:['KPI target, aktual, gap, dan Bekidoritsu','Monitoring output per line serta analisis stop time','Hak akses berdasarkan lokasi dan validasi laporan','Ekspor laporan serta analisis historis','Pengujian regresi otomatis'],result:'Pengujian otomatis telah dicatat dalam dokumentasi pengembangan. Akurasi data produksi dan status penerapan lintas lokasi perlu diverifikasi.'},
    'production-dashboard-molding': {title:'Dashboard Produksi Section Molding',kind:'MONITORING MESIN',desc:'Dashboard KPI per mesin yang terintegrasi dengan ConMas, termasuk tampilan kiosk landscape untuk iPad.',problem:'Informasi output, stop time, dan kondisi mesin perlu mudah dipahami di area produksi dengan ukuran layar iPad yang berbeda.',approach:'Monitoring responsif per mesin dengan integrasi data ConMas, indikator kesegaran data, serta pengaturan peran dan akses.',features:['KPI produksi untuk setiap mesin','Informasi operator, produk, shift, dan stop time','Mode kiosk landscape untuk iPad','Indikator kualitas dan kesegaran data','Pengaturan pengguna dan hak akses'],result:'Aplikasi dan pengujian fitur tersedia di repository. Dampak operasional terukur belum dicantumkan.'},
    'ipad-asset-management-system': {title:'Sistem Manajemen Aset iPad',kind:'PENGELOLAAN PERANGKAT DAN AKSES',desc:'Pengelolaan inventaris iPad, penempatan perangkat, kelengkapan, akses kredensial, dan riwayat perubahan dalam satu aplikasi.',problem:'Informasi perangkat, lokasi, pengguna, dan kelengkapan tersebar sehingga sulit ditelusuri saat pemeriksaan dan perpindahan aset.',approach:'Aplikasi web internal untuk mencatat identitas dan riwayat perangkat, mengelola mutasi, serta menerapkan kontrol akses sesuai tanggung jawab pengguna.',features:['Inventaris dan detail perangkat','Penempatan lokasi, departemen, dan pengguna','Pencatatan charger, kabel, box, serta garansi','Kontrol akses kredensial berdasarkan peran','Tiket dan riwayat audit'],result:'Fitur pengelolaan aset telah dikembangkan. Hasil implementasi dan manfaat terukur belum diverifikasi.'},
    'preventive-maintenance-monitoring': {title:'Aplikasi Monitoring Preventive Maintenance',kind:'UNGGULAN / PREVENTIVE MAINTENANCE',desc:'Aplikasi full-stack untuk memonitor PM Part dan PM Line, menggunakan data counter ConMas untuk penjadwalan, riwayat, inventaris, dan pengelolaan akses.',problem:'Pemantauan jadwal preventive maintenance dan counter part membutuhkan rekap manual dan pemeriksaan berulang.',approach:'Mengintegrasikan data ConMas dengan penghitungan jadwal PM, pengelolaan inventaris, notifikasi, audit, serta hak akses berbasis peran.',features:['Monitoring PM Part, PM Weekly, dan PM Monthly','Sinkronisasi counter produksi dari ConMas','Kalender jadwal dan histori maintenance','Inventaris, notifikasi, dan pengelolaan pengguna','Audit, backup, dan kontrol akses'],result:'Modul utama dan integrasi tercatat pada source. Dampak waktu kerja dan hasil penerapan perlu dibuktikan dengan data operasional.'},
    'pm-monitoring-vba': {title:'Monitoring Preventive Maintenance Excel VBA',kind:'OTOMASI SPREADSHEET',desc:'Otomasi Excel VBA untuk membantu pemantauan dan rekap preventive maintenance secara berkala.',problem:'Perhitungan dan pelaporan preventive maintenance berbasis spreadsheet membutuhkan banyak langkah manual.',approach:'Menggunakan Excel VBA untuk mengotomatisasi pengolahan data, pemeriksaan input, dan pembuatan ringkasan.',features:['Otomasi alur kerja spreadsheet','Pengolahan data maintenance','Penyusunan laporan berkala'],result:'Proses rekap manual disederhanakan. Penghematan waktu belum diukur secara terverifikasi.'},
    'barcode-part-lot': {title:'Barcode Part Lot',kind:'PERBAIKAN PROSES KERJA',desc:'Penggantian pengetikan Part Lot secara manual dengan pemindaian barcode.',problem:'Nomor Part Lot sebelumnya dimasukkan dengan mengetik secara manual.',approach:'Pemindaian barcode digunakan untuk mempercepat input dan mengurangi pekerjaan berulang.',features:['Pemindaian barcode','Pengurangan input manual','Perbaikan alur kerja'],result:'Waktu proses berkurang menurut evaluasi operasional; besar penurunannya belum diverifikasi.'},
    'barcode-cl-no': {title:'Barcode CL No',kind:'PENCEGAHAN KESALAHAN',desc:'Pemindaian dan validasi CL No berdasarkan PO untuk mengurangi risiko kesalahan spesifikasi.',problem:'Pemilihan spesifikasi CL No secara manual berpotensi menyebabkan kesalahan.',approach:'Validasi hasil scan terhadap PO menggantikan pemilihan CL No manual.',features:['Pemindaian dan validasi CL No','Pemeriksaan berdasarkan PO','Pencegahan kesalahan'],result:'Risiko kesalahan diminimalkan; persentase penurunan belum tersedia.'},
    'engineer-work-order-system-spk': {title:'Sistem Surat Perintah Kerja Engineering',kind:'MANAJEMEN PERINTAH KERJA',desc:'Pendataan dan pengelolaan alur kerja perintah kerja engineering.',problem:'Pekerjaan engineering membutuhkan alur penugasan dan dokumentasi yang jelas.',approach:'Digitalisasi pencatatan serta pemantauan tugas engineering.',features:['Pemantauan perintah kerja','Dokumentasi alur tugas'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'},
    'financial-reporting-automation-system-excel-vba': {title:'Otomasi Laporan Keuangan Excel VBA',kind:'OTOMASI LAPORAN',desc:'Otomasi berbasis Excel untuk penghitungan dan penyiapan laporan.',problem:'Pembuatan laporan keuangan melibatkan rekap dan pengolahan data berulang.',approach:'Mengotomatisasi proses spreadsheet untuk membantu pembuatan laporan.',features:['Otomasi Excel','Alur penyusunan laporan'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'},
    'pcn-data-processing-automation-qa-hirose-electric': {title:'Otomasi Pengolahan Data PCN',kind:'QUALITY ASSURANCE',desc:'Otomasi pengolahan dokumen dan data untuk kebutuhan Quality Assurance.',problem:'Pengolahan dokumen dan data QA memerlukan pekerjaan berulang.',approach:'Mengotomatisasi bagian proses pengolahan data QA.',features:['Pengolahan data QA','Otomasi pekerjaan berulang'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'},
    'it-infrastructure-database-support': {title:'Dukungan Infrastruktur TI dan Database',kind:'OPERASIONAL SISTEM',desc:'Dukungan infrastruktur, administrasi database, dan troubleshooting.',problem:'Operasional TI membutuhkan layanan yang stabil dan penanganan gangguan.',approach:'Dukungan infrastruktur, pengelolaan database, dan dokumentasi teknis.',features:['Dukungan infrastruktur','Operasional database','Penanganan gangguan'],result:'Ringkasan pengalaman operasional; detail hasil masih perlu dilengkapi.'},
    'transportation-expense-reporting': {title:'Laporan Biaya Transportasi',kind:'ALUR PELAPORAN',desc:'Pengolahan laporan biaya transportasi dan data administrasi terstruktur.',problem:'Pencatatan biaya transportasi membutuhkan format yang konsisten.',approach:'Penyederhanaan proses input dan pelaporan.',features:['Pengolahan laporan','Data terstruktur'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'},
    'sistem-input-insentif-pat': {title:'Sistem Input Insentif PAT',kind:'SISTEM ADMINISTRASI',desc:'Aplikasi untuk mendukung pencatatan dan pengolahan insentif.',problem:'Data insentif membutuhkan pencatatan terstruktur.',approach:'Pengembangan sistem input untuk proses administrasi.',features:['Input data terstruktur','Alur administrasi'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'},
    'school-accreditation-documentation': {title:'Dokumentasi Akreditasi Sekolah',kind:'PENGELOLAAN DOKUMEN',desc:'Dukungan pengumpulan dan penataan dokumen akreditasi.',problem:'Dokumen akreditasi perlu dikelompokkan dan ditelusuri secara rapi.',approach:'Penyusunan serta pengelolaan dokumen pendukung.',features:['Penataan dokumen','Dukungan proses akreditasi'],result:'Hasil implementasi dan dampaknya masih perlu dilengkapi.'}
  };
  // English corrections for project fields originally written in Indonesian.
  const projectEN = {
    'production-dashboard-production-department':{features:['Executive KPIs: plan, actual, gap, and Bekidoritsu','Output monitoring by line and stop-time analysis','Location-based permissions and report validation','Report builder and historical analysis','Automated regression tests'],problem:'Production teams need consolidated output across multiple sites without opening ConMas reports one by one. Report validation and site-level access must stay consistent.',approach:'React and TypeScript frontend with a Node.js API, PostgreSQL, and ConMas i-Reporter integration. Production report checks, API-level site isolation, and report exports.',result:'Automated tests were recorded during development. Production data accuracy and rollout status across locations still require verification.'},
    'production-dashboard-molding':{features:['Production KPIs for each machine','Operator, product, shift, and stop-time information','Responsive landscape kiosk for iPad','Data quality and freshness indicators','Role and access management'],problem:'Output, stop time, and machine data must remain easy to read on different iPad sizes on the shop floor.',approach:'Responsive machine monitoring with ConMas integration, data freshness indicators, and role management.',result:'The repository contains application features and tests. Measured operational outcomes have not been published.'},
    'ipad-asset-management-system':{features:['Device inventory and detail pages','Location, department, and user assignments','Accessories including chargers, cables, boxes, and warranties','Role-based credential access policy','Tickets and audit history'],problem:'Device, location, user, and accessory information is dispersed, making asset checks and transfers harder.',approach:'An internal web app for tracking device identity, transfers, history, and credential access policies.',result:'Asset management features have been developed. Deployment outcomes and quantified benefits still need verification.'},
    'preventive-maintenance-monitoring':{features:['PM Part, weekly PM, and monthly PM monitoring','ConMas production counter synchronization','Maintenance calendar and history','Inventory, notifications, and user management','Audit logs, backup, and access controls'],problem:'Maintenance schedules and part counters previously required repeated manual checks and summaries.',approach:'ConMas counter integration with maintenance scheduling, inventory, notifications, audits, and role-based permissions.',result:'The repository documents the main modules and data integration. Verified time savings and production impact are not yet available.'},
    'pm-monitoring-vba':{problem:'Spreadsheet-based preventive maintenance calculations and reporting involved recurring manual work.',approach:'Excel VBA automates data processing, input checks, and periodic summaries.',result:'Manual reporting steps were reduced. The time saved has not been measured.'},
    'barcode-part-lot':{problem:'Part Lot numbers were previously entered by hand.',approach:'Barcode scanning replaces repeated typing and supports faster entry.',result:'Operational feedback indicates shorter cycle times, but the amount has not been verified.'},
    'barcode-cl-no':{problem:'Selecting CL No specifications manually can lead to errors.',approach:'Scanned CL No values are checked against the PO instead of being selected manually.',result:'The change aims to reduce errors; verified reduction rates are not available.'},
    'engineer-work-order-system-spk':{problem:'Engineering work orders need a clear workflow and records.',approach:'Digitizing work-order tracking and task documentation.',result:'Implementation details and outcomes still need to be added.'},
    'financial-reporting-automation-system-excel-vba':{problem:'Financial reports require repetitive data processing.',approach:'Spreadsheet automation supports reporting.',result:'Implementation details and outcomes still need to be added.'},
    'pcn-data-processing-automation-qa-hirose-electric':{problem:'Quality Assurance document processing involves repetitive tasks.',approach:'Automating selected QA data processing steps.',result:'Implementation details and outcomes still need to be added.'},
    'it-infrastructure-database-support':{problem:'IT operations depend on stable services and troubleshooting.',approach:'Infrastructure support, database operations, and technical documentation.',result:'Summary of responsibilities; specific outcomes remain to be documented.'},
    'transportation-expense-reporting':{problem:'Transportation expenses require consistent records.',approach:'Streamlining entry and reporting.',result:'Implementation details and outcomes still need to be added.'},
    'sistem-input-insentif-pat':{problem:'Incentive records need structured data entry.',approach:'An input application supports administrative work.',result:'Implementation details and outcomes still need to be added.'},
    'school-accreditation-documentation':{problem:'Accreditation documents require organized records.',approach:'Preparing and maintaining supporting documents.',result:'Implementation details and outcomes still need to be added.'}
  };
  const labsID = {
    'network-infrastructure-simulation-configuration':{name:'Simulasi dan Konfigurasi Infrastruktur Jaringan',tag:'LAB JARINGAN',desc:'Eksperimen Cisco Packet Tracer mencakup BGP, EIGRP, static routing, VLAN, dan pengujian konektivitas jaringan simulasi.',items:['Routing dan subnetting','Konfigurasi VLAN','Simulasi topologi','Pengujian konektivitas']},
    'linux-server-administration-web-deployment':{name:'Administrasi Linux dan Deployment Web',tag:'LAB SERVER',desc:'Ubuntu Server, SSH, Nginx, SSL, DNS, MySQL, dan deployment di lingkungan virtual.',items:['Administrasi Ubuntu dan Linux','Deployment Nginx','SSL/TLS','Konfigurasi database']},
    'windows-share-wizard':{name:'Windows Share Wizard',tag:'LAB OTOMASI',desc:'Script PowerShell dan panduan untuk sharing folder Windows dan pengaturan izin SMB.',items:['Script PowerShell','Sharing SMB','Hak akses']},
    'infra-lab-mini':{name:'Infra Lab Mini',tag:'LAB INFRASTRUKTUR',desc:'Pengujian router virtual, file server Ubuntu, dan client Windows menggunakan VirtualBox.',items:['Jaringan virtual','File server Ubuntu','Client Windows','Dokumentasi pengujian']}
  };
  const notesID = {
    'production-data-freshness':{title:'Kesegaran data produksi',cat:'DESAIN SISTEM',desc:'Dashboard terintegrasi i-Reporter belum tentu real-time. Waktu input dan sinkronisasi menentukan kesegaran data.'},
    'location-based-access':{title:'Pembatasan akses berdasarkan lokasi',cat:'KEAMANAN',desc:'Akses lokasi harus divalidasi di backend, bukan hanya menyembunyikan menu di frontend.'},
    'lab-documentation':{title:'Dokumentasi laboratorium',cat:'INFRASTRUKTUR',desc:'Mencatat topologi, konfigurasi, pengujian koneksi, dan troubleshooting tanpa membagikan kredensial.'}
  };
  const notesEN = {
    'production-data-freshness':{title:'Production data freshness',cat:'SYSTEM DESIGN',desc:'An i-Reporter-connected production dashboard is not necessarily real-time. Input and synchronization timestamps determine how current the data is.'},
    'location-based-access':{title:'Location-based access',cat:'SECURITY',desc:'Site-level permissions must be enforced by the backend; hiding frontend navigation is not sufficient.'},
    'lab-documentation':{title:'Lab documentation',cat:'INFRASTRUCTURE',desc:'Document topology, configuration, connectivity testing, and troubleshooting without exposing credentials.'}
  };
  const ui = {
    'Home':'Beranda','Projects':'Proyek','MyLab':'MyLab','Journal':'Jurnal','Tools':'Peralatan','About':'Tentang','Search ':'Cari ','Search':'Cari',"Let's connect ↗":'Hubungi saya ↗',
    'SOFTWARE ENGINEERING · INDONESIA':'REKAYASA PERANGKAT LUNAK · INDONESIA',
    'Building systems.':'Membangun sistem.','Solving real':'Menyelesaikan','problems.':'masalah nyata.',
    "I'm Hanif Mu'taz, developing practical software for manufacturing digitalization, data integration, automation, and reliable operational workflows.":'Saya Hanif Mu’taz, mengembangkan perangkat lunak untuk digitalisasi manufaktur, integrasi data, otomasi, dan kebutuhan operasional.',
    'Explore my work ↗':'Lihat proyek saya ↗','Enter MyLab ↗':'Jelajahi MyLab ↗',
    'Full Stack':'Full Stack','Engineering':'Engineering','Industrial':'Industri','Digitalization':'Digitalisasi','System-first':'Berorientasi sistem','Mindset':'Pendekatan',
    '01 / FEATURED ENGINEERING':'01 / PROYEK UNGGULAN','Selected work.':'Proyek pilihan.',
    'Not just interfaces. Purpose-built applications that support real operational workflows.':'Tidak sekadar antarmuka. Setiap aplikasi dibuat untuk membantu proses kerja nyata.',
    'Explore all 14 projects ↗':'Lihat semua 14 proyek ↗','02 / THE APPROACH':'02 / KEMAMPUAN','Engineering capabilities.':'Keahlian engineering.',
    'Bringing product thinking, data engineering and operational understanding together.':'Menggabungkan pengembangan perangkat lunak, pengolahan data, dan pemahaman proses operasional.',
    '03 / INDEPENDENT EXPLORATION':'03 / EKSPERIMEN MANDIRI','Welcome to MyLab.':'Selamat datang di MyLab.',
    'A space to experiment, document and understand what happens beneath the interface.':'Ruang untuk bereksperimen, mendokumentasikan proses, dan memahami cara kerja sistem.',
    'Build. Break.':'Bangun. Uji.','Learn. Repeat.':'Pelajari. Ulangi.',
    'Networking, server administration, automation, and practical engineering experiments.':'Eksperimen jaringan, administrasi server, otomasi, dan engineering praktis.',
    'Explore experiments ↗':'Lihat eksperimen ↗','LAB / NETWORK':'LAB / JARINGAN','Infrastructure & Networking':'Infrastruktur dan Jaringan','Cisco, routing, Linux, deployment':'Cisco, routing, Linux, deployment',
    'LAB / UTILITIES':'LAB / UTILITAS','Developer Tools':'Peralatan Developer','Subnetting, JSON formatting, manufacturing calculators':'Subnetting, format JSON, kalkulator manufaktur',
    '04 / ENGINEERING JOURNAL':'04 / JURNAL ENGINEERING','Notes from the field.':'Catatan engineering.',
    'Technical decisions and lessons learned. Source notes are currently drafts.':'Catatan keputusan teknis dan pembelajaran. Artikel masih dalam tahap draft.',
    'Read all notes ↗':'Baca semua catatan ↗',
    'HAVE A PROBLEM WORTH SOLVING?':'PUNYA MASALAH YANG PERLU DISELESAIKAN?',"Let's build something useful.":'Mari buat solusi yang berguna.',
    'From production data to reliable, thoughtful software.':'Dari data produksi menjadi perangkat lunak yang dapat diandalkan.','View GitHub ↗':'Lihat GitHub ↗',
    'PROJECT ARCHIVE / CASE STUDIES':'ARSIP PROYEK / STUDI KASUS','Engineering projects':'Proyek engineering',
    'A collection of manufacturing systems, internal tools, workflow automation and previous engineering work. Featured projects have deeper documentation; earlier entries remain in the archive.':'Kumpulan sistem manufaktur, aplikasi internal, otomasi proses, dan proyek terdahulu. Proyek unggulan memiliki dokumentasi lebih lengkap; proyek lainnya tetap tersedia di arsip.',
    'All':'Semua','Manufacturing':'Manufaktur','Internal Tools':'Aplikasi Internal','Automation':'Otomasi','Web Applications':'Aplikasi Web','Infrastructure':'Infrastruktur','Documentation':'Dokumentasi',
    'No matching projects.':'Proyek tidak ditemukan.','Explore case study ↗':'Lihat studi kasus ↗',
    '← Back to all projects':'← Kembali ke semua proyek','PROJECT OVERVIEW':'GAMBARAN PROYEK','Real problems.':'Masalah nyata.','Practical solutions.':'Solusi yang tepat guna.',
    'Role: Software / Process Engineering':'Peran: Software / Process Engineering','Domain: ':'Bidang: ','Year: ':'Tahun: ',
    'View project repository ↗':'Lihat repository proyek ↗','01 / THE CHALLENGE':'01 / PERMASALAHAN','Problem':'Permasalahan',
    '02 / ENGINEERING APPROACH':'02 / PENDEKATAN TEKNIS','Solution & technical decisions':'Solusi dan keputusan teknis',
    '03 / IMPLEMENTATION':'03 / IMPLEMENTASI','Key capabilities':'Fitur utama','04 / VALIDATION & IMPACT':'04 / VALIDASI DAN DAMPAK','Results':'Hasil',
    'Impact figures are only stated where supported; do not treat conceptual UI metrics as actual production data.':'Angka dampak hanya dicantumkan jika sudah terverifikasi. Angka ilustrasi antarmuka bukan data produksi aktual.',
    'PROJECT VISUALS':'TAMPILAN PROYEK','Interface showcase.':'Tampilan aplikasi.',
    'Illustrative mockups are used until approved screenshots of the actual application are provided.':'Gambar ilustrasi digunakan sampai screenshot aplikasi asli disetujui untuk dipublikasikan.',
    'Replace with the actual project screenshot after company-data review.':'Ganti dengan screenshot aplikasi yang telah diperiksa dan diizinkan untuk publikasi.',
    'Overview':'Ringkasan','Key workflow':'Alur utama','Detail & monitoring':'Detail dan monitoring',
    '← All projects':'← Semua proyek','Next project ↗':'Proyek berikutnya ↗',
    'INDEPENDENT ENGINEERING LAB':'LAB ENGINEERING MANDIRI',
    'Build. Break. Learn. Repeat. Experiments in networks, infrastructure, automation and system administration, separated from professional production projects.':'Bangun, uji, pelajari, ulangi. Eksperimen jaringan, infrastruktur, otomasi, dan administrasi sistem yang terpisah dari aplikasi produksi.',
    'EXPLORE / DOCUMENT / VALIDATE':'EKSPLORASI / DOKUMENTASI / VALIDASI','An engineering playground.':'Ruang eksperimen engineering.',
    'Each lab records objectives, environments, key steps, and what was learned, not simply a list of tools.':'Setiap eksperimen mencatat tujuan, lingkungan, langkah penting, dan hasil pembelajaran; bukan hanya daftar tools.',
    'Explore lab ↗':'Buka eksperimen ↗','Lab principles.':'Prinsip eksperimen.',
    '← Back to MyLab':'← Kembali ke MyLab','Lab scope':'Cakupan eksperimen','Documentation plan':'Rencana dokumentasi',
    'Objective → Environment → Configuration → Verification → Troubleshooting → Lessons learned.':'Tujuan → Lingkungan → Konfigurasi → Verifikasi → Troubleshooting → Pembelajaran.',
    'Detailed commands and sanitized screenshots can be added to the published lab article.':'Perintah teknis dan screenshot yang sudah disensor dapat ditambahkan ke artikel.',
    'This is a design-complete case-study template. Configuration logs, topology images and result captures are not invented.':'Halaman ini masih template studi kasus. Log, topologi, dan hasil pengujian tidak dibuat-buat.',
    'ENGINEERING JOURNAL':'JURNAL ENGINEERING','Thinking in systems':'Berpikir sistematis',
    'Practical engineering notes, architecture decisions, technical explorations and lessons learned.':'Catatan engineering, keputusan arsitektur, eksperimen teknis, dan pembelajaran.',
    'NOTE / DRAFT ↗':'CATATAN / DRAFT ↗','← Back to Engineering Journal':'← Kembali ke Jurnal Engineering',
    'Engineering context':'Konteks engineering','What to document next':'Dokumentasi berikutnya',
    'This is a structured article preview, not a fabricated technical write-up.':'Ini adalah kerangka artikel, bukan dokumentasi teknis yang dibuat-buat.',
    'BEHIND THE ENGINEERING':'TENTANG ENGINEERING','Technical rigor.':'Ketelitian teknis.','Practical outcomes.':'Hasil yang bermanfaat.',
    'I work at the intersection of software engineering, manufacturing systems and continuous improvement, translating operational needs into practical technical solutions.':'Saya mengerjakan pengembangan perangkat lunak, sistem manufaktur, dan continuous improvement untuk menjawab kebutuhan operasional.',
    'ABOUT ME':'TENTANG SAYA','01 / PROFESSIONAL PATH':'01 / PERJALANAN KARIER','Experience.':'Pengalaman.',
    'A concise progression from quality and operational support to software engineering.':'Perjalanan dari quality assurance dan dukungan operasional menuju software engineering.',
    '2026 / CURRENT CONTEXT':'2026 / SAAT INI','Kaizen Team, Production Department':'Tim Kaizen, Departemen Produksi',
    'EARLIER EXPERIENCE':'PENGALAMAN SEBELUMNYA','Quality Assurance · IT Support · Project Administration':'Quality Assurance · IT Support · Administrasi Proyek',
    '02 / TOOLKIT':'02 / KEAHLIAN','03 / ACADEMIC BACKGROUND':'03 / PENDIDIKAN','Education.':'Pendidikan.',
    'Informatics Engineering / Teknik Informatika':'Teknik Informatika','04 / CONTINUOUS LEARNING':'04 / PEMBELAJARAN','Certificates & training.':'Sertifikasi dan pelatihan.',
    'INTERACTIVE SHOWCASE':'DEMO INTERAKTIF','Production sandbox.':'Simulasi produksi.',
    'Illustrative demo with entirely fictional values. Try switching locations.':'Demo menggunakan data fiktif. Coba ubah pilihan lokasi.',
    'PRODUCTION PERFORMANCE / DEMO':'KINERJA PRODUKSI / DEMO','All locations':'Semua lokasi','Site A':'Lokasi A','Site B':'Lokasi B','Site C':'Lokasi C',
    'Actual Output':'Output Aktual','Target Output':'Target Output','Achievement':'Pencapaian',
    'These figures are fictional placeholders, not company data.':'Seluruh angka hanya ilustrasi, bukan data perusahaan.',
    'TOOLS / INTERACTIVE EXPERIMENTS':'TOOLS / EKSPERIMEN INTERAKTIF','Developer utilities':'Utilitas developer',
    'Small working utilities in the browser. No data is sent to a server by these demos.':'Utilitas sederhana yang berjalan di browser tanpa mengirim data ke server.',
    '01 / WEB UTILITY':'01 / UTILITAS WEB','Validate and format JSON locally.':'Validasi dan rapikan JSON secara lokal.','Format JSON ↗':'Rapikan JSON ↗','Copy output':'Salin hasil','Press Format JSON.':'Klik Rapikan JSON.',
    '02 / MANUFACTURING UTILITY':'02 / UTILITAS MANUFAKTUR','OEE = Availability × Performance × Quality.':'OEE = Availability × Performance × Quality.',
    'Availability: ':'Availability: ','Performance: ':'Performance: ','Quality: ':'Quality: ',
    '03 / NETWORK UTILITY':'03 / UTILITAS JARINGAN','Convert CIDR to subnet mask, network and broadcast addresses.':'Hitung subnet mask, network, dan broadcast dari alamat IPv4/CIDR.',
    'Calculate subnet ↗':'Hitung subnet ↗','Enter an address and CIDR.':'Masukkan alamat IP dan CIDR.',
    '04 / PRODUCTIVITY UTILITY':'04 / UTILITAS PRODUKTIVITAS','Estimate average cycle time using total duration and completed units.':'Hitung rata-rata cycle time dari total durasi dan jumlah unit.',
    'Total time (minutes)':'Total waktu (menit)','Completed units':'Unit selesai','Calculate cycle time ↗':'Hitung cycle time ↗','Enter inputs to calculate.':'Masukkan data untuk menghitung.',
    "LET'S CONNECT":'HUBUNGI SAYA',"Let's build something":'Mari buat solusi yang', 'useful.':'berguna.',
    'Interested in my engineering work, sharing feedback, or exploring collaboration? Start with the links below.':'Tertarik dengan pekerjaan engineering saya, ingin memberi masukan, atau berkolaborasi? Silakan hubungi melalui tautan berikut.',
    'Source code and public projects.':'Source code dan proyek publik.',
    'PORTFOLIO REPOSITORY':'REPOSITORY PORTFOLIO','Original portfolio and public project pages.':'Repository portfolio dan halaman proyek publik.',
    'BACKGROUND':'PROFIL','About & Experience ↗':'Tentang dan pengalaman ↗','Experience, technical skills and training.':'Pengalaman, kemampuan teknis, dan pelatihan.',
    'A direct email or LinkedIn URL has not been inserted because its exact public address has not been verified from source.':'Email dan tautan LinkedIn belum dipasang karena alamat publiknya belum dikonfirmasi.',
    '404 / NOT FOUND':'404 / TIDAK DITEMUKAN','Nothing here':'Halaman tidak ditemukan','That page could not be found.':'Halaman yang dicari tidak ditemukan.','Back to homepage ↗':'Kembali ke beranda ↗',
    'Software Engineering':'Rekayasa Perangkat Lunak','Database & Integration':'Database dan Integrasi','Manufacturing Systems':'Sistem Manufaktur',
    'Security & Testing':'Keamanan dan Pengujian','Infrastructure & Networks':'Infrastruktur dan Jaringan','Automation & Documentation':'Otomasi dan Dokumentasi',
    'React, TypeScript, JavaScript, Node.js, Express, API design':'React, TypeScript, JavaScript, Node.js, Express, desain API',
    'PostgreSQL, SQL, migrations, data validation and synchronization':'PostgreSQL, SQL, migrasi, validasi dan sinkronisasi data',
    'ConMas i-Reporter, production KPIs, preventive maintenance, barcode workflows':'ConMas i-Reporter, KPI produksi, preventive maintenance, alur barcode',
    'RBAC, location-based isolation, CSRF, regression tests':'RBAC, pembatasan akses lokasi, CSRF, pengujian regresi',
    'Linux, Nginx, SSH, SSL/TLS, TCP/IP, Cisco lab':'Linux, Nginx, SSH, SSL/TLS, TCP/IP, lab Cisco',
    'Excel VBA, PowerShell, technical documentation and process improvement':'Excel VBA, PowerShell, dokumentasi teknis, perbaikan proses',
    'Site':'Lokasi','Status':'Status','Dashboard':'Dashboard',
    'APPROACH':'PENDEKATAN','DESIGN':'DESAIN','Draft':'Draft',
  };
  Object.assign(ui, {
    'Isolated environment':'Lingkungan terisolasi',
    'Experiments use simulation and virtual environments wherever possible.':'Eksperimen menggunakan simulasi dan lingkungan virtual jika memungkinkan.',
    'Reproducible steps':'Langkah dapat diulang',
    'Record commands, topology, setup and testing.':'Catat perintah, topologi, konfigurasi, dan hasil pengujian.',
    'Document failures':'Dokumentasi kegagalan',
    'Track mistakes, root causes and fixes.':'Catat kesalahan, penyebab, dan solusi.',
    'Protect credentials':'Lindungi kredensial',
    'Never publish secret values or internal company configuration.':'Jangan mempublikasikan nilai rahasia atau konfigurasi internal perusahaan.',
    'The full article should include an architecture or process diagram, implementation decisions, trade-offs, verification evidence, and lessons learned.':'Artikel lengkap sebaiknya mencakup diagram arsitektur atau proses, keputusan implementasi, pertimbangan teknis, bukti pengujian, dan pembelajaran.',
    'Software development and manufacturing digitalization within the Kaizen Team, Production Department of PT Hirose Electric Indonesia. Work includes internal web applications, ConMas i-Reporter integration, deployment, user requirements and operational automation.':'Pengembangan perangkat lunak dan digitalisasi manufaktur di Tim Kaizen, Departemen Produksi PT Hirose Electric Indonesia. Pekerjaan meliputi aplikasi web internal, integrasi ConMas i-Reporter, deployment, analisis kebutuhan, dan otomasi operasional.',
    'Earlier experience across QA, project administration and IT support informs how I analyze workflow problems before proposing systems.':'Pengalaman sebelumnya di QA, administrasi proyek, dan IT support membantu saya memahami masalah proses kerja sebelum merancang solusi.',
    'Data integration':'Integrasi data',
    'GitHub profile ↗':'Profil GitHub ↗',
    'PT Hirose Electric Indonesia · Software development, internal dashboards, ConMas i-Reporter integration, process automation, deployment and support.':'PT Hirose Electric Indonesia · Pengembangan aplikasi, dashboard internal, integrasi ConMas i-Reporter, otomasi proses, deployment, dan dukungan teknis.',
    'Experience in documentation, operational workflows, troubleshooting, data processing and user coordination. Specific chronology can be populated from the complete CV.':'Pengalaman dokumentasi, proses operasional, troubleshooting, pengolahan data, dan koordinasi pengguna. Detail periode pekerjaan perlu disesuaikan dengan CV lengkap.',
    'University education in informatics and applied software engineering. The institution name and study dates should be populated from the original CV.':'Pendidikan Teknik Informatika dan pengembangan perangkat lunak. Nama perguruan tinggi serta periode studi perlu dilengkapi dari CV.',
    'Databases':'Database','Networking':'Jaringan',
    'Training topics listed in the existing portfolio. Issuers, dates and certificate previews can be migrated from the original assets.':'Daftar pelatihan berasal dari portfolio sebelumnya. Penerbit, tanggal, dan foto sertifikat dapat dilengkapi dari aset lama.',
    'Training / certification entry':'Entri pelatihan / sertifikasi',
    'A collection of manufacturing systems, internal tools, workflow automation and previous engineering work. Featured projects have deeper documentation; earlier entries remain in the archive.':'Kumpulan sistem manufaktur, aplikasi internal, otomasi proses, dan proyek terdahulu. Proyek unggulan dilengkapi penjelasan lebih mendalam; lainnya tetap tersedia di arsip.',
    'Interested in my engineering work, sharing feedback, or exploring collaboration? Start with the links below.':'Jika tertarik dengan pekerjaan engineering saya, ingin memberi masukan, atau berkolaborasi, silakan gunakan tautan berikut.'
  });
  const placeholders = {'Search by project, technology or domain...':'Cari proyek, teknologi, atau bidang...', 'Search projects, labs, pages...':'Cari proyek, lab, halaman...', 'IPv4 address':'Alamat IPv4','CIDR':'CIDR'};
  function restore(source, snap) {
    source.forEach((item, i) => { const original = snap[i]; Object.keys(item).forEach(k => { if (Object.prototype.hasOwnProperty.call(original,k)) item[k] = Array.isArray(original[k]) ? [...original[k]] : original[k]; }); });
  }
  function bindData(data) {
    bound = data;
    originals = {
      projects: data.projects.map(p => ({...p,features:[...p.features],stack:[...p.stack]})),
      labs: data.labs.map(l=>({...l,items:[...l.items]})),
      notes: data.notes.map(n=>({...n})),
      capabilities:data.capabilities.map(a=>[...a])
    };
    applyData();
  }
  function applyData() {
    if(!bound || !originals) return;
    restore(bound.projects,originals.projects);
    restore(bound.labs,originals.labs);
    restore(bound.notes,originals.notes);
    bound.capabilities.forEach((cap,i)=>originals.capabilities[i].forEach((v,j)=>cap[j]=v));
    bound.projects.forEach(p=>Object.assign(p,lang==='id'?projectID[p.id]:projectEN[p.id]));
    if(lang==='en') bound.notes.forEach(n=>Object.assign(n,notesEN[n.id]));
    if(lang==='id') {
      bound.labs.forEach(l=>Object.assign(l,labsID[l.id]));
      bound.notes.forEach(n=>Object.assign(n,notesID[n.id]));
      bound.capabilities.forEach(c=>{c[1]=ui[c[1]]||c[1];c[2]=ui[c[2]]||c[2]});
    }
    // Natural titles in both languages; do not render em dashes.
    bound.projects.forEach(p=>{p.title=p.title.replace(/\s*—\s*/g,' ');p.kind=p.kind.replace(/\s*—\s*/g,' ')});
  }
  function translate(root) {
    if(!root) return;
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    const changes=[];
    while((node=walker.nextNode())) {
      if(node.parentElement && /^(SCRIPT|STYLE|TEXTAREA|PRE|CODE|OPTION)$/i.test(node.parentElement.tagName)) continue;
      const original=node.nodeValue, trimmed=original.trim();
      if(!trimmed) continue;
      let value=lang==='id'?ui[trimmed]:undefined;
      if(lang==='id' && !value && trimmed.includes(' · ')) value=ui[trimmed.replaceAll(' — ', ', ')];
      const output=(value !== undefined?value:trimmed).replace(/\s*—\s*/g, ', ');
      if(output !== trimmed) changes.push([node,original.replace(trimmed,output)]);
    }
    changes.forEach(([node,value])=>node.nodeValue=value);
    const q = root.querySelectorAll ? root.querySelectorAll('input[placeholder],textarea[placeholder]') : [];
    if(lang==='id') q.forEach(el=>{const v=placeholders[el.getAttribute('placeholder')];if(v)el.setAttribute('placeholder',v)});
  }
  function updateButtons() {
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  }
  function setLanguage(next) {
    if(next !== 'en' && next !== 'id') return;
    lang=next;
    try { localStorage.setItem(KEY,lang); } catch (_) {}
    applyData();
    // Router is defined by site.js and rebuilds the view from source templates.
    if(typeof router==='function') router();
    // Rebuild project search index in place after language switching.
    if(typeof searchable!=='undefined') {
      searchable.splice(0,searchable.length,
        ...bound.projects.map(p=>({label:p.title,href:'#/project/'+p.id,group:'PROJECT'})),
        ...bound.labs.map(l=>({label:l.name,href:'#/lab/'+l.id,group:'LAB'})),
        ...bound.notes.map(n=>({label:n.title,href:'#/note/'+n.id,group:'NOTE'})),
        ...['Projects','MyLab','Journal','Tools','About','Contact'].map((x,i)=>({label:lang==='id'?(ui[x]||x):x,href:'#/'+['projects','lab','notes','tools','about','contact'][i],group:'PAGE'})));
    }
    // Navbar/footer are persistent, so reset to original strings before translating.
    const navLabels=['Home','Projects','MyLab','Journal','Tools','About'];
    document.querySelectorAll('[data-nav]').forEach((el,i)=>{el.textContent=navLabels[i]});
    const searchTrigger=document.querySelector('.searchtrigger');
    if(searchTrigger)searchTrigger.innerHTML='Search <span class="kbd">Ctrl K</span>';
    const connect=document.querySelector('.navright a');
    if(connect)connect.textContent="Let's connect ↗";
    const searchInput=document.getElementById('modalInput');
    if(searchInput)searchInput.setAttribute('placeholder',lang==='id'?placeholders['Search projects, labs, pages...']:'Search projects, labs, pages...');
    translate(document.querySelector('header'));
    updateButtons();
    document.documentElement.lang=lang;
  }
  return {get lang(){return lang},bindData,translate,updateButtons,setLanguage};
})();
