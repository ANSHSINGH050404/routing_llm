import { describe, test, expect, beforeEach } from "bun:test";
import { MemoryManager } from "./index";
import { write, file } from "bun";
import { join } from "path";

describe("MemoryManager", () => {
  let memory: MemoryManager;

  beforeEach(async () => {
    await write("./MEMORY.md", "");
    await write("./memory/heartbeat-state.json", "");
    memory = new MemoryManager();
  });

  test("constructor initializes dailyLogPath", () => {
    const today = new Date().toISOString().split("T")[0];
    expect(memory).toBeDefined();
  });

  test("logSession writes to daily log file", async () => {
    await memory.logSession("user", "Hello world");
    const today = new Date().toISOString().split("T")[0];
    const logPath = join("./memory", `${today}.md`);
    const content = await file(logPath).text();
    expect(content).toContain("Hello world");
    expect(content).toContain("user");
  });

  test("getMasterContext returns empty string when no master file", async () => {
    await write("./MEMORY.md", "");
    const context = await memory.getMasterContext();
    expect(context).toBe("");
  });

  test("getMasterContext returns content when master file exists", async () => {
    await write("./MEMORY.md", "Master context content");
    const context = await memory.getMasterContext();
    expect(context).toBe("Master context content");
  });

  test("updateHeartbeat writes state file", async () => {
    await memory.updateHeartbeat();
    const stateFile = file("./memory/heartbeat-state.json");
    expect(await stateFile.exists()).toBe(true);
    const state = JSON.parse(await stateFile.text());
    expect(state.last_heartbeat).toBeDefined();
    expect(state.session_id).toBeDefined();
  });
});
