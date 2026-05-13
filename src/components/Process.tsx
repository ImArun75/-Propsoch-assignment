import { processSteps } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="bg-surface relative overflow-hidden">
      <div className="section-divider mb-24"></div>

      <div className="container-premium">
        <div className="text-center max-w-3xl mx-auto mb-24 animate-fade-up">
          <span className="text-secondary font-black text-sm uppercase tracking-widest mb-4 block">
            The Roadmap
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-primary leading-tight tracking-tighter mb-8">
            A Journey 
            <span className="text-gradient"> Designed for You.</span>
          </h2>
          <p className="text-xl text-muted font-medium leading-relaxed">
            Our 4-step framework eliminates guesswork and ensures you get the best deal possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-12 left-0 right-0 h-px bg-slate-200 dark:bg-slate-800 hidden lg:block z-0"></div>

          {processSteps.map((step, index) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center group animate-fade-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="w-24 h-24 rounded-3xl bg-primary dark:bg-slate-800 text-white flex items-center justify-center font-black text-3xl shadow-2xl group-hover:bg-secondary group-hover:-translate-y-4 transition-all duration-500 mb-8 border-8 border-background">
                {step.id}
              </div>
              <h3 className="text-2xl font-black text-primary mb-4 tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted font-medium leading-relaxed px-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 glass rounded-[3rem] border border-secondary/20 text-center animate-fade-up shadow-[0_50px_100px_-20px_rgba(59,130,246,0.15)]">
          <h3 className="text-3xl md:text-5xl font-black text-primary mb-8 tracking-tighter">
            Ready to secure your future?
          </h3>
          <button className="px-12 py-6 bg-secondary text-white rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-secondary/40">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}
