import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Save, Trash2, GripVertical, Plus, Undo2, Redo2, Bookmark, BookmarkPlus, ChevronDown, Zap } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { mockSkills } from "../mock/data";
import { WorkflowStep, Skill } from "../types";
import { cn } from "../lib/utils";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export function WorkflowPage() {
  const navigate = useNavigate();
  const { 
    workflowSteps, 
    setWorkflowSteps, 
    undoWorkflowSteps, 
    redoWorkflowSteps,
    pastWorkflowSteps,
    futureWorkflowSteps,
    workflowTemplates,
    saveWorkflowTemplate,
    loadWorkflowTemplate,
    deleteWorkflowTemplate
  } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<"skills" | "templates">("skills");

  const filteredSkills = mockSkills.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = workflowSteps.findIndex((item) => item.stepId === active.id);
      const newIndex = workflowSteps.findIndex((item) => item.stepId === over.id);
      setWorkflowSteps(arrayMove(workflowSteps, oldIndex, newIndex));
    }
  };

  const addStep = (skill: Skill) => {
    const initialParams: Record<string, any> = {};
    if (skill.parameterDefs) {
      skill.parameterDefs.forEach(def => {
        initialParams[def.name] = def.defaultValue;
      });
    }
    setWorkflowSteps([...workflowSteps, { ...skill, stepId: `ws_${Date.now()}`, parameters: initialParams }]);
  };

  const removeStep = (stepId: string) => {
    setWorkflowSteps(workflowSteps.filter(s => s.stepId !== stepId));
    if (selectedStepId === stepId) {
      setSelectedStepId(null);
    }
  };

  const clearSteps = () => {
    setWorkflowSteps([]);
    setSelectedStepId(null);
  };

  const updateParameter = (stepId: string, paramName: string, value: any) => {
    setWorkflowSteps(workflowSteps.map(step => {
      if (step.stepId === stepId) {
        return {
          ...step,
          parameters: {
            ...step.parameters,
            [paramName]: value
          }
        };
      }
      return step;
    }));
  };

  const handleSaveTemplate = () => {
    if (workflowSteps.length === 0) return;
    const name = prompt("请输入工作流模板名称：", `工作流 ${new Date().toLocaleDateString()}`);
    if (name) {
      saveWorkflowTemplate(name);
      setLeftTab("templates");
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-dynamic-gradient text-zinc-900 overflow-hidden font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 h-14 md:h-16 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base md:text-lg font-semibold tracking-tight">工作流编排</h1>
        </div>
        <div className="flex items-center gap-1 md:gap-2">
          <div className="flex items-center mr-1 md:mr-2 border-r border-zinc-200 pr-1 md:pr-2">
            <button 
              onClick={handleSaveTemplate}
              disabled={workflowSteps.length === 0}
              className="p-1.5 md:p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-500 rounded-full transition-colors mr-0.5 md:mr-1"
              title="保存为模板"
            >
              <BookmarkPlus className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </button>
            <button 
              onClick={undoWorkflowSteps}
              disabled={pastWorkflowSteps.length === 0}
              className="p-1.5 md:p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-500 rounded-full transition-colors"
              title="撤销"
            >
              <Undo2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </button>
            <button 
              onClick={redoWorkflowSteps}
              disabled={futureWorkflowSteps.length === 0}
              className="p-1.5 md:p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-zinc-500 rounded-full transition-colors"
              title="重做"
            >
              <Redo2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </button>
          </div>
          <button 
            onClick={clearSteps}
            className="p-1.5 md:p-2 text-zinc-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            title="清空"
          >
            <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
          </button>
          <button 
            className="flex items-center gap-1.5 px-2.5 py-1.5 md:px-3 md:py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white rounded-full text-xs md:text-sm font-medium transition-colors shadow-sm"
          >
            <Play className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden md:inline">执行</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left: Skill Library */}
        <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-zinc-200 flex flex-col h-[40%] md:h-full bg-zinc-50/50 shrink-0">
          <div className="p-3 md:p-4 border-b border-zinc-200 bg-white/50">
            <div className="flex bg-zinc-100 p-1 rounded-lg mb-2 md:mb-3">
              <button 
                onClick={() => setLeftTab("skills")}
                className={cn("flex-1 text-[11px] md:text-xs font-medium py-1 md:py-1.5 rounded-md transition-colors", leftTab === "skills" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700")}
              >
                技能库
              </button>
              <button 
                onClick={() => setLeftTab("templates")}
                className={cn("flex-1 text-[11px] md:text-xs font-medium py-1 md:py-1.5 rounded-md transition-colors", leftTab === "templates" ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700")}
              >
                我的模板
              </button>
            </div>
            {leftTab === "skills" && (
              <input 
                type="text" 
                placeholder="搜索技能..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-zinc-200 text-zinc-900 text-xs md:text-sm rounded-xl focus:ring-1 focus:ring-zinc-900 focus:border-zinc-900 p-2 md:p-2.5 outline-none shadow-sm transition-all"
              />
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-3 md:p-4">
            {leftTab === "skills" ? (
              <div className="grid grid-cols-2 gap-2">
                <button 
                  className="flex flex-col items-center justify-center p-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/50 hover:bg-zinc-100 hover:border-zinc-400 hover:text-zinc-900 transition-all gap-1.5 h-full min-h-[90px] group"
                  onClick={() => alert("添加自定义技能功能开发中...")}
                >
                  <div className="p-1.5 bg-white rounded-full shadow-sm group-hover:bg-zinc-200 transition-colors">
                    <Plus className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900" />
                  </div>
                  <span className="text-[11px] font-medium text-zinc-500 group-hover:text-zinc-900">新建技能</span>
                </button>
                {filteredSkills.map(skill => (
                  <div 
                    key={skill.id} 
                    className="group relative flex flex-col p-3 bg-white border border-zinc-200/80 rounded-xl hover:border-zinc-400 hover:shadow-md hover:shadow-zinc-900/5 transition-all cursor-pointer min-h-[90px]"
                    onClick={() => addStep(skill)}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div className="p-1.5 bg-zinc-100 text-zinc-500 rounded-lg group-hover:bg-zinc-200 group-hover:text-zinc-900 transition-colors">
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                      <div className="p-1 bg-zinc-100 text-zinc-400 rounded-md opacity-0 group-hover:opacity-100 group-hover:bg-zinc-900 group-hover:text-white transition-all scale-90 group-hover:scale-100">
                        <Plus className="w-3 h-3" />
                      </div>
                    </div>
                    <h4 className="text-[12px] font-semibold text-zinc-900 line-clamp-1">{skill.name}</h4>
                    <p className="text-[10px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">{skill.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              workflowTemplates.length === 0 ? (
                <div className="text-center py-8 text-zinc-400 text-xs md:text-sm">
                  暂无保存的模板
                </div>
              ) : (
                workflowTemplates.map(template => (
                  <div 
                    key={template.id} 
                    className="flex flex-col p-2.5 md:p-3 bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 hover:shadow-sm transition-all group"
                  >
                    <div className="flex items-center justify-between mb-1.5 md:mb-2">
                      <h4 className="text-xs md:text-sm font-medium text-zinc-900 flex items-center gap-1.5">
                        <Bookmark className="w-3 h-3 md:w-3.5 md:h-3.5 text-zinc-500" />
                        <span className="truncate max-w-[120px] md:max-w-[150px]">{template.name}</span>
                      </h4>
                      <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity shrink-0">
                        <button 
                          onClick={() => deleteWorkflowTemplate(template.id)}
                          className="p-1 md:p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除模板"
                        >
                          <Trash2 className="w-3 h-3 md:w-3.5 md:h-3.5" />
                        </button>
                        <button 
                          onClick={() => loadWorkflowTemplate(template.id)}
                          className="px-2 py-1 md:p-1.5 bg-zinc-900 text-white rounded-lg hover:bg-zinc-800 transition-colors text-[10px] md:text-xs font-medium"
                        >
                          使用
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {template.steps.map((step, idx) => (
                        <span key={idx} className="text-[9px] md:text-[10px] px-1.5 py-0.5 bg-zinc-100 text-zinc-600 rounded">
                          {step.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              )
            )}
          </div>
        </div>

        {/* Right: Workflow Builder */}
        <div className="w-full md:w-2/3 flex flex-col h-[60%] md:h-full bg-white">
          <div className="p-3 md:p-4 border-b border-zinc-200 flex items-center justify-between bg-white/50">
            <h2 className="text-xs md:text-sm font-medium text-zinc-500">执行顺序</h2>
            <span className="text-[10px] md:text-xs font-medium px-2 py-1 bg-zinc-100 text-zinc-600 rounded-full">{workflowSteps.length} 个步骤</span>
          </div>
          <div className="flex-1 overflow-y-auto p-3 md:p-8 bg-zinc-50/50">
            {workflowSteps.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                <div className="w-12 h-12 md:w-16 md:h-16 mb-3 md:mb-4 rounded-2xl bg-white flex items-center justify-center border border-zinc-200 border-dashed shadow-sm">
                  <Plus className="w-6 h-6 md:w-8 md:h-8 text-zinc-300" />
                </div>
                <p className="text-xs md:text-sm font-medium text-zinc-500">从左侧添加技能到工作流</p>
                <p className="text-[10px] md:text-xs text-zinc-400 mt-1">拖拽可调整执行顺序</p>
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={workflowSteps.map(s => s.stepId)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-4 max-w-2xl mx-auto pb-20">
                    {workflowSteps.map((step, index) => (
                      <SortableStep 
                        key={step.stepId} 
                        step={step} 
                        index={index} 
                        isSelected={selectedStepId === step.stepId}
                        onClick={() => setSelectedStepId(step.stepId)}
                        onRemove={(e) => {
                          e.stopPropagation();
                          removeStep(step.stepId);
                        }} 
                        onUpdateParameter={(paramName, value) => updateParameter(step.stepId, paramName, value)}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SortableStep({ 
  step, 
  index, 
  isSelected,
  onClick,
  onRemove,
  onUpdateParameter
}: { 
  step: WorkflowStep; 
  index: number; 
  isSelected: boolean;
  onClick: () => void;
  onRemove: (e: React.MouseEvent) => void; 
  onUpdateParameter: (paramName: string, value: any) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: step.stepId });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : 1,
  };

  const inputClasses = "bg-zinc-50/50 hover:bg-zinc-100/50 border border-zinc-100 hover:border-zinc-200 text-zinc-900 text-[11px] md:text-xs rounded-xl focus:bg-white focus:ring-2 focus:ring-zinc-500/20 focus:border-zinc-500/30 block w-full py-1.5 px-2 md:py-2 md:px-3 outline-none transition-all";

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={cn(
        "group relative flex flex-col gap-0 p-3 md:p-4 rounded-2xl bg-white transition-all cursor-pointer",
        "after:absolute after:w-0.5 after:h-4 after:bg-zinc-200 after:-bottom-4 after:left-[52px] md:after:left-[68px] after:-translate-x-1/2 last:after:hidden",
        isDragging 
          ? "shadow-2xl shadow-zinc-200/50 ring-2 ring-zinc-900/20 scale-[1.02] after:hidden" 
          : isSelected
            ? "border-2 border-zinc-900 shadow-md shadow-zinc-900/10"
            : "border border-zinc-200/80 hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-200/20"
      )}
    >
      <div className="flex items-center gap-2 md:gap-4 w-full">
        <div 
          {...attributes} 
          {...listeners}
          className="flex items-center justify-center text-zinc-300 hover:text-zinc-500 cursor-grab active:cursor-grabbing transition-colors p-1 md:p-0"
        >
          <GripVertical className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        
        <div className={cn(
          "flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full font-mono font-medium text-[13px] md:text-sm shrink-0 transition-colors",
          isSelected ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-600"
        )}>
          {index + 1}
        </div>
        
        <div className="flex-1 min-w-0 ml-2 md:ml-3">
          <h4 className={cn("text-[13px] md:text-[15px] font-semibold tracking-tight transition-colors", isSelected ? "text-zinc-900" : "text-zinc-900")}>{step.name}</h4>
          <p className="text-[11px] md:text-[13px] text-zinc-500 mt-0.5 truncate">{step.description}</p>
        </div>
        
        <button 
          onClick={onRemove}
          className="opacity-100 md:opacity-0 md:group-hover:opacity-100 p-1.5 md:p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <Trash2 className="w-3.5 h-3.5 md:w-4 md:h-4" />
        </button>
      </div>

      {isSelected && step.parameterDefs && step.parameterDefs.length > 0 && (
        <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-zinc-100 pl-8 md:pl-12 pr-1 md:pr-2 w-full" onClick={(e) => e.stopPropagation()}>
          <h5 className="text-[11px] md:text-xs font-medium text-zinc-900 mb-2 md:mb-3">参数配置</h5>
          <div className="space-y-2 md:space-y-3">
            {step.parameterDefs.map(def => (
              <div key={def.name} className="flex flex-col gap-1 md:gap-1.5">
                <label className="text-[10px] md:text-[11px] text-zinc-500 font-medium">{def.label}</label>
                {def.type === "select" && def.options && (
                  <div className="relative">
                    <select 
                      value={step.parameters?.[def.name] ?? def.defaultValue}
                      onChange={(e) => onUpdateParameter(def.name, e.target.value)}
                      className={cn(inputClasses, "appearance-none pr-8")}
                    >
                      {def.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
                  </div>
                )}
                {def.type === "string" && (
                  <textarea 
                    value={step.parameters?.[def.name] ?? ""}
                    onChange={(e) => onUpdateParameter(def.name, e.target.value)}
                    className={cn(inputClasses, "resize-y min-h-[60px] max-h-[200px]")}
                    placeholder={`请输入${def.label}...`}
                  />
                )}
                {def.type === "number" && (
                  <div className="flex items-center gap-3">
                    <input 
                      type="range" 
                      min={0}
                      max={100}
                      step={1}
                      value={step.parameters?.[def.name] ?? 0}
                      onChange={(e) => onUpdateParameter(def.name, Number(e.target.value))}
                      className="flex-1 h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-900"
                    />
                    <input 
                      type="number" 
                      value={step.parameters?.[def.name] ?? 0}
                      onChange={(e) => onUpdateParameter(def.name, Number(e.target.value))}
                      className={cn(inputClasses, "w-20 text-center")}
                    />
                  </div>
                )}
                {def.type === "boolean" && (
                  <div className="flex items-center justify-between bg-zinc-50/50 border border-zinc-100 rounded-xl px-3 py-2">
                    <span className="text-[11px] md:text-xs text-zinc-600">{step.parameters?.[def.name] ? "已开启" : "已关闭"}</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={step.parameters?.[def.name] ?? false}
                        onChange={(e) => onUpdateParameter(def.name, e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-zinc-900 shadow-sm"></div>
                    </label>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
