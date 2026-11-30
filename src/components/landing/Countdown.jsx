import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-12-07T20:00:00").getTime();

function getTimeLeft() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
    seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const cells = [
    { label: "Дней", value: timeLeft.days },
    { label: "Часов", value: timeLeft.hours },
    { label: "Минут", value: timeLeft.minutes },
    { label: "Секунд", value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="mx-auto max-w-5xl px-4 py-16 text-center">
      <p className="text-xs font-bold tracking-widest text-[#FF5500] uppercase">До старта</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="rounded-xl border border-white/10 bg-[#141619] px-4 py-6"
          >
            <div className="font-mono text-3xl font-black text-[#00E676] sm:text-5xl">
              {cell.value}
            </div>
            <div className="mt-2 text-xs font-semibold tracking-widest text-neutral-400 uppercase">
              {cell.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
