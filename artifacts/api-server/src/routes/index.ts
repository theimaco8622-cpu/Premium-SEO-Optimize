import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import testimonialsRouter from "./testimonials";
import blogRouter from "./blog";
import faqsRouter from "./faqs";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(testimonialsRouter);
router.use(blogRouter);
router.use(faqsRouter);
router.use(statsRouter);

export default router;
