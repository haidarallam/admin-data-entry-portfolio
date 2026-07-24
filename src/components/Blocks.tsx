import React, { ReactNode, useEffect } from "react";
import { X } from "lucide-react";

export const Badge: React.FC<{ children: ReactNode, className?: string }> = ({ children, className = "" }) => (
  <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded shadow-sm border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 ${className}`}>
    {children}
  </span>
);

export const KPIBox: React.FC<{ value: string, label: string }> = ({ value, label }) => (
  <div className="glass-panel p-4 text-center rounded flex flex-col justify-center min-w-[110px] md:min-w-[140px] flex-1">
    <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500 mb-1">{value}</div>
    <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-zinc-400">{label}</div>
  </div>
);

export const SectionHeader: React.FC<{ id: string, children: ReactNode }> = ({ id, children }) => (
  <div id={id} className="pt-20 pb-6 mb-2 border-b border-slate-200 dark:border-zinc-800 scroll-mt-20">
    <h2 className="text-[16px] font-bold uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 flex items-center">
      {children}
    </h2>
  </div>
);

export const Modal: React.FC<{ isOpen: boolean, onClose: () => void, children: ReactNode }> = ({ isOpen, onClose, children }) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // ESC key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // Backdrop — clicking outside the modal panel closes it
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60 dark:bg-black/80 transition-all fade-in"
      onClick={onClose}
    >
      {/* Panel — stop propagation so clicks inside don't bubble to backdrop */}
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-xl shadow-2xl flex flex-col overflow-hidden border border-slate-200 dark:border-zinc-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};
