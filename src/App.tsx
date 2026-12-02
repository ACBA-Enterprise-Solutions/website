import { useState } from "react";
import type { InquiryType, ProjectSample } from "@/data/siteData";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Industries } from "@/components/Industries";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ProjectModal } from "@/components/ProjectModal";

export function App() {
  const [activeProject, setActiveProject] = useState<ProjectSample | null>(null);
  const [prefill, setPrefill] = useState<{
    message: string;
    inquiryType: InquiryType;
    version: number;
  } | null>(null);

  const handleAskSimilar = (projectTitle: string, inquiryType: InquiryType) => {
    setActiveProject(null);
    setPrefill((prev) => ({
      inquiryType,
      message: `Hi ACBA Enterprise Solutions, we're interested in discussing a solution similar to "${projectTitle}".`,
      version: (prev?.version ?? 0) + 1,
    }));
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Industries />
        <Portfolio onSelectProject={setActiveProject} />
        <Process />
        <About />
        <FAQ />
        <Contact prefill={prefill} />
      </main>
      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onAskSimilar={handleAskSimilar}
      />
    </div>
  );
}

export default App;
