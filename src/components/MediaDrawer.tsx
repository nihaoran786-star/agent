import { Drawer } from "./Drawer";
import { useAppStore } from "../store/useAppStore";
import { mockMedia } from "../mock/data";
import { FileText, Play, Download } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

export function MediaDrawer() {
  const { isMediaDrawerOpen, setMediaDrawerOpen } = useAppStore();
  const [filter, setFilter] = useState<"all" | "image" | "video" | "file">("all");

  const filteredMedia = mockMedia.filter(m => filter === "all" || m.type === filter);

  return (
    <Drawer
      isOpen={isMediaDrawerOpen}
      onClose={() => setMediaDrawerOpen(false)}
      side="left"
      title="媒体库"
    >
      <div className="flex flex-col min-h-full">
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-zinc-100 p-4 shrink-0">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
            <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>全部</FilterButton>
            <FilterButton active={filter === "image"} onClick={() => setFilter("image")}>图片</FilterButton>
            <FilterButton active={filter === "video"} onClick={() => setFilter("video")}>视频</FilterButton>
            <FilterButton active={filter === "file"} onClick={() => setFilter("file")}>文字</FilterButton>
          </div>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 gap-3 pb-20">
          {filteredMedia.map(item => (
            <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-200 shadow-sm">
              {item.type === "image" && (
                <img src={item.thumbnailUrl || item.url} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
              )}
              {item.type === "video" && (
                <div className="relative w-full h-full flex items-center justify-center bg-zinc-100">
                  <img src={item.thumbnailUrl} alt={item.name} className="absolute inset-0 w-full h-full object-cover opacity-50" loading="lazy" />
                  <Play className="w-8 h-8 text-white z-10 drop-shadow-md" />
                </div>
              )}
              {item.type === "file" && (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                  <FileText className="w-8 h-8 text-zinc-400 mb-2" />
                  <span className="text-xs text-zinc-600 line-clamp-2 break-all">{item.name}</span>
                </div>
              )}

              <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <button className="p-2.5 bg-white/90 hover:bg-white text-zinc-900 rounded-full shadow-sm transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-[10px] text-white truncate font-medium">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </Drawer>
  );
}

function FilterButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
        active 
          ? "bg-zinc-900 text-white shadow-sm" 
          : "bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 border border-zinc-200"
      )}
    >
      {children}
    </button>
  );
}
