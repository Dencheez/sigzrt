import { Minus, Plus, Ticket } from "lucide-react";

export default function TicketBox({ quantity, setQuantity, pricePerTicket = 3000, currency = "₸", onCheckout }) {
  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(10, q + 1));

  return (
    <section id="tickets" className="mx-auto max-w-4xl px-4 py-16">
      <div className="mb-6">
        <span className="text-xs font-bold tracking-widest text-[#FF5500] uppercase">
          Вход на лайв
        </span>
        <h2 className="mt-1 text-2xl font-black tracking-tight uppercase sm:text-3xl">
          Билет в бар
        </h2>
      </div>

      <div className="rounded-xl border border-[#FF5500]/60 bg-[#141619] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FF5500]/15 text-[#FF5500]">
              <Ticket className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white uppercase">Входной билет</h3>
              <p className="mt-1 text-sm text-neutral-400">
                Проход на концерт группы «Сыграем Завтра» в баре. Оплата и получение QR-кода онлайн.
              </p>
              <div className="mt-3 text-2xl font-black text-[#FF5500]">
                {(pricePerTicket * quantity).toLocaleString("ru-RU")} {currency}
                <span className="ml-2 text-xs font-normal text-neutral-400">
                  ({pricePerTicket.toLocaleString("ru-RU")} {currency} за шт.)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:items-end">
            <div className="flex items-center justify-between gap-4 rounded-lg border border-white/15 bg-[#0D0E10] px-3 py-2">
              <button
                type="button"
                onClick={decrease}
                className="cursor-pointer rounded p-1 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Уменьшить количество"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2ch] text-center text-base font-extrabold text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={increase}
                className="cursor-pointer rounded p-1 text-neutral-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Увеличить количество"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="cursor-pointer rounded-lg bg-[#00E676] px-6 py-3 text-sm font-black tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#33eb91]"
            >
              Оформить билет
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
