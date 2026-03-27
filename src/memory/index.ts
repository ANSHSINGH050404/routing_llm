import { z } from "zod";

interface ChatState {
    last_heartbeat: string;
    session_id: string;
}

class MemoryManager{
  private baseDir = "./memory";
  private dailyLogPath: string = "";
  private masterMemoryPath = "./MEMORY.md";
  private statePath = "./memory/heartbeat-state.json";

}
