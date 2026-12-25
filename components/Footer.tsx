import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background pt-16 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5 w-fit">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg ring-1 ring-white/15">
                <img src="/logo.png" alt="Aera Messenger Logo" className="w-full h-full object-cover" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Aera Messenger
              </span>
            </Link>
            <p className="text-textSecondary text-base max-w-md leading-relaxed">
              Across Space &amp; Time &bull; Flutter &middot; Supabase &middot; WebRTC &middot; Aurex AI.
              Offline-first cross-platform messaging engineered for Android &amp; Web.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#features" className="text-textSecondary hover:text-white transition-colors">
                  Flagship Features
                </Link>
              </li>
              <li>
                <Link href="#orbit-room" className="text-textSecondary hover:text-white transition-colors">
                  Orbit Room
                </Link>
              </li>
              <li>
                <Link href="#ai-assistant" className="text-textSecondary hover:text-white transition-colors">
                  Aurex AI &amp; Vector Search
                </Link>
              </li>
              <li>
                <Link href="#screenshots" className="text-textSecondary hover:text-white transition-colors">
                  Screenshots
                </Link>
              </li>
              <li>
                <Link href="#architecture" className="text-textSecondary hover:text-white transition-colors">
                  Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Releases */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5">Connect</h4>
            <div className="flex gap-3 mb-5">
              <Link
                href="https://github.com/OnkarGaikwad-astro/Aera"
                target="_blank"
                aria-label="GitHub"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-white text-textSecondary transition-all border border-white/10"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </Link>
              <Link
                href="https://www.linkedin.com/in/onk4r/"
                target="_blank"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-white text-textSecondary transition-all border border-white/10"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </Link>
            </div>
            <Link
              href="https://github.com/OnkarGaikwad-astro/Aera/releases/latest/download/app-release.apk"
              className="text-sm text-orbital hover:underline font-medium"
            >
              Download v1.0.0 APK (~21 MB) &rarr;
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-textSecondary">
          <p>
            Built with ❤️ &amp; Flutter by{" "}
            <Link
              href="https://github.com/OnkarGaikwad-astro"
              target="_blank"
              className="text-white hover:text-orbital transition-colors font-medium"
            >
              Onkar Gaikwad (Astro)
            </Link>
          </p>
          <p>&copy; {new Date().getFullYear()} Aera Messenger</p>
        </div>
      </div>
    </footer>
  );
}
