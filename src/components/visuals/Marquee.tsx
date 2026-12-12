interface Props {
  items: string[];
}

/** Infinite horizontal ticker of capability keywords (CSS-only). */
export function Marquee({ items }: Props) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span className="marquee-dot" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
