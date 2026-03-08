import { Drawer } from "./Drawer";
import { useAppStore } from "../store/useAppStore";
import { mockTasks, mockSchedules } from "../mock/data";
import { useState } from "react";
import { cn } from "../lib/utils";
import { CheckCircle2, CircleDashed, AlertCircle, Clock, ChevronDown } from "lucide-react";

export function TaskDrawer() {
  const { isTaskDrawerOpen, setTaskDrawerOpen } = useAppStore();
  const [activeTab, setActiveTab] = useState<"tasks" | "schedules">("tasks");
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  const toggleTask = (taskId: string) => {
    setExpandedTaskId(prev => prev === taskId ? null : taskId);
  };

  return (
    <Drawer
      isOpen={isTaskDrawerOpen}
      onClose={() => setTaskDrawerOpen(false)}
      side="right"
      title="任务"
    >
      <div className="p-4 flex flex-col h-full">
        <div className="flex p-1 bg-zinc-100 rounded-lg mb-6">
          <button
            onClick={() => setActiveTab("tasks")}
            className={cn(
              "flex-1 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeTab === "tasks" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
            )}
          >
            Tasks
          </button>
          <button
            onClick={() => setActiveTab("schedules")}
            className={cn(
              "flex-1 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeTab === "schedules" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
            )}
          >
            Schedules
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-20">
          {activeTab === "tasks" ? (
            <div className="space-y-3">
              {mockTasks.map(task => {
                const isExpanded = expandedTaskId === task.id;
                return (
                  <div key={task.id} className="bg-white border border-zinc-200 rounded-xl shadow-sm overflow-hidden transition-all">
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className="w-full p-3 flex items-start justify-between gap-3 hover:bg-zinc-50 transition-colors text-left"
                    >
                      <div className="flex items-start gap-3">
                        <TaskStatusIcon status={task.status} />
                        <div>
                          <h4 className="text-sm font-medium text-zinc-900">{task.title}</h4>
                          <p className="text-xs text-zinc-500 mt-1">
                            {new Date(task.updatedAt).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <ChevronDown className={cn("w-4 h-4 text-zinc-400 transition-transform mt-1", isExpanded && "rotate-180")} />
                    </button>
                    
                    {isExpanded && (
                      <div className="px-3 pb-3 pt-1 border-t border-zinc-100 bg-zinc-50/50">
                        <div className="flex flex-col gap-1 mb-3 text-xs text-zinc-500">
                          {task.startedAt && (
                            <div className="flex justify-between">
                              <span>开始时间:</span>
                              <span className="font-mono">{new Date(task.startedAt).toLocaleTimeString()}</span>
                            </div>
                          )}
                          {task.endedAt && (
                            <div className="flex justify-between">
                              <span>结束时间:</span>
                              <span className="font-mono">{new Date(task.endedAt).toLocaleTimeString()}</span>
                            </div>
                          )}
                          {task.startedAt && task.endedAt && (
                            <div className="flex justify-between">
                              <span>耗时:</span>
                              <span className="font-mono">{((task.endedAt - task.startedAt) / 1000).toFixed(1)}s</span>
                            </div>
                          )}
                        </div>
                        
                        {task.logs && task.logs.length > 0 && (
                          <div className="bg-zinc-900 rounded-lg p-2.5 overflow-x-auto">
                            <div className="font-mono text-[10px] leading-relaxed whitespace-pre font-medium">
                              {task.logs.map((log, i) => (
                                <div key={i} className={cn(
                                  "py-0.5",
                                  log.includes("[ERROR]") ? "text-red-400" :
                                  log.includes("[SUCCESS]") ? "text-emerald-400" :
                                  "text-zinc-300"
                                )}>
                                  {log}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              {mockSchedules.map(schedule => (
                <div key={schedule.id} className="p-3 bg-white border border-zinc-200 rounded-xl shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <Clock className={cn("w-5 h-5 mt-0.5", schedule.status === "active" ? "text-zinc-900" : "text-zinc-400")} />
                      <div>
                        <h4 className="text-sm font-medium text-zinc-900">{schedule.name}</h4>
                        <p className="text-xs text-zinc-500 mt-1">
                          下次执行: {new Date(schedule.nextRunAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-medium border",
                      schedule.status === "active" 
                        ? "bg-zinc-100 text-zinc-900 border-zinc-300" 
                        : "bg-zinc-50 text-zinc-500 border-zinc-200"
                    )}>
                      {schedule.status === "active" ? "运行中" : "已暂停"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}

function TaskStatusIcon({ status }: { status: string }) {
  switch (status) {
    case "running":
      return <CircleDashed className="w-5 h-5 text-zinc-900 animate-spin mt-0.5 shrink-0" />;
    case "completed":
      return <CheckCircle2 className="w-5 h-5 text-zinc-900 mt-0.5 shrink-0" />;
    case "failed":
      return <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />;
    default:
      return <CircleDashed className="w-5 h-5 text-zinc-500 mt-0.5 shrink-0" />;
  }
}
