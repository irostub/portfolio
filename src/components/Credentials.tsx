import { credentials } from "../content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const kindLabel = { education: "Education", certificate: "Certificate", award: "Award" } as const;

export function Credentials() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-h">
      <div className="container">
        <SectionHead section="credentials" />
        <ul className="creds">
          {credentials.map((c, i) => (
            <Reveal as="li" key={c.title} className="cred" delay={i * 80}>
              <span className="cred-year">{c.year}</span>
              <span className="cred-title">{c.title}</span>
              <span className="cred-org">{c.org}</span>
              <span className="cred-kind">{kindLabel[c.kind]}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
