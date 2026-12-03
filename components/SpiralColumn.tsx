"use client";

import { useEffect, useRef, useState } from "react";

export default function SpiralColumn() {
  const ref = useRef<HTMLDivElement>(null);
  const [coilCount, setCoilCount] = useState(30);

  useEffect(() => {
    function recalc() {
      if (ref.current) {
        const h = ref.current.offsetHeight;
        setCoilCount(Math.ceil(h / 32) + 2);
      }
    }
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  return (
    <div ref={ref} className="spiral-column self-stretch">
      {Array.from({ length: coilCount }).map((_, i) => (
        <div key={i} className="coil" />
      ))}
    </div>
  );
}
