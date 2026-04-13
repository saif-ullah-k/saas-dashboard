import Link from "next/link";
import { ArrowRight, BarChart3, Shield, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 lg:px-12 py-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">SaaSFlow</span>
        </div>
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Go to Dashboard
        </Link>
      </nav>

      {/* Hero */}
      <section className="px-6 lg:px-12 py-20 lg:py-32 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
          Manage Your Business{" "}
          <span className="text-primary">Smarter & Faster</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
          SaaSFlow is the all-in-one dashboard for managing users, projects,
          customers, and analytics. Built for teams that move fast.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 lg:px-12 py-16 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-bold text-center mb-12">
            Everything You Need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                Real-Time Analytics
              </h3>
              <p className="text-sm text-muted-foreground">
                Track revenue, user growth, and key metrics with beautiful
                charts and real-time data updates.
              </p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast & Responsive</h3>
              <p className="text-sm text-muted-foreground">
                Built with Next.js and optimized for speed. Works perfectly on
                desktop, tablet, and mobile.
              </p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure by Default</h3>
              <p className="text-sm text-muted-foreground">
                Role-based access control, encrypted data, and secure
                authentication built right in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 lg:px-12 py-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>&copy; 2026 SaaSFlow. Built with Next.js, Prisma & Tailwind CSS.</p>
      </footer>
    </div>
  );
}
