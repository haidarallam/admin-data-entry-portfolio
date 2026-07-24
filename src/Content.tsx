import { useState, useEffect, useCallback } from "react";
import type { SyntheticEvent } from "react";
import {
  Mail,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  ZoomIn,
  Award,
  X,
  LayoutTemplate,
  Filter,
  BarChart,
  PieChart,
} from "lucide-react";
import { useAppContext } from "./context";
import { getTranslation } from "./translations";
import { Badge, KPIBox, SectionHeader, Modal } from "./components/Blocks";

const WhatsappIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

interface Project {
  title: string;
  category: string;
  summary: string;
  problem: string;
  workflow: string;
  impact: string;
  deliverables: string[];
  tools: string[];
  insight: string;
  image: string;
  fallback: string;
}

interface Certification {
  name: string;
  issuer: string;
  year: string;
  image?: string;
  pdf?: string;
  skills?: string[];
}

// Typed image error handler — hides the broken img and shows next sibling fallback
const handleImgError = (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  img.style.display = "none";
  const fallback = img.nextElementSibling as HTMLElement | null;
  if (fallback) {
    fallback.style.display = "flex";
  }
};

export const Content = () => {
  const { lang, setActiveSection } = useAppContext();
  const t = getTranslation(lang);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const closeLightbox = useCallback(() => setLightboxImage(null), []);

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxImage]);

  // ESC key closes the lightbox
  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImage, closeLightbox]);

  // Intersection Observer for scroll spy / active section
  useEffect(() => {
    const sections = [
      "hero",
      "about",
      "competencies",
      "mega",
      "reporting",
      "portfolio",
      "experience",
      "education",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <div className="w-full relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-20 pb-32">

        {/* ── HERO / PROFESSIONAL SNAPSHOT ── */}
        <div id="hero" className="pt-6 pb-16 scroll-mt-20">
          <Badge className="mb-8 inline-flex bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800 !text-[16px]">
            {t.nav.hero}
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
            Administration & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">
              Operations Reporting
            </span>{" "}
            Specialist.
          </h1>

          <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 max-w-2xl leading-relaxed mb-10">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#mega"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-zinc-200 font-semibold rounded-lg shadow-md transition-colors"
            >
              {t.ui.viewCaseStudy} <ArrowRight size={18} />
            </a>
            <a
              href="https://wa.me/6281214434036"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-700 font-semibold rounded-lg shadow-sm transition-colors"
            >
              <WhatsappIcon size={18} /> {t.hero.contactBtn}
            </a>
          </div>

          <div className="flex flex-wrap md:flex-nowrap gap-4">
            {t.hero.kpis.map((kpi, i) => (
              <KPIBox key={i} value={kpi.value} label={kpi.label} />
            ))}
          </div>
        </div>

        {/* ── ABOUT ME ── */}
        <SectionHeader id="about">{t.about.title}</SectionHeader>
        <div className="glass-panel p-6 md:p-8 rounded-xl mb-16 space-y-4">
          <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base font-medium">
            {t.about.p1}
          </p>
          <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base font-medium">
            {t.about.p2}
          </p>
          <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base font-medium">
            {t.about.p3}
          </p>
        </div>

        {/* ── CORE COMPETENCIES ── */}
        <SectionHeader id="competencies">{t.competencies_title}</SectionHeader>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {t.competencies.map((comp, i) => (
            <div
              key={i}
              className="glass-panel p-4 rounded-lg flex flex-col group hover:-translate-y-1 transition-transform"
            >
              <div className="w-8 h-8 rounded bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center font-mono text-xs mb-4">
                0{i + 1}
              </div>
              <h3 className="font-bold text-sm text-slate-800 dark:text-zinc-200 leading-tight mb-2">
                {comp.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-500 mt-auto">
                {comp.sub}
              </p>
            </div>
          ))}
        </div>

        {/* ── FEATURED PROJECT SHOWCASE ── */}
        <SectionHeader id="mega">{t.mega.role}</SectionHeader>
        <div className="glass-card rounded-2xl overflow-hidden mb-8 grid-bg relative group">
          <div className="p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
              <div className="flex-1">
                <Badge className="mb-4 inline-flex bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800 px-3 py-1 text-xs">
                  Enterprise Control Center
                </Badge>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
                  {t.mega.title}
                </h3>
                <p className="text-sm md:text-base text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {t.mega.desc}
                </p>

                <div className="bg-white/50 dark:bg-zinc-900/50 rounded-lg p-5 border border-slate-200 dark:border-zinc-800 mb-6">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-500 mb-3">
                    {t.mega.workflowLabel}
                  </h4>
                  <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-700 dark:text-zinc-300">
                    <span className="text-teal-600 dark:text-teal-400">⚡</span>{" "}
                    {t.mega.workflow}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-500">
                    {t.mega.modulesLabel}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {t.mega.modules.map((mod, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-teal-500 shrink-0 mt-0.5"
                        />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right side KPIs Box */}
              <div className="w-full md:w-[320px] lg:w-[400px] shrink-0 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-xl border border-slate-200 dark:border-zinc-800 p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 blur-3xl rounded-full"></div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-500 mb-6 relative z-10">
                  System Impact Metrics
                </h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 relative z-10">
                  {t.mega.kpis.map((kpi, i) => (
                    <div key={i} className="border-l-2 border-teal-500/30 pl-3">
                      <div className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                        {kpi.value}
                      </div>
                      <div className="text-[10px] font-bold uppercase text-slate-500 dark:text-zinc-400 mt-1">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-zinc-800 relative z-10">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-500 mb-3">
                    {t.mega.toolsLabel}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {t.mega.tools.map((tm, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 rounded border border-slate-200 dark:border-zinc-700"
                      >
                        {tm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── REPORTING DASHBOARD SHOWCASE ── */}
        <SectionHeader id="reporting">{t.reporting.title}</SectionHeader>
        <p className="text-slate-600 dark:text-zinc-400 max-w-2xl text-[15px] mb-8 leading-relaxed">
          {t.reporting.intro}
        </p>

        <div className="glass-card rounded-2xl overflow-hidden mb-16 relative group border border-slate-200 dark:border-zinc-800">
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* Left: Dashboard Preview Image */}
            <div className="w-full lg:w-1/2 bg-slate-50 dark:bg-zinc-900/50 border-r border-slate-200 dark:border-zinc-800 relative min-h-[300px] flex items-center justify-center p-6 lg:p-8">
              {/*
                Clicking the image container opens the PNG in the lightbox.
                It does NOT open the live dashboard — that is the button on the right.
              */}
              <div
                onClick={() => setLightboxImage("/dashboard/looker-dashboard-preview.png")}
                className="group/img relative w-full aspect-video rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-slate-200/60 dark:border-zinc-700/60 transition-all duration-300 bg-slate-100 dark:bg-zinc-800 cursor-pointer"
              >
                {/* Dashboard image — sibling order matters for fallback */}
                <img
                  src="/dashboard/looker-dashboard-preview.png"
                  alt="Looker Studio Dashboard Preview"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105 z-10"
                  onError={handleImgError}
                />

                {/* Fallback UI — shown via handleImgError when image fails to load */}
                <div
                  style={{ display: "none" }}
                  className="absolute inset-0 z-10 flex-col items-center justify-center p-4 text-center border-t-2 border-t-teal-500"
                >
                  <div className="w-full max-w-xs rounded-lg bg-white dark:bg-zinc-700 shadow-sm border border-slate-200 dark:border-zinc-600 p-3 mb-3">
                    <div className="h-3 w-1/3 bg-slate-200 dark:bg-zinc-600 rounded mb-3"></div>
                    <div className="flex gap-2 mb-3">
                      <div className="h-10 flex-1 bg-teal-50 dark:bg-teal-900/20 rounded"></div>
                      <div className="h-10 flex-1 bg-slate-50 dark:bg-zinc-600/50 rounded"></div>
                      <div className="h-10 flex-1 bg-slate-50 dark:bg-zinc-600/50 rounded"></div>
                    </div>
                    <div className="h-16 w-full bg-slate-50 dark:bg-zinc-600/30 rounded"></div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 dark:text-zinc-400 font-medium text-xs">
                    <PieChart size={14} /> Dashboard Preview Unavailable
                  </div>
                </div>

                {/* Overlay label */}
                <div className="absolute top-3 left-3 z-30 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded border border-white/10 uppercase tracking-widest shadow-sm">
                  Dashboard Preview
                </div>

                {/* Hover zoom hint */}
                <div className="absolute inset-0 bg-transparent group-hover/img:bg-slate-900/40 transition-colors duration-300 z-20 flex items-center justify-center">
                  <div className="opacity-0 group-hover/img:opacity-100 transform translate-y-4 group-hover/img:translate-y-0 transition-all duration-300 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm text-slate-800 dark:text-zinc-200 text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                    <ZoomIn size={14} /> Click to enlarge
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="w-full lg:w-1/2 p-8 lg:p-10 flex flex-col justify-center">
              <Badge className="mb-4 inline-flex px-3 py-1 text-xs self-start bg-transparent border-slate-200 dark:border-zinc-700 text-slate-500 dark:text-zinc-400">
                {t.reporting.subtitle}
              </Badge>

              <h3 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white tracking-tight mb-4">
                {t.reporting.dashboardName}
              </h3>

              <p className="text-slate-600 dark:text-zinc-400 text-sm md:text-[15px] leading-relaxed mb-6">
                {t.reporting.dashboardDesc}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {t.reporting.kpis.map((kpi: string, i: number) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                      {i === 0 ? (
                        <LayoutTemplate size={14} />
                      ) : i === 1 ? (
                        <Filter size={14} />
                      ) : i === 2 ? (
                        <BarChart size={14} />
                      ) : (
                        <PieChart size={14} />
                      )}
                    </div>
                    <span className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
                      {kpi}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {t.reporting.tags.map((tag: string, i: number) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400 rounded-md font-medium border border-slate-200 dark:border-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Live dashboard button — opens Looker Studio, NOT the lightbox */}
              <a
                href="https://datastudio.google.com/s/ggoTtzq-kKA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-max items-center justify-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                <ExternalLink size={16} /> {t.reporting.btn}
              </a>
            </div>
          </div>
        </div>

        {/* ── PORTFOLIO GRID ── */}
        <SectionHeader id="portfolio">{t.projects_title}</SectionHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {t.projects.map((proj, i) => (
            <div
              key={i}
              onClick={() => setSelectedProject(proj)}
              className="glass-card rounded-xl overflow-hidden cursor-pointer group flex flex-col h-full"
            >
              <div className="w-full h-48 md:h-56 bg-slate-100 dark:bg-zinc-800 relative overflow-hidden border-b border-slate-200 dark:border-zinc-800">
                {/* Project card image — fallback is direct next sibling */}
                <img
                  src={proj.image}
                  alt={proj.title}
                  onError={handleImgError}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                {/* Fallback shown by handleImgError */}
                <div
                  style={{ display: "none" }}
                  className="absolute inset-0 flex-col items-center justify-center bg-slate-100 dark:bg-zinc-800"
                >
                  <span className="text-5xl opacity-40">{proj.fallback}</span>
                  <span className="absolute bottom-4 text-xs font-medium text-slate-400">
                    Project Preview
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-slate-900 text-xs font-bold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0">
                    <ZoomIn size={14} /> VIEW DETAILS
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <Badge className="mb-3 w-max">{proj.category}</Badge>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2 line-clamp-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6 flex-1 line-clamp-2">
                  {proj.summary}
                </p>
                <div className="flex gap-2 items-center text-xs font-bold text-teal-600 dark:text-teal-500 uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Explore Project <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── EXPERIENCE ── */}
        <SectionHeader id="experience">{t.experience_title}</SectionHeader>
        <div className="space-y-6">
          {t.experiences.map((exp, i) => (
            <div
              key={i}
              className="glass-card p-6 md:p-8 rounded-xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-200 dark:bg-zinc-800"></div>
              <div className="absolute top-8 left-0 w-1 h-12 bg-teal-500 rounded-r-md"></div>

              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-4 pl-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {exp.company}
                  </h3>
                  <div className="text-sm font-semibold text-slate-700 dark:text-zinc-300 mt-1">
                    {exp.role} <span className="text-slate-400 mx-1">•</span>{" "}
                    {exp.location}
                  </div>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-3 py-1 bg-slate-100 dark:bg-zinc-800 rounded outline outline-1 outline-slate-200 dark:outline-zinc-700">
                  {exp.period}
                </div>
              </div>

              <ul className="space-y-2 mt-4 pl-4">
                {exp.points.map((pt, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-3 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed"
                  >
                    <span className="text-teal-500 mt-1 shrink-0">▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── EDUCATION & CERTIFICATIONS ── */}
        <SectionHeader id="education">{t.certifications_title}</SectionHeader>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Education Box */}
          <div className="glass-card p-6 rounded-xl flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-slate-100 dark:bg-zinc-800 rounded-full flex items-center justify-center text-slate-400 dark:text-zinc-500 mb-4">
              <Award size={24} />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
              Formal Degree
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              {t.education.degree}
            </h3>
            <p className="text-sm text-slate-600 dark:text-zinc-400 mb-2">
              {t.education.univ}
            </p>
            <Badge className="mb-4">{t.education.year}</Badge>
            {t.education.coursework && (
              <div className="mt-2 w-full text-center">
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-100 dark:border-zinc-800 pb-2">
                  Relevant Coursework
                </div>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {t.education.coursework.map((cw: string, i: number) => (
                    <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 rounded border border-slate-200 dark:border-zinc-700">{cw}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Certifications List */}
          <div className="glass-card p-6 rounded-xl flex-1 md:col-span-2 lg:col-span-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-6 border-b border-slate-100 dark:border-zinc-800 pb-2">
              Professional Certifications
            </div>
            <div className="space-y-4 pt-2">
              {t.certifications.map((cert: Certification, i: number) => (
                <div key={i} className="cert-card group relative">
                  <div className="cert-image-wrapper">
                    {cert.image ? (
                      <>
                        <img
                          src={cert.image}
                          alt={cert.name}
                          className="cert-image"
                          onError={handleImgError}
                        />
                        {/* Fallback — direct next sibling of the img */}
                        <div
                          style={{ display: "none" }}
                          className="cert-image-fallback flex-col"
                        >
                          <Award size={20} className="mb-1 opacity-50" />
                          <span>Preview</span>
                        </div>
                      </>
                    ) : (
                      <div className="cert-image-fallback flex flex-col">
                        <Award size={20} className="mb-1 opacity-50" />
                        <span>Preview</span>
                      </div>
                    )}
                  </div>

                  <div className="cert-content">
                    <div className="cert-number">
                      {String(i + 1).padStart(2, "0")}
                    </div>

                    <h4 className="text-slate-800 dark:text-zinc-200 font-bold mb-2 leading-snug">
                      {cert.name}
                    </h4>
                    <p className="text-slate-500 dark:text-zinc-400 text-xs mb-3 font-medium">
                      {cert.issuer} • {cert.year}
                    </p>

                    {cert.skills && (
                      <div className="mb-4 flex flex-wrap gap-1.5">
                        {cert.skills.map((skill: string, j: number) => (
                          <span key={j} className="text-[10px] px-2 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 rounded border border-slate-200 dark:border-zinc-700">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    {cert.pdf && (
                      <a
                        href={cert.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-button inline-flex items-center gap-1.5"
                      >
                        <ExternalLink size={14} /> View Certificate
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FINAL CTA ── */}
        <div className="mt-32 pt-16 border-t border-slate-200 dark:border-zinc-800 text-center">
          <Badge className="mb-6 inline-flex border-none bg-slate-100 dark:bg-zinc-800">
            {t.cta.title}
          </Badge>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Let's Work Together.
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-zinc-400 max-w-xl mx-auto mb-10 leading-relaxed">
            {t.cta.desc}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:haidar.muhammad0311@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg shadow-lg shadow-teal-500/20 transition-all hover:-translate-y-0.5"
            >
              <Mail size={18} /> {t.cta.email}
            </a>
            <a
              href="https://linkedin.com/in/haidarallam4"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-zinc-800 hover:bg-slate-800 dark:hover:bg-zinc-700 text-white font-bold rounded-lg shadow-md transition-all hover:-translate-y-0.5"
            >
              <ExternalLink size={18} /> {t.cta.linkedin}
            </a>
          </div>
          <div className="mt-32 pb-8 text-xs text-center text-slate-400 dark:text-zinc-600">
            © {new Date().getFullYear()} Haidar Allam. Operations &
            Administration Portfolio.
          </div>
        </div>
      </div>

      {/* ── PROJECT DETAIL MODAL ── */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="flex flex-col text-slate-800 dark:text-zinc-200">
            {/* Modal Image Header */}
            <div
              className="w-full relative bg-slate-100 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 cursor-zoom-in group aspect-[16/9] md:aspect-auto md:h-80"
              onClick={() => setLightboxImage(selectedProject.image)}
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                onError={handleImgError}
                className="w-full h-full object-cover object-top"
              />
              {/* Fallback — direct next sibling */}
              <div
                style={{ display: "none" }}
                className="absolute inset-0 flex-col items-center justify-center bg-slate-100 dark:bg-zinc-800"
              >
                <span className="text-6xl opacity-30">
                  {selectedProject.fallback}
                </span>
              </div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 dark:bg-black/90 backdrop-blur-sm border-none shadow-lg text-teal-600 dark:text-teal-400">
                  {selectedProject.category}
                </Badge>
              </div>
              <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-md flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn size={14} /> Full Screenshot
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-black mb-4 tracking-tight leading-tight">
                {selectedProject.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-zinc-400 font-medium mb-8 leading-relaxed border-l-4 border-teal-500 pl-4">
                {selectedProject.summary}
              </p>

              <div className="grid md:grid-cols-3 gap-8 md:gap-10">
                <div className="md:col-span-2 space-y-8">
                  {/* Problem & Impact */}
                  <div className="grid sm:grid-cols-2 gap-6 bg-slate-50 dark:bg-zinc-800/50 p-6 rounded-xl border border-slate-200 dark:border-zinc-800">
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                        <span className="text-orange-500">◆</span>{" "}
                        {t.ui.problem}
                      </h4>
                      <p className="text-sm font-medium leading-relaxed opacity-90">
                        {selectedProject.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                        <span className="text-teal-500">◆</span> {t.ui.impact}
                      </h4>
                      <p className="text-sm font-medium leading-relaxed opacity-90">
                        {selectedProject.impact}
                      </p>
                    </div>
                  </div>

                  {/* Workflow */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
                      {t.ui.workflow}
                    </h4>
                    <div className="p-4 rounded-lg bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-900/30 text-teal-800 dark:text-teal-300 text-sm font-semibold font-mono tracking-tight text-center">
                      {selectedProject.workflow}
                    </div>
                  </div>

                  {/* Insight */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                      {t.ui.insight}
                    </h4>
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 text-3xl">💡</div>
                      <p className="text-sm font-medium italic text-slate-600 dark:text-zinc-400 leading-relaxed bg-slate-50 dark:bg-zinc-800/50 p-4 rounded-r flex-1 border-l-2 border-slate-200 dark:border-zinc-700">
                        "{selectedProject.insight}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8 md:border-l border-slate-200 dark:border-zinc-800 md:pl-8">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                      {t.ui.tools}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tools.map((tm: string, j: number) => (
                        <span
                          key={j}
                          className="text-xs font-medium px-2.5 py-1 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded border border-slate-200 dark:border-zinc-700"
                        >
                          {tm}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
                      {t.ui.deliverables}
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.deliverables.map(
                        (dl: string, j: number) => (
                          <li
                            key={j}
                            className="flex gap-2 items-start text-sm font-medium text-slate-700 dark:text-zinc-300"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-teal-500 shrink-0 mt-0.5"
                            />
                            {dl}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 md:px-10 border-t border-slate-200 dark:border-zinc-800 flex justify-between items-center bg-slate-50 dark:bg-zinc-950">
              <button
                onClick={() => setLightboxImage(selectedProject.image)}
                className="text-sm font-bold text-teal-600 dark:text-teal-400 flex items-center gap-2 hover:underline"
              >
                <ZoomIn size={16} /> {t.ui.viewFull}
              </button>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
              >
                {t.ui.close}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* ── FULLSCREEN LIGHTBOX ── */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 fade-in cursor-zoom-out"
          onClick={closeLightbox}
        >
          <button
            aria-label="Close lightbox"
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
          >
            <X size={24} />
          </button>
          <img
            src={lightboxImage}
            alt="Full screen preview"
            className="max-w-full max-h-[90vh] object-contain rounded shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
