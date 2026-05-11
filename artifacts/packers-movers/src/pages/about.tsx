import { motion } from "framer-motion";
import { Shield, Users, Award, Target, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const timeline = [
  { year: "2012", title: "Founded in Mumbai", desc: "SwiftMove was founded with a vision to bring premium logistics to Indian consumers." },
  { year: "2015", title: "Expanded to 20 Cities", desc: "Rapid growth across major metro cities with our signature white-glove service." },
  { year: "2018", title: "Launched GPS Tracking", desc: "Introduced real-time shipment tracking — a first for the Indian moving industry." },
  { year: "2020", title: "ISO 9001 Certified", desc: "Achieved ISO certification for our quality management systems and processes." },
  { year: "2022", title: "International Services", desc: "Launched end-to-end international relocation services to 40+ countries." },
  { year: "2024", title: "150+ Cities & 15,000+ Happy Customers", desc: "Now India's most trusted relocation partner with an impeccable track record." },
];

const team = [
  { name: "Rajesh Kumar", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80", bio: "12+ years in logistics. Previously at DHL and Blue Dart." },
  { name: "Priya Sharma", role: "Head of Operations", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80", bio: "Supply chain expert with pan-India network experience." },
  { name: "Amit Mehta", role: "Chief Technology Officer", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80", bio: "Built our proprietary tracking and dispatch platform." },
  { name: "Sunita Verma", role: "Head of Customer Success", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80", bio: "Passionate about making every customer's move exceptional." },
];

export function About() {
  return (
    <div className="w-full">
      <section className="bg-primary py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}><Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-6">About Us</Badge></motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-extrabold text-white mb-6">12 Years of Moving Trust</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-lg max-w-3xl mx-auto">SwiftMove was born from a simple belief: every relocation deserves the same care you'd give your most precious memories. We've made that mission our north star since 2012.</motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80" alt="SwiftMove team" className="rounded-3xl shadow-2xl w-full object-cover h-[450px]" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-4">Our Story</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-primary mb-6">From One Truck to India's Most Trusted Movers</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-5">It started with a single truck, two dedicated employees, and an obsession with doing moves the right way. Rajesh Kumar, frustrated by the poor service his family experienced during a relocation, decided to build something better.</motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-8">Today, SwiftMove operates across 150+ cities with 500+ trained professionals, a fleet of GPS-tracked vehicles, and a reputation built entirely on word-of-mouth from 15,000+ happy customers.</motion.p>
            <motion.div variants={stagger} className="grid grid-cols-2 gap-4">
              {[{ icon: Shield, text: "ISO 9001 Certified" }, { icon: Award, text: "Best Movers Award 2023" }, { icon: Target, text: "Zero Damage Record" }, { icon: Users, text: "500+ Trained Staff" }].map(({ icon: Icon, text }) => (
                <motion.div key={text} variants={fadeUp} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-secondary" />
                  </div>
                  <span className="text-sm font-medium text-primary">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="container grid md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-3xl p-10 border shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-6"><Target className="h-6 w-6 text-white" /></div>
            <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">To deliver a flawless relocation experience that feels effortless for the customer — from the first call to the last box unpacked. We treat every move as if it were our own family's.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-primary rounded-3xl p-10 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-6"><Award className="h-6 w-6 text-white" /></div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-white/70 leading-relaxed">To be the most trusted logistics brand in South Asia — where premium service is accessible to every household, and technology makes the moving experience transparent, predictable, and stress-free.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Journey</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-primary">Our Story, Year by Year</motion.h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
              {timeline.map(({ year, title, desc }) => (
                <motion.div key={year} variants={fadeUp} className="flex gap-8 pl-16 relative">
                  <div className="absolute left-4 w-5 h-5 rounded-full border-2 border-secondary bg-background top-1 -translate-x-1/2 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  <div className="bg-card rounded-xl p-5 border shadow-sm flex-1">
                    <span className="text-secondary font-bold text-sm">{year}</span>
                    <h3 className="font-bold text-primary mt-1 mb-2">{title}</h3>
                    <p className="text-muted-foreground text-sm">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-secondary font-semibold text-sm uppercase tracking-widest mb-3">Leadership</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-primary">Meet the Team</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map(({ name, role, img, bio }) => (
              <motion.div key={name} variants={fadeUp} whileHover={{ y: -6 }} className="bg-card rounded-2xl overflow-hidden border shadow-sm text-center" data-testid={`card-team-${name.toLowerCase().replace(/\s/g, '-')}`}>
                <img src={img} alt={name} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h3 className="font-bold text-primary">{name}</h3>
                  <p className="text-secondary text-sm font-medium mb-2">{role}</p>
                  <p className="text-muted-foreground text-xs">{bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeUp} className="text-4xl font-extrabold text-white mb-6">Certifications & Achievements</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { title: "ISO 9001:2015 Certified", desc: "Quality management systems certified by Bureau Veritas India." },
              { title: "Best Movers Award 2023", desc: "Awarded by India Logistics Excellence Awards for customer satisfaction." },
              { title: "GSTIN Registered", desc: "Fully compliant business with transparent billing and GST invoices." },
              { title: "IBA Approved", desc: "Approved by Indian Banks Association for bank loan relocations." },
            ].map(({ title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <CheckCircle2 className="h-8 w-8 text-secondary mb-4" />
                <h3 className="text-white font-bold mb-2">{title}</h3>
                <p className="text-white/60 text-sm">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
