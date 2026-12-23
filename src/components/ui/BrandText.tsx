const BRAND_CASE = /(clientScraper|MicroPython|M5Stack)/g;

/**
 * Keeps mixed-case brand names intact inside uppercase ledger titles and
 * tokens (`clientScraper`, `MicroPython`, `M5Stack`). URLs are never wrapped.
 */
export function BrandText({ text }: { text: string }) {
  const parts = text.split(BRAND_CASE);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="brand-case">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
