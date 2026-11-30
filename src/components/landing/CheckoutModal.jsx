import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, Loader2 } from "lucide-react";
import { createOrder } from "../../api/ticketsApi";

export default function CheckoutModal({
  isOpen,
  onClose,
  quantity,
  pricePerTicket = 3000,
  currency = "₸",
}) {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const totalPrice = pricePerTicket * quantity;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !contact.trim()) {
      setError("Заполни имя и контакт (телефон или @username).");
      return;
    }

    try {
      setLoading(true);
      const created = await createOrder({
        full_name: fullName.trim(),
        contact: contact.trim(),
        quantity,
      });

      const ticketId = created.id || created.ticket?.id;
      onClose();
      if (ticketId) {
        navigate(`/ticket/${encodeURIComponent(ticketId)}`);
      }
    } catch (err) {
      setError(err.message || "Не удалось отправить заказ. Проверь бэкенд.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-xl border border-white/15 bg-[#141619] p-6 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer rounded p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Закрыть"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-bold tracking-widest text-[#FF5500] uppercase">
          Оформление
        </p>
        <h3 className="mt-1 text-2xl font-black uppercase">
          Билеты в бар ({quantity} шт.)
        </h3>
        <p className="mt-1 text-sm text-neutral-400">
          К оплате:{" "}
          <span className="font-bold text-[#00E676]">
            {totalPrice.toLocaleString("ru-RU")} {currency}
          </span>
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-300 uppercase">
              Имя
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Например: Данияр"
              className="w-full rounded-lg border border-white/15 bg-[#0D0E10] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#FF5500]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-300 uppercase">
              Телефон или Telegram
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+7 777 ... или @nickname"
              className="w-full rounded-lg border border-white/15 bg-[#0D0E10] px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#FF5500]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00E676] px-5 py-3 text-sm font-black tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#33eb91] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Создаем заказ..." : "Забронировать билет"}
          </button>
        </form>
      </div>
    </div>
  );
}