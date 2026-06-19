import { useEffect, useState } from "react";

const MouseGlow = () => {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const update = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", update);

    return () =>
      window.removeEventListener(
        "mousemove",
        update
      );
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-0"
      style={{
        left: position.x - 150,
        top: position.y - 150,
      }}
    >
      <div
        className="
          w-[300px]
          h-[300px]
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />
    </div>
  );
};

export default MouseGlow;
