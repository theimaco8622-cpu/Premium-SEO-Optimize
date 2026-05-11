import { useState } from "react";
import { useGetFaqs, useCreateFaq, useUpdateFaq, useDeleteFaq } from "@workspace/api-client-react";
import { getGetFaqsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Pencil } from "lucide-react";

export function AdminFaqs() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: faqs, isLoading } = useGetFaqs();
  const createFaq = useCreateFaq();
  const updateFaq = useUpdateFaq();
  const deleteFaq = useDeleteFaq();
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ question: "", answer: "", category: "general", order: 0 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId !== null) {
      updateFaq.mutate({ id: editId, data: form }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetFaqsQueryKey() });
          toast({ title: "FAQ updated" });
          setOpen(false);
          setEditId(null);
          setForm({ question: "", answer: "", category: "general", order: 0 });
        }
      });
    } else {
      createFaq.mutate({ data: form }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetFaqsQueryKey() });
          toast({ title: "FAQ created" });
          setOpen(false);
          setForm({ question: "", answer: "", category: "general", order: 0 });
        }
      });
    }
  };

  const handleEdit = (faq: { id: number; question: string; answer: string; category: string; order: number }) => {
    setEditId(faq.id);
    setForm({ question: faq.question, answer: faq.answer, category: faq.category, order: faq.order });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    deleteFaq.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetFaqsQueryKey() });
        toast({ title: "FAQ deleted" });
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">FAQs</h1>
          <p className="text-muted-foreground">Manage frequently asked questions shown on the website.</p>
        </div>
        <Dialog open={open} onOpenChange={o => { setOpen(o); if (!o) { setEditId(null); setForm({ question: "", answer: "", category: "general", order: 0 }); } }}>
          <DialogTrigger asChild>
            <Button className="bg-primary" data-testid="button-new-faq"><Plus className="mr-2 h-4 w-4" /> New FAQ</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editId ? "Edit FAQ" : "Create New FAQ"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-faq">
              <div>
                <label className="text-sm font-medium mb-1 block">Question</label>
                <Input placeholder="What is the question?" required value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} data-testid="input-faq-question" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Answer</label>
                <Textarea placeholder="Detailed answer..." required className="resize-none h-28" value={form.answer} onChange={e => setForm({ ...form, answer: e.target.value })} data-testid="textarea-faq-answer" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">Category</label>
                  <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                    <SelectTrigger data-testid="select-faq-category"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["general", "pricing", "services", "tracking"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Display Order</label>
                  <Input type="number" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} data-testid="input-faq-order" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-primary" disabled={createFaq.isPending || updateFaq.isPending} data-testid="button-submit-faq">
                {(createFaq.isPending || updateFaq.isPending) ? "Saving..." : editId ? "Update FAQ" : "Create FAQ"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="space-y-3 animate-pulse">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 bg-muted rounded-xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {faqs?.map(faq => (
            <Card key={faq.id} data-testid={`card-faq-${faq.id}`}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">{faq.category}</Badge>
                      <span className="text-xs text-muted-foreground">Order: {faq.order}</span>
                    </div>
                    <p className="font-semibold text-primary mb-1">{faq.question}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{faq.answer}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(faq)} data-testid={`button-edit-faq-${faq.id}`}><Pencil className="h-3 w-3" /></Button>
                    <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(faq.id)} data-testid={`button-delete-faq-${faq.id}`}><Trash2 className="h-3 w-3" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          {!faqs?.length && (
            <div className="text-center py-16 text-muted-foreground">No FAQs yet. Create your first FAQ above.</div>
          )}
        </div>
      )}
    </div>
  );
}
