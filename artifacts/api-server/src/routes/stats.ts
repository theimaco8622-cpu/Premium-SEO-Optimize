import { Router, type IRouter } from "express";
import { db, leadsTable, testimonialsTable } from "@workspace/db";
import { GetSiteStatsResponse } from "@workspace/api-zod";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res): Promise<void> => {
  const leadsCount = await db.select({ count: sql<number>`count(*)` }).from(leadsTable);
  const total = Number(leadsCount[0]?.count ?? 0);

  // Static impressive stats seeded from business data + real leads
  const stats = {
    happyCustomers: 15000 + total,
    yearsExperience: 12,
    citiesServed: 150,
    successfulRelocations: 48000 + total,
  };
  res.json(GetSiteStatsResponse.parse(stats));
});

export default router;
