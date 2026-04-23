import { Hero } from "@/components/sections/Hero";
import { TerminalIntro } from "@/components/sections/TerminalIntro";
import { StatusCard } from "@/components/sections/StatusCard";
import { Stats } from "@/components/sections/Stats";
import { Companies } from "@/components/sections/Companies";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TerminalIntro />
        <StatusCard />
        <Stats />
        <Companies />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Toaster theme="dark" position="bottom-right" />
    </>
  );
}
