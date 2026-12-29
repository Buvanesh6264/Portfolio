import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { sectionOf, sectionPath } from "../data/sections";

// Scrolls to the section in the address (/about), to the top of a newly opened page,
// or back to where the visitor was when they use the browser's Back button.
const ScrollManager = () => {
  const location = useLocation();
  const navType = useNavigationType();
  const navigate = useNavigate();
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
    const section = sectionOf(location.pathname);
    const samePage =
      !first.current &&
      (section
        ? !!sectionOf(current.current.pathname)
        : current.current.pathname === location.pathname);
    first.current = false;
    current.current = location;
    const behavior = samePage ? "smooth" : "instant";

    const saved = positions.current[location.key];
    if (navType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
      return;
    }
    const target = section && section !== "home" && document.getElementById(section);
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [location, navType]);

  // Old links such as /#about still work: they become /about.
  useEffect(() => {
    const old = location.pathname === "/" && location.hash && sectionOf(location.hash.slice(1));
    if (old) navigate(sectionPath(old), { replace: true });
  }, [location, navigate]);

  return null;
};

export default ScrollManager;
