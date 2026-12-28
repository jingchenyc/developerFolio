import React, {useEffect, useRef} from "react";

// EyePal's eyes. They follow the pointer, and hold still for reduced motion.
export default function Eyes() {
  const ref = useRef(null);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const move = event => {
      if (still.matches || !ref.current) return;
      const {clientX, clientY} = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!ref.current) return;
        const box = ref.current.getBoundingClientRect();
        const dx = clientX - (box.left + box.width / 2);
        const dy = clientY - (box.top + box.height / 2);
        const reach = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, reach / 260);
        ref.current.style.setProperty("--x", ((dx / reach) * pull).toFixed(3));
        ref.current.style.setProperty("--y", ((dy / reach) * pull).toFixed(3));
      });
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="eyes" ref={ref} aria-hidden="true">
      <span>
        <i />
      </span>
      <span>
        <i />
      </span>
    </div>
  );
}
