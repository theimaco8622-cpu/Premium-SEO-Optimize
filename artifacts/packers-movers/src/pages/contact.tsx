import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateLead } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export function Contact() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [formData, setFormData] = useState({
    fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "",
    shiftingDate: "", serviceType: "Household Shifting", message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLead.mutate({ data: formData }, {
      onSuccess: () => {
        toast({ title: "Message sent!", description: "We'll get back to you within 30 minutes." });
        setFormData({ fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "", shiftingDate: "", serviceType: "Household Shifting", message: "" });
      },
      onError: () => toast({ title: "Failed to send", description: "Please call us directly.", variant: "destructive" })
    });
  };

  return (
    <div className="w-full">

      {/* Hero */}
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">Contact Us</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-3">Get In Touch</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">
              Our relocation experts are available 24/7. Call, WhatsApp, or fill the form below.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-8 bg-muted/40 border-b border-border">
        <div className="container grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: Phone, label: "Call Us", value: "1800-123-4567", href: "tel:18001234567", color: "text-primary" },
            { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210", href: "https://wa.me/919876543210", color: "text-[#25D366]" },
            { icon: Mail, label: "Email", value: "hello@swiftmove.in", href: "mailto:hello@swiftmove.in", color: "text-secondary" },
            { icon: Clock, label: "Hours", value: "Mon–Sat 8AM–8PM", href: "#", color: "text-primary" },
          ].map(({ icon: Icon, label, value, href, color }) => (
            <a key={label} href={href} className="bg-white rounded-xl p-4 border shadow-sm flex flex-col items-center text-center gap-2 hover:shadow-md transition-shadow">
              <Icon className={`h-5 w-5 ${color}`} />
              <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-xs font-bold text-primary leading-snug">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-20 bg-background">
        <div className="container grid lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Left — Info + Map */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl font-extrabold text-primary mb-6">Contact Information</motion.h2>
            <motion.div variants={stagger} className="space-y-5 mb-8">
              {[
                { icon: Phone, title: "Call Us", value: "1800-123-4567 (Toll Free)", sub: "+91 98765 43210" },
                { icon: MessageCircle, title: "WhatsApp", value: "+91 98765 43210", sub: "Available 24/7" },
                { icon: Mail, title: "Email", value: "hello@swiftmove.in", sub: "support@swiftmove.in" },
                { icon: MapPin, title: "Head Office", value: "123 Logistics Park, BKC, Mumbai 400051", sub: "Maharashtra, India" },
                { icon: Clock, title: "Business Hours", value: "Monday – Saturday: 8AM – 8PM", sub: "Sunday: 10AM – 4PM" },
              ].map(({ icon: Icon, title, value, sub }) => (
                <motion.div key={title} variants={fadeUp} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-0.5">{title}</p>
                    <p className="font-bold text-primary text-sm">{value}</p>
                    <p className="text-xs text-muted-foreground">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-xl overflow-hidden border shadow-sm h-52 sm:h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.445!2d72.8547!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8663083b7e9%3A0x2!2sBandra+Kurla+Complex%2C+Mumbai!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="SwiftMove Office Location"
              />
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="bg-card rounded-2xl border p-6 sm:p-8 shadow-md">
              <h2 className="text-xl font-extrabold text-primary mb-1">Send Us a Message</h2>
              <p className="text-muted-foreground text-xs mb-6">We'll respond within 30 minutes during business hours.</p>
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-contact">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Full Name</label>
                    <Input placeholder="Your full name" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Mobile Number</label>
                    <Input placeholder="+91 XXXXX XXXXX" required value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1 block">Email Address</label>
                  <Input type="email" placeholder="your@email.com" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Moving From</label>
                    <Input placeholder="Origin city" required value={formData.movingFrom} onChange={e => setFormData({ ...formData, movingFrom: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Moving To</label>
                    <Input placeholder="Destination city" required value={formData.movingTo} onChange={e => setFormData({ ...formData, movingTo: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Shifting Date</label>
                    <Input type="date" required value={formData.shiftingDate} onChange={e => setFormData({ ...formData, shiftingDate: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs font-semibold mb-1 block">Service Type</label>
                    <Select value={formData.serviceType} onValueChange={v => setFormData({ ...formData, serviceType: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Household Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Warehouse Storage", "International Moving"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold mb-1 block">Message</label>
                  <Textarea placeholder="Any special requirements or questions?" className="resize-none h-24" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 font-bold" disabled={createLead.isPending} data-testid="button-contact-submit">
                  {createLead.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
