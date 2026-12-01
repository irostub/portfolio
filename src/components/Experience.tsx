import type { CSSProperties } from "react";
import { useRef } from "react";
import { experiences } from "../content";
import { useElementProgress } from "../hooks/useElementProgress";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  useElementProgress(ref);
  const n = experiences.length;

  return (
    <section id="experience" className="section" aria-labelledby="experience-h">
      <div className="container">
        <SectionHead section="experience" />
        <ol ref={ref} className="timeline">
          {experiences.map((e, i) => (
            <Reveal as="li" key={`${e.org}-${e.period}`} className="tl-item">
              <span
                className="tl-dot"
                aria-hidden="true"
                style={{ "--t": ((i + 0.3) / n).toFixed(3) } as CSSProperties}
              />
              <p className="tl-period">{e.period}</p>
              <h3 className="tl-org">{e.org}</h3>
              <p className="tl-role">{e.role}</p>
              <p className="tl-summary">{e.summary}</p>
              <ul className="tl-points">
                {e.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
