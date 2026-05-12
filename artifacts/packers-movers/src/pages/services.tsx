import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { FaHouse, FaBuilding, FaCar, FaMotorcycle, FaBoxesStacked, FaTruck, FaWarehouse, FaGlobe, FaArrowRight, FaCircleCheck, FaPhone } from "react-icons/fa6";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const allServices = [
  {
    slug: "household", icon: FaHouse, title: "Household Shifting", tagline: "Your Home, Our Responsibility",
    color: "from-blue-500 to-blue-700", lightBg: "bg-blue-50", textColor: "text-blue-600",
    desc: "Complete home relocation with premium packing, careful loading, GPS tracking, and safe delivery.",
    image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=800&q=80",
    benefits: ["Dedicated move coordinator", "Premium packing materials", "GPS tracked vehicles", "Real-time updates", "Doorstep delivery", "Insurance included"],
    process: ["Free home survey", "Custom packing plan", "Professional packing", "Loading with care", "Tracked transit", "Delivery & unpacking"],
    faqs: [
      { q: "How early should I book for household shifting?", a: "We recommend booking 2-4 weeks in advance, especially during peak season." },
      { q: "Is insurance included?", a: "Yes, basic transit insurance is included. You can upgrade to comprehensive coverage." },
    ]
  },
  {
    slug: "office", icon: FaBuilding, title: "Office Relocation", tagline: "Zero Downtime. Maximum Efficiency.",
    color: "from-violet-500 to-violet-700", lightBg: "bg-violet-50", textColor: "text-violet-600",
    desc: "Structured office moves designed around your business hours to ensure continuity.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    benefits: ["After-hours & weekend moves", "IT equipment specialists", "Server room relocation", "Furniture disassembly", "Cable management", "Minimal business disruption"],
    process: ["Site assessment", "Move plan with floor layout", "IT audit & planning", "After-hours packing", "Secure transport", "Setup & reconnection"],
    faqs: [
      { q: "Can you move server racks and IT equipment?", a: "Yes, we have certified IT handling specialists for sensitive equipment." },
      { q: "Do you offer weekend moves?", a: "Absolutely. Weekend and after-hours moves are our specialty for office clients." },
    ]
  },
  {
    slug: "car", icon: FaCar, title: "Car Transportation", tagline: "Drive-In. Delivered Safely.",
    color: "from-emerald-500 to-emerald-700", lightBg: "bg-emerald-50", textColor: "text-emerald-600",
    desc: "Door-to-door car transport on open or enclosed carriers with GPS tracking.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    benefits: ["Open & enclosed carriers", "Pan-India delivery", "GPS tracking", "Comprehensive insurance", "Pre & post inspection", "Zero damage guarantee"],
    process: ["Book & schedule pickup", "Vehicle condition report", "Secure loading", "GPS tracked transit", "Delivery inspection", "Sign-off & handover"],
    faqs: [
      { q: "Which is better — open or enclosed carrier?", a: "Enclosed carriers offer maximum protection for luxury/vintage cars. Open carriers are cost-effective for standard vehicles." },
      { q: "How long does car transport take?", a: "Typically 3-7 days depending on distance. We provide estimated delivery windows at booking." },
    ]
  },
  {
    slug: "bike", icon: FaMotorcycle, title: "Bike Transportation", tagline: "Two-Wheeled. Fully Protected.",
    color: "from-orange-500 to-orange-700", lightBg: "bg-orange-50", textColor: "text-orange-600",
    desc: "Safe and insured two-wheeler transport with proper cradle mounting.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    benefits: ["Secure cradle mounting", "Pan-India coverage", "Insurance included", "Fuel tank emptied safely", "Battery check", "Delivered in original condition"],
    process: ["Book online or call", "Pre-inspection photos", "Cradle mount & strap", "Enclosed loading", "Tracked transit", "Inspection at delivery"],
    faqs: [
      { q: "Do I need to drain the fuel tank?", a: "Yes, we require the fuel tank to be less than 1/4 full for safe transport." },
      { q: "Can I transport a modified or vintage bike?", a: "Yes, we use custom mounting for modified and vintage bikes. Please inform us at booking." },
    ]
  },
  {
    slug: "packing", icon: FaBoxesStacked, title: "Packing & Unpacking", tagline: "Packed to Perfection.",
    color: "from-yellow-500 to-yellow-600", lightBg: "bg-yellow-50", textColor: "text-yellow-600",
    desc: "Professional packing with bubble wrap, corrugated boxes, stretch wrap, and custom crates.",
    image: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=800&q=80",
    benefits: ["Premium packing materials", "Room-by-room labelling", "Fragile item specialists", "Custom crating", "Artwork & antique packing", "Unpacking & arrangement"],
    process: ["Material assessment", "Custom box sizing", "Category-wise packing", "Fragile handling", "Labelling & inventory", "Delivery & unpacking"],
    faqs: [
      { q: "Do you provide packing materials?", a: "Yes, all premium packing materials are included in our service." },
      { q: "How do you handle fragile antiques?", a: "We use custom crates, museum-grade foam, and specialist packers for antiques and artwork." },
    ]
  },
  {
    slug: "loading", icon: FaTruck, title: "Loading & Unloading", tagline: "Heavy Lifting, Light on Your Mind.",
    color: "from-red-500 to-red-700", lightBg: "bg-red-50", textColor: "text-red-600",
    desc: "Expert loading teams with proper equipment to move any item safely.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    benefits: ["Trained loading crews", "Hydraulic equipment", "Stair & elevator handling", "Heavy furniture specialists", "No damage guarantee", "Quick turnaround"],
    process: ["Site assessment", "Equipment preparation", "Systematic loading", "Strapping & securing", "Unloading at destination", "Placement as required"],
    faqs: [
      { q: "Do you handle heavy piano or safe relocation?", a: "Yes, we have specialized equipment and teams for pianos, safes, and other heavy items." },
    ]
  },
  {
    slug: "warehouse", icon: FaWarehouse, title: "Warehouse Services", tagline: "Store with Confidence.",
    color: "from-cyan-500 to-cyan-700", lightBg: "bg-cyan-50", textColor: "text-cyan-600",
    desc: "Secure, climate-controlled short and long-term storage across India.",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    benefits: ["Climate-controlled storage", "24/7 security surveillance", "Flexible durations", "Insurance coverage", "Easy access anytime", "Pan-India locations"],
    process: ["Inventory assessment", "Packing for storage", "Secure loading", "Warehouse check-in", "Regular condition checks", "Retrieval on request"],
    faqs: [
      { q: "What is the minimum storage period?", a: "We offer storage from as little as 1 week up to multiple years." },
      { q: "Can I access my items during storage?", a: "Yes, with 24-hour advance notice you can access your stored items." },
    ]
  },
  {
    slug: "international", icon: FaGlobe, title: "International Relocation", tagline: "Across Borders. Beyond Limits.",
    color: "from-indigo-500 to-indigo-700", lightBg: "bg-indigo-50", textColor: "text-indigo-600",
    desc: "End-to-end international moving with customs clearance and global logistics.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    benefits: ["Customs documentation", "40+ country coverage", "Sea & air freight", "FIDI FAIM certified", "Destination services", "Pet relocation"],
    process: ["Pre-move survey", "Customs consultation", "Export packing", "Customs clearance", "International freight", "Destination delivery"],
    faqs: [
      { q: "Do you handle customs clearance?", a: "Yes, our customs specialists handle all documentation and clearance at both origin and destination." },
      { q: "Can you move pets internationally?", a: "Yes, we offer certified pet relocation services with all required health certificates." },
    ]
  },
];

export function Services() {
  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">Our Services</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-3">Premium Moving Services</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">
              From household moves to international relocations — handled with precision, care, and transparency.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {allServices.map(({ slug, icon: Icon, title, desc, color, image }) => (
              <motion.div key={slug} variants={fadeUp} whileHover={{ y: -6 }} className="group bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300" data-testid={`card-service-${slug}`}>
                <div className="overflow-hidden h-36 sm:h-44 relative">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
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
    </div>
  );
}

export function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const service = allServices.find(s => s.slug === params?.slug) ?? allServices[0];
  const { icon: Icon, title, tagline, desc, image, benefits, process, faqs, color, lightBg, textColor } = service;

  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${image})` }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-xl`}>
                <Icon className="text-white text-xl" />
              </div>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-xs sm:text-sm">{title}</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 leading-tight">{tagline}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base mb-6">{desc}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Button className="bg-secondary hover:bg-secondary/90 h-11 px-6 font-bold text-sm rounded-xl" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <a href="tel:18001234567" className="inline-flex items-center gap-2 h-11 px-6 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                <FaPhone className="text-secondary text-xs" /> Call Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={image} alt={title} className="rounded-2xl shadow-xl w-full object-cover h-56 sm:h-72 md:h-[380px]" loading="lazy" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">What's Included</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary mb-6">Service Benefits</motion.h2>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map(b => (
                <motion.div key={b} variants={fadeUp} className="flex items-center gap-3">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow`}>
                    <FaCircleCheck className="text-white text-xs" />
                  </div>
                  <span className="text-sm text-foreground font-medium">{b}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-primary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-white">How It Works</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {process.map((step, i) => (
              <motion.div key={step} variants={fadeUp} className="text-center">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-3 shadow-lg relative`}>
                  <span className="text-white font-bold">{i + 1}</span>
                </div>
                <p className="text-white text-xs font-semibold leading-snug">{step}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-slate-50">
        <div className="container max-w-2xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-8">
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary">Common Questions</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-4">
            {faqs.map(({ q, a }) => (
              <motion.div key={q} variants={fadeUp} className="bg-white rounded-xl border p-5 shadow-sm">
                <div className="flex gap-3">
                  <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${color} flex items-center justify-center shrink-0 mt-0.5`}>
                    <span className="text-white text-xs font-bold">Q</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-2 text-sm">{q}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
