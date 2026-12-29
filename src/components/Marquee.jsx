const words = [
  "React", "Next.js", "TypeScript", "Node.js", "Fastify", "Express", "PostgreSQL", "MySQL",
  "MongoDB", "Prisma", "Redis", "React Native", "Socket.io", "Tailwind CSS", "Server Hosting", "Load Management", "Razorpay", "JWT",
  "Claude Code", "AI Agents",
];

// Infinite scrolling tech strip; the list is doubled so the loop is seamless.
const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee-track">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="marquee-item">
          {w} <span className="marquee-star">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Marquee;
