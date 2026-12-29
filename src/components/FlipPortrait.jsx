import { useRef, useState } from "react";
import anime from "../assets/hero-anime.webp";
import photo from "../assets/hero-photo.webp";

const SWIPE_PX = 40;

// The hero figure: turns between the anime portrait and the real photo on a click or
// a sideways swipe, like an Instagram profile picture.
const FlipPortrait = () => {
  const [turns, setTurns] = useState(0); // half turns; negative = turned to the left
  const startX = useRef(null);
  const swiped = useRef(false);
  const showsPhoto = turns % 2 !== 0;

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    swiped.current = false;
  };

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) < SWIPE_PX) return;
    swiped.current = true;
    setTurns((n) => n + Math.sign(dx));
  };

  const onClick = () => {
    // some browsers also send a click after a swipe
    if (swiped.current) swiped.current = false;
    else setTurns((n) => n + 1);
  };

  return (
    <button
      type="button"
      className="flip"
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label={showsPhoto ? "Show the anime portrait" : "Show the real photo"}
    >
      <span className="flip-inner" style={{ transform: `rotateY(${turns * 180}deg)` }}>
        <img src={anime} alt="Buvanesh M, anime portrait" aria-hidden={showsPhoto} draggable="false" />
        <img src={photo} alt="Buvanesh M" aria-hidden={!showsPhoto} className="flip-back" draggable="false" />
      </span>
    </button>
  );
};

export default FlipPortrait;
