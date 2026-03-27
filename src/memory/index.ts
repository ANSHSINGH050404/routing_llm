import { join } from "path";
import { write, file } from "bun";

interface ChatState {
  last_heartbeat: string;
  session_id: string;
}

export class MemoryManager {
  private baseDir = "./memory";
  private dailyLogPath: string;
  private masterMemoryPath = "./MEMORY.md";
  private statePath = "./memory/heartbeat-state.json";

  constructor() {
    console.log("constructor called");

    const today = new Date().toISOString().split("T")[0];
    this.dailyLogPath = join(this.baseDir, `${today}.md`);
  }

  async logSession(role: string, content: string) {
    const timestamp = new Date().toLocaleTimeString();
    const entry = `\n### [${timestamp}] ${role}\n${content}\n`;
    const existing = await file(this.dailyLogPath).exists() 
      ? await file(this.dailyLogPath).text() 
      : "";
    await write(this.dailyLogPath, existing + entry);
  }

  async getMasterContext(): Promise<string> {
    const master = file(this.masterMemoryPath);
    return await master.exists() ? await master.text() : "";
  }

  async updateHeartbeat() {
    const state: ChatState = {
      last_heartbeat: new Date().toISOString(),
      session_id: crypto.randomUUID()
    };
    await write(this.statePath, JSON.stringify(state, null, 2));
  }
}
