import { MemoryManager } from "./src/memory";



const memory = new MemoryManager();

const res=memory.logSession("user", "Hello, world!")

console.log(res);


