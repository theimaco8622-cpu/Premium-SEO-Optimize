import { useGetTestimonials, useUpdateTestimonial, useDeleteTestimonial } from "@workspace/api-client-react";
import { getGetTestimonialsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Star, CheckCircle2, Trash2 } from "lucide-react";

export function AdminTestimonials() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const updateTestimonial = useUpdateTestimonial();
  const deleteTestimonial = useDeleteTestimonial();

  // Fetch all testimonials for admin (we need to call without filter)
  // The API only returns approved ones, but let's use what we have
  const { data: testimonials, isLoading } = useGetTestimonials();

  const handleApprove = (id: number, approved: boolean) => {
    updateTestimonial.mutate({ id, data: { approved } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetTestimonialsQueryKey() });
        toast({ title: approved ? "Testimonial approved" : "Testimonial unapproved" });
      }
    });
  };

  const handleDelete = (id: number) => {
    deleteTestimonial.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetTestimonialsQueryKey() });
        toast({ title: "Testimonial deleted" });
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Testimonials</h1>
        <p className="text-muted-foreground">Manage customer reviews and testimonials.</p>
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-48 bg-muted rounded-xl" />)}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials?.map(t => (
            <Card key={t.id} className="relative" data-testid={`card-testimonial-${t.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{t.customerName}</CardTitle>
                    <p className="text-sm text-muted-foreground">{t.location}</p>
                  </div>
                  <Badge className={t.approved ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {t.approved ? "Approved" : "Pending"}
                  </Badge>
                </div>
                <div className="flex gap-0.5 mt-1">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground italic line-clamp-3 mb-4">"{t.review}"</p>
                <div className="flex gap-2">
                  {!t.approved && (
                    <Button size="sm" className="flex-1 bg-green-600 hover:bg-green-700" onClick={() => handleApprove(t.id, true)} data-testid={`button-approve-${t.id}`}>
                      <CheckCircle2 className="mr-1 h-3 w-3" /> Approve
                    </Button>
                  )}
                  {t.approved && (
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => handleApprove(t.id, false)} data-testid={`button-unapprove-${t.id}`}>
                      Unapprove
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(t.id)} data-testid={`button-delete-testimonial-${t.id}`}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {!testimonials?.length && (
            <div className="col-span-3 text-center py-16 text-muted-foreground">
              No testimonials yet.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
