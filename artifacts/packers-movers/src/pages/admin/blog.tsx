import { useState } from "react";
import { useGetBlogPosts, useCreateBlogPost, useDeleteBlogPost } from "@workspace/api-client-react";
import { getGetBlogPostsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Eye } from "lucide-react";

export function AdminBlog() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetBlogPosts({ page: 1, limit: 50 });
  const createPost = useCreateBlogPost();
  const deletePost = useDeleteBlogPost();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "", category: "Tips & Advice",
    featuredImage: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800&q=80", published: true,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    createPost.mutate({ data: form }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetBlogPostsQueryKey() });
        toast({ title: "Blog post created!" });
        setOpen(false);
        setForm({ title: "", slug: "", excerpt: "", content: "", category: "Tips & Advice", featuredImage: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800&q=80", published: true });
      }
    });
  };

  const handleDelete = (slug: string) => {
    deletePost.mutate({ slug }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetBlogPostsQueryKey() });
        toast({ title: "Post deleted" });
      }
    });
  };

  const autoSlug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Blog Posts</h1>
          <p className="text-muted-foreground">Create and manage blog articles.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary" data-testid="button-new-post"><Plus className="mr-2 h-4 w-4" /> New Post</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Blog Post</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4" data-testid="form-create-post">
              <div>
                <label className="text-sm font-medium mb-1 block">Title</label>
                <Input placeholder="Post title" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value, slug: autoSlug(e.target.value) })} data-testid="input-post-title" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">URL Slug</label>
                <Input placeholder="url-slug" required value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} data-testid="input-post-slug" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Category</label>
                <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger data-testid="select-post-category"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Tips & Advice", "Packing Tips", "Office Moving", "Vehicle Transport", "International Moving", "News"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Excerpt</label>
                <Textarea placeholder="Brief summary..." required className="resize-none h-20" value={form.excerpt} onChange={e => setForm({ ...form, excerpt: e.target.value })} data-testid="textarea-post-excerpt" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Content</label>
                <Textarea placeholder="Full article content..." required className="resize-none h-40" value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} data-testid="textarea-post-content" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Featured Image URL</label>
                <Input placeholder="https://..." value={form.featuredImage} onChange={e => setForm({ ...form, featuredImage: e.target.value })} data-testid="input-post-image" />
              </div>
              <Button type="submit" className="w-full bg-primary" disabled={createPost.isPending} data-testid="button-create-post">
                {createPost.isPending ? "Creating..." : "Create Post"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-56 bg-muted rounded-xl" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.posts.map(post => (
            <Card key={post.id} className="overflow-hidden" data-testid={`card-blog-admin-${post.id}`}>
              <div className="h-36 overflow-hidden">
                <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
              </div>
              <CardHeader className="pb-2 pt-4">
                <div className="flex items-start gap-2 justify-between">
                  <CardTitle className="text-sm line-clamp-2 leading-snug">{post.title}</CardTitle>
                  <Badge className={post.published ? "bg-green-100 text-green-800 shrink-0" : "bg-gray-100 text-gray-600 shrink-0"}>
                    {post.published ? "Live" : "Draft"}
                  </Badge>
                </div>
                <Badge variant="outline" className="text-xs w-fit">{post.category}</Badge>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1" asChild>
                    <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" data-testid={`button-view-post-${post.id}`}><Eye className="mr-1 h-3 w-3" /> View</a>
                  </Button>
                  <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(post.slug)} data-testid={`button-delete-post-${post.id}`}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {!data?.posts.length && (
            <div className="col-span-3 text-center py-16 text-muted-foreground">No blog posts yet.</div>
          )}
        </div>
      )}
    </div>
  );
}
