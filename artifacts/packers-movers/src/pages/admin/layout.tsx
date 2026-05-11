import { Link, useLocation } from "wouter";
import { Truck, LayoutDashboard, Users, MessageSquare, FileText, HelpCircle, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquare },
  { href: "/admin/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/faqs", label: "FAQs", icon: HelpCircle },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return location === href || location === href + "/";
    return location.startsWith(href);
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <aside className="w-64 bg-[hsl(var(--primary))] flex flex-col shrink-0">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-2 text-white mb-1">
            <Truck className="h-6 w-6 text-secondary" />
            <span className="font-bold text-lg">SwiftMove</span>
          </div>
          <p className="text-white/50 text-xs">Admin Dashboard</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon, exact }) => (
            <Link key={href} href={href}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer",
                isActive(href, exact)
                  ? "bg-secondary text-white shadow-lg shadow-secondary/30"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              )} data-testid={`nav-admin-${label.toLowerCase().replace(/\s/g, '-')}`}>
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Link href="/">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer" data-testid="nav-admin-back-to-site">
              <Home className="h-4 w-4" />
              Back to Website
            </div>
          </Link>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
