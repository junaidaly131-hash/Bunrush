import { recipes } from "@/data/recipes";

export function BurgerStack({ current }: { current: number }) {
  return (
    <div className="burger-stack" aria-hidden="true">
      {recipes[current].map(([asset, width]) => (
        <div key={asset} className="food-layer">
          <img
            alt=""
            draggable="false"
            src={`/stack/${asset}.webp`}
            style={{ width: `${width * 100}%` }}
          />
        </div>
      ))}
    </div>
  );
}
