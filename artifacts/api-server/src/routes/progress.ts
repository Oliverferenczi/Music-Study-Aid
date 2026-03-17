import { Router } from "express";
import { db, userProgressTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const progressRouter = Router();

progressRouter.get("/progress", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const userId = req.user.id;
  const rows = await db
    .select()
    .from(userProgressTable)
    .where(eq(userProgressTable.userId, userId));
  const progress = rows[0]?.progress ?? {};
  res.json({ progress });
});

progressRouter.put("/progress", async (req, res) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  const userId = req.user.id;
  const { progress } = req.body as { progress: Record<string, unknown> };
  await db
    .insert(userProgressTable)
    .values({ userId, progress })
    .onConflictDoUpdate({
      target: userProgressTable.userId,
      set: { progress, updatedAt: new Date() },
    });
  res.json({ progress });
});

export default progressRouter;
