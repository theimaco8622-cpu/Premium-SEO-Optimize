import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateLead } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

export function GetQuote() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "",
    shiftingDate: "", serviceType: "Household Shifting", message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLead.mutate({ data: formData }, {
      onSuccess: () => {
        setSubmitted(true);
        toast({ title: "Quote request submitted!", description: "Our team will call you within 30 minutes." });
      }
    });
  };

  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">Free Quote</Badge></motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-3">Get Your Free Moving Quote</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">Our relocation expert will call you back within 30 minutes with a transparent, no-obligation quote.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-10 sm:py-20 bg-background">
        <div className="container max-w-3xl">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-14">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary mb-3">Quote Request Submitted!</h2>
              <p className="text-muted-foreground text-sm sm:text-base mb-6">Our expert will call you within 30 minutes. Thank you for choosing SwiftMove!</p>
              <Button onClick={() => setSubmitted(false)} variant="outline">Submit Another Quote</Button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border p-5 sm:p-8 shadow-md">
              <div className="grid sm:grid-cols-3 gap-4 mb-7">
                {[
                  { num: "01", title: "Fill the Form", desc: "Complete the quick form with your move details." },
                  { num: "02", title: "We Call You Back", desc: "Our expert calls you within 30 minutes." },
                  { num: "03", title: "Get Your Quote", desc: "Receive a transparent, detailed price estimate." },
                ].map(({ num, title, desc }) => (
                  <div key={num} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary font-bold flex items-center justify-center flex-shrink-0">{num}</div>
                    <div>
                      <h3 className="font-bold text-primary mb-1">{title}</h3>
                      <p className="text-muted-foreground text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-get-quote">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Full Name *</label>
                    <Input placeholder="Your full name" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} data-testid="input-quote-name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Mobile Number *</label>
                    <Input placeholder="+91 XXXXX XXXXX" required value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} data-testid="input-quote-mobile" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email Address *</label>
                  <Input type="email" placeholder="your@email.com" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} data-testid="input-quote-email" />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Moving From *</label>
                    <Input placeholder="Origin city" required value={formData.movingFrom} onChange={e => setFormData({ ...formData, movingFrom: e.target.value })} data-testid="input-quote-from" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Moving To *</label>
                    <Input placeholder="Destination city" required value={formData.movingTo} onChange={e => setFormData({ ...formData, movingTo: e.target.value })} data-testid="input-quote-to" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Preferred Moving Date *</label>
                    <Input type="date" required value={formData.shiftingDate} onChange={e => setFormData({ ...formData, shiftingDate: e.target.value })} data-testid="input-quote-date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Service Type *</label>
                    <Select value={formData.serviceType} onValueChange={v => setFormData({ ...formData, serviceType: v })}>
                      <SelectTrigger data-testid="select-quote-service"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Household Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Warehouse Storage", "International Moving", "Packing Only", "Loading & Unloading"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Special Requirements</label>
                  <Textarea placeholder="Describe any special items (piano, antiques, aquarium), floor access, or other requirements..." className="resize-none h-28" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} data-testid="textarea-quote-message" />
                </div>
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 h-13 text-base font-semibold shadow-lg shadow-secondary/30" disabled={createLead.isPending} data-testid="button-quote-submit">
                  {createLead.isPending ? "Submitting..." : "Submit Quote Request — Free & No Obligation"}
                </Button>
                <p className="text-center text-muted-foreground text-xs">By submitting, you agree to our Privacy Policy. We will never share your data.</p>
              </form>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
