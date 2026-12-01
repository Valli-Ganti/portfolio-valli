import Background from "@/components/Background";
import ScrollProgress from "@/components/ScrollProgress";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Header />
      <main className="wrap" id="top">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer>
        <div className="wrap">© 2026 Valli Sushmitha Ganti. Built in Hyderabad.</div>
      </footer>
    </>
  );
}
