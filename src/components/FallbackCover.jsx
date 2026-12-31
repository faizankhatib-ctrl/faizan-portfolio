function ChartMotif() {
  const bars = [38, 62, 45, 78, 55, 30];
  return (
    <div className="flex items-end gap-3">
      {bars.map((h, i) => (
        <div
          key={i}
          className={`w-5 rounded-t-sm ${i === 3 ? "bg-accent" : "bg-paper-3"}`}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}

function LayersMotif() {
  return (
    <div className="relative h-20 w-24">
      <div className="absolute inset-0 rounded-lg border-2 border-paper-3 bg-paper" />
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg border-2 border-paper-3 bg-paper" />
      <div className="absolute inset-0 translate-x-6 translate-y-6 rounded-lg border-2 border-accent bg-paper" />
    </div>
  );
}

function KanbanMotif() {
  const cols = [
    [22, 16],
    [16, 24, 14],
    [26, 18],
  ];
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-line bg-paper/95 p-3 shadow-sm">
      {cols.map((cards, colIdx) => (
        <div key={colIdx} className="flex w-16 flex-col gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-paper-3" />
          {cards.map((h, cardIdx) => (
            <div
              key={cardIdx}
              className={`w-full rounded border ${
                colIdx === 1 && cardIdx === 1
                  ? "border-accent bg-accent-soft"
                  : "border-line bg-paper-2"
              }`}
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function WorkflowMotif() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-paper/95 px-4 py-3.5 shadow-sm">
      <div className="flex flex-col items-center gap-1.5">
        <span className="h-7 w-14 rounded border border-line bg-paper-2" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">Next.js</span>
      </div>
      <span className="h-px w-5 bg-accent" />
      <div className="flex flex-col items-center gap-1.5">
        <span className="h-7 w-14 rounded border border-accent bg-accent-soft" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-accent-ink">Flask API</span>
      </div>
      <span className="h-px w-5 bg-accent" />
      <div className="flex flex-col items-center gap-1.5">
        <span className="h-7 w-14 rounded border border-line bg-paper-2" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">Postgres</span>
      </div>
    </div>
  );
}

const MOTIFS = {
  chart: ChartMotif,
  layers: LayersMotif,
  kanban: KanbanMotif,
  workflow: WorkflowMotif,
};

export default function FallbackCover({ tag, variant, badge = "Case study" }) {
  const Motif = MOTIFS[variant];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-paper-2"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, var(--color-line) 0px, var(--color-line) 1px, transparent 1px, transparent 28px), repeating-linear-gradient(90deg, var(--color-line) 0px, var(--color-line) 1px, transparent 1px, transparent 28px)",
      }}
    >
      {Motif ? (
        <Motif />
      ) : (
        <span className="font-mono text-5xl font-medium tracking-tight text-paper-3">{tag}</span>
      )}
      <span className="absolute bottom-3 left-3 rounded border border-line bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
        {badge}
      </span>
    </div>
  );
}
