import { sections, type SectionId } from "../sections";
import { Reveal } from "./Reveal";

export function SectionHead({ section }: { section: SectionId }) {
  const index = sections.findIndex((s) => s.id === section);
  const { label } = sections[index];
  return (
    <Reveal as="header" className="sec-head">
      <span className="sec-num" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h2 id={`${section}-h`}>{label}</h2>
      <span className="sec-rule" aria-hidden="true" />
    </Reveal>
  );
}
