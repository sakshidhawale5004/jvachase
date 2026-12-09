import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-brand-deep text-cream/70 pt-24 pb-8 border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow opacity-20 pointer-events-none" />
      <div className="mx-auto max-w-[1200px] px-6 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 pb-16 border-b border-cream/10">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center mb-6" aria-label="JVA Chase Home">
              <img
                src="/images/websitelogo.png"
                alt="JVA Chase"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-cream/60 max-w-sm text-lg leading-relaxed mb-6">
              Clean books. Clear decisions. Bookkeeping that stays tax-ready year-round without the overhead of an in-house team.
            </p>
            <div className="mb-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/50 mb-2.5">
                Strategic Partner
              </div>
              <div className="inline-flex items-center rounded-xl bg-white/95 px-3.5 py-2 shadow-sm">
                <img
                  src="/images/anotherlogo.png"
                  alt="InsPeak"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link to="/pricing" className="hover:text-accent transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link to="/onboarding" className="hover:text-accent transition-colors">Onboarding</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services/monthly-bookkeeping" className="hover:text-accent transition-colors">Monthly Bookkeeping</Link></li>
              <li><Link to="/services/reconciliation" className="hover:text-accent transition-colors">Reconciliation</Link></li>
              <li><Link to="/services/ap-ar" className="hover:text-accent transition-colors">AP &amp; AR</Link></li>
              <li><Link to="/services/financial-statements" className="hover:text-accent transition-colors">Financial Statements</Link></li>
              <li><Link to="/services/catch-up-cleanup" className="hover:text-accent transition-colors">Catch-Up &amp; Cleanup</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Email</div>
                  <a href="mailto:cbvinod@gmail.com" className="text-cream hover:text-accent transition-colors">
                    cbvinod@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Vinod Nair</div>
                  <a href="tel:+19452177220" className="text-cream hover:text-accent transition-colors">
                    9452177220
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Ron Dunn</div>
                  <a href="tel:+19726975173" className="text-cream hover:text-accent transition-colors">
                    9726975173
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">Office Address</div>
                  <span className="text-white/75 leading-relaxed">
                    6109 Beau Ridge Ct<br />
                    Flower Mound, TX
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>


        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/40">
          <span>© {new Date().getFullYear()} JVA Chase Bookkeeping. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
