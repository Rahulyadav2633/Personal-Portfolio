// import React from "react";
// import { FaBlackTie } from "react-icons/fa";
// import Typewriter from "typewriter-effect";

// function Type() {
//   return (
//     <Typewriter
//       options={{
//         strings: [
//           "Software Developer",
//           "MERN Stack Developer",
//         ],
//         autoStart: true,
//         loop: true,
//         deleteSpeed: 50,
//       }}
//     />
//   );
// }

// export default Type;


import React, { useEffect, useRef } from "react";
import Typewriter from "typewriter-effect";

function Type() {
  const glowRef = useRef(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    let frame;
    let t = 0;
    const animate = () => {
      t += 0.015;
      const scale = 1 + 0.08 * Math.sin(t);
      el.style.transform = `scaleX(${scale})`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="type-root">
      {/* Decorative scan line overlay */}
      <div className="scanlines" aria-hidden="true" />

      {/* Corner brackets */}
      <span className="bracket bracket--tl" aria-hidden="true" />
      <span className="bracket bracket--tr" aria-hidden="true" />
      <span className="bracket bracket--bl" aria-hidden="true" />
      <span className="bracket bracket--br" aria-hidden="true" />

      {/* Label */}
      <p className="type-label">
        <span className="type-label__dot" />
        INITIALIZING
      </p>

      {/* Main typewriter */}
      <div className="type-text">
        <span className="type-prefix">&gt;&nbsp;</span>
        <Typewriter
          options={{
            strings: [
              "Software Developer",
              "MERN Stack Developer",
              "Full-Stack Engineer",
            ],
            autoStart: true,
            loop: true,
            deleteSpeed: 40,
            delay: 60,
          }}
        />
      </div>

      {/* Animated glow bar */}
      <div className="glow-bar" ref={glowRef} aria-hidden="true" />

      {/* Floating particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className={`particle particle--${i + 1}`} aria-hidden="true" />
      ))}
    </div>
  );
}

export default Type;