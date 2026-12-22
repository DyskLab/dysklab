/*
  Every piece of content on the DyskLab page lives here: contact, process,
  principles, services, apps, case studies and testimonials.

  - `draft: true` on a case study or testimonial shows it ONLY in `npm run dev`;
    production builds skip it.
  - Testimonials are shown ANONYMOUSLY and are stored already censored
    ("Jane Doe" -> "J*** D**"), since this repository is public. `role` is shown
    as-is, `rating` defaults to 5.
  - Unpublished case studies can live in src/data/drafts.local.json (git-ignored,
    same shape as `cases`); they are merged in and, being drafts, only show in dev.
  - `client_project: true` marks a case study as client work.
  - Case images live in public/images/cases/ (1200x750, cropped from the top);
    app icons in public/images/apps/. `projectUrl` links to the write-up on fanny.dev.
*/
import type { Content } from "./types";

// Optional, git-ignored drafts; the glob is empty when the file is missing.
const local = Object.values(import.meta.glob<{ cases?: Content["cases"] }>("./drafts.local.json", { eager: true, import: "default" }))[0];

const content: Content = 
{
  "description": "DyskLab adalah software house di Gresik, Jawa Timur: pembuatan website, aplikasi web dan mobile, integrasi sistem, setup server, maintenance, dan perbaikan bug untuk perusahaan di Indonesia.",
  "whatsapp": "628511741230",
  "email": "me@fanny.dev",
  "process": [
    {
      "name": "Diskusi kebutuhan",
      "text": "Memahami proses kerja, data yang sudah dipakai, dan target yang ingin dicapai."
    },
    {
      "name": "Rancangan",
      "text": "Alur, struktur data, dan tampilan disepakati sebelum mulai menulis kode."
    },
    {
      "name": "Pengembangan bertahap",
      "text": "Fitur dikerjakan per modul dan ditinjau bersama klien di setiap tahap."
    },
    {
      "name": "Pengujian dan peluncuran",
      "text": "Alur penting diuji, data dipindahkan, lalu sistem dipasang di server."
    },
    {
      "name": "Pendampingan",
      "text": "Panduan pemakaian, perbaikan, dan pembaruan sesuai kebutuhan."
    }
  ],
  "principles": [
    {
      "title": "Berangkat dari cara kerja Anda",
      "text": "File Excel dan catatan yang sudah dipakai tim jadi acuan, supaya sistem baru terasa familiar sejak hari pertama."
    },
    {
      "title": "Tidak ada yang ditebak",
      "text": "Aturan yang belum jelas ditanyakan dulu, dan dibuat mudah diubah kalau kebijakan Anda berganti."
    },
    {
      "title": "Perhitungan uang selalu diuji",
      "text": "Tagihan, pembayaran, dan laporan keuangan dicek otomatis supaya angkanya tidak meleset."
    },
    {
      "title": "Semua tercatat",
      "text": "Struktur data dan cara kerja sistem didokumentasikan, sehingga mudah dirawat dan dikembangkan siapa pun."
    }
  ],
  "service_groups": [
    {
      "title": "Membangun sistem baru",
      "intro": "Dari kebutuhan yang masih berupa obrolan sampai sistem yang dipakai tim Anda setiap hari.",
      "items": [
        {
          "name": "Pembuatan website",
          "text": "Company profile, landing page, katalog produk, dan toko online. Dua bahasa bila perlu, dengan panel admin agar isi bisa diubah sendiri dan SEO per halaman."
        },
        {
          "name": "Aplikasi web dan sistem internal",
          "text": "Dashboard, sistem penjualan, stok, absensi, tagihan, dan laporan. Hak akses per peran, ekspor ke Excel atau PDF, dan riwayat perubahan data."
        },
        {
          "name": "Aplikasi mobile Android",
          "text": "Aplikasi Android dengan Flutter yang terhubung ke backend yang sama dengan dashboard web, misalnya absensi dengan selfie dan lokasi."
        },
        {
          "name": "Integrasi dan otomasi",
          "text": "Menghubungkan sistem dengan WhatsApp, Telegram, payment gateway, WHMCS, atau API pihak ketiga, dan mengotomatiskan pekerjaan yang selama ini diulang manual."
        }
      ]
    },
    {
      "title": "Merawat sistem yang sudah berjalan",
      "intro": "Untuk website dan aplikasi yang sudah dipakai, termasuk yang dibuat developer lain.",
      "items": [
        {
          "name": "Maintenance berkala",
          "text": "Update keamanan dan dependensi, backup terjadwal, pemantauan server agar gangguan diketahui sebelum pengguna melapor, dan perbaikan kecil setiap bulan."
        },
        {
          "name": "Bug fix dan perbaikan sistem lama",
          "text": "Melacak error, memperbaiki fitur yang rusak, dan merapikan kode Laravel atau PHP yang ditinggalkan developer sebelumnya, tanpa harus membangun ulang dari nol."
        },
        {
          "name": "Setup server dan deployment",
          "text": "VPS Linux, Docker, Proxmox, domain, SSL, dan alur deploy, sampai aplikasi bisa diakses dan mudah diperbarui."
        },
        {
          "name": "Migrasi data dan hosting",
          "text": "Memindahkan data dari Excel atau sistem lama ke database baru, dan memindahkan aplikasi antar hosting atau dari shared hosting ke VPS."
        }
      ]
    }
  ],
  "apps": [
    {
      "slug": "dyskfiles",
      "page": "/produk/dyskfiles/",
      "name": "DyskFiles",
      "kind": "Pengelola aset",
      "kind_en": "Asset manager",
      "platform": "macOS, Windows",
      "icon": "/images/apps/dyskfiles.png",
      "text": "Mengelola koleksi gambar, video, audio, dan teks. Semuanya tersimpan di folder biasa yang bisa dibaca dari Finder, tanpa database.",
      "stack": [
        "Electron",
        "Svelte",
        "TypeScript",
        "Vite"
      ],
      "projectUrl": "https://www.fanny.dev/projects/dyskfiles/",
      "repo": "https://github.com/DyskLab/dyskfiles"
    },
    {
      "slug": "dyskfocus",
      "page": "/produk/dyskfocus/",
      "name": "DyskFocus",
      "kind": "Pengelola tugas",
      "kind_en": "Task manager",
      "platform": "Web, PWA, macOS",
      "icon": "/images/apps/dyskfocus.png",
      "text": "Inbox, project, tag, perspektif, review, dan forecast dalam aplikasi yang di-host sendiri, dengan tambah tugas cepat memakai bahasa sehari-hari.",
      "stack": [
        "Laravel",
        "PHP",
        "React",
        "TypeScript"
      ],
      "projectUrl": "https://www.fanny.dev/projects/dyskfocus/",
      "repo": "https://github.com/DyskLab/dyskfocus"
    },
    {
      "slug": "dyskflow",
      "page": "/produk/dyskflow/",
      "name": "DyskFlow",
      "kind": "CMS",
      "kind_en": "CMS",
      "platform": "Web",
      "icon": "/images/apps/dyskflow.svg",
      "text": "CMS Laravel tanpa build step, dengan page builder visual ala Elementor dan 65 widget. Dipasang lewat wizard tanpa terminal, diperbarui satu tombol, dengan SEO bawaan dan dua bahasa.",
      "stack": [
        "Laravel",
        "PHP",
        "JavaScript",
        "CSS"
      ],
      "projectUrl": "https://www.fanny.dev/projects/dyskflow/",
      "repo": "https://github.com/DyskLab/dyskflow"
    },
    {
      "slug": "dysklink",
      "page": "/produk/dysklink/",
      "name": "DyskLink",
      "kind": "Konektivitas",
      "kind_en": "Connectivity",
      "platform": "macOS, Windows, Android",
      "icon": "/images/apps/dysklink.png",
      "text": "Menghubungkan HP Android dengan Mac atau Windows lewat Wi-Fi lokal, tanpa cloud dan tanpa akun: kirim file, clipboard, notifikasi, layar HP, sampai remote control.",
      "stack": [
        "Swift",
        "SwiftUI",
        "Kotlin",
        "Jetpack Compose"
      ],
      "repo": "https://github.com/DyskLab/dysklink-mac"
    },
    {
      "slug": "dyskos",
      "page": "/produk/dyskos/",
      "name": "DyskOS",
      "kind": "Dasbor agen AI",
      "kind_en": "AI agent dashboard",
      "platform": "macOS, Web, PWA",
      "icon": "/images/apps/dyskos.png",
      "text": "Dasbor lokal untuk menjalankan Claude Code, Codex, OpenCode, dan Hermes berdampingan, dari Mac atau HP.",
      "stack": [
        "Node.js",
        "TypeScript",
        "React"
      ]
    },
    {
      "slug": "dyskstream",
      "page": "/produk/dyskstream/",
      "name": "DyskStream",
      "kind": "Asisten live streaming",
      "kind_en": "Live stream assistant",
      "platform": "Web, macOS, Windows",
      "icon": "/images/apps/dyskstream.png",
      "text": "Bot YouTube Live yang dijalankan sendiri: penonton dapat point dari chat dan menukarnya jadi alert di OBS, lengkap dengan overlay, scene, dan Nightbot.",
      "stack": [
        "Fastify",
        "TypeScript",
        "React",
        "Electron"
      ],
      "repo": "https://github.com/DyskLab/dyskstream"
    },
    {
      "slug": "dyskpos",
      "page": "/produk/dyskpos/",
      "name": "DyskPOS",
      "kind": "Aplikasi kasir",
      "kind_en": "Point of sale",
      "platform": "Web, PWA",
      "icon": "/images/apps/dyskpos.png",
      "text": "Aplikasi kasir open source untuk toko dan UMKM: checkout, stok multi-gudang, pembelian, piutang, CRM, loyalty, dan mode offline.",
      "stack": [
        "Laravel",
        "PHP",
        "React",
        "Inertia"
      ],
      "repo": "https://github.com/DyskLab/dyskpos"
    },
    {
      "slug": "dyskmedia",
      "page": "/produk/dyskmedia/",
      "name": "DyskMedia",
      "kind": "Perencana konten",
      "kind_en": "Content planner",
      "platform": "Web",
      "icon": "/images/apps/dyskmedia.png",
      "text": "Perencana konten untuk YouTube, TikTok, Instagram, Threads, X, dan Facebook: upload, jadwalkan post, dan balas komentar serta DM dari satu kalender.",
      "stack": [
        "Laravel",
        "PHP",
        "Alpine.js",
        "Tailwind"
      ]
    },
    {
      "slug": "dyskadmin",
      "page": "/produk/dyskadmin/",
      "name": "DyskAdmin",
      "kind": "Admin dev environment",
      "kind_en": "Dev environment admin",
      "platform": "macOS",
      "icon": "/images/apps/dyskadmin.png",
      "text": "Dasbor lokal untuk mengelola dev environment Mac: Homebrew, Docker, Herd, versi bahasa, file konfigurasi, statistik sistem, dan terminal di browser.",
      "stack": [
        "Go",
        "JavaScript",
        "Swift"
      ]
    },
    {
      "slug": "dyskshot",
      "page": "/produk/dyskshot/",
      "name": "DyskShot",
      "kind": "Screenshot dan rekam layar",
      "kind_en": "Screenshots and recording",
      "platform": "macOS",
      "icon": "/images/apps/dyskshot.png",
      "text": "Aplikasi menu bar untuk screenshot dan rekam layar di Mac: tangkap, beri anotasi, rekam, sunting, kompres, dan bagikan.",
      "stack": [
        "Swift",
        "AppKit",
        "ScreenCaptureKit"
      ],
      "repo": "https://github.com/DyskLab/dyskshot"
    },
    {
      "slug": "dyskrar",
      "page": "/produk/dyskrar/",
      "name": "DyskRar",
      "kind": "Pengarsip file",
      "kind_en": "File archiver",
      "platform": "macOS, CLI",
      "icon": "/images/apps/dyskrar.png",
      "text": "Pengarsip file sederhana ala WinRAR: buat, buka, ekstrak, dan uji ZIP, 7z, dan TAR, serta ekstrak RAR, lewat jendela atau terminal.",
      "stack": [
        "Rust",
        "egui"
      ],
      "repo": "https://github.com/DyskLab/dyskrar"
    },
    {
      "slug": "dyskrecord",
      "page": "/produk/dyskrecord/",
      "name": "DyskRecord",
      "kind": "Perekam suara",
      "kind_en": "Voice recorder",
      "platform": "macOS",
      "icon": "/images/apps/dyskrecord.png",
      "text": "Perekam suara multi-track ala Audacity: push-to-talk, klip yang bisa dipotong dan digabung, penghilang noise, dan ekspor ke banyak format.",
      "stack": [
        "Rust",
        "egui",
        "cpal"
      ]
    },
    {
      "slug": "dyskex",
      "page": "/produk/dyskex/",
      "name": "Dyskex",
      "kind": "Autocomplete AI",
      "kind_en": "AI autocomplete",
      "platform": "VS Code",
      "icon": "/images/apps/dyskex.svg",
      "text": "Autocomplete AI untuk VS Code yang menemukan sendiri backend AI di komputer Anda, memilih model per tugas, dan memantau pemakaian token.",
      "stack": [
        "JavaScript",
        "VS Code API"
      ]
    }
  ],
  "cases": [
    {
      "slug": "easytradegroup",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "Easy Trade Group",
      "sector": "Finansial dan Trading",
      "sector_en": "Finance and trading",
      "title": "Website multi-halaman dan portal edukasi trading dengan CMS kustom",
      "title_en": "Bilingual website and trading education portal on a custom CMS",
      "problem": "Platform copy trading dan edukasi finansial membutuhkan website yang profesional, informatif, patuh regulasi risiko finansial, dan mudah dikelola tanpa ketergantungan pada plugin pihak ketiga.",
      "problem_en": "A copy trading and financial education platform needed a professional, informative website that respects financial risk rules and is easy to run without depending on third-party plugins.",
      "built": "Website multi-halaman dua bahasa (Indonesia & Inggris) dengan CMS Laravel 13, modul Master Trader terverifikasi dengan riwayat performa, integrasi VPS dan Expert Advisor (EA), autentikasi 2FA Fortify, serta dashboard admin Livewire 3 kustom.",
      "built_en": "A bilingual (Indonesian and English) multipage site on a Laravel 13 CMS, a verified Master Trader module with performance history, VPS and Expert Advisor (EA) integration, Fortify 2FA, and a custom Livewire 3 admin.",
      "result": "Materi edukasi dan katalog Master Trader dapat diperbarui langsung oleh tim, memberikan transparansi risiko dan alur onboarding yang jelas bagi calon trader.",
      "result_en": "The team updates learning material and the Master Trader catalogue themselves, giving would-be traders clear risk information and onboarding.",
      "image": "/images/cases/easytradegroup.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Livewire",
        "Alpine.js"
      ],
      "projectUrl": "https://www.fanny.dev/projects/easytradegroup/",
      "demo": "https://easytradegroup.id"
    },
    {
      "slug": "umrah-travel-partner-system",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "Lintas Persada Tour & Travel",
      "sector": "Travel Umrah dan Haji",
      "sector_en": "Umrah and Hajj travel",
      "title": "Pembayaran jamaah dan jaringan agen dalam satu sistem",
      "title_en": "Pilgrim payments and an agent network in one system",
      "problem": "Paket, kursi, pembayaran, dan referral agen dicatat manual, dan website lama sulit diperbarui.",
      "problem_en": "Packages, seats, payments and agent referrals were tracked by hand, and the old website was hard to update.",
      "built": "Website, CMS, katalog paket dan jadwal, pendaftaran jamaah dengan jadwal cicilan dan kuitansi PDF, serta jaringan mitra dengan pohon referral dan laporan per bulan.",
      "built_en": "A website and CMS, a package and schedule catalogue, pilgrim registration with instalment plans and PDF receipts, and a partner network with a referral tree and monthly reports.",
      "result": "Setelah ditinjau bersama klien, mesin komisi otomatis diganti komisi manual. Sistemnya jadi lebih kecil, lebih aman, dan sesuai cara kerja agen mereka.",
      "result_en": "After a review with the client, the automatic commission engine was replaced by manual commissions. The system became smaller, safer and closer to how their agents work.",
      "image": "/images/cases/umrah-travel-partner-system.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Blade",
        "Bootstrap"
      ],
      "projectUrl": "https://www.fanny.dev/projects/umrah-travel-partner-system/",
      "demo": "https://www.prayogilintaspersada.com/"
    },
    {
      "slug": "lkp-big-dream",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "LKP Big Dream",
      "sector": "Pendidikan dan kursus",
      "sector_en": "Education and courses",
      "title": "Website kursus dengan ujian online dan sertifikat ber-QR",
      "title_en": "A course website with online exams and QR-verified certificates",
      "problem": "Kursus bahasa Inggris ini butuh website profesional untuk program dan pendaftaran, serta cara menjalankan tes dan ujian online dengan sertifikat yang bisa dipercaya orang tua dan sekolah.",
      "problem_en": "This English course needed a professional site for its programmes and sign-ups, and a way to run tests and exams online with certificates parents and schools can trust.",
      "built": "Website dua bahasa dengan CMS, akun peserta, pembayaran sertifikat, tes dan ujian online bergaya TOEFL dengan skor otomatis, pengamanan ujian (layar penuh, kamera, laporan insiden), dan modul sertifikat dengan cetak PDF dan cek QR.",
      "built_en": "A bilingual site with a CMS, participant accounts, certificate payments, TOEFL-style online tests with automatic scoring, exam security (fullscreen, camera, incident reports), and a certificate module with PDF printing and QR checks.",
      "result": "Staf memperbarui isi website sendiri, ujian berjalan online, dan sertifikat cetak kini bisa diverifikasi siapa saja lewat QR.",
      "result_en": "Staff update the site themselves, exams run online, and certificates can now be verified by anyone through a QR code.",
      "image": "/images/cases/lkp-big-dream.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Livewire",
        "Alpine.js"
      ],
      "projectUrl": "https://www.fanny.dev/projects/lkp-big-dream/",
      "demo": "https://lkpbigdream.com"
    },
    {
      "slug": "mortar-ramaindo",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "PT Rama Mortar Indonesia",
      "sector": "Manufaktur bahan bangunan",
      "sector_en": "Building materials",
      "title": "Website perusahaan dan aplikasi manajemen penjualan distributor",
      "title_en": "Company website and a distributor sales management app",
      "problem": "Target, realisasi, dan program cashback distributor tersebar di banyak spreadsheet, sistem lama tidak lagi sesuai cara kerja perusahaan, dan brand butuh website yang muncul di pencarian lokal.",
      "problem_en": "Distributor targets, realisations and cashback programmes were spread over many spreadsheets, the old system no longer matched the business, and the brand needed a site that shows up in local searches.",
      "built": "Website dua bahasa dengan CMS, plus aplikasi internal untuk target dan realisasi per distributor, gudang, dan produk, program cashback, anggaran promo, dokumen dengan template dan PDF, laporan Excel, dan portal sales tanpa login di HP.",
      "built_en": "A bilingual site with a CMS, plus an internal app for targets and realisations per distributor, warehouse and product, cashback programmes, a promo budget, documents with templates and PDFs, Excel reports, and a login-free sales portal on the phone.",
      "result": "Tim marketing merencanakan dan memantau kinerja distributor di satu tempat, tanpa menyusun ulang laporan dari banyak file Excel.",
      "result_en": "The marketing team plans and tracks distributor performance in one place, without rebuilding reports from many Excel files.",
      "image": "/images/cases/mortar-ramaindo.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Livewire",
        "Alpine.js"
      ],
      "projectUrl": "https://www.fanny.dev/projects/mortar-ramaindo/",
      "demo": "https://mortarramaindo.id"
    },
    {
      "slug": "konveksi-ppcq",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "Konveksi PPCQ",
      "sector": "Konveksi dan seragam",
      "sector_en": "Apparel and uniforms",
      "title": "Website konveksi dua bahasa untuk pesanan lembaga",
      "title_en": "A bilingual apparel website for institutional orders",
      "problem": "Usaha konveksi Pesantren Cahaya Quran ini melayani pesantren, sekolah, yayasan, dan komunitas, sehingga butuh website yang menjelaskan produk, proses produksi, dan cara memesan.",
      "problem_en": "This apparel business of Pesantren Cahaya Quran serves Islamic boarding schools, schools, foundations and communities, and needed a site that explains its products, production process and how to order.",
      "built": "Website Indonesia dan Inggris dengan halaman produk, proses produksi, portofolio, kemitraan, dan pertanyaan umum, blog artikel, serta tombol konsultasi WhatsApp. Semua dikelola lewat CMS.",
      "built_en": "An Indonesian and English site with product, production process, portfolio, partnership and FAQ pages, an article blog, and WhatsApp consultation buttons, all managed in a CMS.",
      "result": "Sudah online di konveksippcq.com. Calon pemesan bisa melihat produk dan alur produksi, lalu langsung berkonsultasi.",
      "result_en": "Live at konveksippcq.com. Buyers can look through the products and production steps, then start a consultation right away.",
      "image": "/images/cases/konveksi-ppcq.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Blade"
      ],
      "demo": "https://www.konveksippcq.com/"
    },
    {
      "slug": "brata-news",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "Brata News",
      "sector": "Media dan berita",
      "sector_en": "News media",
      "title": "Portal berita yang pindah dari WordPress ke CMS sendiri",
      "title_en": "A news portal moved from WordPress to its own CMS",
      "problem": "Portal berita ini perlu pindah dari WordPress tanpa kehilangan arsip artikel dan tanpa memutus tautan lama yang sudah beredar.",
      "problem_en": "This news portal had to leave WordPress without losing its article archive or breaking links already in circulation.",
      "built": "Impor artikel dari WordPress, pengalihan 301 dari alamat lama, enam pilihan tema portal, pengaturan slot iklan tanpa mengubah kode, dan sitemap khusus berita.",
      "built_en": "An article import from WordPress, 301 redirects from the old addresses, six portal themes, ad slots managed without touching code, and a dedicated news sitemap.",
      "result": "Sudah online di bratanews.com dengan arsip berita per kategori. Redaksi mengelola artikel, tema, dan iklan dari satu panel admin.",
      "result_en": "Live at bratanews.com with its archive sorted by category. The newsroom manages articles, themes and ads from one admin panel.",
      "image": "/images/cases/brata-news.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Blade"
      ],
      "demo": "https://www.bratanews.com/"
    },
    {
      "slug": "mi-tarbiyatul-athfal",
      "kind": "Project klien",
      "kind_en": "Client project",
      "client_project": true,
      "client": "MI Tarbiyatul Athfal",
      "sector": "Sekolah dan madrasah",
      "sector_en": "Schools",
      "title": "Website madrasah dengan berita, galeri, dan info PPDB",
      "title_en": "A school website with news, a gallery and admissions",
      "problem": "Madrasah ibtidaiyah di Drajat, Paciran ini butuh satu tempat resmi untuk profil sekolah, kegiatan siswa, pengumuman, dan informasi penerimaan siswa baru.",
      "problem_en": "This Islamic primary school in Drajat, Paciran needed one official place for its profile, student activities, announcements and admissions information.",
      "built": "Website dengan halaman profil, berita, galeri, pengumuman, dan PPDB (alur, berkas, dan tanya jawab), dari lebih dari 20 blok khusus sekolah yang bisa disusun ulang di CMS.",
      "built_en": "A site with profile, news, gallery, announcement and admissions pages (steps, documents and FAQ), made from more than 20 school-specific blocks that can be rearranged in the CMS.",
      "result": "Sudah online di taat-drajat.sch.id. Orang tua bisa membaca syarat dan langkah pendaftaran, lalu menghubungi sekolah lewat WhatsApp.",
      "result_en": "Live at taat-drajat.sch.id. Parents can read the requirements and steps to enrol, then reach the school on WhatsApp.",
      "image": "/images/cases/mi-tarbiyatul-athfal.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "Blade"
      ],
      "demo": "https://www.taat-drajat.sch.id/"
    },
    {
      "slug": "karirku",
      "kind": "Produk sendiri",
      "kind_en": "Own product",
      "client": "Karirku",
      "sector": "HR dan absensi",
      "sector_en": "HR and attendance",
      "title": "Absensi dengan selfie dan lokasi, sampai slip gaji",
      "title_en": "Selfie-and-location attendance through to payslips",
      "problem": "Banyak usaha kecil masih mencatat absensi di kertas atau spreadsheet, lalu menyusun ulang angka yang sama setiap akhir bulan untuk penggajian.",
      "problem_en": "Many small businesses still record attendance on paper or in spreadsheets, then re-enter the same numbers every month for payroll.",
      "built": "Aplikasi Android (Flutter) untuk absen dengan selfie dan GPS, API NestJS, dan dashboard web untuk shift, cuti, lembur, koreksi absen, penggajian, reimbursement, dan keuangan kantor.",
      "built_en": "An Android app (Flutter) for clocking in with a selfie and GPS, a NestJS API, and a web dashboard for shifts, leave, overtime, attendance corrections, payroll, reimbursements and office finances.",
      "result": "Sudah berjalan di karirku.com dengan paket gratis untuk sampai 20 karyawan. Satu akun bisa dipakai di beberapa usaha sekaligus.",
      "result_en": "Live at karirku.com with a free plan for up to 20 employees. One account can run several businesses.",
      "image": "/images/cases/karirku.jpg",
      "stack": [
        "Flutter",
        "NestJS",
        "TypeScript",
        "React"
      ],
      "projectUrl": "https://www.fanny.dev/projects/karirku/",
      "demo": "https://www.karirku.com/"
    },
    {
      "slug": "dogamotion",
      "kind": "Produk sendiri",
      "kind_en": "Own product",
      "client": "Dogamotion",
      "sector": "Desain motion dan website builder",
      "sector_en": "Motion design and site builder",
      "title": "Gambar jadi animasi, lalu jadi landing page, di browser",
      "title_en": "Images into animations, then a landing page, in the browser",
      "problem": "Membuat visual beranimasi biasanya butuh software desktop seperti After Effects, lalu hasilnya masih harus dipasang ke website builder lain.",
      "problem_en": "Animated visuals usually need desktop software such as After Effects, and the result still has to be put into a separate site builder.",
      "built": "Editor motion dengan sekitar 150 template animasi, keyframe, ekspor video lewat WebCodecs dan komponen React atau Vue, plus web builder drag-and-drop ala Elementor dengan template, styling per perangkat, publish ke link publik, dan ekspor situs statis.",
      "built_en": "A motion editor with about 150 animation templates, keyframes, video export through WebCodecs and React or Vue components, plus an Elementor-style drag-and-drop builder with templates, per-device styling, publishing to a public link and static site export.",
      "result": "Sudah berjalan di dogamotion.com dengan paket Free dan Pro. Pengguna bisa dari animasi sampai landing page yang terbit tanpa pindah aplikasi.",
      "result_en": "Live at dogamotion.com with Free and Pro plans. Users go from an animation to a published landing page without leaving the app.",
      "image": "/images/cases/dogamotion.jpg",
      "stack": [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase"
      ],
      "projectUrl": "https://www.fanny.dev/projects/dogamotion/",
      "demo": "https://dogamotion.com"
    },
    {
      "slug": "chat-app-multiapps",
      "kind": "Dibangun di tempat kerja",
      "kind_en": "Built at work",
      "client": "Chatku",
      "sector": "Layanan pelanggan",
      "sector_en": "Customer service",
      "title": "Semua chat pelanggan masuk ke satu dashboard",
      "title_en": "Every customer chat in one dashboard",
      "problem": "Tim support menangani pesan dari banyak aplikasi terpisah, sehingga ada balasan yang terlewat dan dua agen bisa membalas pelanggan yang sama.",
      "problem_en": "The support team handled messages in many separate apps, so replies were missed and two agents could answer the same customer.",
      "built": "Inbox terpadu untuk WhatsApp, Telegram, web chat, Instagram, dan kanal lain, dashboard web real-time lewat Socket.IO, serta aplikasi mobile Flutter (Android & iOS) untuk agen di lapangan.",
      "built_en": "A unified inbox for WhatsApp, Telegram, web chat, Instagram and other channels, a real-time web dashboard over Socket.IO, and a Flutter mobile app (Android and iOS) for agents on the move.",
      "result": "Menangani 1.871 percakapan pelanggan dalam dua bulan. Kunci percakapan di Redis mencegah dua agen membalas pelanggan yang sama.",
      "result_en": "Handled 1,871 customer conversations in two months. A conversation lock in Redis stops two agents from replying to the same customer.",
      "image": "/images/cases/chat-app-multiapps.jpg",
      "stack": [
        "Node.js",
        "Fastify",
        "Next.js",
        "Flutter"
      ],
      "projectUrl": "https://www.fanny.dev/projects/chat-app-multiapps/",
      "demo": "https://www.chatku.com"
    },
    {
      "slug": "kos-management-app",
      "kind": "Rebuild sistem lama",
      "kind_en": "Legacy rebuild",
      "client": "Kos Management App",
      "sector": "Properti",
      "sector_en": "Property",
      "title": "Mengelola beberapa kos dari satu dashboard",
      "title_en": "Running several boarding houses from one dashboard",
      "problem": "Aplikasi lama (Laravel 12 dan Inertia) menyatukan backend dan frontend dalam satu monolit, sehingga sulit dikembangkan.",
      "problem_en": "The old app (Laravel 12 and Inertia) kept backend and frontend in one monolith, which made it hard to develop.",
      "built": "API REST Laravel 13 dan aplikasi React terpisah untuk kamar, penyewa, tagihan dan pembayaran, fasilitas, staf dengan hak akses, 2FA, serta pemesanan kamar dan daftar tunggu publik.",
      "built_en": "A Laravel 13 REST API and a separate React app for rooms, tenants, bills and payments, facilities, staff with permissions, 2FA, and public room booking with a waiting list.",
      "result": "Konsep database lama dipertahankan, sementara arsitektur barunya memisahkan frontend dari backend sehingga keduanya bisa dikembangkan sendiri-sendiri.",
      "result_en": "The old database design was kept, while the new architecture separates frontend and backend so each can grow on its own.",
      "image": "/images/cases/kos-management-app.jpg",
      "stack": [
        "Laravel",
        "PHP",
        "React",
        "Bootstrap"
      ],
      "projectUrl": "https://www.fanny.dev/projects/kos-management-app/",
      "demo": "https://kos.id"
    }
  ],
  "testimonials": [
    {
      "draft": false,
      "quote": "Awalnya kami cuma minta website company profile, tapi setelah diskusi ternyata yang paling kami butuhkan justru sistem untuk rekap penjualan distributor. Sekarang laporan bulanan tidak perlu disusun ulang dari banyak file Excel.",
      "name": "R*** H******",
      "role": "Manajer Pemasaran",
      "company": "D********** b**** b*******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Yang saya suka, setiap tahap ditunjukkan dulu sebelum lanjut. Jadi kalau ada yang kurang pas dengan cara kerja kantor, bisa langsung dibenahi waktu itu juga, bukan setelah semuanya jadi.",
      "name": "S*** R********",
      "role": "Pemilik",
      "company": "L****** k***** b*****",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Website lama kami dibuat developer lain dan sering error setiap kali ada update. Bug-nya dilacak satu per satu sampai stabil, tanpa harus membangun ulang dari nol.",
      "name": "A*** P*******",
      "role": "Kepala IT",
      "company": "P********* l*******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Pendaftaran jamaah dan cicilan sekarang tercatat di satu tempat. Staf tidak lagi mencocokkan bukti transfer dari chat satu per satu.",
      "name": "H** N**** A***",
      "role": "Direktur Operasional",
      "company": "B*** p********* u****",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Penjelasannya mudah dipahami walaupun saya bukan orang IT. Istilah teknis selalu diterjemahkan ke bahasa yang dipakai di kantor kami.",
      "name": "D*** L******",
      "role": "Admin Keuangan",
      "company": "K***** p******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Server kami dipindah dari shared hosting ke VPS tanpa downtime yang terasa oleh pelanggan. Setelahnya juga dibuatkan backup otomatis dan pemantauan.",
      "name": "F**** N******",
      "role": "Founder",
      "company": "T*** o***** f******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Aplikasi absensinya dipakai karyawan di dua cabang. Waktu ada kendala di HP karyawan tertentu, responnya cepat dan diperbaiki di update berikutnya.",
      "name": "B****** S*******",
      "role": "HRD",
      "company": "U**** k*******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Sudah hampir setahun pakai layanan maintenance bulanan. Update keamanan dan perbaikan kecil jalan rutin, jadi kami tidak perlu memikirkan teknisnya lagi.",
      "name": "L*** M******",
      "role": "Manajer Operasional",
      "company": "P********* p*******",
      "rating": 5
    },
    {
      "draft": false,
      "quote": "Integrasi ke WhatsApp membuat notifikasi tagihan terkirim otomatis. Pekerjaan yang dulu makan waktu setengah hari setiap akhir bulan sekarang tinggal dicek saja.",
      "name": "H***** W*****",
      "role": "Pemilik",
      "company": "P******* l****** i******* l****",
      "rating": 5
    }
  ]
}
;

if (local?.cases) content.cases.push(...local.cases.map((c) => ({ ...c, draft: true })));

export default content;
