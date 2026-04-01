import { LLMFactory } from "./src/llm/Provide";
import { MemoryManager } from "./src/memory";


const chat = await LLMFactory.chat("gemini", "what is 2-2", "");


console.log(chat)
