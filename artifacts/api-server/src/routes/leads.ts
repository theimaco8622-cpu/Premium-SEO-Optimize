import { Router, type IRouter } from "express";
import { desc, eq, sql } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import {
  CreateLeadBody,
  GetLeadParams,
  UpdateLeadStatusParams,
  UpdateLeadStatusBody,
  GetLeadResponse,
  GetLeadsResponse,
  UpdateLeadStatusResponse,
  GetLeadStatsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/leads", async (_req, res): Promise<void> => {
  const leads = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
  res.json(GetLeadsResponse.parse(leads.map(l => ({ ...l, createdAt: l.createdAt.toISOString() }))));
});

router.post("/leads", async (req, res): Promise<void> => {
  const parsed = CreateLeadBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [lead] = await db.insert(leadsTable).values(parsed.data).returning();
  res.status(201).json(GetLeadResponse.parse({ ...lead, createdAt: lead.createdAt.toISOString() }));
});

router.get("/leads/stats/summary", async (_req, res): Promise<void> => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const rows = await db.select({ status: leadsTable.status, count: sql<number>`count(*)` }).from(leadsTable).groupBy(leadsTable.status);
  const thisMonthRows = await db.select({ count: sql<number>`count(*)` }).from(leadsTable).where(sql`created_at >= ${startOfMonth.toISOString()}`);
  const total = rows.reduce((acc, r) => acc + Number(r.count), 0);
  const get = (status: string) => Number(rows.find(r => r.status === status)?.count ?? 0);
  const stats = {
    total,
    new: get("new"),
    contacted: get("contacted"),
    converted: get("converted"),
    closed: get("closed"),
    thisMonth: Number(thisMonthRows[0]?.count ?? 0),
  };
  res.json(GetLeadStatsResponse.parse(stats));
});

router.get("/leads/:id", async (req, res): Promise<void> => {
  const params = GetLeadParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const [lead] = await db.select().from(leadsTable).where(eq(leadsTable.id, params.data.id));
  if (!lead) { res.status(404).json({ error: "Lead not found" }); return; }
  res.json(GetLeadResponse.parse({ ...lead, createdAt: lead.createdAt.toISOString() }));
});

router.patch("/leads/:id", async (req, res): Promise<void> => {
  const params = UpdateLeadStatusParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const parsed = UpdateLeadStatusBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [lead] = await db.update(leadsTable).set(parsed.data).where(eq(leadsTable.id, params.data.id)).returning();
  if (!lead) { res.status(404).json({ error: "Lead not found" }); return; }
  res.json(UpdateLeadStatusResponse.parse({ ...lead, createdAt: lead.createdAt.toISOString() }));
});

export default router;
