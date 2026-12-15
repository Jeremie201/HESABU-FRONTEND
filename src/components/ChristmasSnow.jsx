import { LuSnowflake } from "react-icons/lu";
import { useLocation } from "react-router-dom";

import { isChristmasOfferActive } from "../data/christmasOffer";
import "./ChristmasSnow.css";

const snowflakes = Array.from({ length: 36 }, (_, index) => ({
  left: `${(index * 37 + 5) % 99}%`,
  "--flake-size": `${6 + ((index * 7) % 15)}px`,
  "--flake-duration": `${9 + ((index * 3) % 12)}s`,
  "--flake-delay": `-${(index * 3.7) % 17}s`,
  "--flake-drift": `${(index % 2 === 0 ? 1 : -1) * (23 + ((index * 13) % 46))}px`,
  "--flake-opacity": 0.3 + (index % 5) * 0.115,
  "--flake-rotation": `${(index * 17) % 60}deg`,
}));

export default function ChristmasSnow() {
  // Recheck the campaign after navigation without restarting the animation.
  useLocation();

  if (!isChristmasOfferActive()) return null;

  return (
    <div className="christmas-snow" aria-hidden="true">
      {snowflakes.map((style) => (
        <span className="christmas-snow__track" key={style.left} style={style}>
          <LuSnowflake className="christmas-snow__flake" strokeWidth={1.5} />
        </span>
      ))}
    </div>
  );
}
