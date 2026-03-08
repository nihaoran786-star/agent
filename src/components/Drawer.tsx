import React, { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { X } from "lucide-react";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  side?: "left" | "right" | "bottom";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Drawer({ isOpen, onClose, side = "left", title, children, className }: DrawerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const baseClasses = "fixed z-50 bg-white/95 backdrop-blur-2xl border-zinc-200/60 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex flex-col shadow-2xl ring-1 ring-black/5";
  
  const sideClasses = {
    left: "top-0 left-0 h-full w-[85vw] max-w-sm border-r -translate-x-full data-[state=open]:translate-x-0",
    right: "top-0 right-0 h-full w-[85vw] max-w-sm border-l translate-x-full data-[state=open]:translate-x-0",
    bottom: "bottom-0 left-0 w-full h-[85vh] border-t rounded-t-3xl translate-y-full data-[state=open]:translate-y-0",
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-zinc-900/40 backdrop-blur-sm transition-all duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div
        className={cn(baseClasses, sideClasses[side], className)}
        data-state={isOpen ? "open" : "closed"}
      >
        {side === "bottom" && (
          <div className="w-full flex justify-center pt-3 pb-1">
            <div className="w-12 h-1.5 bg-zinc-200 rounded-full" />
          </div>
        )}
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
            <h2 className="text-zinc-900 font-semibold text-[15px] tracking-tight">{title}</h2>
            <button
              onClick={onClose}
              className="p-2 -mr-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </div>
      </div>
    </>
  );
}
