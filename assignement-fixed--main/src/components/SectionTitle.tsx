interface SectionTitleProps {
  kicker?: string;
  title: string;
  description?: string;
}

export default function SectionTitle({ kicker, title, description }: SectionTitleProps) {
  return (
    <div>
      {kicker && (
        <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-red-600 uppercase">
          <span className="h-px w-8 bg-red-600" aria-hidden="true" />
          {kicker}
        </p>
      )}
      <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl leading-relaxed text-neutral-400">{description}</p>}
    </div>
  );
}
