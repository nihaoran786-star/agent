export type MessageType = "text" | "task" | "media" | "system";

export interface Message {
  id: string;
  role: "user" | "ai" | "system";
  type: MessageType;
  content: string;
  timestamp: number;
  // For task messages
  taskStatus?: "pending" | "running" | "completed" | "failed" | "stopped";
  // For media messages
  media?: MediaItem[];
}

export interface MediaItem {
  id: string;
  type: "image" | "video" | "file";
  url: string;
  thumbnailUrl?: string;
  name: string;
  size?: string;
  createdAt: number;
}

export interface TaskItem {
  id: string;
  title: string;
  status: "pending" | "running" | "completed" | "failed";
  updatedAt: number;
  startedAt?: number;
  endedAt?: number;
  logs?: string[];
}

export interface ScheduleItem {
  id: string;
  name: string;
  nextRunAt: number;
  status: "active" | "paused";
}

export interface ParameterDef {
  name: string;
  label: string;
  type: "string" | "number" | "boolean" | "select";
  options?: string[];
  defaultValue: any;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  parameterDefs?: ParameterDef[];
}

export interface WorkflowStep extends Skill {
  stepId: string;
  parameters?: Record<string, any>;
}

export interface WorkflowTemplate {
  id: string;
  name: string;
  steps: WorkflowStep[];
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}
