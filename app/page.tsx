import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { NodeField } from "@/components/animations/NodeField";
import { Hero } from "@/components/sections/Hero";
import { BuildingStatement } from "@/components/sections/BuildingStatement";
import { ProofNumbers } from "@/components/sections/ProofNumbers";
import { IzanagiCase } from "@/components/sections/IzanagiCase";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { HowIWork } from "@/components/sections/HowIWork";
import { Stack } from "@/components/sections/Stack";
import { EducationCerts } from "@/components/sections/EducationCerts";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <NodeField className="fixed inset-0 -z-10 h-full w-full opacity-[0.35]" />
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <BuildingStatement />
        <ProofNumbers />
        <IzanagiCase />
        <Projects />
        <Experience />
        <About />
        <HowIWork />
        <Stack />
        <EducationCerts />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
