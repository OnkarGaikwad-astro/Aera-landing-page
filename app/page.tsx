import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InteractivePlayground from "@/components/InteractivePlayground";
import Features from "@/components/Features";
import AIAssistant from "@/components/AIAssistant";
import Screenshots from "@/components/Screenshots";
import GesturesAndArchitecture from "@/components/GesturesAndArchitecture";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050608]">
      <Navbar />
      <Hero />
      <InteractivePlayground />
      <Features />
      <AIAssistant />
      <Screenshots />
      <GesturesAndArchitecture />
      <Download />
      <Footer />
    </main>
  );
}
