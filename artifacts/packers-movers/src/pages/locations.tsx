import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { MapPin, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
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
      <section className="bg-primary py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-6">Locations</Badge></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold text-white mb-6">We Move Across India</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg max-w-2xl mx-auto">Premium packing and moving services in 150+ cities. Find your city below and get expert local support.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cities.map(({ slug, name, tagline, image }) => (
              <motion.div key={slug} variants={fadeUp} whileHover={{ y: -6 }} className="group bg-card rounded-2xl overflow-hidden border shadow-sm hover:shadow-lg transition-all" data-testid={`card-city-${slug}`}>
                <div className="overflow-hidden h-40">
                  <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                    <h3 className="font-bold text-primary">{name}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{tagline}</p>
                  <Link href={`/locations/${slug}`} className="inline-flex items-center gap-1 text-secondary text-sm font-semibold hover:gap-2 transition-all">
                    View Details <ArrowRight className="h-4 w-4" />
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

  return (
    <div className="w-full">
      <section className="bg-primary py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url(${city.image})` }} />
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="mb-4">
              <Badge className="bg-secondary/20 text-secondary border-secondary/30">Packers & Movers in {city.name}</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold text-white mb-4">{city.tagline}</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg mb-8">{city.desc}</motion.p>
            <motion.div variants={fadeUp} className="flex gap-4">
              <Button className="bg-secondary hover:bg-secondary/90 h-12 px-8 font-semibold" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 h-12 px-8">Call 1800-123-4567</Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src={city.image} alt={city.name} className="rounded-3xl shadow-2xl w-full object-cover h-[400px]" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Serving {city.name}</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-primary mb-6">Premium Packers & Movers in {city.name}</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-6">{city.desc} Our team of trained professionals, GPS-tracked fleet, and 24/7 customer support ensure your move is seamless from start to finish.</motion.p>
            <motion.div variants={stagger} className="space-y-3">
              {["Local & inter-city moves from/to " + city.name, "Office relocation specialists in " + city.name, "Vehicle transport in " + city.name + " & nearby", "Warehouse storage facilities in " + city.name, "24/7 support for " + city.name + " customers"].map(item => (
                <motion.div key={item} variants={fadeUp} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
                  <span className="text-sm text-foreground">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-extrabold text-white mb-4">Ready to Move in {city.name}?</motion.h2>
            <motion.p variants={fadeUp} className="text-white/80 mb-8">Get a free, no-obligation quote from our {city.name} relocation experts today.</motion.p>
            <motion.div variants={fadeUp} className="flex gap-4 justify-center">
              <Button size="lg" className="bg-white text-secondary hover:bg-white/90 px-10 h-12 font-semibold" asChild>
                <Link href="/get-quote">Get Free Quote</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 px-10 h-12">Call Now</Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
