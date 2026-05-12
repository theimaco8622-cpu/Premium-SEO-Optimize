import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  FaShieldHalved, FaUsers, FaAward, FaBullseye, FaCircleCheck,
  FaTrophy, FaHandshake, FaMedal, FaRankingStar
} from "react-icons/fa6";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const timeline = [
  { year: "2012", title: "Founded in Mumbai", desc: "SwiftMove was founded with a vision to bring premium logistics to Indian consumers." },
  { year: "2015", title: "Expanded to 20 Cities", desc: "Rapid growth across major metro cities with our signature white-glove service." },
  { year: "2018", title: "Launched GPS Tracking", desc: "Introduced real-time shipment tracking — a first for the Indian moving industry." },
  { year: "2020", title: "ISO 9001 Certified", desc: "Achieved ISO certification for our quality management systems and processes." },
  { year: "2022", title: "International Services", desc: "Launched end-to-end international relocation services to 40+ countries." },
  { year: "2024", title: "150+ Cities & 15,000+ Customers", desc: "Now India's most trusted relocation partner with an impeccable track record." },
];

const team = [
  { name: "Rajesh Kumar", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80", bio: "12+ years in logistics. Previously at DHL and Blue Dart." },
  { name: "Priya Sharma", role: "Head of Operations", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80", bio: "Supply chain expert with pan-India network experience." },
  { name: "Amit Mehta", role: "Chief Technology Officer", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80", bio: "Built our proprietary tracking and dispatch platform." },
  { name: "Sunita Verma", role: "Head of Customer Success", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80", bio: "Passionate about making every customer's move exceptional." },
];

const achievements = [
  { icon: FaTrophy, color: "from-yellow-400 to-yellow-600", title: "ISO 9001:2015 Certified", desc: "Certified by Bureau Veritas India for quality management." },
  { icon: FaAward, color: "from-violet-500 to-violet-700", title: "Best Movers Award 2023", desc: "India Logistics Excellence Awards — customer satisfaction." },
  { icon: FaRankingStar, color: "from-blue-500 to-blue-700", title: "GSTIN Registered", desc: "Fully compliant with transparent billing and GST invoices." },
  { icon: FaMedal, color: "from-emerald-500 to-emerald-700", title: "IBA Approved", desc: "Approved by Indian Banks Association for relocations." },
];

export function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-primary py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1224] to-[#1a2d5a]" />
        <div className="container relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 mb-4 text-xs sm:text-sm">About Us</Badge>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-5xl font-extrabold text-white mb-4">12 Years of Moving Trust</motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
              SwiftMove was born from a simple belief: every relocation deserves the same care you'd give your most precious memories.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 sm:py-20 bg-background">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&q=80" alt="SwiftMove team" className="rounded-2xl shadow-xl w-full object-cover h-64 sm:h-80 md:h-[420px]" />
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-3">Our Story</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary mb-4">From One Truck to India's Most Trusted Movers</motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-4 text-sm">
              It started with a single truck, two dedicated employees, and an obsession with doing moves the right way. Rajesh Kumar, frustrated by poor service during his own family's relocation, decided to build something better.
            </motion.p>
            <motion.p variants={fadeUp} className="text-muted-foreground leading-relaxed mb-6 text-sm">
              Today, SwiftMove operates across 150+ cities with 500+ trained professionals, a GPS-tracked fleet, and a reputation built entirely on word-of-mouth from 15,000+ happy customers.
            </motion.p>
            <motion.div variants={stagger} className="grid grid-cols-2 gap-3">
              {[
                { icon: FaShieldHalved, text: "ISO 9001 Certified", color: "text-blue-500", bg: "bg-blue-50" },
                { icon: FaAward, text: "Best Movers 2023", color: "text-violet-500", bg: "bg-violet-50" },
                { icon: FaBullseye, text: "Zero Damage Record", color: "text-emerald-500", bg: "bg-emerald-50" },
                { icon: FaUsers, text: "500+ Trained Staff", color: "text-orange-500", bg: "bg-orange-50" },
              ].map(({ icon: Icon, text, color, bg }) => (
                <motion.div key={text} variants={fadeUp} className={`flex items-center gap-2.5 ${bg} rounded-xl px-3 py-2.5`}>
                  <Icon className={`${color} text-base shrink-0`} />
                  <span className="text-xs sm:text-sm font-semibold text-primary">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 sm:py-20 bg-slate-50">
        <div className="container grid md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl p-7 border shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mb-5 shadow-lg">
              <FaBullseye className="text-white text-xl" />
            </div>
            <h3 className="text-xl font-bold text-primary mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">To deliver a flawless relocation experience that feels effortless — from the first call to the last box unpacked. We treat every move as if it were our own family's.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-primary rounded-2xl p-7 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-orange-600 flex items-center justify-center mb-5 shadow-lg">
              <FaHandshake className="text-white text-xl" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Vision</h3>
            <p className="text-white/70 leading-relaxed text-sm">To be the most trusted logistics brand in South Asia — where premium service is accessible to every household, and technology makes moving transparent, predictable, and stress-free.</p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 sm:py-20 bg-background">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Journey</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary">Our Story, Year by Year</motion.h2>
          </motion.div>
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary to-blue-500" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-6">
              {timeline.map(({ year, title, desc }) => (
                <motion.div key={year} variants={fadeUp} className="flex gap-6 pl-14 relative">
                  <div className="absolute left-3 w-5 h-5 rounded-full bg-gradient-to-br from-secondary to-orange-600 top-1.5 -translate-x-1/2 shadow-lg shadow-secondary/30 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <div className="bg-card rounded-xl p-4 border shadow-sm flex-1 hover:shadow-md transition-shadow">
                    <span className="text-secondary font-bold text-xs bg-secondary/10 px-2 py-0.5 rounded-full">{year}</span>
                    <h3 className="font-bold text-primary mt-2 mb-1 text-sm">{title}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 sm:py-20 bg-slate-50">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Leadership</motion.p>
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-primary">Meet the Team</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {team.map(({ name, role, img, bio }) => (
              <motion.div key={name} variants={fadeUp} whileHover={{ y: -4 }} className="bg-white rounded-xl overflow-hidden border shadow-sm text-center group">
                <div className="relative overflow-hidden">
                  <img src={img} alt={name} className="w-full h-36 sm:h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-primary text-sm">{name}</h3>
                  <p className="text-secondary text-xs font-semibold mb-1">{role}</p>
                  <p className="text-muted-foreground text-xs hidden sm:block">{bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-20 bg-primary">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold text-white">Certifications & Achievements</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map(({ icon: Icon, color, title, desc }) => (
              <motion.div key={title} variants={fadeUp} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 hover:bg-white/15 transition-colors">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="text-white font-bold mb-1 text-sm">{title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
