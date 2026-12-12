/**
 * 3D perspective grid floor that streams toward the viewer,
 * suggesting speed and constant forward motion. CSS-only.
 */
export function GridFloor({ className = '' }: { className?: string }) {
  return (
    <div className={`grid-floor ${className}`} aria-hidden="true">
      <div className="grid-floor-plane" />
      <div className="grid-floor-horizon" />
    </div>
  );
}
