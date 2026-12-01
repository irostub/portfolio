export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export const sectionIds: readonly string[] = ["top", ...sections.map((s) => s.id)];
export type SectionId = (typeof sections)[number]["id"];
