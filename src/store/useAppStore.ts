import { create } from "zustand";
import { Message, WorkflowStep, Skill, WorkflowTemplate, ChatSession } from "../types";
import { mockMessages, mockSkills } from "../mock/data";

interface AppState {
  isMediaDrawerOpen: boolean;
  isTaskDrawerOpen: boolean;
  isSettingsDrawerOpen: boolean;
  isSkillPickerOpen: boolean;
  isHistoryDrawerOpen: boolean;
  
  messages: Message[];
  workflowSteps: WorkflowStep[];
  pastWorkflowSteps: WorkflowStep[][];
  futureWorkflowSteps: WorkflowStep[][];
  workflowTemplates: WorkflowTemplate[];
  selectedSkills: Skill[];
  currentModel: string;
  savedSessions: ChatSession[];
  
  setMediaDrawerOpen: (open: boolean) => void;
  setTaskDrawerOpen: (open: boolean) => void;
  setSettingsDrawerOpen: (open: boolean) => void;
  setSkillPickerOpen: (open: boolean) => void;
  setHistoryDrawerOpen: (open: boolean) => void;
  setCurrentModel: (model: string) => void;
  
  addMessage: (msg: Message) => void;
  setWorkflowSteps: (steps: WorkflowStep[]) => void;
  undoWorkflowSteps: () => void;
  redoWorkflowSteps: () => void;
  saveWorkflowTemplate: (name: string) => void;
  loadWorkflowTemplate: (templateId: string) => void;
  deleteWorkflowTemplate: (templateId: string) => void;
  toggleSelectedSkill: (skill: Skill) => void;
  clearSelectedSkills: () => void;
  
  saveCurrentSession: (title: string) => void;
  loadSession: (sessionId: string) => void;
  deleteSession: (sessionId: string) => void;
  startNewSession: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isMediaDrawerOpen: false,
  isTaskDrawerOpen: false,
  isSettingsDrawerOpen: false,
  isSkillPickerOpen: false,
  isHistoryDrawerOpen: false,
  
  messages: mockMessages,
  workflowSteps: [
    { ...mockSkills[0], stepId: "ws1" },
    { ...mockSkills[1], stepId: "ws2" },
    { ...mockSkills[2], stepId: "ws3" },
    { ...mockSkills[3], stepId: "ws4" },
  ],
  pastWorkflowSteps: [],
  futureWorkflowSteps: [],
  workflowTemplates: [
    {
      id: "tpl_1",
      name: "默认剧本生成流",
      steps: [
        { ...mockSkills[0], stepId: "ws1" },
        { ...mockSkills[1], stepId: "ws2" },
        { ...mockSkills[2], stepId: "ws3" },
        { ...mockSkills[3], stepId: "ws4" },
      ]
    }
  ],
  selectedSkills: [],
  currentModel: "Gemini 3.1 Pro",
  savedSessions: [],
  
  setMediaDrawerOpen: (open) => set({ isMediaDrawerOpen: open }),
  setTaskDrawerOpen: (open) => set({ isTaskDrawerOpen: open }),
  setSettingsDrawerOpen: (open) => set({ isSettingsDrawerOpen: open }),
  setSkillPickerOpen: (open) => set({ isSkillPickerOpen: open }),
  setHistoryDrawerOpen: (open) => set({ isHistoryDrawerOpen: open }),
  setCurrentModel: (model) => set({ currentModel: model }),
  
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setWorkflowSteps: (steps) => set((state) => ({ 
    pastWorkflowSteps: [...state.pastWorkflowSteps, state.workflowSteps],
    futureWorkflowSteps: [],
    workflowSteps: steps 
  })),
  undoWorkflowSteps: () => set((state) => {
    if (state.pastWorkflowSteps.length === 0) return state;
    const previous = state.pastWorkflowSteps[state.pastWorkflowSteps.length - 1];
    const newPast = state.pastWorkflowSteps.slice(0, -1);
    return {
      pastWorkflowSteps: newPast,
      futureWorkflowSteps: [state.workflowSteps, ...state.futureWorkflowSteps],
      workflowSteps: previous
    };
  }),
  redoWorkflowSteps: () => set((state) => {
    if (state.futureWorkflowSteps.length === 0) return state;
    const next = state.futureWorkflowSteps[0];
    const newFuture = state.futureWorkflowSteps.slice(1);
    return {
      pastWorkflowSteps: [...state.pastWorkflowSteps, state.workflowSteps],
      futureWorkflowSteps: newFuture,
      workflowSteps: next
    };
  }),
  
  saveWorkflowTemplate: (name) => set((state) => {
    const newTemplate: WorkflowTemplate = {
      id: `tpl_${Date.now()}`,
      name,
      steps: [...state.workflowSteps]
    };
    return { workflowTemplates: [...state.workflowTemplates, newTemplate] };
  }),
  
  loadWorkflowTemplate: (templateId) => set((state) => {
    const template = state.workflowTemplates.find(t => t.id === templateId);
    if (!template) return state;
    
    // Create new stepIds to avoid duplicate IDs if loaded multiple times
    const newSteps = template.steps.map(step => ({
      ...step,
      stepId: `ws_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }));
    
    return {
      pastWorkflowSteps: [...state.pastWorkflowSteps, state.workflowSteps],
      futureWorkflowSteps: [],
      workflowSteps: newSteps
    };
  }),
  
  deleteWorkflowTemplate: (templateId) => set((state) => ({
    workflowTemplates: state.workflowTemplates.filter(t => t.id !== templateId)
  })),
  
  toggleSelectedSkill: (skill) => set((state) => {
    const exists = state.selectedSkills.find(s => s.id === skill.id);
    if (exists) {
      return { selectedSkills: state.selectedSkills.filter(s => s.id !== skill.id) };
    } else {
      return { selectedSkills: [...state.selectedSkills, skill] };
    }
  }),
  clearSelectedSkills: () => set({ selectedSkills: [] }),
  
  saveCurrentSession: (title) => set((state) => {
    if (state.messages.length === 0) return state;
    const newSession: ChatSession = {
      id: `session_${Date.now()}`,
      title,
      messages: [...state.messages],
      updatedAt: Date.now()
    };
    return { savedSessions: [newSession, ...state.savedSessions] };
  }),
  
  loadSession: (sessionId) => set((state) => {
    const session = state.savedSessions.find(s => s.id === sessionId);
    if (!session) return state;
    return { messages: [...session.messages] };
  }),
  
  deleteSession: (sessionId) => set((state) => ({
    savedSessions: state.savedSessions.filter(s => s.id !== sessionId)
  })),
  
  startNewSession: () => set({ messages: [] }),
}));
