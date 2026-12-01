import type { CSSProperties } from "react";
import { profile } from "../content";

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="소개">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow rise" style={{ "--d": "0ms" } as CSSProperties}>
            <span className="pulse" aria-hidden="true" />@{profile.handle}
          </p>
          <h1 className="hero-name rise" style={{ "--d": "100ms" } as CSSProperties}>
            {profile.name}
          </h1>
          <p className="hero-role rise" style={{ "--d": "220ms" } as CSSProperties}>
            {profile.role}
          </p>
          <p className="hero-tagline rise" style={{ "--d": "320ms" } as CSSProperties}>
            {profile.tagline}
          </p>
          <p className="hero-loc rise" style={{ "--d": "420ms" } as CSSProperties}>
            {profile.location}
          </p>
        </div>
        <dl className="hero-aside rise" style={{ "--d": "300ms" } as CSSProperties}>
          {profile.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <a className="scroll-cue" href="#about" aria-label="아래로 스크롤">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
