import { useEffect } from "react";
import { User, LayoutGrid, ServerCog, Folders, Briefcase, Award, Languages, Moon, Sun, PanelLeftClose, PanelLeft, Menu, X, PieChart, Info } from "lucide-react";
import { useAppContext } from "../context";
import { getTranslation } from "../translations";

export const Sidebar = () => {
  const { lang, setLang, theme, setTheme, isSidebarExpanded, setIsSidebarExpanded, activeSection, isMobileMenuOpen, setIsMobileMenuOpen } = useAppContext();
  const t = getTranslation(lang);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const toggleLang = () => setLang(lang === 'id' ? 'en' : 'id');

  // Handle ESC to close mobile menu
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  const navItems = [
    { id: "hero", label: t.nav.hero, icon: <User size={18} /> },
    { id: "about", label: t.nav.about, icon: <Info size={18} /> },
    { id: "competencies", label: t.nav.competencies, icon: <LayoutGrid size={18} /> },
    { id: "mega", label: t.nav.mega, icon: <ServerCog size={18} /> },
    { id: "reporting", label: t.nav.reporting, icon: <PieChart size={18} /> },
    { id: "portfolio", label: t.nav.portfolio, icon: <Folders size={18} /> },
    { id: "experience", label: t.nav.experience, icon: <Briefcase size={18} /> },
    { id: "education", label: t.nav.education, icon: <Award size={18} /> },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      {/* Mobile Top Header (Visible on mobile only) */}
      <div className="md:hidden glass-panel fixed top-0 left-0 right-0 h-16 z-40 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 font-montserrat font-bold text-sm tracking-wider uppercase text-slate-900 dark:text-white">
          Haidar Allam
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded transition-colors"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Core */}
      <aside 
        className={`fixed md:sticky top-0 left-0 h-[100dvh] bg-[#fdfdfd] dark:bg-[#09090b] border-r border-slate-200/60 dark:border-zinc-800/60 flex flex-col shrink-0 transition-all duration-300 z-50 ${isSidebarExpanded ? 'w-64' : 'w-[72px]'} ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} shadow-2xl md:shadow-none`}
      >
        {/* Header / Logo */}
        <div className="h-20 flex items-center shrink-0 w-full relative overflow-hidden">
          <div className={`absolute left-5 font-montserrat font-bold text-xl tracking-wide text-slate-800 dark:text-zinc-100 whitespace-nowrap transition-all duration-300 ${isSidebarExpanded ? 'opacity-100' : 'opacity-0'}`}>
            Haidar Allam
          </div>

          {/* Desktop Toggle Button */}
          <button 
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
            className={`hidden md:flex absolute p-1.5 text-slate-400 hover:text-slate-800 dark:text-zinc-500 dark:hover:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-md transition-all duration-300 ${isSidebarExpanded ? 'right-4' : 'left-1/2 -translate-x-1/2'}`}
            title={isSidebarExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
          >
            {isSidebarExpanded ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
          </button>

          {/* Mobile Close Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden absolute right-4 p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar px-3 space-y-1 pt-2">
          <div className={`text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-zinc-500 px-3 py-2 transition-all duration-300 ${isSidebarExpanded ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden py-0 mb-0'}`}>
            Dashboard
          </div>
          
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <div 
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center h-10 px-3 rounded-lg transition-all duration-200 cursor-pointer overflow-hidden ${isActive ? 'bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400 font-medium' : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/50 hover:text-slate-900 dark:hover:text-zinc-200'}`}
                title={!isSidebarExpanded ? item.label : ""}
              >
                <span className="flex items-center justify-center shrink-0 w-6 h-6">
                  {item.icon}
                </span>
                <span className={`ml-3 text-[13px] font-semibold whitespace-nowrap text-ellipsis overflow-hidden transition-all duration-300 ${isSidebarExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'}`}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="p-3 mb-2 space-y-1 border-t border-[#e2e8f0] dark:border-[#27272a]">
          <button 
            onClick={toggleTheme}
            className={`flex items-center w-full h-10 px-3 rounded-lg transition-all duration-200 cursor-pointer overflow-hidden text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/50 hover:text-slate-900 dark:hover:text-zinc-200`}
            title={!isSidebarExpanded ? "Toggle Theme" : ""}
          >
            <span className="flex items-center justify-center shrink-0 w-6 h-6">
              {theme === 'light' ? <Moon size={18}/> : <Sun size={18}/>}
            </span>
            <span className={`ml-3 whitespace-nowrap transition-all duration-300 ${isSidebarExpanded ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'}`}>
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </button>
          <button 
            onClick={toggleLang}
            className={`flex items-center w-full h-10 px-3 rounded-lg transition-all duration-200 cursor-pointer overflow-hidden text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800/50 hover:text-slate-900 dark:hover:text-zinc-200`}
            title={!isSidebarExpanded ? "Toggle Language" : ""}
          >
            <span className="flex items-center justify-center shrink-0 w-6 h-6">
              <Languages size={18}/>
            </span>
            <div className={`ml-3 flex items-center justify-between flex-1 overflow-hidden transition-all duration-300 ${isSidebarExpanded ? 'opacity-100' : 'opacity-0 w-0'}`}>
              <span className="whitespace-nowrap">Language</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-zinc-700 text-slate-700 dark:text-zinc-300`}>
                {lang.toUpperCase()}
              </span>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
};
