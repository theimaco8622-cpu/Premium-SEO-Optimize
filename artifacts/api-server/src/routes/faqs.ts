import { Router, type IRouter } from "express";
import { asc, eq } from "drizzle-orm";
import { db, faqsTable } from "@workspace/db";
import {
  CreateFaqBody,
  UpdateFaqParams,
  UpdateFaqBody,
  UpdateFaqResponse,
  GetFaqsResponse,
  GetFaqsQueryParams,
  DeleteFaqParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/faqs", async (req, res): Promise<void> => {
  const query = GetFaqsQueryParams.safeParse(req.query);
  let faqs = await db.select().from(faqsTable).orderBy(asc(faqsTable.order));
  if (query.data?.category) {
    faqs = faqs.filter(f => f.category === query.data!.category);
  }
  res.json(GetFaqsResponse.parse(faqs));
});

router.post("/faqs", async (req, res): Promise<void> => {
  const parsed = CreateFaqBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [faq] = await db.insert(faqsTable).values(parsed.data).returning();
  res.status(201).json(faq);
});

router.patch("/faqs/:id", async (req, res): Promise<void> => {
  const params = UpdateFaqParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const parsed = UpdateFaqBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [faq] = await db.update(faqsTable).set(parsed.data).where(eq(faqsTable.id, params.data.id)).returning();
  if (!faq) { res.status(404).json({ error: "FAQ not found" }); return; }
  res.json(UpdateFaqResponse.parse(faq));
});

router.delete("/faqs/:id", async (req, res): Promise<void> => {
  const params = DeleteFaqParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const [faq] = await db.delete(faqsTable).where(eq(faqsTable.id, params.data.id)).returning();
  if (!faq) { res.status(404).json({ error: "FAQ not found" }); return; }
  res.sendStatus(204);
});

export default router;
