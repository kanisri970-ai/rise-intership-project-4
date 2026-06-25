import { Router } from "express";
import { db } from "@workspace/db";
import { visitorStats } from "@workspace/db";
import { GetVisitorCountResponse, TrackVisitResponse } from "@workspace/api-zod";
import { eq, sql } from "drizzle-orm";

const router = Router();

// GET /api/visitors/count — return total and today's count
router.get("/visitors/count", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const rows = await db.select().from(visitorStats);
    const total = rows.reduce((sum, r) => sum + r.count, 0);
    const todayRow = rows.find((r) => r.visitDate === today);
    const todayCount = todayRow?.count ?? 0;

    const result = GetVisitorCountResponse.parse({ total, today: todayCount });
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to get visitor count");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /api/visitors/track — increment today's visitor count
router.post("/visitors/track", async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    // Upsert today's row
    await db
      .insert(visitorStats)
      .values({ visitDate: today, count: 1 })
      .onConflictDoUpdate({
        target: visitorStats.visitDate,
        set: {
          count: sql`${visitorStats.count} + 1`,
          updatedAt: new Date(),
        },
      });

    const rows = await db.select().from(visitorStats);
    const total = rows.reduce((sum, r) => sum + r.count, 0);
    const todayRow = rows.find((r) => r.visitDate === today);
    const todayCount = todayRow?.count ?? 0;

    const result = TrackVisitResponse.parse({ total, today: todayCount });
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to track visit");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
