import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FaLocationDot, FaArrowRight, FaPhone, FaTruck,
  FaBuilding, FaCar, FaWarehouse, FaHeadset
} from "react-icons/fa6";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const cities = [
  { slug: "delhi", name: "Delhi", tagline: "The Capital Move Specialists", image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80", desc: "Serving Delhi NCR including Gurgaon, Noida, Faridabad, and Ghaziabad with 500+ successful moves monthly." },
  { slug: "mumbai", name: "Mumbai", tagline: "Maximum City. Maximum Care.", image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=600&q=80", desc: "Mumbai's premium movers — from South Mumbai heritage buildings to Thane suburbs." },
  { slug: "bangalore", name: "Bangalore", tagline: "Tech Hub's Trusted Movers", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&q=80", desc: "IT professionals and startups trust SwiftMove for their Bangalore relocations." },
  { slug: "hyderabad", name: "Hyderabad", tagline: "From Hitech City to Heritage", image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=600&q=80", desc: "Full-service moving across Hyderabad, Secunderabad, Cyberabad, and beyond." },
  { slug: "chennai", name: "Chennai", tagline: "Chennai's Premium Relocation", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80", desc: "Trusted by Chennai's professionals for inter-city and local moves alike." },
  { slug: "pune", name: "Pune", tagline: "The Oxford City's Movers", image: "https://images.unsplash.com/photo-1569863286136-c4b4f0d0b0b7?w=600&q=80", desc: "Premium residential and commercial relocation across Pune and PCMC." },
  { slug: "jaipur", name: "Jaipur", tagline: "Pink City to Any City", image: "https://images.unsplash.com/photo-1477587458883-47145ed6b248?w=600&q=80", desc: "Serving Jaipur and all Rajasthan cities with our premium moving services." },
  { slug: "ahmedabad", name: "Ahmedabad", tagline: "Gujarat's Most Trusted Movers", image: "https://images.unsplash.com/photo-1562932831-afb780fb9ec8?w=600&q=80", desc: "End-to-end relocation across Ahmedabad, Surat, Vadodara, and Rajkot." },
  { slug: "kolkata", name: "Kolkata", tagline: "City of Joy, Stress-Free Moves", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", desc: "Premium packing and moving services across Kolkata and West Bengal." },
  { slug: "surat", name: "Surat", tagline: "Diamond City's Diamond Service", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", desc: "Trusted commercial and household relocation services in Surat." },
  { slug: "lucknow", name: "Lucknow", tagline: "Nawabi City, Premium Moving", image: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&q=80", desc: "Full-service moving in Lucknow and across Uttar Pradesh." },
  { slug: "chandigarh", name: "Chandigarh", tagline: "The City Beautiful, Beautiful Moves", image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&q=80", desc: "Serving Chandigarh, Mohali, Panchkula, and the tri-city region." },
];

export function Locations() {
  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">
                <FaLocationDot className="inline mr-1" /> Locations
              </Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-3">We Move Across India</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base max-w-xl mx-auto">Premium packing and moving services in 150+ cities.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {cities.map(({ slug, name, tagline, image }) => (
              <motion.div key={slug} variants={fadeUp} whileHover={{ y: -5 }} className="group bg-card rounded-xl overflow-hidden border shadow-sm hover:shadow-lg transition-all duration-300" data-testid={`card-city-${slug}`}>
                <div className="overflow-hidden h-36 relative">
                  <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-2 left-3 flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center shadow">
                      <FaLocationDot className="text-white text-xs" />
                    </div>
                    <span className="text-white font-bold text-sm drop-shadow">{name}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-muted-foreground text-xs mb-3">{tagline}</p>
                  <Link href={`/locations/${slug}`} className="inline-flex items-center gap-1 text-secondary text-xs font-bold hover:gap-2 transition-all">
                    View Details <FaArrowRight className="text-xs" />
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

export function CityPage() {
  const [, params] = useRoute("/locations/:city");
  const city = cities.find(c => c.slug === params?.city) ?? cities[0];

  const cityServices = [
    { icon: FaTruck, color: "from-blue-500 to-blue-700", label: `Local moves in ${city.name}` },
    { icon: FaBuilding, color: "from-violet-500 to-violet-700", label: `Office relocation in ${city.name}` },
    { icon: FaCar, color: "from-emerald-500 to-emerald-700", label: `Vehicle transport in ${city.name}` },
    { icon: FaWarehouse, color: "from-cyan-500 to-cyan-700", label: `Warehouse storage near ${city.name}` },
    { icon: FaHeadset, color: "from-rose-500 to-rose-700", label: `24/7 support for ${city.name}` },
  ];

  return (
    <div className="w-full">
      <section className="bg-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${city.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-2xl">
            <motion.div variants={fadeUp} className="mb-4">
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-xs sm:text-sm">
                <FaLocationDot className="inline mr-1" /> Packers & Movers in {city.name}
              </Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-3 leading-tight">{city.tagline}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-base mb-6">{city.desc}</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <Button className="bg-secondary hover:bg-secondary/90 h-11 px-6 font-bold text-sm rounded-xl" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <a href="tel:18001234567" className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                <FaPhone className="text-secondary text-sm" /> 1800-123-4567
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={city.image} alt={city.name} className="rounded-2xl shadow-xl w-full object-cover h-56 sm:h-72 md:h-[360px]" loading="lazy" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Serving {city.name}</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary mb-4">Premium Packers & Movers in {city.name}</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-5 text-sm">{city.desc} Our trained professionals, GPS-tracked fleet, and 24/7 support ensure your move is seamless.</motion.p>
            <motion.div variants={stagger} className="space-y-2.5">
              {cityServices.map(({ icon: Icon, color, label }) => (
                <motion.div key={label} variants={fadeUp} className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 py-2.5">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow`}>
                    <Icon className="text-white text-sm" />
                  </div>
                  <span className="text-sm text-foreground font-medium">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-r from-secondary to-orange-600">
        <div className="container text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Ready to Move in {city.name}?</motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 mb-6 text-sm sm:text-base">Get a free, no-obligation quote from our experts today.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3 justify-center">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 px-8 h-11 font-bold text-sm rounded-xl" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <a href="tel:18001234567" className="inline-flex items-center gap-2 h-11 px-8 rounded-xl border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors">
                <FaPhone className="text-sm" /> Call Now
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
