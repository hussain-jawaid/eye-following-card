import { useRef, useEffect, useState } from "react";

function Eye({ mouseX, mouseY }) {
  const eyeRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!eyeRef.current) return;

    const rect = eyeRef.current.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    // Calculate vector from eye center → mouse
    const dx = mouseX - eyeCenterX;
    const dy = mouseY - eyeCenterY;

    // Limit the pupil movement radius (so it stays inside the eye)
    const angle = Math.atan2(dy, dx);
    const distance = Math.min(Math.sqrt(dx * dx + dy * dy), rect.width / 4);
    // rect.width/4 = max distance pupil can move

    setOffset({
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    });
  }, [mouseX, mouseY]);

  return (
    <div
      ref={eyeRef}
      className="relative aspect-square flex-1 overflow-hidden rounded-full bg-white"
    >
      <div
        className="absolute top-1/2 left-1/2 size-20 rounded-full bg-black transition-all duration-75"
        style={{
          transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px)`,
        }}
      />
    </div>
  );
}

export default Eye;
