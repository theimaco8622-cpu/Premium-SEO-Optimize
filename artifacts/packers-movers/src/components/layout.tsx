import { Link } from "wouter";
import { Truck, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-primary/95 backdrop-blur supports-[backdrop-filter]:bg-primary/80">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white">
          <Truck className="h-8 w-8 text-secondary" />
          <span className="text-xl font-bold tracking-tight">SwiftMove</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Home</Link>
          <Link href="/about" className="text-sm font-medium text-white/80 hover:text-white transition-colors">About</Link>
          <Link href="/services" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Services</Link>
          <Link href="/locations" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Locations</Link>
          <Link href="/blog" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Blog</Link>
          <Link href="/contact" className="text-sm font-medium text-white/80 hover:text-white transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="hidden lg:flex border-white/20 text-primary bg-white hover:bg-white/90">
            <Phone className="mr-2 h-4 w-4" />
            1800-123-4567
          </Button>
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Get Free Quote
          </Button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#0a1224] text-white/70 py-12 border-t border-white/10">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white mb-4">
            <Truck className="h-6 w-6 text-secondary" />
            <span className="text-lg font-bold">SwiftMove</span>
          </div>
          <p className="text-sm mb-4">India's most trusted relocation partner serving 150+ cities for 12+ years. Your precious belongings, our expert hands.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/about" className="hover:text-secondary">About Us</Link>
            <Link href="/services" className="hover:text-secondary">Services</Link>
            <Link href="/locations" className="hover:text-secondary">Locations</Link>
            <Link href="/blog" className="hover:text-secondary">Blog</Link>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/services/household" className="hover:text-secondary">Household Shifting</Link>
            <Link href="/services/office" className="hover:text-secondary">Office Relocation</Link>
            <Link href="/services/vehicle" className="hover:text-secondary">Vehicle Transport</Link>
            <Link href="/services/international" className="hover:text-secondary">International Moving</Link>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-2 text-sm">
            <p>123 Logistics Park, Mumbai, India</p>
            <p>Phone: 1800-123-4567</p>
            <p>Email: hello@swiftmove.in</p>
          </div>
        </div>
      </div>
      <div className="container mt-12 pt-8 border-t border-white/10 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} SwiftMove Packers & Movers. All rights reserved.</p>
      </div>
    </footer>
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
      <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-50">
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}