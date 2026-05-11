import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";
import { Home } from "@/pages/home";
import { About } from "@/pages/about";
import { Services, ServiceDetail } from "@/pages/services";
import { Blog, BlogPost } from "@/pages/blog";
import { Contact } from "@/pages/contact";
import { Locations, CityPage } from "@/pages/locations";
import { GetQuote } from "@/pages/get-quote";
import { AdminLayout } from "@/pages/admin/layout";
import { Dashboard } from "@/pages/admin/dashboard";
import { AdminLeads } from "@/pages/admin/leads";
import { AdminTestimonials } from "@/pages/admin/testimonials";
import { AdminBlog } from "@/pages/admin/blog";
import { AdminFaqs } from "@/pages/admin/faqs";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

function AdminRoutes() {
  return (
    <AdminLayout>
      <Switch>
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/admin/testimonials" component={AdminTestimonials} />
        <Route path="/admin/blog" component={AdminBlog} />
        <Route path="/admin/faqs" component={AdminFaqs} />
        <Route component={Dashboard} />
      </Switch>
    </AdminLayout>
  );
}

function PublicRoutes() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services/:slug" component={ServiceDetail} />
        <Route path="/services" component={Services} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route path="/locations/:city" component={CityPage} />
        <Route path="/locations" component={Locations} />
        <Route path="/get-quote" component={GetQuote} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/admin/:rest*" component={AdminRoutes} />
      <Route path="/admin" component={AdminRoutes} />
      <Route component={PublicRoutes} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
