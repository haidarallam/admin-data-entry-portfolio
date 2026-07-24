import { Language } from './context';

export const t = {
  id: {
    nav: {
      hero: "Profil Profesional",
      about: "Tentang Saya",
      competencies: "Kompetensi Utama",
      mega: "Featured Project",
      reporting: "Reporting Dashboard",
      portfolio: "Portofolio Proyek",
      experience: "Pengalaman Profesional",
      education: "Pendidikan & Sertifikasi",
    },
    hero: {
      title: "Operations Administration & Documentation Specialist",
      subtitle: "Building structured administrative systems, operational reporting, document control, and Excel-based workflow solutions that improve accuracy, compliance, and operational efficiency across administration, warehouse, and business support functions.",
      kpis: [
        { value: "100+", label: "Weekly Operational Records Managed" },
        { value: "98%", label: "Documentation & Data Accuracy" },
        { value: "30%", label: "Faster Document Retrieval" },
        { value: "Advanced Excel", label: "Reporting & Process Automation" }
      ],
      contactBtn: "Hubungi Saya"
    },
    about: {
      title: "About Me",
      p1: "I am an Operations Administration professional with more than two years of experience supporting documentation management, operational reporting, inventory administration, and cross-functional coordination. Throughout my experience, I have developed structured administrative workflows that improve reporting accuracy, document traceability, and operational efficiency while maintaining compliance with organizational procedures.",
      p2: "My expertise lies in transforming manual administrative processes into organized, Excel-driven systems that support reporting, document control, inventory records, and operational monitoring. I believe that well-structured information is the foundation of efficient business operations.",
      p3: "Alongside my administrative experience, I continue expanding my analytical capabilities in Microsoft Excel, SQL, Power BI, and Python to bridge operational excellence with data-driven decision making and continuous process improvement."
    },
    mega: {
      title: "Integrated Excel-Based Operations Administration System",
      role: "Featured Operational Administration Project",
      desc: "Developed a comprehensive Microsoft Excel administration system to centralize operational reporting, document management, inventory records, petty cash tracking, attendance monitoring, and archive control into a single structured workflow. The system improves operational visibility, strengthens documentation consistency, and supports audit-ready administrative processes through standardized reporting and validation.",
      kpis: [
        { value: "4,287", label: "Data Inputs Processed" },
        { value: "42", label: "Monitoring Indicators" },
        { value: "30+", label: "Financial Transactions Managed" },
        { value: "300+", label: "Attendance Records" },
        { value: "20+", label: "Archived Document Categories" },
        { value: "98%", label: "Documentation Accuracy" }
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
      title: "Operational Performance Dashboard",
      subtitle: "Portofolio kapabilitas visualisasi data, menunjukkan kemampuan mentransformasi catatan terstruktur menjadi ringkasan interaktif untuk keperluan pelaporan dan pemantauan.",
      intro: "Beyond structured administration workflows, I design reporting dashboards that transform operational records into meaningful business insights. By combining Microsoft Excel and Looker Studio, I create interactive dashboards that support performance monitoring, reporting efficiency, and data-driven operational decision making.",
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
        title: "Operational Data Reporting",
        category: "Data Entry & Reporting",
        summary: "Designed an Excel-based operational reporting system capable of processing over 4,200 structured data records while improving reporting consistency and supporting routine operational monitoring.",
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
        title: "Financial Administration Dashboard",
        category: "Administrasi Keuangan",
        summary: "Developed an automated petty cash administration system using logical Excel formulas to monitor expenses, categorize transactions, and improve financial reporting accuracy.",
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
        title: "Attendance Management System",
        category: "Administrasi SDM",
        summary: "Created a structured attendance management system capable of maintaining more than 300 employee attendance records with automated calculations and monthly reporting summaries.",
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
        title: "Document Control System",
        category: "Manajemen Dokumen",
        summary: "Built a document classification and archive management system that organizes physical and digital records using standardized indexing to improve retrieval efficiency and audit readiness.",
        problem: "Waktu pencarian memanjang saat proses audit karena dokumen fisik dan digital belum disinkronisasi.",
        workflow: "Penerimaan Dokumen → Penomoran ID Dokumen → Indexing Lokasi Ordner/Drive → Master Pencarian Registry",
        impact: "Mempercepat waktu pencarian arsip hingga 30% dan menjaga integritas persiapan audit rutin.",
        deliverables: ["Indeks Registri SOP Dokumen", "Sistem Penomoran Format Dokumen"],
        tools: ["Document Control", "Filing System", "Data Indexing", "Kepatuhan SOP"],
        insight: "Sinkronisasi taksonomi antara arsip digital cloud dengan tata letak ordner rak fisik adalah kunci keberhasilan audit.",
        image: "/portfolio/arsip.png",
        fallback: "🗂️"
      },
      {
        title: "Inventory & Warehouse Monitoring",
        category: "Warehouse Administration",
        summary: "Designed a structured inventory documentation workflow supporting stock recording, inventory traceability, and warehouse administration through standardized Microsoft Excel templates.",
        problem: "Manual stock recording led to inconsistencies and poor traceability.",
        workflow: "Stock Input → Validation → Excel Logging → Reporting",
        impact: "Improved inventory traceability and accountability.",
        deliverables: ["Inventory Tracking Template", "Stock Movement Report"],
        tools: ["Microsoft Excel", "VLOOKUP", "Inventory Management", "Logistics Support"],
        insight: "Standardizing input structures for warehouse items significantly cuts down the time spent reconciling physical vs. digital counts.",
        image: "/portfolio/warehouse.png",
        fallback: "📦"
      }
    ],
    experience_title: "Pengalaman Profesional",
    experiences: [
      {
        company: "Turtle Conservation and Education Center",
        role: "Operational & Administrative Officer",
        period: "Sep 2024 – Aug 2025",
        location: "Bali",
        points: [
          "Managed more than 100 weekly operational records while maintaining 98% documentation accuracy using Microsoft Excel and Google Workspace.",
          "Organized and maintained over 200 physical and digital documents, improving retrieval efficiency by 30% through structured filing and indexing.",
          "Prepared weekly and monthly operational reports that supported management evaluation, performance monitoring, and routine decision-making.",
          "Coordinated documentation updates with internal departments and external stakeholders to maintain complete and compliant administrative records.",
          "Improved reporting quality by reducing documentation errors by 20% through standardized validation and quality control procedures."
        ]
      },
      {
        company: "Turtle Conservation and Education Center",
        role: "Conservation Research Assistant",
        period: "May 2023 – Aug 2023",
        location: "Bali",
        points: [
          "Processed and validated more than 50 field records per day while ensuring reporting accuracy and documentation consistency.",
          "Maintained complete, traceable research documentation to support project accountability and future data reference.",
          "Assisted operational coordination between field teams and supervisors to ensure timely reporting and documentation completion."
        ]
      },
      {
        company: "Student Association — Universitas Padjadjaran",
        role: "Administrative & Coordination Officer",
        period: "Jan 2021 – Dec 2021",
        location: "Universitas Padjadjaran",
        points: [
          "Managed more than 100 organizational records using Microsoft Excel and Google Drive to establish centralized documentation.",
          "Prepared activity reports, meeting minutes, and administrative documentation supporting organizational operations.",
          "Coordinated scheduling and communication across multiple divisions to ensure smooth execution of organizational activities.",
          "Maintained structured administrative records that improved documentation accessibility and workflow consistency."
        ]
      }
    ],
    competencies_title: "Kompetensi Inti",
    competencies: [
      { name: "Administration & Data Entry", sub: "Fast, accurate data processing, validation, and administrative support." },
      { name: "Advanced Microsoft Excel", sub: "Pivot Tables, VLOOKUP/XLOOKUP, SUMIFS, COUNTIFS, Data Validation, Reporting." },
      { name: "Document Control & Records Management", sub: "Digital & physical filing, indexing, document lifecycle, audit readiness." },
      { name: "Operations Reporting", sub: "Operational reports, KPI monitoring, SOP compliance, executive summaries." },
      { name: "Warehouse & Inventory Administration", sub: "Inventory documentation, stock records, procurement support, logistics documentation, ERP/SAP familiarity." }
    ],
    certifications_title: "Pendidikan Tinggi & Sertifikasi",
    education: {
      degree: "Bachelor's Degree in Fisheries Science",
      univ: "Universitas Padjadjaran",
      year: "Graduated 2025",
      coursework: ["Statistics", "Data Analysis", "Research Methodology", "Geographic Information Systems (GIS)", "Environmental Management"]
    },
    certifications: [
      { 
        name: "Microsoft Excel Advanced", 
        issuer: "MySkill", 
        year: "2026",
        image: "/certificates/excel-advanced.png",
        pdf: "/certificates/excel-advanced.pdf",
        skills: ["Advanced Formulas", "Pivot Tables", "VLOOKUP/XLOOKUP", "Data Validation", "Dashboard Reporting", "Process Automation"]
      },
      { 
        name: "Data Analyst Program", 
        issuer: "MySkill", 
        year: "2025",
        image: "/certificates/data-analyst-program.png",
        pdf: "/certificates/data-analyst-program.pdf",
        skills: ["Data Cleaning", "SQL Fundamentals", "Data Visualization", "Business Reporting", "Dashboard Development", "Analytical Thinking"]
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
      about: "About Me",
      competencies: "Core Competencies",
      mega: "Featured Project",
      reporting: "Reporting Dashboard",
      portfolio: "Project Portfolio",
      experience: "Professional Experience",
      education: "Education & Certifications",
    },
    hero: {
      title: "Operations Administration & Documentation Specialist",
      subtitle: "Building structured administrative systems, operational reporting, document control, and Excel-based workflow solutions that improve accuracy, compliance, and operational efficiency across administration, warehouse, and business support functions.",
      kpis: [
        { value: "100+", label: "Weekly Operational Records Managed" },
        { value: "98%", label: "Documentation & Data Accuracy" },
        { value: "30%", label: "Faster Document Retrieval" },
        { value: "Advanced Excel", label: "Reporting & Process Automation" }
      ],
      contactBtn: "Contact Me"
    },
    about: {
      title: "About Me",
      p1: "I am an Operations Administration professional with more than two years of experience supporting documentation management, operational reporting, inventory administration, and cross-functional coordination. Throughout my experience, I have developed structured administrative workflows that improve reporting accuracy, document traceability, and operational efficiency while maintaining compliance with organizational procedures.",
      p2: "My expertise lies in transforming manual administrative processes into organized, Excel-driven systems that support reporting, document control, inventory records, and operational monitoring. I believe that well-structured information is the foundation of efficient business operations.",
      p3: "Alongside my administrative experience, I continue expanding my analytical capabilities in Microsoft Excel, SQL, Power BI, and Python to bridge operational excellence with data-driven decision making and continuous process improvement."
    },
    mega: {
      title: "Integrated Excel-Based Operations Administration System",
      role: "Featured Operational Administration Project",
      desc: "Developed a comprehensive Microsoft Excel administration system to centralize operational reporting, document management, inventory records, petty cash tracking, attendance monitoring, and archive control into a single structured workflow. The system improves operational visibility, strengthens documentation consistency, and supports audit-ready administrative processes through standardized reporting and validation.",
      kpis: [
        { value: "4,287", label: "Data Inputs Processed" },
        { value: "42", label: "Monitoring Indicators" },
        { value: "30+", label: "Financial Transactions Managed" },
        { value: "300+", label: "Attendance Records" },
        { value: "20+", label: "Archived Document Categories" },
        { value: "98%", label: "Documentation Accuracy" }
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
      title: "Operational Performance Dashboard",
      subtitle: "A supporting data visualization capability, demonstrating the ability to transform structured records into interactive summaries for reporting and monitoring.",
      intro: "Beyond structured administration workflows, I design reporting dashboards that transform operational records into meaningful business insights. By combining Microsoft Excel and Looker Studio, I create interactive dashboards that support performance monitoring, reporting efficiency, and data-driven operational decision making.",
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
        title: "Operational Data Reporting",
        category: "Data Entry & Reporting",
        summary: "Designed an Excel-based operational reporting system capable of processing over 4,200 structured data records while improving reporting consistency and supporting routine operational monitoring.",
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
        title: "Financial Administration Dashboard",
        category: "Financial Administration",
        summary: "Developed an automated petty cash administration system using logical Excel formulas to monitor expenses, categorize transactions, and improve financial reporting accuracy.",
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
        title: "Attendance Management System",
        category: "HR Administration",
        summary: "Created a structured attendance management system capable of maintaining more than 300 employee attendance records with automated calculations and monthly reporting summaries.",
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
        title: "Document Control System",
        category: "Document Management",
        summary: "Built a document classification and archive management system that organizes physical and digital records using standardized indexing to improve retrieval efficiency and audit readiness.",
        problem: "Retrieval times during routine audits were excessively long because physical and digital records lacked a unified structural taxonomy.",
        workflow: "Document Reception → Standard ID Tagging → Rack/Drive Location Assignment → Master Index Query",
        impact: "Accelerated document retrieval speed by 30% and significantly simplified the preparation process for comprehensive audits.",
        deliverables: ["SOP Digital Logbook Index", "Standardized ID Code Structure"],
        tools: ["Document Control", "Filing System", "Data Indexing", "SOP Compliance"],
        insight: "Synchronizing the digital taxonomic structure on cloud storage directly with physical rack placements is critical for seamless audits.",
        image: "/portfolio/arsip.png",
        fallback: "🗂️"
      },
      {
        title: "Inventory & Warehouse Monitoring",
        category: "Warehouse Administration",
        summary: "Designed a structured inventory documentation workflow supporting stock recording, inventory traceability, and warehouse administration through standardized Microsoft Excel templates.",
        problem: "Manual stock recording led to inconsistencies and poor traceability.",
        workflow: "Stock Input → Validation → Excel Logging → Reporting",
        impact: "Improved inventory traceability and accountability.",
        deliverables: ["Inventory Tracking Template", "Stock Movement Report"],
        tools: ["Microsoft Excel", "VLOOKUP", "Inventory Management", "Logistics Support"],
        insight: "Standardizing input structures for warehouse items significantly cuts down the time spent reconciling physical vs. digital counts.",
        image: "/portfolio/warehouse.png",
        fallback: "📦"
      }
    ],
    experience_title: "Professional Experience",
    experiences: [
      {
        company: "Turtle Conservation and Education Center",
        role: "Operational & Administrative Officer",
        period: "Sep 2024 – Aug 2025",
        location: "Bali",
        points: [
          "Managed more than 100 weekly operational records while maintaining 98% documentation accuracy using Microsoft Excel and Google Workspace.",
          "Organized and maintained over 200 physical and digital documents, improving retrieval efficiency by 30% through structured filing and indexing.",
          "Prepared weekly and monthly operational reports that supported management evaluation, performance monitoring, and routine decision-making.",
          "Coordinated documentation updates with internal departments and external stakeholders to maintain complete and compliant administrative records.",
          "Improved reporting quality by reducing documentation errors by 20% through standardized validation and quality control procedures."
        ]
      },
      {
        company: "Turtle Conservation and Education Center",
        role: "Conservation Research Assistant",
        period: "May 2023 – Aug 2023",
        location: "Bali",
        points: [
          "Processed and validated more than 50 field records per day while ensuring reporting accuracy and documentation consistency.",
          "Maintained complete, traceable research documentation to support project accountability and future data reference.",
          "Assisted operational coordination between field teams and supervisors to ensure timely reporting and documentation completion."
        ]
      },
      {
        company: "Student Association — Universitas Padjadjaran",
        role: "Administrative & Coordination Officer",
        period: "Jan 2021 – Dec 2021",
        location: "Universitas Padjadjaran",
        points: [
          "Managed more than 100 organizational records using Microsoft Excel and Google Drive to establish centralized documentation.",
          "Prepared activity reports, meeting minutes, and administrative documentation supporting organizational operations.",
          "Coordinated scheduling and communication across multiple divisions to ensure smooth execution of organizational activities.",
          "Maintained structured administrative records that improved documentation accessibility and workflow consistency."
        ]
      }
    ],
    competencies_title: "Core Competencies",
    competencies: [
      { name: "Administration & Data Entry", sub: "Fast, accurate data processing, validation, and administrative support." },
      { name: "Advanced Microsoft Excel", sub: "Pivot Tables, VLOOKUP/XLOOKUP, SUMIFS, COUNTIFS, Data Validation, Reporting." },
      { name: "Document Control & Records Management", sub: "Digital & physical filing, indexing, document lifecycle, audit readiness." },
      { name: "Operations Reporting", sub: "Operational reports, KPI monitoring, SOP compliance, executive summaries." },
      { name: "Warehouse & Inventory Administration", sub: "Inventory documentation, stock records, procurement support, logistics documentation, ERP/SAP familiarity." }
    ],
    certifications_title: "Education & Certifications",
    education: {
      degree: "Bachelor's Degree in Fisheries Science",
      univ: "Universitas Padjadjaran",
      year: "Graduated 2025",
      coursework: ["Statistics", "Data Analysis", "Research Methodology", "Geographic Information Systems (GIS)", "Environmental Management"]
    },
    certifications: [
      { 
        name: "Microsoft Excel Advanced", 
        issuer: "MySkill", 
        year: "2026",
        image: "/certificates/excel-advanced.png",
        pdf: "/certificates/excel-advanced.pdf",
        skills: ["Advanced Formulas", "Pivot Tables", "VLOOKUP/XLOOKUP", "Data Validation", "Dashboard Reporting", "Process Automation"]
      },
      { 
        name: "Data Analyst Program", 
        issuer: "MySkill", 
        year: "2025",
        image: "/certificates/data-analyst-program.png",
        pdf: "/certificates/data-analyst-program.pdf",
        skills: ["Data Cleaning", "SQL Fundamentals", "Data Visualization", "Business Reporting", "Dashboard Development", "Analytical Thinking"]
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
