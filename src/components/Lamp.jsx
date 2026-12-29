import { useCallback, useEffect, useRef } from "react";
import "../style/Lamp.css";

// All geometry is in art units: the lamp pictures are 200 x 300.
const ART = { w: 200, h: 300 };
const ANCHOR = { x: 134, y: 191 }; // where the cord leaves the lamp, just beside the bulb
const BULB = { x: 100, y: 186 };

const POINTS = 9;
const LENGTH = 66;
const SEGMENT = LENGTH / (POINTS - 1);
const STEP = 1 / 240;
const GRAVITY = 9000;
const DAMPING = 0.991; // speed kept per step
const PASSES = 14;

const MAX_STRETCH = 32;
// Pull distances are in screen pixels, so the cord feels the same at every lamp size.
const FULL_PULL = 34; // the cord is stretched as far as it goes
const TOGGLE_PULL = 20; // letting go beyond this switches the lamp
const TAP_MS = 130; // length of the pull played on a click

const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let audio;
const playClick = () => {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const now = audio.currentTime;
    const length = Math.floor(audio.sampleRate * 0.03);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 6;
    const noise = audio.createBufferSource();
    noise.buffer = buffer;
    const tone = audio.createBiquadFilter();
    tone.type = "bandpass";
    tone.frequency.value = 1900;
    const volume = audio.createGain();
    volume.gain.setValueAtTime(0.25, now);
    noise.connect(tone).connect(volume).connect(audio.destination);
    noise.start(now);
  } catch {
    // no sound available; the lamp still works
  }
};

const restingCord = () =>
  Array.from({ length: POINTS }, (_, i) => {
    const y = ANCHOR.y + i * SEGMENT;
    return { x: ANCHOR.x, y, px: ANCHOR.x, py: y };
  });

// A smooth curve through the points, plus short slanted strokes that read as twisted strands.
const cordPaths = (pts) => {
  let line = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    line += `Q${pts[i].x} ${pts[i].y} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  line += `L${last.x} ${last.y}`;

  let strands = "";
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ux = (b.x - a.x) / d;
    const uy = (b.y - a.y) / d;
    for (const t of [0.25, 0.75]) {
      const cx = a.x + (b.x - a.x) * t;
      const cy = a.y + (b.y - a.y) * t;
      strands += `M${cx - uy * 2.6 - ux * 1.7} ${cy + ux * 2.6 - uy * 1.7}L${cx + uy * 2.6 + ux * 1.7} ${cy - ux * 2.6 + uy * 1.7}`;
    }
  }
  return { line, strands };
};

/**
 * A hanging lamp with a pull cord. Drag the knob down and let go, click or tap it,
 * or focus it and press Space or Enter.
 */
const Lamp = ({ on, onChange, width = 80, label = "Light" }) => {
  const swingRef = useRef(null);
  const litRef = useRef(null);
  const cordRef = useRef(null);
  const strandsRef = useRef(null);
  const knobRef = useRef(null);
  const buttonRef = useRef(null);

  const sim = useRef(null);
  if (!sim.current) {
    sim.current = {
      pts: restingCord(),
      hold: null, // where the knob is held, while dragged or during a tap
      angle: 0,
      spin: 0,
      raf: null,
      last: 0,
      spare: 0,
      drag: null,
      timer: null,
      draggedClick: false,
    };
  }
  const latest = useRef({ on, onChange, width });
  useEffect(() => {
    latest.current = { on, onChange, width };
  });

  const draw = useCallback(() => {
    const { pts, angle } = sim.current;
    const { line, strands } = cordPaths(pts);
    cordRef.current.querySelectorAll("path").forEach((path) => path.setAttribute("d", line));
    strandsRef.current.setAttribute("d", strands);
    const end = pts[POINTS - 1];
    const before = pts[POINTS - 2];
    const tilt = (Math.atan2(end.y - before.y, end.x - before.x) * 180) / Math.PI - 90;
    knobRef.current.setAttribute("transform", `translate(${end.x} ${end.y}) rotate(${tilt})`);
    buttonRef.current.style.left = `${(end.x / ART.w) * 100}%`;
    buttonRef.current.style.top = `${((end.y + 6) / ART.h) * 100}%`;
    swingRef.current.style.transform = `rotate(${angle}rad)`;
  }, []);

  const step = useCallback(() => {
    const s = sim.current;
    const { pts, hold } = s;

    // the lamp is a damped pendulum; a sideways pull on the cord leans it a little
    const lean = hold ? Math.max(-0.05, Math.min(0.05, -(hold.x - ANCHOR.x) * 0.0012)) : 0;
    s.spin += (-24 * (s.angle - lean) - 1.9 * s.spin) * STEP;
    s.angle += s.spin * STEP;

    // the cord lives inside the swinging lamp, so gravity turns the other way
    const gx = Math.sin(s.angle) * GRAVITY * STEP * STEP;
    const gy = Math.cos(s.angle) * GRAVITY * STEP * STEP;
    let fastest = 0;
    for (let i = 1; i < POINTS; i++) {
      const p = pts[i];
      const vx = (p.x - p.px) * DAMPING;
      const vy = (p.y - p.py) * DAMPING;
      p.px = p.x;
      p.py = p.y;
      p.x += vx + gx;
      p.y += vy + gy;
    }
    for (let pass = 0; pass < PASSES; pass++) {
      if (hold) {
        pts[POINTS - 1].x = hold.x;
        pts[POINTS - 1].y = hold.y;
      }
      for (let i = 0; i < POINTS - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1;
        const off = (d - SEGMENT) / d;
        // the first point is fixed and the knob is heavier than the rope
        const wa = i === 0 ? 0 : 1;
        const wb = i === POINTS - 2 ? (hold ? 0 : 0.4) : 1;
        const k = off / (wa + wb || 1);
        a.x += dx * k * wa;
        a.y += dy * k * wa;
        b.x -= dx * k * wb;
        b.y -= dy * k * wb;
      }
    }
    for (const p of pts) fastest = Math.max(fastest, Math.abs(p.x - p.px), Math.abs(p.y - p.py));
    return fastest;
  }, []);

  const settle = useCallback(() => {
    const s = sim.current;
    cancelAnimationFrame(s.raf);
    s.raf = null;
    s.pts = restingCord();
    s.angle = s.spin = 0;
    draw();
  }, [draw]);

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf !== null) return;
    s.last = performance.now();
    s.spare = 0;
    const frame = (now) => {
      s.spare += Math.min(0.034, Math.max(0, (now - s.last) / 1000));
      s.last = now;
      let fastest = Infinity;
      while (s.spare >= STEP) {
        fastest = step();
        s.spare -= STEP;
      }
      const end = s.pts[POINTS - 1];
      const still =
        !s.hold &&
        fastest < 0.004 &&
        Math.abs(end.x - ANCHOR.x) < 0.4 &&
        Math.abs(s.angle) < 0.002 &&
        Math.abs(s.spin) < 0.006;
      if (still) {
        settle();
        return;
      }
      draw();
      s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  }, [draw, settle, step]);

  useEffect(() => {
    const s = sim.current;
    draw();
    return () => {
      cancelAnimationFrame(s.raf);
      clearTimeout(s.timer);
      s.raf = null;
      s.hold = null;
    };
  }, [draw]);

  const toggle = () => {
    const next = !latest.current.on;
    playClick();
    if (!prefersCalm()) {
      litRef.current.animate(
        { opacity: next ? [0, 1, 0.15, 0.85, 0.35, 1] : [1, 0.3, 0.8, 0.15, 0.4, 0] },
        { duration: 300 }
      );
    }
    latest.current.on = next;
    latest.current.onChange?.(next);
  };

  // Let go of the knob; the cord springs back and the lamp sways slightly.
  const release = (switched) => {
    const s = sim.current;
    const side = s.hold ? s.hold.x - ANCHOR.x : 0;
    s.hold = null;
    if (prefersCalm()) settle();
    else {
      if (switched) s.spin += (side > 0 ? -1 : 1) * 0.42;
      run();
    }
    if (switched) toggle();
  };

  const playPull = () => {
    const s = sim.current;
    if (s.timer || s.drag) return;
    if (prefersCalm()) {
      toggle();
      return;
    }
    const from = s.pts[POINTS - 1].y;
    const to = ANCHOR.y + LENGTH + MAX_STRETCH * 0.85;
    const start = performance.now();
    const pull = () => {
      const t = Math.min(1, (performance.now() - start) / TAP_MS);
      s.hold = { x: ANCHOR.x, y: from + (to - from) * t * (2 - t) };
      run();
      if (t < 1) s.timer = setTimeout(pull, 8);
      else {
        s.timer = null;
        release(true);
      }
    };
    pull();
  };

  const onPointerDown = (e) => {
    const s = sim.current;
    if (e.button !== 0 || s.timer || s.drag) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const end = s.pts[POINTS - 1];
    s.draggedClick = false;
    s.drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: end.x, y: end.y, moved: false, pull: 0 };
  };

  const onPointerMove = (e) => {
    const s = sim.current;
    const { drag } = s;
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 4) return;
    drag.moved = true;
    const unit = ART.w / latest.current.width;
    const dx = drag.x + (e.clientX - drag.sx) * unit - ANCHOR.x;
    const dy = drag.y + (e.clientY - drag.sy) * unit - ANCHOR.y;
    const reach = Math.hypot(dx, dy) || 1;
    drag.pull = Math.max(0, reach - LENGTH) / unit;
    const allowed = Math.min(reach, LENGTH + MAX_STRETCH * Math.min(1, drag.pull / FULL_PULL));
    s.hold = { x: ANCHOR.x + (dx / reach) * allowed, y: ANCHOR.y + (dy / reach) * allowed };
    run();
  };

  const endDrag = (e, cancelled) => {
    const s = sim.current;
    const { drag } = s;
    if (!drag || drag.id !== e.pointerId) return;
    s.drag = null;
    if (!drag.moved) return; // a plain click; onClick plays the pull
    s.draggedClick = true;
    release(!cancelled && drag.pull >= TOGGLE_PULL);
  };

  const onClick = (e) => {
    // detail is 0 for Space and Enter; the click that follows a drag was already handled
    if (e.detail !== 0 && sim.current.draggedClick) {
      sim.current.draggedClick = false;
      return;
    }
    playPull();
  };

  return (
    <div className={`lamp ${on ? "lamp-lit" : ""}`} style={{ width, height: (width * ART.h) / ART.w }}>
      <div className="lamp-swing" ref={swingRef}>
        <span
          className="lamp-glow"
          style={{ left: `${(BULB.x / ART.w) * 100}%`, top: `${(BULB.y / ART.h) * 100}%` }}
        />
        <img src="/art/lamp-off.webp" alt="" draggable="false" />
        <img src="/art/lamp-on.webp" alt="" draggable="false" className="lamp-on" ref={litRef} />
        <svg viewBox={`0 0 ${ART.w} ${ART.h}`} aria-hidden="true">
          <defs>
            <radialGradient id="lampKnob" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#f0cf9c" />
              <stop offset="0.6" stopColor="#cf9f62" />
              <stop offset="1" stopColor="#8f6231" />
            </radialGradient>
          </defs>
          <g ref={cordRef} fill="none" strokeLinecap="round">
            <path stroke="#7d5a2c" strokeWidth="7" />
            <path stroke="#d3ab74" strokeWidth="5.2" />
          </g>
          <path ref={strandsRef} stroke="#94703d" strokeWidth="1.5" strokeLinecap="round" />
          <g ref={knobRef}>
            <rect x="-3.5" y="-4" width="7" height="6" rx="2" fill="#a87a44" />
            <ellipse cy="7" rx="8" ry="9" fill="url(#lampKnob)" />
          </g>
        </svg>
        <button
          ref={buttonRef}
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={label}
          className="lamp-pull"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(e) => endDrag(e, false)}
          onPointerCancel={(e) => endDrag(e, true)}
          onClick={onClick}
        />
      </div>
    </div>
  );
};

export default Lamp;
