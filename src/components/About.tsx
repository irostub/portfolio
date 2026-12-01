import type { CSSProperties } from "react";
import { useRef } from "react";
import { profile } from "../content";
import { useElementProgress } from "../hooks/useElementProgress";
import { useReveal } from "../hooks/useReveal";
import { useCountUp } from "../hooks/useCountUp";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function Stat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useReveal(ref);
  const m = /^(\d+)(.*)$/.exec(value);
  const target = m ? Number(m[1]) : 0;
  const count = useCountUp(target, seen);
  return (
    <div ref={ref} className="stat reveal">
      <dt className="stat-value" aria-label={value}>
        {m ? (
          <>
            <span aria-hidden="true">{count}</span>
            <span aria-hidden="true">{m[2]}</span>
          </>
        ) : (
          value
        )}
      </dt>
      <dd className="stat-label">{label}</dd>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  useElementProgress(ref);

  const total = profile.about.reduce((n, p) => n + p.split(/\s+/).length, 0);
  let idx = 0;

  return (
    <section id="about" className="section" aria-labelledby="about-h">
      <div className="container">
        <SectionHead section="about" />
        <div ref={ref} className="about-text">
          {profile.about.map((para, pi) => (
            <p key={pi} className={pi === 0 ? "lead" : undefined}>
              {para.split(/\s+/).map((w, wi) => {
                const i = (idx++ / total) * 0.95;
                return (
                  <span key={wi} className="w" style={{ "--i": i.toFixed(3) } as CSSProperties}>
                    {w}{" "}
                  </span>
                );
              })}
            </p>
          ))}
        </div>
        <Reveal as="div">
          <dl className="stats">
            {profile.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
