import React from "react";

function Eye({ x, y }) {
  return (
    <div className="relative aspect-square flex-1 rounded-full bg-white">
      <div
        className={`absolute top-1/2 left-1/2 size-20 -translate-x-[${x}%] -translate-y-[${y}%] rounded-full bg-black`}
      ></div>
    </div>
  );
}

export default Eye;
