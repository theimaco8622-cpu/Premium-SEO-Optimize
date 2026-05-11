import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, blogPostsTable } from "@workspace/db";
import {
  CreateBlogPostBody,
  GetBlogPostParams,
  UpdateBlogPostParams,
  UpdateBlogPostBody,
  UpdateBlogPostResponse,
  GetBlogPostResponse,
  GetBlogPostsQueryParams,
  DeleteBlogPostParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/blog", async (req, res): Promise<void> => {
  const query = GetBlogPostsQueryParams.safeParse(req.query);
  const page = Number(query.data?.page ?? 1);
  const limit = Number(query.data?.limit ?? 9);
  const offset = (page - 1) * limit;

  let posts = await db.select().from(blogPostsTable).where(eq(blogPostsTable.published, true)).orderBy(desc(blogPostsTable.createdAt));
  if (query.data?.category) {
    posts = posts.filter(p => p.category === query.data!.category);
  }
  const total = posts.length;
  const paginated = posts.slice(offset, offset + limit);

  res.json({
    posts: paginated.map(p => ({ ...p, createdAt: p.createdAt.toISOString() })),
    total,
    page,
    limit,
  });
});

router.post("/blog", async (req, res): Promise<void> => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [post] = await db.insert(blogPostsTable).values(parsed.data).returning();
  res.status(201).json({ ...post, createdAt: post.createdAt.toISOString() });
});

router.get("/blog/:slug", async (req, res): Promise<void> => {
  const params = GetBlogPostParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const [post] = await db.select().from(blogPostsTable).where(eq(blogPostsTable.slug, params.data.slug));
  if (!post) { res.status(404).json({ error: "Blog post not found" }); return; }
  res.json(GetBlogPostResponse.parse({ ...post, createdAt: post.createdAt.toISOString() }));
});

router.patch("/blog/:slug", async (req, res): Promise<void> => {
  const params = UpdateBlogPostParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const parsed = UpdateBlogPostBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: parsed.error.message }); return; }
  const [post] = await db.update(blogPostsTable).set(parsed.data).where(eq(blogPostsTable.slug, params.data.slug)).returning();
  if (!post) { res.status(404).json({ error: "Blog post not found" }); return; }
  res.json(UpdateBlogPostResponse.parse({ ...post, createdAt: post.createdAt.toISOString() }));
});

router.delete("/blog/:slug", async (req, res): Promise<void> => {
  const params = DeleteBlogPostParams.safeParse(req.params);
  if (!params.success) { res.status(400).json({ error: params.error.message }); return; }
  const [post] = await db.delete(blogPostsTable).where(eq(blogPostsTable.slug, params.data.slug)).returning();
  if (!post) { res.status(404).json({ error: "Blog post not found" }); return; }
  res.sendStatus(204);
});

export default router;
