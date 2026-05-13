"use client";

import Link from "next/link";
import { footerLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-background pt-32 pb-16">
      <div className="section-divider mb-32"></div>

      <div className="container-premium">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="text-2xl font-black tracking-tighter text-primary">Propsoch</span>
            </Link>
            <p className="text-muted font-medium leading-relaxed max-w-xs">
              Redefining real estate research with intelligence and integrity.
            </p>
            <div className="flex gap-4">
              {[1,2,3].map(i => (
                <div key={i} className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-secondary hover:text-white transition-colors cursor-pointer flex items-center justify-center">
                  <div className="w-4 h-4 bg-current"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-8">Developers</h4>
            <ul className="space-y-4">
              {footerLinks.developers.map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted hover:text-secondary font-medium transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-8">Locations</h4>
            <ul className="space-y-4">
              {footerLinks.locations.map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted hover:text-secondary font-medium transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-4">Newsletter</h4>
            <p className="text-xs text-muted font-bold mb-6 tracking-wide">INSIGHTS DELIVERED WEEKLY.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 text-sm font-bold outline-none focus:border-secondary transition-colors"
              />
              <button
                type="submit"
                className="w-full py-4 bg-primary text-white dark:bg-white dark:text-primary rounded-xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-16 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs font-bold text-muted uppercase tracking-widest">
            &copy; 2024 Thinkr Proptech. All rights reserved.
          </p>
          <div className="flex gap-10">
            <Link href="#" className="text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors">Privacy</Link>
            <Link href="#" className="text-xs font-bold text-muted hover:text-primary uppercase tracking-widest transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
