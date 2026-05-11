import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { useCreateLead, useGetSiteStats, useGetTestimonials, useGetFaqs, useGetBlogPosts } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import {
  Truck, Home as HomeIcon, Building2, Car, Bike, Package, Warehouse, Globe, ArrowRight, Star,
  Shield, DollarSign, MapPin, ChevronLeft, ChevronRight, CheckCircle2, Phone,
  MessageCircle, Clock, Users, Calendar
} from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const services = [
  { slug: "household", icon: HomeIcon, title: "Household Shifting", desc: "Complete home relocation with premium packing, careful loading, and safe delivery.", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&q=80" },
  { slug: "office", icon: Building2, title: "Office Relocation", desc: "Zero-downtime office moving designed for modern businesses. We handle IT, furniture, and more.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  { slug: "car", icon: Car, title: "Car Transportation", desc: "Door-to-door car transport on enclosed carriers with real-time GPS tracking.", image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80" },
  { slug: "bike", icon: Bike, title: "Bike Transportation", desc: "Safe and insured two-wheeler transport across all major Indian cities.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { slug: "packing", icon: Package, title: "Packing & Unpacking", desc: "Professional packing using premium materials — bubble wrap, corrugated boxes, and custom crates.", image: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=600&q=80" },
  { slug: "loading", icon: Truck, title: "Loading & Unloading", desc: "Expert loading teams with lifting equipment ensure your items are handled safely.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80" },
  { slug: "warehouse", icon: Warehouse, title: "Warehouse Services", desc: "Secure, climate-controlled short and long-term storage facilities nationwide.", image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80" },
  { slug: "international", icon: Globe, title: "International Relocation", desc: "End-to-end international moving with customs clearance and global logistics support.", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80" },
];

const features = [
  { icon: Package, title: "Safe Packaging", desc: "Premium multi-layer packing with custom crates for fragile items, electronics, and valuables." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Transparent pricing with no hidden charges. Get a detailed quote before we begin." },
  { icon: MapPin, title: "GPS Tracking", desc: "Real-time tracking of your shipment from pickup to delivery — always know where your goods are." },
  { icon: Shield, title: "Insurance Protection", desc: "Comprehensive transit insurance covering the full value of your belongings." },
  { icon: Users, title: "Expert Team", desc: "Trained, verified, and experienced relocation specialists with 12+ years of expertise." },
  { icon: Clock, title: "24/7 Support", desc: "Round-the-clock customer support via call, WhatsApp, and chat — always available when you need us." },
];

const steps = [
  { num: "01", title: "Request Quote", desc: "Fill our quick form or call us. Get a free survey and transparent quote within 2 hours." },
  { num: "02", title: "Pre-Move Survey", desc: "Our experts visit your location to assess volume, special items, and create a detailed plan." },
  { num: "03", title: "Expert Packing", desc: "Our trained packers arrive with premium materials and pack every item with precision." },
  { num: "04", title: "Safe Transport", desc: "GPS-tracked vehicles transport your belongings securely with real-time updates to you." },
  { num: "05", title: "Delivery & Unpacking", desc: "We deliver, unpack, and arrange your items exactly as you want them in your new space." },
];

const cities = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Pune", "Jaipur", "Ahmedabad", "Kolkata", "Surat"];

export function Home() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const { data: stats } = useGetSiteStats();
  const { data: testimonials } = useGetTestimonials();
  const { data: faqs } = useGetFaqs();
  const { data: blogData } = useGetBlogPosts({ page: 1, limit: 4 });
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [calcData, setCalcData] = useState({ from: "", to: "", size: "", vehicle: "" });
  const [estimate, setEstimate] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "",
    shiftingDate: "", serviceType: "Household Shifting", message: ""
  });

  useEffect(() => {
    if (!testimonials?.length) return;
    const t = setInterval(() => setTestimonialIdx(i => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, [testimonials]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLead.mutate({ data: formData }, {
      onSuccess: () => {
        toast({ title: "Quote requested successfully!", description: "Our team will contact you within 30 minutes." });
        setFormData({ fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "", shiftingDate: "", serviceType: "Household Shifting", message: "" });
      },
      onError: () => toast({ title: "Something went wrong", description: "Please try again or call us directly.", variant: "destructive" })
    });
  };

  const calcEstimate = () => {
    if (!calcData.from || !calcData.to || !calcData.size) return;
    const baseMap: Record<string, number> = { "1BHK": 8000, "2BHK": 14000, "3BHK": 20000, "Villa": 35000 };
    const vehicleMap: Record<string, number> = { "Mini Truck": 0, "Medium Truck": 3000, "Large Truck": 7000 };
    const base = baseMap[calcData.size] ?? 14000;
    const vehicle = vehicleMap[calcData.vehicle] ?? 0;
    setEstimate(base + vehicle + Math.floor(Math.random() * 2000));
  };

  const currentTestimonial = testimonials?.[testimonialIdx];

  return (
    <div className="w-full">
      {/* HERO */}
      <section className="relative bg-primary overflow-hidden min-h-[100vh] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=2000')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-[#1a2d5a]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <motion.div className="absolute top-40 right-1/3 w-4 h-4 bg-secondary/40 rounded-full" animate={{ y: [0, -20, 0] }} transition={{ duration: 3, repeat: Infinity }} />
        <motion.div className="absolute bottom-40 left-1/4 w-3 h-3 bg-white/20 rounded-full" animate={{ y: [0, -15, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} />

        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center py-28">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-6 text-sm px-4 py-1">
                India's #1 Trusted Relocation Partner
              </Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Move With <span className="text-secondary">Confidence.</span> Arrive With Care.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-white/75 mb-10 max-w-lg leading-relaxed">
              Premium packing & moving services across 150+ cities. GPS tracked. Fully insured. Zero damage guarantee.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white px-8 h-14 text-base font-semibold shadow-lg shadow-secondary/30 hover:shadow-secondary/50 transition-all" data-testid="button-hero-quote" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-14 text-base font-semibold" data-testid="button-hero-call">
                <Phone className="mr-2 h-4 w-4" /> 1800-123-4567
              </Button>
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20b858] text-white px-8 h-14 text-base font-semibold" data-testid="button-hero-whatsapp">
                <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
              </Button>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4">
              {[{ icon: Shield, label: "Fully Insured" }, { icon: MapPin, label: "150+ Cities" }, { icon: CheckCircle2, label: "Zero Damage" }].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/70 text-sm">
                  <Icon className="h-4 w-4 text-secondary flex-shrink-0" />
                  {label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">Get Instant Quote</h3>
              <p className="text-white/60 text-sm mb-6">Fill in your details and we'll call you back in 30 minutes</p>
              <form onSubmit={handleSubmit} className="space-y-3" data-testid="form-hero-quote">
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Full Name" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} data-testid="input-full-name" />
                  <Input placeholder="Mobile Number" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} data-testid="input-mobile" />
                </div>
                <Input type="email" placeholder="Email Address" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} data-testid="input-email" />
                <div className="grid grid-cols-2 gap-3">
                  <Input placeholder="Moving From" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.movingFrom} onChange={e => setFormData({ ...formData, movingFrom: e.target.value })} data-testid="input-moving-from" />
                  <Input placeholder="Moving To" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.movingTo} onChange={e => setFormData({ ...formData, movingTo: e.target.value })} data-testid="input-moving-to" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input type="date" className="bg-white/5 border-white/15 text-white h-11" required value={formData.shiftingDate} onChange={e => setFormData({ ...formData, shiftingDate: e.target.value })} data-testid="input-shifting-date" />
                  <Select value={formData.serviceType} onValueChange={v => setFormData({ ...formData, serviceType: v })}>
                    <SelectTrigger className="bg-white/5 border-white/15 text-white h-11" data-testid="select-service-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {["Household Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Warehouse Storage", "International Moving"].map(s => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Textarea placeholder="Any special requirements?" className="bg-white/5 border-white/15 text-white placeholder:text-white/40 resize-none h-16" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} data-testid="textarea-message" />
                <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 h-12 text-base font-semibold shadow-lg shadow-secondary/30" disabled={createLead.isPending} data-testid="button-submit-quote">
                  {createLead.isPending ? "Submitting..." : "Get My Free Quote"}
                </Button>
                <p className="text-center text-white/40 text-xs">By submitting, you agree to our privacy policy</p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-secondary py-20" data-testid="section-stats">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: stats?.happyCustomers ?? 15000, suffix: "+", label: "Happy Customers" },
            { value: stats?.yearsExperience ?? 12, suffix: "+", label: "Years Experience" },
            { value: stats?.citiesServed ?? 150, suffix: "+", label: "Cities Served" },
            { value: stats?.successfulRelocations ?? 48000, suffix: "+", label: "Relocations" },
          ].map(({ value, suffix, label }) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-2">
              <p className="text-4xl md:text-5xl font-extrabold" data-testid={`stat-${label.toLowerCase().replace(/\s/g, '-')}`}>
                <AnimatedCounter target={value} suffix={suffix} />
              </p>
              <p className="text-white/80 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 bg-background" data-testid="section-services">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Premium Relocation Services</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-2xl mx-auto text-lg">From household moves to international relocations, we handle every type of move with unmatched precision and care.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ slug, icon: Icon, title, desc, image }) => (
              <motion.div key={slug} variants={fadeUp} whileHover={{ y: -8, boxShadow: "0 24px 60px rgba(15,27,53,0.18)" }} className="group bg-card rounded-2xl overflow-hidden border border-border cursor-pointer transition-all" data-testid={`card-service-${slug}`}>
                <div className="overflow-hidden h-44">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-3">
                    <Icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-bold text-primary mb-2">{title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{desc}</p>
                  <Link href={`/services/${slug}`} className="inline-flex items-center gap-1 text-secondary text-sm font-semibold hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-muted/40" data-testid="section-why-us">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Why SwiftMove</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-primary mb-4">The SwiftMove Advantage</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-2xl mx-auto text-lg">We combine enterprise-grade logistics with a premium customer experience to make your move flawless.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp} whileHover={{ y: -4 }} className="bg-white/60 dark:bg-card backdrop-blur-sm border border-white/80 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all group" data-testid={`card-feature-${title.toLowerCase().replace(/\s/g, '-')}`}>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-[#1a2d5a] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 bg-primary overflow-hidden" data-testid="section-process">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">How It Works</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-white mb-4">Your Move in 5 Simple Steps</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-5 gap-4 relative">
            {steps.map(({ num, title, desc }, i) => (
              <motion.div key={num} variants={fadeUp} className="relative text-center px-4">
                {i < steps.length - 1 && <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-white/10" />}
                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-secondary text-white text-xl font-extrabold mb-5 shadow-lg shadow-secondary/30 z-10">
                  {num}
                </div>
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* COST CALCULATOR */}
      <section className="py-24 bg-background" data-testid="section-calculator">
        <div className="container max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Price Estimator</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-primary mb-4">Calculate Your Moving Cost</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground">Get an instant estimate — no obligation, no hidden charges.</motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-3xl border p-8 shadow-lg">
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Pickup City</label>
                <Select onValueChange={v => setCalcData({ ...calcData, from: v })}>
                  <SelectTrigger data-testid="calc-from"><SelectValue placeholder="Select city" /></SelectTrigger>
                  <SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Destination City</label>
                <Select onValueChange={v => setCalcData({ ...calcData, to: v })}>
                  <SelectTrigger data-testid="calc-to"><SelectValue placeholder="Select city" /></SelectTrigger>
                  <SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Home Size</label>
                <Select onValueChange={v => setCalcData({ ...calcData, size: v })}>
                  <SelectTrigger data-testid="calc-size"><SelectValue placeholder="Select home size" /></SelectTrigger>
                  <SelectContent>
                    {["1BHK", "2BHK", "3BHK", "Villa"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Vehicle Type</label>
                <Select onValueChange={v => setCalcData({ ...calcData, vehicle: v })}>
                  <SelectTrigger data-testid="calc-vehicle"><SelectValue placeholder="Select vehicle" /></SelectTrigger>
                  <SelectContent>
                    {["Mini Truck", "Medium Truck", "Large Truck"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button onClick={calcEstimate} className="w-full bg-primary hover:bg-primary/90 h-12 text-base font-semibold mb-4" data-testid="button-calculate">
              Calculate Estimate
            </Button>
            {estimate !== null && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-secondary/10 border border-secondary/20 rounded-xl p-5 text-center">
                <p className="text-muted-foreground text-sm mb-1">Estimated Moving Cost</p>
                <p className="text-4xl font-extrabold text-primary" data-testid="calc-result">
                  ₹{estimate.toLocaleString()} — ₹{(estimate + 3000).toLocaleString()}
                </p>
                <p className="text-muted-foreground text-xs mt-2">*Final price may vary based on actual volume and distance. GST extra.</p>
                <Button className="mt-4 bg-secondary hover:bg-secondary/90" asChild>
                  <Link href="/get-quote">Get Exact Quote</Link>
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-24 bg-muted/40" data-testid="section-testimonials">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-primary mb-4">What Our Customers Say</motion.h2>
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-1 text-secondary">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-secondary" />)}
                <span className="ml-2 text-primary font-semibold">4.9 / 5 from 2,400+ reviews</span>
              </motion.div>
            </motion.div>

            {currentTestimonial && (
              <motion.div key={testimonialIdx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl mx-auto">
                <div className="bg-white rounded-3xl p-8 shadow-xl border text-center" data-testid="card-testimonial-active">
                  <div className="flex justify-center gap-1 mb-6">
                    {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8 italic">"{currentTestimonial.review}"</p>
                  <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {currentTestimonial.customerName.charAt(0)}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-primary">{currentTestimonial.customerName}</p>
                      <p className="text-sm text-muted-foreground">{currentTestimonial.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex items-center justify-center gap-4 mt-8">
              <Button variant="outline" size="icon" onClick={() => setTestimonialIdx(i => (i - 1 + (testimonials?.length ?? 1)) % (testimonials?.length ?? 1))} data-testid="button-testimonial-prev">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIdx(i)} className={`w-2 h-2 rounded-full transition-all ${i === testimonialIdx ? "bg-secondary w-6" : "bg-muted-foreground/30"}`} data-testid={`button-testimonial-dot-${i}`} />
                ))}
              </div>
              <Button variant="outline" size="icon" onClick={() => setTestimonialIdx(i => (i + 1) % (testimonials?.length ?? 1))} data-testid="button-testimonial-next">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-24 bg-background" data-testid="section-faq">
          <div className="container max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">FAQ</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Frequently Asked Questions</motion.h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.slice(0, 6).map(faq => (
                  <AccordionItem key={faq.id} value={String(faq.id)} className="bg-card rounded-xl border px-6 shadow-sm" data-testid={`accordion-faq-${faq.id}`}>
                    <AccordionTrigger className="text-left font-semibold text-primary hover:no-underline py-5">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>
      )}

      {/* BLOG */}
      {blogData && blogData.posts.length > 0 && (
        <section className="py-24 bg-muted/40" data-testid="section-blog">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex items-end justify-between mb-16">
              <div>
                <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Our Blog</motion.p>
                <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-primary">Relocation Tips & Insights</motion.h2>
              </div>
              <motion.div variants={fadeUp}>
                <Button variant="outline" asChild className="hidden md:flex">
                  <Link href="/blog">View All Posts <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </motion.div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {blogData.posts.map(post => (
                <motion.div key={post.id} variants={fadeUp} className="group bg-card rounded-2xl overflow-hidden border shadow-sm hover:shadow-lg transition-all" data-testid={`card-blog-${post.id}`}>
                  <div className="overflow-hidden h-44">
                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <Badge className="mb-3 text-xs bg-secondary/10 text-secondary border-secondary/20">{post.category}</Badge>
                    <h3 className="font-bold text-primary mb-2 line-clamp-2 text-sm leading-snug">{post.title}</h3>
                    <p className="text-muted-foreground text-xs mb-4 line-clamp-2">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-secondary text-xs font-semibold hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden" data-testid="section-cta">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000')] bg-cover bg-center opacity-5" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Ready to Move? Let's Make It Happen.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
              Get a free quote in minutes. Our relocation experts are available 24/7 to plan your perfect move.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white px-10 h-14 text-base font-semibold shadow-lg shadow-secondary/30" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 h-14 text-base font-semibold">
                <Phone className="mr-2 h-4 w-4" /> 1800-123-4567
              </Button>
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20b858] text-white px-10 h-14 text-base font-semibold">
                <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
