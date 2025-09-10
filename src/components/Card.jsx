import React from "react";
import Eye from "./Eye.jsx";

function Card({ mouseX, mouseY }) {
  console.log(mouseX, mouseY);
  return (
    <div className="flex h-auto w-md flex-col gap-14 bg-white p-4 shadow-md">
      <div>
        <div className="flex w-full items-center justify-between gap-1 bg-[#3163AD] px-1 py-24">
          <Eye x={50} y={50} />
          <Eye x={50} y={50} />
        </div>
        <h1 className="text-6xl font-bold">#3163AD</h1>
        <p className="text-2xl">Cookie Monster</p>
      </div>
      <p>Sesame Street</p>
    </div>
  );
}

export default Card;
