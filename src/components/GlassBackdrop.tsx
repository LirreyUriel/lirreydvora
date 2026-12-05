// רקע הזכוכית של האתר: שלושה כדורי צבע מטושטשים שנוסעים לאט מאחורי העמוד.
// יושב בתוך מעטפת עם המחלקה glass-page (הסגנון ב-index.css).
export function GlassBackdrop() {
  return (
    <div className="glass-bg" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
