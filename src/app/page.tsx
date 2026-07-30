import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Settings, ShieldCheck, Factory, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[85vh] py-32 lg:py-48 flex items-center justify-center">
        {/* Full-Width Background Factory Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://plus.unsplash.com/premium_photo-1661933050836-3f9e3d7eda61?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="M Mannan Pvt Ltd Precision Manufacturing Facility"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Subtle Dark Overlays so the image is clearly visible while text remains readable */}
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
        </div>

        {/* Decorative Ambient Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[140px] opacity-70 pointer-events-none z-0" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] opacity-50 pointer-events-none z-0" />

        {/* Centered Content on top of background image */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8 border border-white/15 text-sm font-semibold text-white tracking-wide uppercase shadow-[0_0_25px_rgba(232,193,90,0.2)] backdrop-blur-md">
            <Zap className="w-4 h-4 text-accent" /> 25+ Years of Industrial Excellence
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight mb-8 leading-[1.1] text-white drop-shadow-lg">
            Precision Fasteners for <br />
            <span className="text-gradient">Industrial Excellence</span>
          </h1>

          <p className="text-lg md:text-2xl mb-12 text-muted-foreground max-w-3xl mx-auto leading-relaxed drop-shadow">
            Promoted by industry professionals with over 25 years of combined experience, we provide reliable, compliant, and precision-engineered industrial components.
          </p>

          <div className="flex flex-wrap gap-6 justify-center mb-16">
            <Link href="/products" className="btn-glow bg-accent text-accent-foreground px-10 py-5 rounded-xl font-bold text-lg transition-all shadow-[0_0_35px_rgba(232,193,90,0.35)] hover:shadow-[0_0_60px_rgba(232,193,90,0.6)] flex items-center gap-2 hover:-translate-y-1">
              Explore Catalog <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/about" className="glass px-10 py-5 rounded-xl font-bold text-lg text-white hover:bg-white/15 transition-all hover:-translate-y-1 border border-white/20 backdrop-blur-md">
              Our Story
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-10 border-t border-white/15 w-full max-w-3xl">
            <div className="glass-card p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">25+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Years Experience</div>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-1">10,000+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Fastener SKUs</div>
            </div>
            <div className="glass-card p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">100%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Quality Verified</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">A Disciplined <span className="text-gradient-purple">Trading Foundation</span></h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl">
              We serve a diversified B2B customer base across infrastructure, construction, engineering, oil & gas, pharmaceuticals, and industrial manufacturing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-10 rounded-2xl text-center group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] group-hover:bg-accent/20 transition-colors duration-500 rounded-full" />
              <div className="bg-primary/20 text-accent w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(99,49,168,0.3)] group-hover:shadow-[0_0_40px_rgba(232,193,90,0.4)] relative z-10">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-accent transition-colors relative z-10">Quality Consistency</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">Strict procurement control and quality checks ensure reliability for repeat institutional demand.</p>
            </div>

            <div className="glass-card p-10 rounded-2xl text-center group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] group-hover:bg-accent/20 transition-colors duration-500 rounded-full" />
              <div className="bg-primary/20 text-accent w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(99,49,168,0.3)] group-hover:shadow-[0_0_40px_rgba(232,193,90,0.4)] relative z-10">
                <Settings className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-accent transition-colors relative z-10">Extensive Portfolio</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">MS, GI, PTFE, brass, high-tensile, ASTM-grade, titanium, and precision fasteners for specialized applications.</p>
            </div>

            <div className="glass-card p-10 rounded-2xl text-center group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] group-hover:bg-accent/20 transition-colors duration-500 rounded-full" />
              <div className="bg-primary/20 text-accent w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(99,49,168,0.3)] group-hover:shadow-[0_0_40px_rgba(232,193,90,0.4)] relative z-10">
                <Factory className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-accent transition-colors relative z-10">Manufacturing Shift</h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">Phased expansion into manufacturing to improve margins, control quality, and reduce lead times.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden border-t border-white/5 mt-12 mb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/10 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="glass-card p-12 md:p-20 rounded-[2.5rem] relative overflow-hidden border-accent/20 shadow-[0_20px_60px_rgba(99,49,168,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent opacity-50" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-white">Partner With Us</h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
                Whether you need customized sourcing, compliance support, or standard bulk orders, our digital e-commerce platform and dedicated team are ready to scale with you.
              </p>
              <Link href="/contact" className="btn-glow bg-white text-primary px-10 py-5 rounded-lg font-bold text-lg hover:bg-white/90 transition-all inline-flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:-translate-y-1">
                Contact Sales Team <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
