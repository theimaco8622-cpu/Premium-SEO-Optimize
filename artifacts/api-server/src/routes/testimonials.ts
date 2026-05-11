import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, testimonialsTable } from "@workspace/db";
import {
  CreateTestimonialBody,
  UpdateTestimonialParams,
  UpdateTestimonialBody,
  UpdateTestimonialResponse,
  GetTestimonialsResponse,
  DeleteTestimonialParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/testimonials", async (_req, res): Promise<void> => {
  const testimonials = await db.select().from(testimonialsTable).where(eq(testimonialsTable.approved, true)).orderBy(desc(testimonialsTable.createdAt));
  res.json(GetTestimonialsResponse.parse(testimonials.map(t => ({ ...t, createdAt: t.createdAt.toISOString() }))));
});

router.post("/testimonials", async (req, res): Promise<void> => {
  const parsed = CreateTestimonialBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [t] = await db.insert(testimonialsTable).values(parsed.data).returning();
  res.status(201).json({ ...t, createdAt: t.createdAt.toISOString() });
});

router.patch("/testimonials/:id", async (req, res): Promise<void> => {
  const params = UpdateTestimonialParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const parsed = UpdateTestimonialBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [t] = await db.update(testimonialsTable).set(parsed.data).where(eq(testimonialsTable.id, params.data.id)).returning();
  if (!t) { res.status(404).json({ error: "Testimonial not found" }); return; }
  res.json(UpdateTestimonialResponse.parse({ ...t, createdAt: t.createdAt.toISOString() }));
});

router.delete("/testimonials/:id", async (req, res): Promise<void> => {
  const params = DeleteTestimonialParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const [t] = await db.delete(testimonialsTable).where(eq(testimonialsTable.id, params.data.id)).returning();
  if (!t) { res.status(404).json({ error: "Testimonial not found" }); return; }
  res.sendStatus(204);
});

export default router;
