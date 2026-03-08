import { MobileHeader } from "../components/MobileHeader";
import { ChatMessageList } from "../components/ChatMessageList";
import { Composer } from "../components/Composer";
import { MediaDrawer } from "../components/MediaDrawer";
import { TaskDrawer } from "../components/TaskDrawer";
import { SettingsDrawer } from "../components/SettingsDrawer";
import { SkillPicker } from "../components/SkillPicker";
import { HistoryDrawer } from "../components/HistoryDrawer";
import { useAppStore } from "../store/useAppStore";

export function HomePage() {
  const { messages } = useAppStore();

  return (
    <div className="flex flex-col h-[100dvh] bg-dynamic-gradient text-zinc-900 overflow-hidden font-sans relative">
      <div className="relative z-10 flex flex-col h-full">
        <MobileHeader />
        
        <main className="flex-1 flex flex-col relative overflow-hidden">
          <ChatMessageList messages={messages} />
          <Composer />
        </main>
      </div>

      {/* Drawers */}
      <HistoryDrawer />
      <MediaDrawer />
      <TaskDrawer />
      <SettingsDrawer />
      <SkillPicker />
    </div>
  );
}
