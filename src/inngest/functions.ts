import { inngest } from "./client";
import {
  openai,
  gemini,
  createAgent,
} from "@inngest/agent-kit";
export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event }) => {
     const codeAgent = createAgent({
       name: "code-agent",
       system:
         "You are an expert next.js developer. You write a readable, maintainable code. You write simple next.js and react snippets",
       model: gemini({ model: "gemini-2.5-flash" }),
     });
    const { output } = await codeAgent.run(
      `Write the following snippet: ${event.data.value}`,
    );
    return { output };
  },
);
