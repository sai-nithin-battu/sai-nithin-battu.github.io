import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectsBento from "@/components/ProjectsBento";
import Skills from "@/components/Skills";
import ToastProvider from "@/components/ToastProvider";

export default function Home() {
  return (
    <ToastProvider>
      <div className="relative min-h-full">
        <Navbar />
        <main>
          <Hero />
          <ProjectsBento />
          <Experience />
          <Skills />
          <Education />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
