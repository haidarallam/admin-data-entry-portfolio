import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Content } from './Content';
import { useAppContext } from './context';

export default function App() {
  const { isSidebarExpanded, setIsSidebarExpanded } = useAppContext();

  // Desktop specific initialization
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarExpanded(true); // Always full width on mobile drawer
      } else {
        // Retrieve state only on desktop
        const saved = localStorage.getItem('sidebar_expanded');
        if (saved !== null) setIsSidebarExpanded(saved === 'true');
      }
    };
    
    // Initial check
    if (window.innerWidth >= 768) {
      const saved = localStorage.getItem('sidebar_expanded');
      if (saved !== null) setIsSidebarExpanded(saved === 'true');
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setIsSidebarExpanded]);

  return (
    <div className="flex w-full min-h-[100dvh]">
      <Sidebar />
      <main className="flex-1 w-full pt-16 md:pt-0 min-w-0 transition-all duration-300">
        <Content />
      </main>
    </div>
  );
}
