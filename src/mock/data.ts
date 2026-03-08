import { Message, MediaItem, TaskItem, ScheduleItem, Skill } from "../types";

export const mockMessages: Message[] = [
  {
    id: "1",
    role: "user",
    type: "text",
    content: "帮我生成一个赛博朋克风格的短剧剧本，主角是一个名叫零的黑客。",
    timestamp: Date.now() - 1000 * 60 * 60,
  },
  {
    id: "2",
    role: "ai",
    type: "task",
    content: "已开始解析剧本需求",
    taskStatus: "completed",
    timestamp: Date.now() - 1000 * 60 * 55,
  },
  {
    id: "3",
    role: "ai",
    type: "text",
    content: "剧本大纲已生成。故事设定在 2077 年的新东京，零在一次潜入巨型企业数据库的任务中，发现了一个足以颠覆世界的秘密。接下来我将为你生成角色参考图。",
    timestamp: Date.now() - 1000 * 60 * 50,
  },
  {
    id: "4",
    role: "ai",
    type: "task",
    content: "角色参考图生成中...",
    taskStatus: "running",
    timestamp: Date.now() - 1000 * 60 * 45,
  },
  {
    id: "5",
    role: "ai",
    type: "media",
    content: "我准备了 3 张角色参考图，请查看：",
    timestamp: Date.now() - 1000 * 60 * 40,
    media: [
      {
        id: "m1",
        type: "image",
        url: "https://picsum.photos/seed/cyberpunk1/800/800",
        thumbnailUrl: "https://picsum.photos/seed/cyberpunk1/200/200",
        name: "零_设定图1.png",
        createdAt: Date.now(),
      },
      {
        id: "m2",
        type: "image",
        url: "https://picsum.photos/seed/cyberpunk2/800/800",
        thumbnailUrl: "https://picsum.photos/seed/cyberpunk2/200/200",
        name: "零_设定图2.png",
        createdAt: Date.now(),
      },
      {
        id: "m3",
        type: "image",
        url: "https://picsum.photos/seed/cyberpunk3/800/800",
        thumbnailUrl: "https://picsum.photos/seed/cyberpunk3/200/200",
        name: "零_设定图3.png",
        createdAt: Date.now(),
      },
    ],
  },
  {
    id: "6",
    role: "system",
    type: "system",
    content: "workflow 已附加到本次任务：剧本→风格→图片→视频",
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: "7",
    role: "ai",
    type: "task",
    content: "第 1 集分镜生成中",
    taskStatus: "running",
    timestamp: Date.now() - 1000 * 60 * 10,
  },
  {
    id: "8",
    role: "ai",
    type: "task",
    content: "视频生成失败，已停止后续步骤",
    taskStatus: "failed",
    timestamp: Date.now() - 1000 * 60 * 5,
  },
  {
    id: "9",
    role: "ai",
    type: "text",
    content: "我发现风格偏差，正在重试生成视频片段...",
    timestamp: Date.now() - 1000 * 60 * 2,
  },
  {
    id: "10",
    role: "ai",
    type: "media",
    content: "视频片段已重新生成，请预览：",
    timestamp: Date.now() - 1000 * 30,
    media: [
      {
        id: "m4",
        type: "video",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        thumbnailUrl: "https://picsum.photos/seed/video_cover/400/300",
        name: "第一集_片段1.mp4",
        size: "12.5 MB",
        createdAt: Date.now(),
      },
    ],
  },
];

export const mockMedia: MediaItem[] = [
  {
    id: "m1",
    type: "image",
    url: "https://picsum.photos/seed/cyberpunk1/800/800",
    thumbnailUrl: "https://picsum.photos/seed/cyberpunk1/200/200",
    name: "零_设定图1.png",
    createdAt: Date.now(),
  },
  {
    id: "m2",
    type: "image",
    url: "https://picsum.photos/seed/cyberpunk2/800/800",
    thumbnailUrl: "https://picsum.photos/seed/cyberpunk2/200/200",
    name: "零_设定图2.png",
    createdAt: Date.now(),
  },
  {
    id: "m3",
    type: "image",
    url: "https://picsum.photos/seed/cyberpunk3/800/800",
    thumbnailUrl: "https://picsum.photos/seed/cyberpunk3/200/200",
    name: "零_设定图3.png",
    createdAt: Date.now(),
  },
  {
    id: "m4",
    type: "video",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://picsum.photos/seed/video_cover/400/300",
    name: "第一集_片段1.mp4",
    size: "12.5 MB",
    createdAt: Date.now() - 100000,
  },
  {
    id: "m5",
    type: "file",
    url: "#",
    name: "赛博朋克短剧剧本_v1.docx",
    size: "245 KB",
    createdAt: Date.now() - 200000,
  },
];

export const mockTasks: TaskItem[] = [
  { 
    id: "t1", 
    title: "生成角色参考图", 
    status: "completed", 
    updatedAt: Date.now() - 1000 * 60 * 40,
    startedAt: Date.now() - 1000 * 60 * 45,
    endedAt: Date.now() - 1000 * 60 * 40,
    logs: [
      "[INFO] 开始解析角色设定：零，黑客，赛博朋克风格",
      "[INFO] 正在生成提示词...",
      "[INFO] 提示词生成完毕：A cyberpunk hacker named Zero, neon lights, high tech...",
      "[INFO] 调用图像生成模型...",
      "[SUCCESS] 成功生成 3 张参考图"
    ]
  },
  { 
    id: "t2", 
    title: "生成第1集分镜", 
    status: "failed", 
    updatedAt: Date.now() - 1000 * 60 * 5,
    startedAt: Date.now() - 1000 * 60 * 10,
    endedAt: Date.now() - 1000 * 60 * 5,
    logs: [
      "[INFO] 加载剧本大纲...",
      "[INFO] 开始拆分镜头...",
      "[INFO] 正在生成镜头 1-5...",
      "[ERROR] 视频生成服务响应超时 (Error Code: 504)",
      "[ERROR] 任务执行失败，已终止后续步骤"
    ]
  },
  { 
    id: "t3", 
    title: "重新生成视频片段", 
    status: "running", 
    updatedAt: Date.now() - 1000 * 30,
    startedAt: Date.now() - 1000 * 60 * 1,
    logs: [
      "[INFO] 接收到重试指令",
      "[INFO] 正在调整风格参数...",
      "[INFO] 重新提交视频生成请求...",
      "[INFO] 正在渲染帧 (45%)..."
    ]
  },
];

export const mockSchedules: ScheduleItem[] = [
  { id: "s1", name: "每日清理临时文件", nextRunAt: Date.now() + 1000 * 60 * 60 * 12, status: "active" },
  { id: "s2", name: "同步云盘素材", nextRunAt: Date.now() + 1000 * 60 * 60 * 2, status: "paused" },
];

export const mockSkills: Skill[] = [
  { 
    id: "sk1", 
    name: "剧本解析", 
    description: "将大纲转化为分镜头剧本", 
    icon: "FileText",
    parameterDefs: [
      { name: "model", label: "模型", type: "select", options: ["Gemini 3.1 Pro", "Gemini 2.5 Flash"], defaultValue: "Gemini 3.1 Pro" },
      { name: "temperature", label: "创造力 (Temperature)", type: "number", defaultValue: 0.7 },
    ]
  },
  { 
    id: "sk2", 
    name: "风格设定", 
    description: "生成统一的视觉风格参考", 
    icon: "Palette",
    parameterDefs: [
      { name: "style", label: "视觉风格", type: "select", options: ["赛博朋克", "水墨武侠", "日式动漫", "写实电影"], defaultValue: "赛博朋克" },
    ]
  },
  { 
    id: "sk3", 
    name: "图片生成", 
    description: "根据提示词生成高质量图片", 
    icon: "Image",
    parameterDefs: [
      { name: "model", label: "模型", type: "select", options: ["Gemini 2.5 Flash Image", "Imagen 3"], defaultValue: "Gemini 2.5 Flash Image" },
      { name: "aspectRatio", label: "宽高比", type: "select", options: ["16:9", "9:16", "1:1"], defaultValue: "16:9" },
    ]
  },
  { 
    id: "sk4", 
    name: "视频生成", 
    description: "将图片转化为动态视频", 
    icon: "Video",
    parameterDefs: [
      { name: "model", label: "模型", type: "select", options: ["Veo 3.1 Fast", "Veo 3.1"], defaultValue: "Veo 3.1 Fast" },
      { name: "motion", label: "运动幅度", type: "number", defaultValue: 5 },
    ]
  },
  { id: "sk5", name: "一致性检测", description: "检查角色和场景的连贯性", icon: "CheckCircle" },
  { 
    id: "sk6", 
    name: "配音生成", 
    description: "为角色生成 AI 语音", 
    icon: "Mic",
    parameterDefs: [
      { name: "voice", label: "音色", type: "select", options: ["Zephyr", "Puck", "Charon", "Kore", "Fenrir"], defaultValue: "Zephyr" },
    ]
  },
];
