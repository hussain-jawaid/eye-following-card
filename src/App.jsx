import { useState, useEffect } from "react";
import Card from "./components/Card";

function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between gap-24 bg-[#3163AD] pt-20 pb-6">
      <Card mouseX={mouse.x} mouseY={mouse.y} />
      <p className="text-sm text-white opacity-80">
        Thank you to <span className="font-medium">Rafael Serra</span> for the
        original design
      </p>
    </main>
  );
}

export default App;
