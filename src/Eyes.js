import React, {useEffect, useRef} from "react";

const cream = "#fffdf5";

// Same proportions as the EyePal icon (see generate_icons.py in that repo).
const Eye = ({id}) => (
  <svg viewBox="-1.5 -1.5 28 22">
    <clipPath id={id}>
      <rect width="25" height="19" rx="9.5" />
    </clipPath>
    <g clipPath={`url(#${id})`}>
      <rect width="25" height="19" fill={cream} />
      <ellipse className="pupil" cx="12.5" cy="9.5" rx="8.5" ry="18" />
    </g>
    <rect
      x="-.65"
      y="-.65"
      width="26.3"
      height="20.3"
      rx="10.15"
      fill="none"
      stroke={cream}
      strokeWidth="1.7"
    />
  </svg>
);

// The eyes glance sideways toward the pointer, and hold still for reduced motion.
export default function Eyes() {
  const ref = useRef(null);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const move = event => {
      if (still.matches || !ref.current) return;
      const box = ref.current.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const x = Math.max(-1, Math.min(1, dx / 320));
      ref.current.style.setProperty("--x", x.toFixed(3));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="eyes" ref={ref} aria-hidden="true">
      <Eye id="eye-left" />
      <Eye id="eye-right" />
    </div>
  );
}
