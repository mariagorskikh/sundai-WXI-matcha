export function MatchaBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="matcha-blob matcha-blob-1" />
      <div className="matcha-blob matcha-blob-2" />
      <div className="matcha-blob matcha-blob-3" />
      <div className="matcha-grid opacity-[0.35]" />
    </div>
  );
}
