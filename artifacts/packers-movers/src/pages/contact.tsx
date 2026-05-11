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

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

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
      }
    });
  };

  return (
    <div className="w-full">
      <section className="bg-primary py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-6">Contact Us</Badge></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold text-white mb-6">Get In Touch</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg max-w-2xl mx-auto">Our relocation experts are available 24/7. Reach out by call, WhatsApp, or fill the form below.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container grid lg:grid-cols-2 gap-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-primary mb-8">Contact Information</motion.h2>
            <motion.div variants={stagger} className="space-y-6 mb-10">
              {[
                { icon: Phone, title: "Call Us", value: "1800-123-4567 (Toll Free)", sub: "+91 98765 43210" },
                { icon: MessageCircle, title: "WhatsApp", value: "+91 98765 43210", sub: "Available 24/7" },
                { icon: Mail, title: "Email", value: "hello@swiftmove.in", sub: "support@swiftmove.in" },
                { icon: MapPin, title: "Head Office", value: "123 Logistics Park, BKC, Mumbai 400051", sub: "Maharashtra, India" },
                { icon: Clock, title: "Business Hours", value: "Monday – Saturday: 8AM – 8PM", sub: "Sunday: 10AM – 4PM" },
              ].map(({ icon: Icon, title, value, sub }) => (
                <motion.div key={title} variants={fadeUp} className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground mb-1">{title}</p>
                    <p className="font-bold text-primary">{value}</p>
                    <p className="text-sm text-muted-foreground">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden border shadow-sm h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.445!2d72.8547!3d19.0596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8663083b7e9%3A0x2!2sBandra+Kurla+Complex%2C+Mumbai!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="SwiftMove Office Location"
              />
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="bg-card rounded-3xl border p-8 shadow-lg">
              <h2 className="text-2xl font-extrabold text-primary mb-2">Send Us a Message</h2>
              <p className="text-muted-foreground text-sm mb-8">We'll respond within 30 minutes during business hours.</p>
              <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-contact">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Full Name</label>
                    <Input placeholder="Your full name" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} data-testid="input-contact-name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Mobile Number</label>
                    <Input placeholder="+91 XXXXX XXXXX" required value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} data-testid="input-contact-mobile" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Email Address</label>
                  <Input type="email" placeholder="your@email.com" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} data-testid="input-contact-email" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Moving From</label>
                    <Input placeholder="Origin city" required value={formData.movingFrom} onChange={e => setFormData({ ...formData, movingFrom: e.target.value })} data-testid="input-contact-from" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Moving To</label>
                    <Input placeholder="Destination city" required value={formData.movingTo} onChange={e => setFormData({ ...formData, movingTo: e.target.value })} data-testid="input-contact-to" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Shifting Date</label>
                    <Input type="date" required value={formData.shiftingDate} onChange={e => setFormData({ ...formData, shiftingDate: e.target.value })} data-testid="input-contact-date" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Service Type</label>
                    <Select value={formData.serviceType} onValueChange={v => setFormData({ ...formData, serviceType: v })}>
                      <SelectTrigger data-testid="select-contact-service"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Household Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Warehouse Storage", "International Moving"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Message</label>
                  <Textarea placeholder="Any special requirements or questions?" className="resize-none h-24" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} data-testid="textarea-contact-message" />
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 font-semibold text-base" disabled={createLead.isPending} data-testid="button-contact-submit">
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
