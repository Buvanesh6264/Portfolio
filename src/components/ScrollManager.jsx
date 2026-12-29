import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Scrolls to the #section in the URL, to the top of a newly opened page,
// or back to where the visitor was when they use the browser's Back button.
const ScrollManager = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const positions = useRef({});
  const current = useRef(location);
  const first = useRef(true);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    const save = () => {
      positions.current[current.current.key] = window.scrollY;
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, []);

  useLayoutEffect(() => {
    const samePage = !first.current && current.current.pathname === location.pathname;
    first.current = false;
    current.current = location;
    const behavior = samePage ? "smooth" : "instant";

    const saved = positions.current[location.key];
    if (navType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [location, navType]);

  return null;
};

export default ScrollManager;
