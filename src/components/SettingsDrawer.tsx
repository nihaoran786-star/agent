import { Drawer } from "./Drawer";
import { useAppStore } from "../store/useAppStore";
import { Shield, Database, Key, Server, Cpu } from "lucide-react";

export function SettingsDrawer() {
  const { isSettingsDrawerOpen, setSettingsDrawerOpen, currentModel, setCurrentModel } = useAppStore();

  return (
    <Drawer
      isOpen={isSettingsDrawerOpen}
      onClose={() => setSettingsDrawerOpen(false)}
      side="bottom"
      title="模型设置"
    >
      <div className="p-4 flex flex-col h-full space-y-6">
        <div className="space-y-4">
          <SettingItem icon={<Server className="w-4 h-4" />} label="Provider">
            <select className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-lg focus:ring-zinc-900 focus:border-zinc-900 block w-full p-2.5 outline-none shadow-sm">
              <option>Google AI Studio</option>
              <option>OpenAI</option>
              <option>Anthropic</option>
            </select>
          </SettingItem>

          <SettingItem icon={<Cpu className="w-4 h-4" />} label="Model">
            <select 
              value={currentModel}
              onChange={(e) => setCurrentModel(e.target.value)}
              className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-lg focus:ring-zinc-900 focus:border-zinc-900 block w-full p-2.5 outline-none shadow-sm"
            >
              <option value="Gemini 3.1 Pro">Gemini 3.1 Pro</option>
              <option value="Gemini 2.5 Flash">Gemini 2.5 Flash</option>
              <option value="Gemini 2.5 Flash Image">Gemini 2.5 Flash Image</option>
            </select>
          </SettingItem>

          <SettingItem icon={<Key className="w-4 h-4" />} label="API Key">
            <input 
              type="password" 
              placeholder="••••••••••••••••" 
              className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-lg focus:ring-zinc-900 focus:border-zinc-900 block w-full p-2.5 outline-none shadow-sm"
            />
          </SettingItem>

          <SettingItem icon={<Database className="w-4 h-4" />} label="Base URL">
            <input 
              type="text" 
              placeholder="https://generativelanguage.googleapis.com" 
              className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-lg focus:ring-zinc-900 focus:border-zinc-900 block w-full p-2.5 outline-none shadow-sm"
            />
          </SettingItem>

          <div className="flex items-center justify-between p-3 bg-white border border-zinc-200 rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-zinc-900">安全模式</p>
                <p className="text-xs text-zinc-500">拦截敏感内容生成</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-900"></div>
            </label>
          </div>
        </div>
      </div>
    </Drawer>
  );
}

function SettingItem({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-zinc-400">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}
