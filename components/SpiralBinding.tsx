// Spiral binding column — renders enough coils to fill its container.
// align-self:stretch (from .spiral-col CSS) makes it match page height.
export default function SpiralBinding() {
  return (
    <div className="spiral-col">
      {Array.from({ length: 80 }).map((_, i) => (
        <div key={i} className="coil" />
      ))}
    </div>
  );
}
