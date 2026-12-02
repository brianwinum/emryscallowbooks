export function SectionLabel({ children, as: Tag = "h2", id }: { children: React.ReactNode; as?: "h1" | "h2"; id?: string }) {
  return (
    <div className="section-label">
      <span className="hair hair-l" aria-hidden="true" />
      <Tag id={id}>{children}</Tag>
      <span className="hair hair-r" aria-hidden="true" />
    </div>
  );
}
