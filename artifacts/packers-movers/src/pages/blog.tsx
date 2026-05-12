import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetBlogPosts, useGetBlogPost } from "@workspace/api-client-react";
import { useState } from "react";
import { FaArrowRight, FaCalendar, FaTag, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const categories = ["All", "Tips & Advice", "Packing Tips", "Office Moving", "Vehicle Transport"];

export function Blog() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data, isLoading } = useGetBlogPosts({ page, limit: 9, category });

  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">Blog</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-3">Moving Tips & Insights</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">Expert advice, how-to guides, and industry insights from India's most trusted movers.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-20 bg-background">
        <div className="container">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setCategory(cat === "All" ? undefined : cat); setPage(1); }}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${category === (cat === "All" ? undefined : cat) ? "bg-primary text-white shadow-md" : "bg-slate-100 text-muted-foreground hover:bg-slate-200"}`}
                data-testid={`button-category-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden border animate-pulse">
                  <div className="h-44 bg-muted" />
                  <div className="p-5 space-y-3"><div className="h-3 bg-muted rounded w-1/3" /><div className="h-4 bg-muted rounded" /><div className="h-3 bg-muted rounded w-3/4" /></div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div initial="hidden" animate="visible" variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data?.posts.map(post => (
                <motion.div key={post.id} variants={fadeUp} whileHover={{ y: -5 }} className="group bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-lg transition-all duration-300" data-testid={`card-blog-${post.id}`}>
                  <div className="overflow-hidden h-48 relative">
                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    <div className="absolute top-3 left-3">
                      <span className="bg-secondary text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <FaTag className="text-[8px]" /> {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                      <FaCalendar className="text-xs" />
                      {new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </div>
                    <h3 className="font-bold text-primary mb-2 line-clamp-2 leading-snug text-sm">{post.title}</h3>
                    <p className="text-muted-foreground text-xs mb-4 line-clamp-2">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-secondary text-xs font-bold hover:gap-2 transition-all">
                      Read More <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {data && data.total > 9 && (
            <div className="flex justify-center gap-3 mt-10">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="w-9 h-9 rounded-full border-2 border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white disabled:opacity-40 transition-colors text-primary disabled:cursor-not-allowed">
                <FaChevronLeft className="text-xs" />
              </button>
              <span className="flex items-center text-sm text-muted-foreground px-2">Page {page} of {Math.ceil(data.total / 9)}</span>
              <button disabled={page >= Math.ceil(data.total / 9)} onClick={() => setPage(p => p + 1)} className="w-9 h-9 rounded-full border-2 border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white disabled:opacity-40 transition-colors text-primary disabled:cursor-not-allowed">
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const { data: post, isLoading } = useGetBlogPost(params?.slug ?? "", { query: { enabled: !!params?.slug } });

  if (isLoading) return (
    <div className="container py-16 max-w-3xl animate-pulse">
      <div className="h-7 bg-muted rounded mb-4 w-3/4" />
      <div className="h-56 bg-muted rounded-2xl mb-8" />
      <div className="space-y-3">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-4 bg-muted rounded" />)}</div>
    </div>
  );

  if (!post) return <div className="container py-16 text-center"><p className="text-muted-foreground">Post not found.</p></div>;

  return (
    <div className="w-full">
      <section className="bg-primary py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 max-w-3xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-2 mb-4 text-white/60 text-sm">
              <Link href="/blog" className="hover:text-secondary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-secondary">{post.category}</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-2xl sm:text-4xl font-extrabold text-white mb-3 leading-tight">{post.title}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-xs sm:text-sm flex items-center gap-2">
              <FaCalendar className="text-secondary" />
              {new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · SwiftMove Editorial Team
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 sm:py-14 bg-background">
        <div className="container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <img src={post.featuredImage} alt={post.title} className="w-full h-52 sm:h-72 object-cover rounded-2xl shadow-xl mb-8" loading="lazy" />
            <div className="prose prose-sm sm:prose-base max-w-none">
              {post.content.split(". ").map((sentence, i) => (
                <p key={i} className="mb-4 text-muted-foreground leading-relaxed text-sm sm:text-base">{sentence}{sentence.endsWith(".") ? "" : "."}</p>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t flex flex-wrap gap-3 items-center justify-between">
              <Button variant="outline" size="sm" asChild>
                <Link href="/blog"><FaChevronLeft className="mr-1 text-xs" /> Back to Blog</Link>
              </Button>
              <Button className="bg-secondary hover:bg-secondary/90 text-sm font-bold rounded-xl" asChild>
                <Link href="/get-quote">Get Free Quote <FaArrowRight className="ml-2 text-xs" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
