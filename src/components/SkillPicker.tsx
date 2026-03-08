import { Drawer } from "./Drawer";
import { useAppStore } from "../store/useAppStore";
import { mockSkills } from "../mock/data";
import { Search, Zap, Check, Plus } from "lucide-react";
import { cn } from "../lib/utils";
import { useState } from "react";

export function SkillPicker() {
  const { isSkillPickerOpen, setSkillPickerOpen, selectedSkills, toggleSelectedSkill } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSkills = mockSkills.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Drawer
      isOpen={isSkillPickerOpen}
      onClose={() => setSkillPickerOpen(false)}
      side="bottom"
      title="附加技能"
    >
      <div className="p-4 flex flex-col h-full">
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-zinc-400" />
          </div>
          <input 
            type="text" 
            className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-xl focus:ring-zinc-900 focus:border-zinc-900 block w-full pl-10 p-2.5 outline-none shadow-sm" 
            placeholder="搜索技能..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          <div className="grid grid-cols-2 gap-3">
            <button 
              className="flex flex-col items-center justify-center p-3 rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 hover:bg-zinc-100/80 hover:border-zinc-400 hover:text-zinc-900 transition-all gap-2 h-full min-h-[100px] group"
              onClick={() => alert("添加自定义技能功能开发中...")}
            >
              <div className="p-2 bg-white rounded-full shadow-sm group-hover:bg-zinc-100 transition-colors">
                <Plus className="w-5 h-5 text-zinc-400 group-hover:text-zinc-900" />
              </div>
              <span className="text-xs font-medium text-zinc-500 group-hover:text-zinc-900">添加新技能</span>
            </button>
            {filteredSkills.map(skill => {
              const isSelected = selectedSkills.some(s => s.id === skill.id);
              return (
                <button
                  key={skill.id}
                  onClick={() => toggleSelectedSkill(skill)}
                  className={cn(
                    "relative flex flex-col p-3.5 rounded-2xl border text-left transition-all h-full min-h-[100px] group",
                    isSelected 
                      ? "bg-zinc-50 border-zinc-400 ring-2 ring-zinc-900/10 shadow-sm" 
                      : "bg-white border-zinc-200/80 hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-900/5"
                  )}
                >
                  <div className="flex items-center justify-between w-full mb-2.5">
                    <div className={cn(
                      "p-1.5 rounded-lg transition-colors",
                      isSelected ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-500 group-hover:bg-zinc-200 group-hover:text-zinc-900"
                    )}>
                      <Zap className="w-4 h-4" />
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-zinc-900" />}
                  </div>
                  <h4 className="text-[13px] font-semibold text-zinc-900 line-clamp-1">{skill.name}</h4>
                  <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">{skill.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Drawer>
  );
}
