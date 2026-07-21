export type LegalSection = { heading: string; body: string[] };

export default function LegalContent({ sections, updated }: { sections: LegalSection[]; updated: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm text-muted-2">Last updated: {updated}</p>
      <div className="mt-8 space-y-10">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="font-serif text-2xl text-foreground">{s.heading}</h2>
            <div className="mt-3 space-y-3">
              {s.body.map((p, j) => (
                <p key={j} className="text-[15px] leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
