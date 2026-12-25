import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import OrbitRoom from "@/components/OrbitRoom";
import AIAssistant from "@/components/AIAssistant";
import Screenshots from "@/components/Screenshots";
import GesturesAndArchitecture from "@/components/GesturesAndArchitecture";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-primary/30 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <OrbitRoom />
      <AIAssistant />
      <Screenshots />
      <GesturesAndArchitecture />
      <Download />
      <Footer />
    </main>
  );
}
