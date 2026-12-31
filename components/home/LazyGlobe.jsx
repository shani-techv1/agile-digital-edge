"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const InteractiveGlobe = dynamic(() => import("@/components/ui/interactive-globe").then((mod) => mod.InteractiveGlobe), {
  ssr: false,
});

// The globe redraws a canvas on every frame, so it loads only when it is close to the viewport.
export default function LazyGlobe({ markers, connections }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden p-4 md:min-h-[400px] md:p-6 lg:p-0">
      {visible ? (
        <InteractiveGlobe
          size={460}
          markers={markers}
          connections={connections}
          autoRotateSpeed={0.003}
          dotColor="rgba(100, 180, 255, ALPHA)"
          arcColor="rgba(100, 180, 255, 0.5)"
          markerColor="rgba(0, 240, 255, 1)"
        />
      ) : null}
    </div>
  );
}
