import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Truck, Phone, MessageCircle, Menu, X, ChevronDown, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    label: "Services", href: "/services",
    children: [
      { href: "/services/household", label: "Household Shifting" },
      { href: "/services/office", label: "Office Relocation" },
      { href: "/services/car", label: "Car Transport" },
      { href: "/services/bike", label: "Bike Transport" },
      { href: "/services/packing", label: "Packing & Unpacking" },
      { href: "/services/warehouse", label: "Warehouse Storage" },
      { href: "/services/international", label: "International Moving" },
    ],
  },
  { href: "/locations", label: "Locations" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-primary shadow-xl shadow-primary/20" : "bg-primary/98 backdrop-blur"} border-b border-white/10`}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white shrink-0">
            <div className="w-9 h-9 bg-secondary rounded-lg flex items-center justify-center">
              <Truck className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight leading-none block">SwiftMove</span>
              <span className="text-[10px] text-white/50 leading-none hidden sm:block">Packers & Movers</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              link.children ? (
                <div key={link.label} className="relative group">
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors rounded-lg hover:bg-white/10">
                    {link.label} <ChevronDown className="h-3.5 w-3.5 group-hover:rotate-180 transition-transform" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-white rounded-xl shadow-2xl border p-2 w-52 grid gap-0.5">
                      {link.children.map(child => (
                        <Link key={child.href} href={child.href} className="block px-3 py-2 text-sm text-foreground hover:bg-secondary/10 hover:text-secondary rounded-lg transition-colors font-medium">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={link.href} href={link.href} className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${location === link.href ? "text-white bg-white/15" : "text-white/80 hover:text-white hover:bg-white/10"}`}>
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:18001234567" className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors">
              <Phone className="h-4 w-4" /> 1800-123-4567
            </a>
            <Button className="bg-secondary hover:bg-secondary/90 text-white font-semibold h-10 px-5 shadow-lg shadow-secondary/30" asChild>
              <Link href="/get-quote">Get Free Quote</Link>
            </Button>
          </div>

          {/* Mobile: Call + Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <a href="tel:18001234567" className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white">
              <Phone className="h-4 w-4" />
            </a>
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[80vw] max-w-sm bg-primary z-50 flex flex-col lg:hidden shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div className="flex items-center gap-2 text-white">
                  <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                    <Truck className="h-4 w-4 text-white" />
                  </div>
                  <span className="font-bold text-base">SwiftMove</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Nav */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {navLinks.map(link => (
                  link.children ? (
                    <div key={link.label}>
                      <button
                        onClick={() => setServicesOpen(v => !v)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-white/90 font-medium text-sm hover:bg-white/10 transition-colors"
                      >
                        {link.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-4 py-1 space-y-1">
                              {link.children.map(child => (
                                <Link key={child.href} href={child.href} className="block px-4 py-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/10 text-sm transition-colors">
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link key={link.href} href={link.href} className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${location === link.href ? "bg-secondary text-white" : "text-white/90 hover:bg-white/10 hover:text-white"}`}>
                      {link.label}
                    </Link>
                  )
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-white/10 space-y-3">
                <a href="tel:18001234567" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/10 text-white font-medium text-sm">
                  <Phone className="h-4 w-4" /> 1800-123-4567 (Free)
                </a>
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold h-11" asChild>
                  <Link href="/get-quote">Get Free Quote</Link>
                </Button>
                <a href="https://wa.me/919876543210" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-medium text-sm">
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a1224] text-white/70 pt-14 pb-28 md:pb-14 border-t border-white/10">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 text-white mb-4">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <Truck className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold">SwiftMove</span>
          </div>
          <p className="text-sm mb-5 leading-relaxed">India's most trusted relocation partner serving 150+ cities for 12+ years. Your precious belongings, our expert hands.</p>
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 text-secondary mt-0.5 shrink-0" />
            <span>123 Logistics Park, BKC, Mumbai, 400051</span>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Quick Links</h4>
          <div className="flex flex-col gap-2.5 text-sm">
            {[["About Us", "/about"], ["Services", "/services"], ["Locations", "/locations"], ["Blog", "/blog"], ["Contact", "/contact"], ["Get Quote", "/get-quote"]].map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-secondary transition-colors">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Services</h4>
          <div className="flex flex-col gap-2.5 text-sm">
            {[["Household Shifting", "/services/household"], ["Office Relocation", "/services/office"], ["Car Transport", "/services/car"], ["Bike Transport", "/services/bike"], ["Warehouse Storage", "/services/warehouse"], ["International Moving", "/services/international"]].map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-secondary transition-colors">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">Contact Us</h4>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:18001234567" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <Phone className="h-3.5 w-3.5 text-secondary shrink-0" /> 1800-123-4567
            </a>
            <a href="https://wa.me/919876543210" className="flex items-center gap-2 hover:text-secondary transition-colors">
              <MessageCircle className="h-3.5 w-3.5 text-secondary shrink-0" /> +91 98765 43210
            </a>
            <a href="mailto:hello@swiftmove.in" className="hover:text-secondary transition-colors">hello@swiftmove.in</a>
            <div className="mt-2">
              <p className="text-white/40 text-xs mb-2">Mon–Sat: 8AM–8PM &nbsp;|&nbsp; Sun: 10AM–4PM</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
        <p>&copy; {new Date().getFullYear()} SwiftMove Packers & Movers. All rights reserved.</p>
        <p className="text-white/40">Licensed &amp; Insured | GST Registered | ISO 9001:2015</p>
      </div>
    </footer>
  );
}

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
      <div className="grid grid-cols-3 divide-x divide-gray-200">
        <a href="tel:18001234567" className="flex flex-col items-center justify-center py-3 gap-1 text-primary hover:bg-primary/5 transition-colors">
          <Phone className="h-5 w-5" />
          <span className="text-[10px] font-semibold">Call Now</span>
        </a>
        <Link href="/get-quote" className="flex flex-col items-center justify-center py-3 gap-1 bg-secondary text-white">
          <Truck className="h-5 w-5" />
          <span className="text-[10px] font-semibold">Get Quote</span>
        </Link>
        <a href="https://wa.me/919876543210" className="flex flex-col items-center justify-center py-3 gap-1 text-[#25D366] hover:bg-green-50 transition-colors">
          <MessageCircle className="h-5 w-5" />
          <span className="text-[10px] font-semibold">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />

      {/* WhatsApp Float — desktop only */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-50 items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Mobile Sticky Bottom Bar */}
      <MobileStickyBar />
    </div>
  );
}
