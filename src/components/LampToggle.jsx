import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Lamp from "./Lamp";
import "../style/LampToggle.css";

const FLICKER_MS = 260; // let the bulb flicker before the light reaches the page
const SPREAD_MS = 750;
const PHONE = "(max-width: 860px)";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The theme switch: a hanging lamp. Switched on, the light theme spreads out from the
// lamp; switched off, the light shrinks back into it.
const LampToggle = ({ darkMode, setDarkMode }) => {
  const slotRef = useRef(null);
  const [lit, setLit] = useState(!darkMode);
  const wanted = useRef(!darkMode);
  const shown = useRef(!darkMode);
  const busy = useRef(false);
  const [small, setSmall] = useState(() => window.matchMedia(PHONE).matches);

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const update = () => setSmall(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const applyTheme = (light) => {
    flushSync(() => setDarkMode(!light));
    document.documentElement.setAttribute("data-theme", light ? "light" : "dark");
    shown.current = light;
  };

  const spreadTheme = async (light) => {
    const root = document.documentElement;
    const box = slotRef.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.width * 0.93; // the bulb, measured down from the top of the page
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    let spread;
    root.classList.add("theme-switching", light ? "light-on" : "light-off");
    try {
      const change = document.startViewTransition(() => applyTheme(light));
      await change.ready;
      const closed = `circle(0px at ${x}px ${y}px)`;
      const open = `circle(${reach}px at ${x}px ${y}px)`;
      spread = root.animate(
        { clipPath: light ? [closed, open] : [open, closed] },
        {
          duration: SPREAD_MS,
          easing: "cubic-bezier(0.5, 0, 0.2, 1)",
          fill: "both",
          pseudoElement: `::view-transition-${light ? "new" : "old"}(root)`,
        }
      );
      await change.finished;
    } catch {
      applyTheme(light); // the browser skipped the effect, e.g. the tab was hidden
    } finally {
      spread?.cancel(); // otherwise its last frame would also apply to the next switch
      root.classList.remove("theme-switching", "light-on", "light-off");
    }
  };

  const onChange = async (next) => {
    setLit(next);
    wanted.current = next;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition) {
      applyTheme(next);
      return;
    }
    if (busy.current) return; // the loop below picks up the newest state
    busy.current = true;
    while (shown.current !== wanted.current) {
      await wait(FLICKER_MS);
      if (shown.current !== wanted.current) await spreadTheme(wanted.current);
    }
    busy.current = false;
  };

  const width = small ? 42 : 56;
  return (
    <div className="lamp-slot" ref={slotRef} style={{ width }}>
      <div className="lamp-hanger">
        <Lamp on={lit} onChange={onChange} width={width} />
      </div>
    </div>
  );
};

export default LampToggle;
