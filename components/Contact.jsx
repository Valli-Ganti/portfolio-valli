import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Contact() {
  return (
    <section id="contact">
      <Reveal>
        <SectionHead number="04" label="Contact" line1="Let’s build something" line2="together."
          note="Open to front-end and full-stack roles. Email is the fastest way to reach me." />
        <a className="mail link" href="mailto:valliganti12@gmail.com">valliganti12@gmail.com</a>
       <div className="soc">
  <a className="box" href="https://github.com/Valli-Ganti" target="_blank" rel="noopener noreferrer">GitHub</a>
  <a className="box" href="https://www.linkedin.com/in/valli-sushmitha-ganti-/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
</div>
      </Reveal>
    </section>
  );
}
