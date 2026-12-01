import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience">
      <Reveal>
        <SectionHead number="03" label="Experience" line1="Where I’ve worked" line2="and studied." />
      </Reveal>
      <Reveal as="ol" className="tl">
        {experience.map((job) => (
          <li key={job.company}>
            <span className="node" aria-hidden="true">{job.letter}</span>
            <div className="tcard">
              <p className="when">{job.when}</p>
              <h3>{job.role}</h3>
              <p className="co">{job.company}</p>
              <ul className="pts">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {job.tags.length > 0 && (
                <ul className="tags">
                  {job.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </div>
            <p className="sidewhen">{job.when}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
