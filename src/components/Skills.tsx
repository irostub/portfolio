import type { CSSProperties } from "react";
import { skillGroups } from "../content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-h">
      <div className="container">
        <SectionHead section="skills" />
        <div className="skills">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} className="skill-group" delay={gi * 90}>
              <h3>{g.title}</h3>
              <ul className="tags">
                {g.items.map((it, i) => (
                  <li key={it} style={{ "--k": i } as CSSProperties}>
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
