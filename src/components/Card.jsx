import Eye from "./Eye";

function Card({ mouseX, mouseY }) {
  return (
    <div className="flex h-auto w-md flex-col gap-14 bg-white p-4 shadow-md">
      <div className="flex flex-col gap-3">
        <div className="flex w-full items-center justify-between gap-1 bg-[#3163AD] px-1 py-24">
          <Eye mouseX={mouseX} mouseY={mouseY} />
          <Eye mouseX={mouseX} mouseY={mouseY} />
        </div>
        <div>
          <h1 className="text-6xl font-bold">#3163AD</h1>
          <p className="text-2xl">Cookie Monster</p>
        </div>
      </div>
      <p>Sesame Street</p>
    </div>
  );
}

export default Card;
