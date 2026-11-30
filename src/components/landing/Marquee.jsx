export default function Marquee() {
  const text = "СЫГРАЕМ ЗАВТРА • LIVE В БАРЕ • ЖИВОЙ ЗВУК • ";
  return (
    <div className="overflow-hidden border-y border-black/20 bg-[#FF5500] py-2.5 text-[#0D0E10]">
      <div className="animate-marquee">
        <span className="mx-2 text-sm font-black tracking-widest uppercase">
          {text.repeat(8)}
        </span>
        <span className="mx-2 text-sm font-black tracking-widest uppercase">
          {text.repeat(8)}
        </span>
      </div>
    </div>
  );
}
