"use client";

// The spiral column uses align-self:stretch (via CSS) so it matches
// the paper height automatically. We just fill it with enough coils
// to cover that height. overflow:hidden on .spiral-column clips any excess.
export default function SpiralColumn() {
  // 60 coils × 2rem = 120rem — more than any realistic content height.
  // overflow:hidden on .spiral-column clips whatever doesn't fit.
  const coils = Array.from({ length: 60 });
  return (
    <div className="spiral-column">
      {coils.map((_, i) => <div key={i} className="coil" />)}
    </div>
  );
}
