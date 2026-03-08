import { Menu, Settings, Layers, History } from "lucide-react";
import { useAppStore } from "../store/useAppStore";

export function MobileHeader() {
  const { setMediaDrawerOpen, setTaskDrawerOpen, setSettingsDrawerOpen, setHistoryDrawerOpen, currentModel } = useAppStore();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-white/80 backdrop-blur-md border-b border-zinc-200 text-zinc-900">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setMediaDrawerOpen(true)}
          className="p-2 -ml-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
          aria-label="媒体"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={() => setHistoryDrawerOpen(true)}
          className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
          aria-label="历史"
        >
          <History className="w-5 h-5" />
        </button>
      </div>

      <button
        onClick={() => setSettingsDrawerOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-zinc-100/50 transition-colors group"
      >
        <span className="text-sm font-semibold tracking-wide text-zinc-900 group-hover:text-black transition-all">
          {currentModel}
        </span>
        <Settings className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-900 transition-colors" />
      </button>

      <button
        onClick={() => setTaskDrawerOpen(true)}
        className="p-2 -mr-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
        aria-label="任务"
      >
        <Layers className="w-5 h-5" />
      </button>
    </header>
  );
}
