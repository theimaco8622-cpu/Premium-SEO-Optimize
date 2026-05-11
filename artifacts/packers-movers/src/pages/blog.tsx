import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetBlogPosts, useGetBlogPost } from "@workspace/api-client-react";
import { useState } from "react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export function Blog() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState<string | undefined>(undefined);
  const { data, isLoading } = useGetBlogPosts({ page, limit: 9, category });

  const categories = ["All", "Tips & Advice", "Packing Tips", "Office Moving", "Vehicle Transport"];

  return (
    <div className="w-full">
      <section className="bg-primary py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-6">Blog</Badge></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold text-white mb-6">Moving Tips & Insights</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg max-w-2xl mx-auto">Expert advice, how-to guides, and industry insights from India's most trusted movers.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map(cat => (
              <Button key={cat} variant={category === (cat === "All" ? undefined : cat) ? "default" : "outline"} size="sm" onClick={() => { setCategory(cat === "All" ? undefined : cat); setPage(1); }} className={category === (cat === "All" ? undefined : cat) ? "bg-primary" : ""} data-testid={`button-category-${cat}`}>
                {cat}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border animate-pulse">
                  <div className="h-52 bg-muted" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-muted rounded w-1/3" />
                    <div className="h-5 bg-muted rounded" />
                    <div className="h-4 bg-muted rounded w-3/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div initial="hidden" animate="visible" variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {data?.posts.map(post => (
                <motion.div key={post.id} variants={fadeUp} whileHover={{ y: -6 }} className="group bg-card rounded-2xl overflow-hidden border shadow-sm hover:shadow-lg transition-all" data-testid={`card-blog-${post.id}`}>
                  <div className="overflow-hidden h-52">
                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Tag className="h-3 w-3" />{post.category}</span>
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                    </div>
                    <h3 className="font-bold text-primary mb-3 line-clamp-2 leading-snug">{post.title}</h3>
                    <p className="text-muted-foreground text-sm mb-5 line-clamp-2">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-secondary text-sm font-semibold hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {data && data.total > 9 && (
            <div className="flex justify-center gap-4 mt-12">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage(p => p - 1)} data-testid="button-prev-page">Previous</Button>
              <span className="flex items-center text-sm text-muted-foreground">Page {page} of {Math.ceil(data.total / 9)}</span>
              <Button variant="outline" disabled={page >= Math.ceil(data.total / 9)} onClick={() => setPage(p => p + 1)} data-testid="button-next-page">Next</Button>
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
    <div className="container py-24 max-w-3xl animate-pulse">
      <div className="h-8 bg-muted rounded mb-4 w-3/4" />
      <div className="h-64 bg-muted rounded-2xl mb-8" />
      <div className="space-y-3">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-4 bg-muted rounded" />)}</div>
    </div>
  );

  if (!post) return <div className="container py-24 text-center"><p className="text-muted-foreground">Post not found.</p></div>;

  return (
    <div className="w-full">
      <section className="bg-primary py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6 text-white/60 text-sm">
              <Link href="/blog" className="hover:text-secondary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-secondary">{post.category}</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-4">{post.title}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/60 text-sm">
              {new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · SwiftMove Editorial Team
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <img src={post.featuredImage} alt={post.title} className="w-full h-80 object-cover rounded-3xl shadow-xl mb-12" />
            <div className="prose prose-lg max-w-none text-foreground">
              {post.content.split(". ").map((sentence, i) => (
                <p key={i} className="mb-4 text-muted-foreground leading-relaxed">{sentence}{sentence.endsWith(".") ? "" : "."}</p>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t flex justify-between items-center">
              <Button variant="outline" asChild><Link href="/blog">Back to Blog</Link></Button>
              <Button className="bg-secondary hover:bg-secondary/90" asChild><Link href="/get-quote">Get Free Quote</Link></Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
