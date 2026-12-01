import type { PointerEvent } from "react";
import { projects, type Project } from "../content";
import { canTilt } from "../hooks/motion";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function onMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || !canTilt()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
}

function onLeave(e: PointerEvent<HTMLElement>) {
  for (const k of ["--rx", "--ry", "--gx", "--gy"]) e.currentTarget.style.removeProperty(k);
}

function Card({ p, index }: { p: Project; index: number }) {
  return (
    <article className="card" onPointerMove={onMove} onPointerLeave={onLeave}>
      <figure className={p.image ? "card-shot" : "card-shot is-empty"}>
        {p.image ? (
          <img src={p.image} alt={`${p.name} 화면`} loading="lazy" decoding="async" />
        ) : (
          <div className="shot-placeholder" aria-hidden="true">
            <span className="shot-bar">
              <i />
              <i />
              <i />
              <span className="shot-url">{p.links[0]?.label ?? p.name}</span>
            </span>
            <span className="shot-name">{p.name}</span>
          </div>
        )}
      </figure>
      <span className="card-idx" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="card-name">{p.name}</h3>
      <p className="card-tag">{p.tagline}</p>
      <p className="card-desc">{p.description}</p>
      <ul className="tags small">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="card-links">
        {p.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
            {l.label}
            <span aria-hidden="true"> ↗</span>
            <span className="sr-only"> (새 탭에서 열기)</span>
          </a>
        ))}
      </p>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-h">
      <div className="container">
        <SectionHead section="projects" />
        <ul className="cards">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.name} delay={(i % 2) * 90}>
              <Card p={p} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
