import React, { useState, useRef, useEffect } from "react";
import { Plus, Send, Zap, GitCommitHorizontal, X, BookmarkPlus } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { cn } from "../lib/utils";
import { useNavigate } from "react-router-dom";

export function Composer() {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { addMessage, selectedSkills, clearSelectedSkills, workflowSteps } = useAppStore();
  const navigate = useNavigate();

  const handleSend = () => {
    if (!text.trim()) return;
    
    addMessage({
      id: Date.now().toString(),
      role: "user",
      type: "text",
      content: text,
      timestamp: Date.now(),
    });
    setText("");
    
    // Simulate AI response
    setTimeout(() => {
      addMessage({
        id: (Date.now() + 1).toString(),
        role: "ai",
        type: "task",
        content: "收到任务，正在处理中...",
        taskStatus: "running",
        timestamp: Date.now(),
      });
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [text]);

  return (
    <div className="sticky bottom-0 z-20 bg-gradient-to-t from-zinc-50/90 via-zinc-50/60 to-transparent backdrop-blur-sm pt-8 pb-4 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Tags Area */}
        <div className="flex flex-wrap gap-1.5 mb-2.5">
        {workflowSteps.length > 0 && (
          <div className="flex items-center gap-1 px-2 py-0.5 bg-zinc-100/80 text-zinc-800 rounded-md border border-zinc-200/50 text-[11px] font-medium group">
            <GitCommitHorizontal className="w-3 h-3" />
            <span className="max-w-[150px] md:max-w-[250px] truncate">工作流：{workflowSteps.map(s => s.name).join(" → ")}</span>
            <div className="flex items-center gap-0.5 ml-0.5">
              <button 
                onClick={() => {
                  const name = prompt("请输入工作流模板名称：", `工作流 ${new Date().toLocaleDateString()}`);
                  if (name) {
                    useAppStore.getState().saveWorkflowTemplate(name);
                  }
                }}
                className="p-0.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-200 rounded transition-colors"
                title="保存为模板"
              >
                <BookmarkPlus className="w-3 h-3" />
              </button>
              <button 
                onClick={() => useAppStore.getState().setWorkflowSteps([])}
                className="p-0.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-200 rounded transition-colors"
                title="取消工作流"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
        {selectedSkills.map(skill => (
          <div key={skill.id} className="flex items-center gap-1 px-2 py-0.5 bg-zinc-100/80 text-zinc-700 rounded-md border border-zinc-200/50 text-[11px] font-medium group">
            <Zap className="w-3 h-3 text-zinc-700" />
            <span className="max-w-[100px] truncate">{skill.name}</span>
            <button 
              onClick={() => {
                const newSkills = selectedSkills.filter(s => s.id !== skill.id);
                useAppStore.setState({ selectedSkills: newSkills });
              }}
              className="ml-0.5 text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex items-end gap-2 bg-white/80 backdrop-blur-2xl border border-zinc-200/80 rounded-[32px] p-1.5 focus-within:bg-white focus-within:border-zinc-300/60 focus-within:ring-4 focus-within:ring-zinc-500/10 focus-within:shadow-lg transition-all duration-300 shadow-sm">
        <button className="p-2.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-full transition-colors shrink-0">
          <Plus className="w-5 h-5" />
        </button>
        
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="描述你的短剧需求..."
          className="flex-1 max-h-[120px] min-h-[44px] bg-transparent text-zinc-900 placeholder:text-zinc-400/80 placeholder:font-light resize-none outline-none py-3 px-3 text-[14px] leading-relaxed transition-colors"
          rows={1}
        />
        
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className={cn(
            "p-3 rounded-full transition-all shrink-0 flex items-center justify-center",
            text.trim() 
              ? "bg-zinc-900 text-white shadow-md hover:bg-zinc-800 hover:scale-105 active:scale-95" 
              : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
          )}
        >
          <Send className="w-4 h-4 ml-0.5" />
        </button>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center justify-between mt-3 px-2">
        <div className="flex gap-3">
          <button 
            onClick={() => useAppStore.getState().setSkillPickerOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>技能</span>
          </button>
          <button 
            onClick={() => navigate("/workflow")}
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <GitCommitHorizontal className="w-3.5 h-3.5" />
            <span>工作流</span>
          </button>
        </div>
        <span className="text-[10px] font-medium tracking-wide text-zinc-400">星光AI代理</span>
      </div>
    </div>
  </div>
);
}
