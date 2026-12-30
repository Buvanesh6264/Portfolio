import { useEffect, useRef } from "react";
import "../style/SendStatus.css";
import body from "../assets/crow-body.webp";
import nearWing from "../assets/crow-wing-near.webp";
import farWing from "../assets/crow-wing-far.webp";

// Called when someone starts on the form, so the crow is ready when they send it.
export const preloadCrow = () => {
  [body, nearWing, farWing].forEach((src) => {
    new Image().src = src;
  });
};

const EMBERS = Array.from({ length: 10 }, (_, i) => ({
  top: `${46 + ((i * 17) % 40)}%`,
  left: `${8 + ((i * 23) % 34)}%`,
  "--delay": `${((i * 0.37) % 1.5).toFixed(2)}s`,
}));

// The body and the two wings are separate pictures of the same size, so the wings can beat.
const Crow = () => (
  <div className="crow-flight" aria-hidden="true">
    <div className="crow-hover">
      {EMBERS.map((style, i) => <i key={i} className="crow-ember" style={style} />)}
      <img className="crow-far" src={farWing} alt="" />
      <img src={body} alt="" />
      <img className="crow-near" src={nearWing} alt="" />
    </div>
  </div>
);

const Seal = () => (
  <div className="seal" aria-hidden="true">
    <span className="seal-wave" />
    <svg viewBox="-50 -50 100 100">
      <circle className="seal-ring" r="46" />
      <g className="seal-tomoe">
        <circle r="5.5" />
        {[0, 120, 240].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <circle cy="-24" r="7.5" />
            <path d="M7.5 -24C8 -36 -7 -41 -21 -33C-12 -35 -6 -31 -7.5 -24Z" />
          </g>
        ))}
      </g>
    </svg>
  </div>
);

// Takes the place of the form: the crow holds the letter while the message is being sent,
// flies off with it once it has arrived, and the result appears.
const SendStatus = ({ sent, onAgain }) => {
  const title = useRef(null);

  // The form is hidden now, so move keyboard and screen reader users on to the result.
  useEffect(() => {
    if (sent) title.current.focus({ preventScroll: true });
  }, [sent]);

  return (
    <div className={`send-status ${sent ? "sent" : ""}`}>
      <Crow />
      {sent ? (
        <div className="status-done">
          <Seal />
          <h3 ref={title} tabIndex={-1}>Thank you for your interest</h3>
          <p>Your message has been sent successfully. I'll get back to you soon.</p>
          <button type="button" className="again-btn" onClick={onAgain}>Send another message</button>
        </div>
      ) : (
        <p className="status-sending" role="status">Sending your message...</p>
      )}
    </div>
  );
};

export default SendStatus;
