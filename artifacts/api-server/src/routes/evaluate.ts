import { Router, type IRouter } from "express";
import { anthropic } from "@workspace/integrations-anthropic-ai";

const router: IRouter = Router();

const TIMEOUT_MS = 15_000;

router.post("/evaluate", async (req, res) => {
  const { question, userAnswer, modelAnswer, element, workTitle } = req.body;

  if (!question || !userAnswer || !modelAnswer || !element || !workTitle) {
    res.status(400).json({ error: "Missing required fields" });
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const message = await anthropic.messages.create(
      {
        model: "claude-sonnet-4-6",
        max_tokens: 800,
        messages: [
          {
            role: "user",
            content: `You are an expert A-Level Music examiner evaluating a student's flashcard answer.

Set Work: ${workTitle}
Element: ${element}
Question/Prompt: ${question}

Model Answer (from the revision grid): ${modelAnswer}

Student's Answer: ${userAnswer}

Evaluate the student's answer ONLY against the facts provided in the model answer above. Do not introduce any musical facts that are not in the model answer. Be encouraging but accurate.

Respond with a JSON object in exactly this format:
{
  "result": "correct" | "partially_correct" | "incorrect",
  "score": <number 0-10>,
  "feedback": "<detailed feedback explaining what was right, what was wrong, and why, in 2-4 sentences>",
  "modelAnswer": "<the ideal model answer, restated clearly>"
}

Scoring guide:
- correct (8-10): Student covered the key facts accurately
- partially_correct (4-7): Student got some facts right but missed important points or was vague
- incorrect (0-3): Student's answer was wrong, missing, or significantly off

Only output the JSON object, nothing else.`,
          },
        ],
      },
      { signal: controller.signal }
    );

    clearTimeout(timer);

    const content = message.content[0];
    if (content.type !== "text") {
      res.status(500).json({ error: "Unexpected response from AI" });
      return;
    }

    let parsed;
    try {
      const text = content.text.trim();
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("No JSON found");
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      res.status(500).json({ error: "Failed to parse AI response" });
      return;
    }

    res.json({
      result: parsed.result || "incorrect",
      score: typeof parsed.score === "number" ? parsed.score : 5,
      feedback: parsed.feedback || "No feedback available.",
      modelAnswer: parsed.modelAnswer || modelAnswer,
    });
  } catch (error: unknown) {
    clearTimeout(timer);
    if (
      error instanceof Error &&
      (error.name === "AbortError" || error.message?.includes("abort"))
    ) {
      res.status(504).json({ error: "Request timed out" });
      return;
    }
    console.error("Evaluate error:", error);
    res.status(500).json({ error: "Failed to evaluate answer" });
  }
});

export default router;
