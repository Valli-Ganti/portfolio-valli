import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import Icon from "./Icon";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <SectionHead number="02" label="Toolkit" line1="Tools I use to" line2="make it happen."
          note="Frontend foundations, backend basics, and the tools I use every day." />
      </Reveal>
      <div className="sgrid">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 100}>
            <div className="scard">
              <div className="stop">
                <span className="sico"><Icon name={g.icon} size={22} /></span>
                <span className="count">{g.items.length} skills</span>
              </div>
              <h3>{g.title}</h3>
              <ul className="chips">
                {g.items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
