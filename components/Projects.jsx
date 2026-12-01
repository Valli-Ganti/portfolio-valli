import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Icon from "./Icon";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <Reveal>
        <SectionHead number="01" label="Projects" line1="What I’ve built" line2="so far."
          note="Live apps and client work, from UI to REST services." />
      </Reveal>
      <div className="pgrid">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} delay={i * 100} className="pcard">
            <span className="big" aria-hidden="true">0{i + 1}</span>
            <span className="ico"><Icon name={p.icon} /></span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tags">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {(p.live || p.code) && (
              <div className="plinks">
                {p.live && <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">Live demo →</a>}
                {p.code && <a className="link" href={p.code} target="_blank" rel="noopener noreferrer">Code →</a>}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
