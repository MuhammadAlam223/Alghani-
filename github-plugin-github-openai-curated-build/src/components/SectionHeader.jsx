export function SectionHeader({ eyebrow, title, children, align = "left" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl font-bold text-navy md:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-lg leading-8 text-steel-dark">{children}</p>}
    </div>
  );
}
