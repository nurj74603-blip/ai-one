
import { Hono } from "hono";

type Bindings = {
  AI: Ai;
};

const app = new Hono<{ Bindings: Bindings }>();

app.get("/api/", (c) => {
  return c.json({ name: "ONE AI", status: "online" });
});

app.post("/api/chat", async (c) => {
  try {
    const body = await c.req.json<{ message?: string }>();

    if (!body.message || typeof body.message !== "string") {
      return c.json({ error: "Please enter a message." }, 400);
    }

    const result = await c.env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: [
          {
            role: "system",
            content: "You are ONE AI, a helpful multilingual AI assistant. Reply in the user's language."
          },
          {
            role: "user",
            content: body.message
          }
        ]
      }
    );

    return c.json({ reply: result.response });
  } catch (error) {
    return c.json(
      { error: "AI service error. Please try again." },
      500
    );
  }
});

export default app;
