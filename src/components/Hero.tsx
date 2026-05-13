import Image from "next/image";
import { heroContent } from "@/lib/data";

export default function Hero() {
  return (
    <section className="bg-premium-gradient overflow-hidden">
      <div className="container-premium relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          <div className="flex-1 text-center lg:text-left animate-fade-up">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-[13px] font-bold tracking-wide uppercase mb-8 border border-secondary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse mr-2"></span>
              Proptech Excellence
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-8xl font-black text-primary leading-[0.95] mb-8 tracking-tighter">
              Research.
              <br />
              <span className="text-gradient">Decide.</span>
              <br />
              Buy.
            </h1>

            <p className="text-lg md:text-xl text-muted mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {heroContent.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mb-16">
              <button className="w-full sm:w-auto px-10 py-5 bg-secondary text-white rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl shadow-secondary/30">
                {heroContent.cta}
              </button>
              <button className="w-full sm:w-auto px-10 py-5 border border-slate-200 dark:border-slate-800 rounded-2xl font-bold text-lg text-primary hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                {heroContent.secondaryCta}
              </button>
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              <span className="text-xs font-bold uppercase tracking-widest">Featured In</span>
              <span className="font-black text-xl italic tracking-tighter">FORBES</span>
              <span className="font-black text-xl italic tracking-tighter">REUTERS</span>
              <span className="font-black text-xl italic tracking-tighter">TECHCRUNCH</span>
            </div>
          </div>

          <div className="flex-1 relative w-full animate-blur-in">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] group">
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-4 border-white dark:border-slate-800">
                <Image
                  src="/images/hero.png"
                  alt="Modern luxury architecture"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  priority
                />
              </div>

              {/* Floating Stat Card */}
              <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl shadow-2xl z-20 animate-float hidden md:block">
                <div className="text-4xl font-black text-primary tracking-tighter">₹2400Cr+</div>
                <div className="text-xs font-bold text-muted uppercase tracking-widest mt-1">Transaction Value</div>
              </div>

              <div className="absolute top-20 -right-10 glass p-6 rounded-2xl shadow-2xl z-20 animate-float hidden md:block" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white dark:border-slate-800"></div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-primary">Join 10k+ users</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
