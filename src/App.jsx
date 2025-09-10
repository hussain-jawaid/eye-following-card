import React, { useState } from "react";
import Card from "./components/Card.jsx";

function App() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  document.addEventListener("mousemove", (e) => {
    setMouseX(e.clientX);
    setMouseY(e.clientY);
  });
  
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-between gap-24 bg-[#3163AD] pt-20 pb-6">
      <Card mouseX={mouseX} mouseY={mouseY} />
      <p className="text-sm text-white opacity-80">
        Thank you to <span className="font-medium">Rafael Serra</span> for the
        original design
      </p>
    </main>
  );
}

export default App;
