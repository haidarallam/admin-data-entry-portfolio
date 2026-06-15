import { Language } from './context';

export const t = {
  id: {
    nav: {
      hero: "Profil Profesional",
      competencies: "Kompetensi Utama",
      mega: "Featured Project",
      reporting: "Reporting Dashboard",
      portfolio: "Portofolio Proyek",
      experience: "Pengalaman Profesional",
      education: "Pendidikan & Sertifikasi",
    },
    hero: {
      title: "Spesialis Administrasi & Pelaporan Operasional",
      subtitle: "Membangun sistem pelaporan operasional terstruktur, alur kerja dokumen, dan dashboard berbasis Excel untuk administrasi yang akurat dan siap audit.",
      kpis: [
        { value: "100+", label: "Data Mingguan Terkelola" },
        { value: "98%", label: "Akurasi Data Entry" },
        { value: "30%", label: "Pencarian Arsip Lebih Cepat" },
        { value: "Excel", label: "Reporting & Validasi" }
      ],
      contactBtn: "Hubungi Saya"
    },
    mega: {
      title: "Sistem Administrasi Operasional Terpadu",
      role: "Portofolio Administrasi Operasional",
      desc: "Sebuah sistem administrasi dan pelaporan terintegrasi untuk mendukung operasional divisi pelestarian penyu. Solusi ini memusatkan pemantauan data, pengarsipan dokumen, rekonsiliasi kas kecil (petty cash), dan pelacakan absensi menjadi satu ekosistem yang terstruktur dan andal untuk keperluan peninjauan dan audit rutin.",
      kpis: [
        { value: "4,287", label: "Data Masukan" },
        { value: "42", label: "Titik Pantau" },
        { value: "30+", label: "Transaksi Kas" },
        { value: "300+", label: "Rekam Kehadiran" },
        { value: "20+", label: "Arsip Dokumen" },
        { value: "98%", label: "Tingkat Akurasi" }
      ],
      workflowLabel: "Alur Kerja Inti",
      workflow: "Penerimaan Data → Validasi Pengecekan Silang → Dokumentasi File → Pelaporan Ringkas → Pemantauan Kinerja",
      modulesLabel: "Ruang Lingkup Pekerjaan",
      modules: [
        "Pemantauan Data & Pelaporan Lapangan",
        "Pengendalian Kas Kecil & Anggaran",
        "Pencatatan Kehadiran SDM",
        "Pengarsipan dan Penyimpanan Dokumen",
        "Pengelolaan Administrasi Umum"
      ],
      toolsLabel: "Perangkat Utama",
      tools: ["Microsoft Excel", "Pivot Tables", "VLOOKUP", "SUMIF", "COUNTIFS", "Data Validation", "Document Control", "Operational Reporting"]
    },
    reporting: {
      title: "Kapabilitas Pelaporan & Visualisasi",
      subtitle: "Portofolio kapabilitas visualisasi data, menunjukkan kemampuan mentransformasi catatan terstruktur menjadi ringkasan interaktif untuk keperluan pelaporan dan pemantauan.",
      intro: "Selain merancang alur kerja administrasi berorientasi data yang terstruktur, saya juga menggunakan perangkat visualisasi pelaporan untuk merangkum informasi kunci ke dalam dashboard yang mudah diakses untuk mendukung proses analisis dan pemantauan evaluasi kinerja.",
      dashboardName: "Customer Analytics & Risk Monitoring Dashboard",
      dashboardDesc: "Merancang antarmuka dashboard interaktif melalui Looker Studio untuk menata tampilan demografi data analitik pelanggan, pola pendapatan bulanan, kategori anggaran pengeluaran, serta profil indikator risiko. Inisiatif ini mendemonstrasikan keahlian lanjutan saya dalam mengkonversi data terorganisir menjadi sajian interpretasi visual praktis dalam lingkungan kerja.",
      tags: ["Looker Studio", "Visualisasi Data", "Pemantauan KPI", "Dashboard Interaktif", "Desain Pelaporan"],
      kpis: [
        "3 Halaman Laporan",
        "Filter Interaktif",
        "Ringkasan KPI",
        "Pemantauan Analitik"
      ],
      btn: "Lihat Live Dashboard"
    },
    projects_title: "Ringkasan Proyek Tervalidasi",
    projects: [
      {
        title: "Operational Data Entry & Reporting",
        category: "Data Entry & Reporting",
        summary: "Sistem pendataan operasional yang merekap lebih dari 4.200 titik data dengan akurasi tinggi.",
        problem: "Alur pencatatan manual rentan terhadap inkonsistensi data, menyulitkan pelaporan bulanan kepada pemangku kepentingan.",
        workflow: "Pengumpulan Data Lapangan → Validasi Data Entry → Agregasi Pivot Table → Pelaporan Dashboard",
        impact: "Mencapai 98% akurasi pelaporan dan mencegah duplikasi entri pencatatan.",
        deliverables: ["Laporan Operasional Bulanan", "Database Master Field Data"],
        tools: ["Microsoft Excel", "Pivot Tables", "VLOOKUP", "Validasi Data"],
        insight: "Menerapkan batasan validasi pada tahap pengumpulan raw data secara signifikan meminimalkan rasio error pada laporan final.",
        image: "/portfolio/report.png",
        fallback: "📊"
      },
      {
        title: "Petty Cash & Financial Administration",
        category: "Administrasi Keuangan",
        summary: "Mencatat transaksi keuangan menggunakan fungsi logis Excel (SUMIF) untuk mencegah selisih kas.",
        problem: "Pencatatan kas yang terpencar menyulitkan kontrol anggaran dan sering menyebabkan penundaan rekonsiliasi bulanan.",
        workflow: "Input Nota → Kategorisasi Biaya → Formula SUMIF → Dashboard Pivot Visual",
        impact: "Memberikan visibilitas langsung terhadap arus kas operasional dan mempercepat proses tutup buku.",
        deliverables: ["Tracker Petty Cash", "Laporan Arus Kas Per Kategori"],
        tools: ["Excel SUMIF", "Conditional Formatting", "Charting", "Administrasi Keuangan"],
        insight: "Visualisasi proporsi pengeluaran membantu manajemen mengidentifikasi letak kebocoran anggaran operasional.",
        image: "/portfolio/cash.png",
        fallback: "💰"
      },
      {
        title: "HR & Attendance Record Tracking",
        category: "Administrasi SDM",
        summary: "Sistem automasi absen bulanan untuk memproses 300+ rekor kehadiran menggunakan relasi VLOOKUP dan COUNTIFS.",
        problem: "Perhitungan manual memakan waktu lama dan meningkatkan risiko salah hitung metrik evaluasi kehadiran.",
        workflow: "Pengumpulan Rekap Kehadiran → Master Tabel Relawan → Relasi VLOOKUP/COUNTIFS → Kalkulasi Retensi",
        impact: "Melacak tingkat kehadiran dengan akurat, menghemat 5 jam kerja administrasi per minggu.",
        deliverables: ["Master Tabel Index Kehadiran", "Laporan Evaluasi Retensi Bulanan"],
        tools: ["VLOOKUP", "COUNTIFS", "Data Entry", "Administrasi HR"],
        insight: "Pembuatan sistem ID unik mendasari seluruh arsitektur database HR, menstandarisasi kelancaran perhitungan.",
        image: "/portfolio/hr.png",
        fallback: "👥"
      },
      {
        title: "Document Control & SOP Archiving",
        category: "Manajemen Dokumen",
        summary: "Mengklasifikasikan dokumen dari berbagai divisi ke dalam sistem arsip terindeks lokasi.",
        problem: "Waktu pencarian memanjang saat proses audit karena dokumen fisik dan digital belum disinkronisasi.",
        workflow: "Penerimaan Dokumen → Penomoran ID Dokumen → Indexing Lokasi Ordner/Drive → Master Pencarian Registry",
        impact: "Mempercepat waktu pencarian arsip hingga 30% dan menjaga integritas persiapan audit rutin.",
        deliverables: ["Indeks Registri SOP Dokumen", "Sistem Penomoran Format Dokumen"],
        tools: ["Document Control", "Filing System", "Data Indexing", "Kepatuhan SOP"],
        insight: "Sinkronisasi taksonomi antara arsip digital cloud dengan tata letak ordner rak fisik adalah kunci keberhasilan audit.",
        image: "/portfolio/arsip.png",
        fallback: "🗂️"
      }
    ],
    experience_title: "Pengalaman Profesional",
    experiences: [
      {
        company: "Turtle Conservation and Education Center",
        role: "Operational & Administrative Support",
        period: "09/2024 – 08/2025",
        location: "Bali",
        points: [
          "Mengelola 100+ input operasional mingguan dengan akurasi 98% melalui sistem data entry presisi dan validasi cross-check.",
          "Menurunkan risiko error laporan dengan cara mengontrol ketat kualitas informasi entri data entry rutin harian.",
          "Menyusun report operasional bulanan beserta rekap data menggunakan Microsoft Excel (Pivot, VLOOKUP) untuk supervisor.",
          "Mengkategorikan 200+ dokumen fisik dan format digital, memotong waktu administrasi pencarian arsip hingga 30%."
        ]
      },
      {
        company: "Turtle Conservation and Education Center",
        role: "Conservation Research Assistant",
        period: "05/2023 – 08/2023",
        location: "Bali",
        points: [
          "Memproses set data lapangan harian serta melakukan validasi untuk menjamin konsistensi catatan riset harian.",
          "Menyusun database terstruktur untuk diubah menjadi tabel analitis yang siap dikonsumsi di rapat evaluasi supervisor.",
          "Mendukung urusan notulensi tim, manajemen pengorganisasian jadwal kerja lapangan secara dokumentatif."
        ]
      },
      {
        company: "Himpunan Mahasiswa Universitas Padjadjaran",
        role: "Administrative & Coordination Support",
        period: "01/2021 – 12/2021",
        location: "Universitas Padjadjaran",
        points: [
          "Menginventarisasi manajemen persuratan sekretariatan dan melancarkan arus operasional agenda mahasiswa.",
          "Melakukan pengarsipan matriks program divisi, notulensi koordinasi acara, dan mengkonfirmasi pelacakan tugas divisi.",
          "Memastikan kelengkapan berkas SOP untuk laporan akhir kegiatan tetap sistematis dalam index filing yang rapi."
        ]
      }
    ],
    competencies_title: "Kompetensi Inti",
    competencies: [
      { name: "Administrasi & Data Entry", sub: "Input Kriteria Cepat, Validasi Data" },
      { name: "Advanced Microsoft Excel", sub: "VLOOKUP, Pivot Tables, Macro" },
      { name: "Document Management Control", sub: "Filing Registri, Indexing SOP" },
      { name: "Operational Data Reporting", sub: "Rekap Dashboard, Data Insight" },
      { name: "Admin Keuangan & HR Support", sub: "Petty Cash Reconcile, Absensi" }
    ],
    certifications_title: "Pendidikan Tinggi & Sertifikasi",
    education: {
      degree: "Sarjana Perikanan",
      univ: "Universitas Padjadjaran",
      year: "Lulus 2025"
    },
    certifications: [
      { 
        name: "Microsoft Excel Advanced (Formulas, VLOOKUP, Pivot Tables)", 
        issuer: "MySkill", 
        year: "2026",
        image: "/certificates/excel-advanced.png",
        pdf: "/certificates/excel-advanced.pdf"
      },
      { 
        name: "Data Analyst Program (Data Cleaning, Visualization, Reporting)", 
        issuer: "MySkill", 
        year: "2025",
        image: "/certificates/data-analyst-program.png",
        pdf: "/certificates/data-analyst-program.pdf"
      }
    ],
    cta: {
      title: "Open to Administration, Operations, and Reporting Roles",
      desc: "Saya telah terlatih untuk menertibkan data berantakan menjadi insight laporan terstruktur. Saya siap menerapkan skill manajemen data administrasi dan akurasi tinggi Excel ke dalam tim Anda.",
      email: "Email Saya",
      linkedin: "Profil LinkedIn"
    },
    ui: {
      viewCaseStudy: "Lihat Case Study",
      problem: "Problem Statement",
      workflow: "Tinjauan Alur Kerja",
      impact: "Metrik Dampak (Impact)",
      deliverables: "Hasil Keluaran Pekerjaan",
      tools: "Tool & Method",
      insight: "Observasi Kunci",
      close: "Tutup",
      viewFull: "Lihat Bukti Kerja Penuh"
    }
  },
  en: {
    nav: {
      hero: "Professional Profile",
      competencies: "Core Competencies",
      mega: "Featured Project",
      reporting: "Reporting Dashboard",
      portfolio: "Project Portfolio",
      experience: "Professional Experience",
      education: "Education & Certifications",
    },
    hero: {
      title: "Administration & Operations Reporting Specialist",
      subtitle: "Building structured reporting systems, document workflows, and Excel-based operational dashboards for accurate, audit-ready administration.",
      kpis: [
        { value: "100+", label: "Weekly Records Managed" },
        { value: "98%", label: "Data Entry Accuracy" },
        { value: "30%", label: "Faster Retrieval Time" },
        { value: "Excel", label: "Reporting & Validation" }
      ],
      contactBtn: "Contact Me"
    },
    mega: {
      title: "Integrated Operational Administration System",
      role: "Featured Operational Administration Project",
      desc: "An integrated administration and reporting system designed to support sea turtle conservation operations. This solution centralizes field data monitoring, document archiving, petty cash reconciliation, and staff attendance tracking into a cohesive, highly structured ecosystem ready for routine audits.",
      kpis: [
        { value: "4,287", label: "Data Inputs" },
        { value: "42", label: "Monitoring Points" },
        { value: "30+", label: "Cash Transactions" },
        { value: "300+", label: "Attendance Records" },
        { value: "20+", label: "Archived Documents" },
        { value: "98%", label: "Target Accuracy" }
      ],
      workflowLabel: "Core Workflow",
      workflow: "Data Intake → Cross-Check Validation → Documentation → Summary Reporting → Performance Monitoring",
      modulesLabel: "Scope of Work",
      modules: [
        "Field Data Monitoring & Reporting",
        "Petty Cash & Budget Control",
        "HR Attendance Recording",
        "Document Storage & Archiving",
        "General Administrative Management"
      ],
      toolsLabel: "Primary Tools",
      tools: ["Microsoft Excel", "Pivot Tables", "VLOOKUP", "SUMIF", "COUNTIFS", "Data Validation", "Document Control", "Operational Reporting"]
    },
    reporting: {
      title: "Reporting & Visualization Capability",
      subtitle: "A supporting data visualization capability, demonstrating the ability to transform structured records into interactive summaries for reporting and monitoring.",
      intro: "In addition to building structured, data-driven administrative workflows, I also utilize reporting visualization tools to summarize key operational information into accessible dashboards, supporting evaluation analysis and performance monitoring.",
      dashboardName: "Customer Analytics & Risk Monitoring Dashboard",
      dashboardDesc: "Designed an interactive Looker Studio dashboard interface to structure customer demographic analytics, revenue patterns, expense categories, and risk indicator profiles. This initiative demonstrates my capacity to transform organized records into practical visual interpretations within a professional environment.",
      tags: ["Looker Studio", "Data Visualization", "KPI Monitoring", "Interactive Dashboard", "Reporting Design"],
      kpis: [
        "3 Report Pages",
        "Interactive Filters",
        "KPI Summary",
        "Analytics Monitoring"
      ],
      btn: "View Live Dashboard"
    },
    projects_title: "Validated Project Portfolio",
    projects: [
      {
        title: "Operational Data Entry & Reporting",
        category: "Data Entry & Reporting",
        summary: "An operational data recording system capturing over 4,200 unified data points with high accuracy.",
        problem: "Manual recording workflows increased the risk of data inconsistency, causing delays in report deliveries to stakeholders.",
        workflow: "Raw Data Collection → Data Entry Validation → Pivot Table Aggregation → Dashboard Reporting",
        impact: "Achieved a 98% reporting accuracy rate and successfully eliminated duplicate record entries.",
        deliverables: ["Periodic Operational Report", "Master Data Database"],
        tools: ["Microsoft Excel", "Pivot Tables", "VLOOKUP", "Data Validation"],
        insight: "Implementing strict validation rules during initial data entry drastically minimized error rates in the final reports.",
        image: "/portfolio/report.png",
        fallback: "📊"
      },
      {
        title: "Petty Cash & Financial Administration",
        category: "Financial Administration",
        summary: "Streamlined operational cash flow tracking by implementing logical formulas to prevent accounting discrepancies.",
        problem: "Decentralized cash recording without automation led to poor budget visibility and delayed the monthly financial closing process.",
        workflow: "Receipt Input → Expense Categorization → Automated Calculation System → Integrated Dashboard",
        impact: "Provided instant visibility into cash flow balances and accelerated the verification process for field operational funds.",
        deliverables: ["Petty Cash Tracking Model", "Cash Flow Categorization Report"],
        tools: ["Excel SUMIF", "Conditional Formatting", "Charting", "Financial Bookkeeping"],
        insight: "Accurate categorical representations of direct expenses provided stronger insights for organizational budget evaluation.",
        image: "/portfolio/cash.png",
        fallback: "💰"
      },
      {
        title: "HR & Attendance Record Tracking",
        category: "HR Administration",
        summary: "An automated monthly attendance tracking system capable of processing 300+ personnel records efficiently.",
        problem: "Manual attendance calculations consumed administrative hours and increased the likelihood of payroll or evaluation errors.",
        workflow: "Roster Data Collection → Master Personnel Mapping → Formula Calculation → Attendance Metric Analysis",
        impact: "Accurately monitored personnel attendance rates while saving approximately 5 hours of manual administrative work weekly.",
        deliverables: ["Master HR Attendance Table", "Monthly Roster Evaluation Report"],
        tools: ["VLOOKUP", "COUNTIFS", "Data Entry", "Clerical Administration"],
        insight: "Establishing a standardized unique ID system formed the foundation for stable and consistent attendance calculations.",
        image: "/portfolio/hr.png",
        fallback: "👥"
      },
      {
        title: "Document Control & SOP Archiving",
        category: "Document Management",
        summary: "A classification system to organize cross-sector licensing documents and structure physical archive locations.",
        problem: "Retrieval times during routine audits were excessively long because physical and digital records lacked a unified structural taxonomy.",
        workflow: "Document Reception → Standard ID Tagging → Rack/Drive Location Assignment → Master Index Query",
        impact: "Accelerated document retrieval speed by 30% and significantly simplified the preparation process for comprehensive audits.",
        deliverables: ["SOP Digital Logbook Index", "Standardized ID Code Structure"],
        tools: ["Document Control", "Filing System", "Data Indexing", "SOP Compliance"],
        insight: "Synchronizing the digital taxonomic structure on cloud storage directly with physical rack placements is critical for seamless audits.",
        image: "/portfolio/arsip.png",
        fallback: "🗂️"
      }
    ],
    experience_title: "Professional Experience",
    experiences: [
      {
        company: "Turtle Conservation and Education Center",
        role: "Operational & Administrative Support",
        period: "09/2024 – 08/2025",
        location: "Bali",
        points: [
          "Managed 100+ weekly operational data entries with 98% accuracy through rigorous data entry and cross-check validation systems.",
          "Reduced reporting potential errors by up to 20% by tightly controlling daily information quality.",
          "Prepared operational monthly reports and executive summaries using Microsoft Excel (Pivot, VLOOKUP) for internal performance evaluation.",
          "Categorized and archived 200+ physical and digital documents (SOPs, permit letters), accelerating file retrieval speeds by 30%."
        ]
      },
      {
        company: "Turtle Conservation and Education Center",
        role: "Conservation Research Assistant",
        period: "05/2023 – 08/2023",
        location: "Bali",
        points: [
          "Processed 50+ daily field data entries, applying consistency checks to guarantee research information integrity.",
          "Compiled structured datasets and analytical summaries to satisfy supervisor reporting requirements.",
          "Supported cross-team coordination and administrative documentation compliance per technical procedures."
        ]
      },
      {
        company: "Student Association, Universitas Padjadjaran",
        role: "Administrative & Coordination Support",
        period: "01/2021 – 12/2021",
        location: "Universitas Padjadjaran",
        points: [
          "Managed and inventoried 100+ organizational documents to sustain seamless student operational activities.",
          "Generated activity reports, meeting minutes, and facilitated continuous inter-division information distribution.",
          "Ensured the on-time delivery of administrative tasks, procedural filings, and progress tracking."
        ]
      }
    ],
    competencies_title: "Core Competencies",
    competencies: [
      { name: "Administration & Data Entry", sub: "Fast Input, Cross-check Validation" },
      { name: "Advanced Microsoft Excel", sub: "VLOOKUP, Pivot Tables, SUMIFS" },
      { name: "Document Management", sub: "Digital/Physical Filing, Indexing" },
      { name: "Operational Reporting", sub: "Monthly Synopsis, SOP Compliance" },
      { name: "HR & Financial Admin", sub: "Petty Cash, Attendance Tracking" }
    ],
    certifications_title: "Education & Certifications",
    education: {
      degree: "Bachelor's in Fisheries",
      univ: "Universitas Padjadjaran",
      year: "Graduated 2025"
    },
    certifications: [
      { 
        name: "Microsoft Excel Advanced (Formulas, VLOOKUP, Pivot Tables)", 
        issuer: "MySkill", 
        year: "2026",
        image: "/certificates/excel-advanced.png",
        pdf: "/certificates/excel-advanced.pdf"
      },
      { 
        name: "Data Analyst Program (Data Cleaning, Visualization, Reporting)", 
        issuer: "MySkill", 
        year: "2025",
        image: "/certificates/data-analyst-program.png",
        pdf: "/certificates/data-analyst-program.pdf"
      }
    ],
    cta: {
      title: "Open to Administration, Operations, and Reporting Roles",
      desc: "I am ready to bring my data management skills, Excel reporting automation, and administrative resilience to your team.",
      email: "Email Me",
      linkedin: "LinkedIn"
    },
    ui: {
      viewCaseStudy: "View Case Study",
      problem: "Problem Statement",
      workflow: "Core Workflow",
      impact: "Impact Metrics",
      deliverables: "Key Deliverables",
      tools: "Tools & Skills",
      insight: "Key Insight",
      close: "Close Window",
      viewFull: "View Full Evidence"
    }
  }
};

export const getTranslation = (lang: Language) => t[lang];
