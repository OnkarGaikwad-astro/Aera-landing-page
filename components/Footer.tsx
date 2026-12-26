import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12 bg-[#050608]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#8A8F98]">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md overflow-hidden ring-1 ring-white/15">
            <img src="/logo.png" alt="Aera" className="w-full h-full object-cover" />
          </div>
          <span className="font-display font-semibold text-[#F4F4F0]">Aera Messenger</span>
          <span className="hidden md:inline text-[#8A8F98]/60">&bull;</span>
          <span className="hidden md:inline">Across Space &amp; Time</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link
            href="https://aera.web.astronkar.in"
            target="_blank"
            className="text-[#93C5FD] hover:text-white transition-colors"
          >
            Web App
          </Link>
          <Link href="#playground" className="hover:text-[#F4F4F0] transition-colors">
            Playground
          </Link>
          <Link href="#features" className="hover:text-[#F4F4F0] transition-colors">
            Features
          </Link>
          <Link href="#architecture" className="hover:text-[#F4F4F0] transition-colors">
            Architecture
          </Link>
          <Link
            href="https://github.com/OnkarGaikwad-astro/Aera"
            target="_blank"
            className="hover:text-[#F4F4F0] transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/onk4r/"
            target="_blank"
            className="hover:text-[#F4F4F0] transition-colors"
          >
            LinkedIn
          </Link>
        </div>

        <div>
          Built with Flutter by{" "}
          <Link
            href="https://github.com/OnkarGaikwad-astro"
            target="_blank"
            className="text-[#F4F4F0] hover:underline"
          >
            Onkar Gaikwad (Astro)
          </Link>
        </div>
      </div>
    </footer>
  );
}
