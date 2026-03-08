import { Message } from "../types";
import { cn } from "../lib/utils";
import { CheckCircle2, CircleDashed, AlertCircle, StopCircle, Download, Play, FileText, Image as ImageIcon } from "lucide-react";

export function ChatMessageItem({ message }: { message: Message }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  if (isSystem) {
    return (
      <div className="flex justify-center my-8">
        <span className="px-5 py-2 text-[12px] font-medium tracking-wide text-zinc-500 bg-white/60 backdrop-blur-md rounded-full border border-zinc-200/50 shadow-sm">
          {message.content}
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex w-full mb-8", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-[24px] px-5 py-3.5 text-[14px] leading-[1.6] shadow-sm transition-all",
          isUser
            ? "bg-gradient-to-br from-zinc-800 to-zinc-900 text-white rounded-br-[6px] shadow-zinc-900/10"
            : "bg-white/90 backdrop-blur-md border border-zinc-200/60 text-zinc-800 rounded-bl-[6px] shadow-zinc-200/50"
        )}
      >
        {message.type === "text" && <p className="whitespace-pre-wrap">{message.content}</p>}

        {message.type === "task" && (
          <div className="flex items-center gap-3">
            <TaskStatusIcon status={message.taskStatus} />
            <span className={cn(
              "font-medium",
              message.taskStatus === "failed" ? "text-red-500" :
              message.taskStatus === "completed" ? "text-zinc-900" :
              "text-zinc-700"
            )}>
              {message.content}
            </span>
          </div>
        )}

        {message.type === "media" && (
          <div className="space-y-3">
            <p className="text-zinc-700">{message.content}</p>
            {message.media && message.media.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                {message.media.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function TaskStatusIcon({ status }: { status?: string }) {
  switch (status) {
    case "running":
    case "pending":
      return <CircleDashed className="w-5 h-5 text-zinc-900 animate-spin" />;
    case "completed":
      return <CheckCircle2 className="w-5 h-5 text-zinc-900" />;
    case "failed":
      return <AlertCircle className="w-5 h-5 text-red-400" />;
    case "stopped":
      return <StopCircle className="w-5 h-5 text-zinc-500" />;
    default:
      return <CircleDashed className="w-5 h-5 text-zinc-500" />;
  }
}

function MediaCard({ item }: { item: any }) {
  return (
    <div className="relative group overflow-hidden rounded-xl bg-zinc-50 border border-zinc-200 aspect-square flex flex-col shadow-sm">
      {item.type === "image" && (
        <img
          src={item.thumbnailUrl || item.url}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      )}
      {item.type === "video" && (
        <div className="relative w-full h-full bg-zinc-100 flex items-center justify-center">
          <img
            src={item.thumbnailUrl}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover opacity-60"
            loading="lazy"
          />
          <Play className="w-8 h-8 text-white z-10 drop-shadow-lg" />
        </div>
      )}
      {item.type === "file" && (
        <div className="w-full h-full bg-zinc-50 flex flex-col items-center justify-center p-4 text-center">
          <FileText className="w-8 h-8 text-zinc-400 mb-2" />
          <span className="text-xs text-zinc-600 line-clamp-2 break-all">{item.name}</span>
        </div>
      )}
      
      {/* Overlay Actions */}
      <div className="absolute inset-0 bg-white/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
        <button className="p-2 bg-white/90 hover:bg-white text-zinc-900 rounded-full shadow-sm transition-colors">
          <Download className="w-4 h-4" />
        </button>
      </div>
      
      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/60 to-transparent">
        <p className="text-[10px] text-white truncate">{item.name}</p>
      </div>
    </div>
  );
}
