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
  FaTruck, FaHouse, FaBuilding, FaCar, FaMotorcycle, FaBoxesStacked,
  FaWarehouse, FaGlobe, FaArrowRight, FaStar, FaShieldHalved,
  FaMoneyBillWave, FaLocationDot, FaChevronLeft, FaChevronRight,
  FaCircleCheck, FaPhone, FaWhatsapp, FaClock, FaUsers,
  FaBoxOpen, FaRoute, FaHeadset, FaCalendarCheck, FaMagnifyingGlass,
  FaHandshake, FaRankingStar, FaAward
} from "react-icons/fa6";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (2000 / 16);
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
  { slug: "household", icon: FaHouse, title: "Household Shifting", desc: "Complete home relocation with premium packing and safe delivery.", color: "from-blue-500 to-blue-700", bg: "bg-blue-50", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&q=80" },
  { slug: "office", icon: FaBuilding, title: "Office Relocation", desc: "Zero-downtime office moves designed around your business hours.", color: "from-violet-500 to-violet-700", bg: "bg-violet-50", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  { slug: "car", icon: FaCar, title: "Car Transportation", desc: "Door-to-door car transport with GPS tracking and full insurance.", color: "from-emerald-500 to-emerald-700", bg: "bg-emerald-50", image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80" },
  { slug: "bike", icon: FaMotorcycle, title: "Bike Transportation", desc: "Safe two-wheeler transport across all major Indian cities.", color: "from-orange-500 to-orange-700", bg: "bg-orange-50", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { slug: "packing", icon: FaBoxesStacked, title: "Packing & Unpacking", desc: "Professional packing using bubble wrap, boxes and custom crates.", color: "from-yellow-500 to-yellow-600", bg: "bg-yellow-50", image: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=600&q=80" },
  { slug: "loading", icon: FaTruck, title: "Loading & Unloading", desc: "Expert loading teams with proper equipment for any item.", color: "from-red-500 to-red-700", bg: "bg-red-50", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80" },
  { slug: "warehouse", icon: FaWarehouse, title: "Warehouse Storage", desc: "Secure, climate-controlled short and long-term storage.", color: "from-cyan-500 to-cyan-700", bg: "bg-cyan-50", image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80" },
  { slug: "international", icon: FaGlobe, title: "International Moving", desc: "End-to-end global relocation with customs clearance support.", color: "from-indigo-500 to-indigo-700", bg: "bg-indigo-50", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80" },
];

const features = [
  { icon: FaBoxOpen, title: "Safe Packaging", desc: "Premium multi-layer packing with custom crates for fragile items and valuables.", color: "from-blue-500 to-blue-600" },
  { icon: FaMoneyBillWave, title: "Affordable Pricing", desc: "Transparent pricing with no hidden charges. Detailed quote before we begin.", color: "from-emerald-500 to-emerald-600" },
  { icon: FaRoute, title: "GPS Tracking", desc: "Real-time tracking from pickup to delivery — always know where your goods are.", color: "from-orange-500 to-orange-600" },
  { icon: FaShieldHalved, title: "Insurance Protection", desc: "Comprehensive transit insurance covering the full value of your belongings.", color: "from-violet-500 to-violet-600" },
  { icon: FaUsers, title: "Expert Team", desc: "Trained, verified relocation specialists with 12+ years of experience.", color: "from-cyan-500 to-cyan-600" },
  { icon: FaHeadset, title: "24/7 Support", desc: "Round-the-clock support via call, WhatsApp and chat — always available.", color: "from-rose-500 to-rose-600" },
];

const steps = [
  { num: "01", icon: FaMagnifyingGlass, title: "Request Quote", desc: "Fill our quick form or call us. Get a free quote within 2 hours." },
  { num: "02", icon: FaCalendarCheck, title: "Pre-Move Survey", desc: "Our experts visit your location and create a detailed move plan." },
  { num: "03", icon: FaBoxesStacked, title: "Expert Packing", desc: "Trained packers arrive with premium materials and pack every item." },
  { num: "04", icon: FaTruck, title: "Safe Transport", desc: "GPS-tracked vehicles transport your belongings with real-time updates." },
  { num: "05", icon: FaHandshake, title: "Delivery & Setup", desc: "We deliver, unpack, and arrange items exactly as you want them." },
];

const cities = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Pune", "Jaipur", "Ahmedabad", "Kolkata", "Surat"];
const serviceTypes = ["Household Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Warehouse Storage", "International Moving"];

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
        toast({ title: "Quote requested!", description: "Our team will contact you within 30 minutes." });
        setFormData({ fullName: "", mobile: "", email: "", movingFrom: "", movingTo: "", shiftingDate: "", serviceType: "Household Shifting", message: "" });
      },
      onError: () => toast({ title: "Something went wrong", description: "Please call us directly.", variant: "destructive" })
    });
  };

  const calcEstimate = () => {
    if (!calcData.from || !calcData.to || !calcData.size) return;
    const base: Record<string, number> = { "1BHK": 8000, "2BHK": 14000, "3BHK": 20000, "Villa": 35000 };
    const veh: Record<string, number> = { "Mini Truck": 0, "Medium Truck": 3000, "Large Truck": 7000 };
    setEstimate((base[calcData.size] ?? 14000) + (veh[calcData.vehicle] ?? 0) + Math.floor(Math.random() * 2000));
  };

  const currentTestimonial = testimonials?.[testimonialIdx];

  return (
    <div className="w-full">

      {/* ── HERO ── */}
      <section className="relative bg-primary overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?q=80&w=2000')" }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] via-primary to-[#1a2d5a]" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div variants={fadeUp}>
                <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-5 text-xs sm:text-sm px-3 py-1 gap-2">
                  <FaRankingStar className="text-secondary" /> India's #1 Trusted Relocation Partner
                </Badge>
              </motion.div>
              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-5">
                Move With <span className="text-secondary">Confidence.</span><br className="hidden sm:block" /> Arrive With Care.
              </motion.h1>
              <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/70 mb-8 max-w-xl leading-relaxed">
                Premium packing & moving services across 150+ cities. GPS tracked. Fully insured. Zero damage guarantee.
              </motion.p>

              {/* Trust badges */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 mb-8">
                {[
                  { icon: FaShieldHalved, label: "Fully Insured", color: "text-blue-400" },
                  { icon: FaLocationDot, label: "150+ Cities", color: "text-emerald-400" },
                  { icon: FaCircleCheck, label: "Zero Damage", color: "text-secondary" },
                  { icon: FaClock, label: "24/7 Support", color: "text-violet-400" },
                ].map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-center gap-2 bg-white/8 rounded-lg px-3 py-2 text-white text-sm font-medium">
                    <Icon className={`${color} text-sm shrink-0`} />
                    {label}
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white h-12 px-6 font-bold shadow-lg shadow-secondary/30 rounded-xl" asChild>
                  <Link href="/get-quote">Get Free Quote</Link>
                </Button>
                <a href="tel:18001234567" className="inline-flex items-center gap-2 h-12 px-5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                  <FaPhone className="text-secondary text-sm" /> 1800-123-4567
                </a>
                <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white text-sm font-semibold transition-colors">
                  <FaWhatsapp className="text-base" /> WhatsApp
                </a>
              </motion.div>
            </motion.div>

            {/* Right — Quote Form */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
              <div className="bg-white/10 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-white/20 shadow-2xl">
                <h3 className="text-xl font-bold text-white mb-1">Get Instant Quote</h3>
                <p className="text-white/55 text-sm mb-5">We'll call you back within 30 minutes</p>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input placeholder="Full Name" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.fullName} onChange={e => setFormData({ ...formData, fullName: e.target.value })} />
                    <Input placeholder="Mobile Number" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.mobile} onChange={e => setFormData({ ...formData, mobile: e.target.value })} />
                  </div>
                  <Input type="email" placeholder="Email Address" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input placeholder="Moving From" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.movingFrom} onChange={e => setFormData({ ...formData, movingFrom: e.target.value })} />
                    <Input placeholder="Moving To" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 h-11" required value={formData.movingTo} onChange={e => setFormData({ ...formData, movingTo: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input type="date" className="bg-white/8 border-white/15 text-white h-11" required value={formData.shiftingDate} onChange={e => setFormData({ ...formData, shiftingDate: e.target.value })} />
                    <Select value={formData.serviceType} onValueChange={v => setFormData({ ...formData, serviceType: v })}>
                      <SelectTrigger className="bg-white/8 border-white/15 text-white h-11"><SelectValue /></SelectTrigger>
                      <SelectContent>{serviceTypes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <Textarea placeholder="Any special requirements?" className="bg-white/8 border-white/15 text-white placeholder:text-white/40 resize-none h-16" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                  <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 h-12 font-bold shadow-lg shadow-secondary/30 rounded-xl" disabled={createLead.isPending}>
                    {createLead.isPending ? "Submitting..." : "Get My Free Quote →"}
                  </Button>
                  <p className="text-center text-white/35 text-xs">No spam. We respect your privacy.</p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="bg-gradient-to-r from-secondary via-orange-500 to-secondary py-10 sm:py-14">
        <div className="container grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {[
            { icon: FaUsers, value: stats?.happyCustomers ?? 15000, suffix: "+", label: "Happy Customers" },
            { icon: FaAward, value: stats?.yearsExperience ?? 12, suffix: "+", label: "Years Experience" },
            { icon: FaLocationDot, value: stats?.citiesServed ?? 150, suffix: "+", label: "Cities Served" },
            { icon: FaTruck, value: stats?.successfulRelocations ?? 48000, suffix: "+", label: "Relocations Done" },
          ].map(({ icon: Icon, value, suffix, label }) => (
            <motion.div key={label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-1">
              <Icon className="text-white/60 text-2xl mx-auto mb-2" />
              <p className="text-3xl sm:text-4xl md:text-5xl font-extrabold drop-shadow">
                <AnimatedCounter target={value} suffix={suffix} />
              </p>
              <p className="text-white/85 text-xs sm:text-sm font-semibold">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10 sm:mb-14">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">What We Offer</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">Premium Relocation Services</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">Every type of move handled with precision, care, and full transparency.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map(({ slug, icon: Icon, title, desc, color, bg, image }) => (
              <motion.div key={slug} variants={fadeUp} whileHover={{ y: -6 }} className="group bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="overflow-hidden h-36 sm:h-44 relative">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg -mt-8 relative z-10 border-2 border-white`}>
                    <Icon className="text-white text-lg" />
                  </div>
                  <h3 className="font-bold text-primary text-sm mb-1">{title}</h3>
                  <p className="text-muted-foreground text-xs mb-3 leading-relaxed hidden sm:block">{desc}</p>
                  <Link href={`/services/${slug}`} className="inline-flex items-center gap-1 text-secondary text-xs font-bold hover:gap-2 transition-all">
                    Learn More <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10 sm:mb-14">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Why SwiftMove</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">The SwiftMove Advantage</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">Enterprise-grade logistics with a premium customer experience.</motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <motion.div key={title} variants={fadeUp} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all group cursor-default">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white text-2xl" />
                </div>
                <h3 className="font-bold text-primary mb-2 text-base">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-14 sm:py-20 bg-primary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10 sm:mb-14">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Simple Process</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-white">Your Move in 5 Simple Steps</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-5 gap-5 sm:gap-3">
            {steps.map(({ num, icon: Icon, title, desc }, i) => (
              <motion.div key={num} variants={fadeUp} className="flex sm:flex-col items-center gap-4 sm:gap-0 sm:text-center bg-white/6 rounded-2xl p-4 sm:p-5">
                <div className="shrink-0 relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-orange-600 flex items-center justify-center shadow-xl shadow-secondary/30 sm:mx-auto sm:mb-4">
                    <Icon className="text-white text-2xl" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-white text-primary text-xs font-extrabold rounded-full flex items-center justify-center shadow">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm mb-1">{title}</h3>
                  <p className="text-white/55 text-xs leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── COST CALCULATOR ── */}
      <section className="py-14 sm:py-20 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Free Estimator</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">Calculate Your Moving Cost</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-sm">Instant estimate — no obligation, no hidden charges.</motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto bg-card rounded-2xl border p-6 sm:p-8 shadow-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {[
                { label: "Pickup City", onChange: (v: string) => setCalcData(d => ({ ...d, from: v })), options: cities, placeholder: "Select city" },
                { label: "Destination City", onChange: (v: string) => setCalcData(d => ({ ...d, to: v })), options: cities, placeholder: "Select city" },
                { label: "Home Size", onChange: (v: string) => setCalcData(d => ({ ...d, size: v })), options: ["1BHK", "2BHK", "3BHK", "Villa"], placeholder: "Select size" },
                { label: "Vehicle Type", onChange: (v: string) => setCalcData(d => ({ ...d, vehicle: v })), options: ["Mini Truck", "Medium Truck", "Large Truck"], placeholder: "Select vehicle" },
              ].map(({ label, onChange, options, placeholder }) => (
                <div key={label}>
                  <label className="text-sm font-semibold mb-1.5 block">{label}</label>
                  <Select onValueChange={onChange}>
                    <SelectTrigger><SelectValue placeholder={placeholder} /></SelectTrigger>
                    <SelectContent>{options.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              ))}
            </div>
            <Button onClick={calcEstimate} className="w-full bg-primary hover:bg-primary/90 h-12 font-bold mb-4">
              <FaMagnifyingGlass className="mr-2" /> Calculate Estimate
            </Button>
            {estimate !== null && (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="bg-secondary/10 border border-secondary/20 rounded-xl p-5 text-center">
                <p className="text-muted-foreground text-sm mb-1">Estimated Moving Cost</p>
                <p className="text-3xl sm:text-4xl font-extrabold text-primary">₹{estimate.toLocaleString()} – ₹{(estimate + 3000).toLocaleString()}</p>
                <p className="text-muted-foreground text-xs mt-2 mb-4">*Final price varies by actual volume & distance. GST extra.</p>
                <Button className="bg-secondary hover:bg-secondary/90 font-bold" asChild>
                  <Link href="/get-quote">Get Exact Quote <FaArrowRight className="ml-2 text-xs" /></Link>
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      {testimonials && testimonials.length > 0 && (
        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10 sm:mb-14">
              <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Testimonials</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary mb-3">What Our Customers Say</motion.h2>
              <motion.div variants={fadeUp} className="flex items-center justify-center gap-1">
                {[1,2,3,4,5].map(i => <FaStar key={i} className="text-secondary text-sm" />)}
                <span className="ml-2 text-primary font-bold text-sm">4.9 / 5 from 2,400+ reviews</span>
              </motion.div>
            </motion.div>

            {currentTestimonial && (
              <motion.div key={testimonialIdx} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border text-center relative">
                  <div className="absolute top-6 left-6 text-4xl text-secondary/20">
                    <FaStar className="opacity-30" />
                  </div>
                  <div className="flex justify-center gap-1 mb-4">
                    {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                      <FaStar key={i} className="text-secondary text-sm" />
                    ))}
                  </div>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6 italic">"{currentTestimonial.review}"</p>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-blue-700 flex items-center justify-center text-white font-bold text-lg shadow">
                      {currentTestimonial.customerName.charAt(0)}
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-primary text-sm">{currentTestimonial.customerName}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <FaLocationDot className="text-secondary text-xs" /> {currentTestimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={() => setTestimonialIdx(i => (i - 1 + (testimonials.length)) % testimonials.length)} className="w-9 h-9 rounded-full border-2 border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-primary">
                <FaChevronLeft className="text-xs" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIdx(i)} className={`h-2 rounded-full transition-all ${i === testimonialIdx ? "bg-secondary w-6" : "bg-gray-300 w-2"}`} />
                ))}
              </div>
              <button onClick={() => setTestimonialIdx(i => (i + 1) % testimonials.length)} className="w-9 h-9 rounded-full border-2 border-primary/20 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-primary">
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {faqs && faqs.length > 0 && (
        <section className="py-14 sm:py-20 bg-background">
          <div className="container max-w-3xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
              <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">FAQ</motion.p>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary">Frequently Asked Questions</motion.h2>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Accordion type="single" collapsible className="space-y-2">
                {faqs.slice(0, 6).map(faq => (
                  <AccordionItem key={faq.id} value={String(faq.id)} className="bg-card rounded-xl border px-5 shadow-sm">
                    <AccordionTrigger className="text-left font-semibold text-primary hover:no-underline py-4 text-sm">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── BLOG ── */}
      {blogData && blogData.posts.length > 0 && (
        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="container">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Our Blog</motion.p>
                <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-extrabold text-primary">Moving Tips & Insights</motion.h2>
              </div>
              <motion.div variants={fadeUp}>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/blog">View All <FaArrowRight className="ml-1 text-xs" /></Link>
                </Button>
              </motion.div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {blogData.posts.map(post => (
                <motion.div key={post.id} variants={fadeUp} className="group bg-white rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-all">
                  <div className="overflow-hidden h-40">
                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-4">
                    <Badge className="mb-2 text-xs bg-secondary/10 text-secondary border-secondary/20">{post.category}</Badge>
                    <h3 className="font-bold text-primary mb-1 line-clamp-2 text-sm leading-snug">{post.title}</h3>
                    <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{post.excerpt}</p>
                    <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-secondary text-xs font-bold hover:gap-2 transition-all">
                      Read More <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── CTA BANNER ── */}
      <section className="py-14 sm:py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
              Ready to Move? Let's Make It Happen.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/65 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Get a free quote in minutes. Our experts are available 24/7.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white px-8 h-12 font-bold shadow-lg shadow-secondary/30 rounded-xl" asChild>
                <Link href="/get-quote">Get Free Quote <FaArrowRight className="ml-2 text-xs" /></Link>
              </Button>
              <a href="tel:18001234567" className="inline-flex items-center gap-2 h-12 px-8 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                <FaPhone className="text-secondary text-sm" /> 1800-123-4567
              </a>
              <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 h-12 px-8 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white text-sm font-semibold transition-colors">
                <FaWhatsapp className="text-base" /> WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
