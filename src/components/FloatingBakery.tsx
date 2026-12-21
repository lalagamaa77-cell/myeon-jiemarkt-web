/**
 * Ornamen bakery melayang pelan di latar belakang (non-interaktif, ringan,
 * hanya animasi transform/opacity agar smooth 60fps & hormati prefers-reduced-motion).
 */
export function FloatingBakeryBackground() {
  const ornaments = [
    { emoji: "🥐", top: "9%", left: "3%", size: "text-3xl md:text-4xl", anim: "animate-float-slow", delay: "0s" },
    { emoji: "🧁", top: "18%", right: "4%", size: "text-3xl md:text-4xl", anim: "animate-float-reverse", delay: "0.7s" },
    { emoji: "🍩", top: "44%", left: "2%", size: "text-2xl md:text-3xl", anim: "animate-drift", delay: "1.2s" },
    { emoji: "🍞", top: "58%", right: "3%", size: "text-3xl md:text-4xl", anim: "animate-float-slow", delay: "1.8s" },
    { emoji: "🎀", top: "76%", left: "5%", size: "text-2xl md:text-3xl", anim: "animate-wiggle", delay: "0.4s" },
    { emoji: "🍰", top: "82%", right: "5%", size: "text-3xl", anim: "animate-float-reverse", delay: "2.1s" },
    { emoji: "✨", top: "30%", left: "8%", size: "text-xl", anim: "animate-bakery-bounce", delay: "0.9s" },
    { emoji: "✨", top: "35%", right: "9%", size: "text-xl", anim: "animate-bakery-bounce", delay: "1.5s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {ornaments.map((item, idx) => (
        <span
          key={idx}
          className={`absolute opacity-55 drop-shadow-sm ${item.size} ${item.anim}`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
