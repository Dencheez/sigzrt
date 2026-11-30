export default function Hero({ onScrollToTickets }) {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden border-b border-white/10 px-4 py-20 text-center">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 grayscale contrast-125"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E10] via-[#0D0E10]/60 to-[#0D0E10]/80" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-bold tracking-[0.25em] text-[#FF5500] uppercase">
          LIVE CONCERT • BAR SESSION
        </p>

        <h1 className="text-4xl font-black tracking-tight text-white uppercase sm:text-6xl">
          СЫГРАЕМ ЗАВТРА <br />
          <span className="text-[#00E676]">LIVE В БАРЕ</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-300 sm:text-base">
          Плотный лайв, громкий звук и полный зал своих. Забирай билет заранее.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={onScrollToTickets}
            className="w-full cursor-pointer rounded bg-[#00E676] px-8 py-3.5 text-sm font-black tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#33eb91] sm:w-auto"
          >
            Забрать билет
          </button>
          <a
            href="#tracks"
            className="w-full rounded border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:border-white/40 sm:w-auto"
          >
            Послушать треки
          </a>
        </div>
      </div>
    </section>
  );
}
