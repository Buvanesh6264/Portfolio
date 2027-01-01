import { useLayoutEffect, useRef, useState } from "react";

const DURATION = 0.9; // seconds to type (or delete) everything
const POINT = 0.75; // how far down the screen the trigger point sits (0 = top, 1 = bottom)

// Counts typed characters from 0 to `total`. When scrolling down brings the element's top past
// the trigger point it types to the end; scrolling back up past the point deletes it again.
export const useTyping = (total) => {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  // A layout effect, so it stops before the page changes and its element is gone.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }

    let raf = null;
    let last = 0;
    let current = 0;
    let goal = 0;

    const tick = (now) => {
      const step = (Math.max(0, now - last) / 1000 / DURATION) * total;
      last = now;
      current = goal > current ? Math.min(goal, current + step) : Math.max(goal, current - step);
      setCount(Math.round(current));
      raf = current === goal ? null : requestAnimationFrame(tick);
    };
    const update = () => {
      const passed = ref.current.getBoundingClientRect().top < window.innerHeight * POINT;
      goal = passed ? total : 0;
      if (raf !== null || current === goal) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [total]);

  return [ref, count];
};

// Shows the part of `text` typed so far. The rest is transparent but still laid out,
// so nothing jumps while typing and screen readers get the full text.
// `from` is where this text starts within the whole typed sequence.
export const Typed = ({ text, from = 0, count, last = false }) => {
  const shown = Math.min(text.length, Math.max(0, count - from));
  const active = count >= from && (shown < text.length || last);
  return (
    <>
      {text.slice(0, shown)}
      {active && <span className="type-caret" aria-hidden="true" />}
      {shown < text.length && <span className="type-pending">{text.slice(shown)}</span>}
    </>
  );
};
