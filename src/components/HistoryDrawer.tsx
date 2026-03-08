import { Drawer } from "./Drawer";
import { useAppStore } from "../store/useAppStore";
import { MessageSquare, Trash2, Plus, Save } from "lucide-react";
import { cn } from "../lib/utils";

export function HistoryDrawer() {
  const { 
    isHistoryDrawerOpen, 
    setHistoryDrawerOpen, 
    savedSessions, 
    loadSession, 
    deleteSession,
    startNewSession,
    saveCurrentSession,
    messages
  } = useAppStore();

  const handleSaveCurrent = () => {
    if (messages.length === 0) {
      alert("当前没有对话记录可以保存");
      return;
    }
    const title = prompt("请输入对话名称：", `对话 ${new Date().toLocaleDateString()}`);
    if (title) {
      saveCurrentSession(title);
    }
  };

  const handleLoadSession = (id: string) => {
    loadSession(id);
    setHistoryDrawerOpen(false);
  };

  const handleStartNew = () => {
    startNewSession();
    setHistoryDrawerOpen(false);
  };

  return (
    <Drawer
      isOpen={isHistoryDrawerOpen}
      onClose={() => setHistoryDrawerOpen(false)}
      side="left"
      title="历史记录"
    >
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-zinc-100 space-y-2">
          <button
            onClick={handleStartNew}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-zinc-900 text-white rounded-xl hover:bg-zinc-800 transition-colors text-sm font-medium shadow-sm"
          >
            <Plus className="w-4 h-4" />
            开启新对话
          </button>
          <button
            onClick={handleSaveCurrent}
            disabled={messages.length === 0}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-white border border-zinc-200 text-zinc-700 rounded-xl hover:bg-zinc-50 hover:text-zinc-900 transition-colors text-sm font-medium shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            保存当前对话
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {savedSessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-zinc-400">
              <MessageSquare className="w-8 h-8 mb-2 opacity-20" />
              <p className="text-sm">暂无保存的对话记录</p>
            </div>
          ) : (
            savedSessions.map(session => (
              <div 
                key={session.id} 
                className="group flex flex-col p-3 bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 hover:shadow-sm transition-all cursor-pointer"
                onClick={() => handleLoadSession(session.id)}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-zinc-900 flex items-center gap-2 truncate pr-2">
                    <MessageSquare className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="truncate">{session.title}</span>
                  </h4>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSession(session.id);
                    }}
                    className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="删除记录"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-500">
                  <span>{session.messages.length} 条消息</span>
                  <span>{new Date(session.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Drawer>
  );
}
