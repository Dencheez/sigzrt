import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { getTicketById } from "../api/ticketsApi";

const STATUS_MAP = {
  pending: {
    label: "Ожидает оплаты",
    desc: "Заявка создана. После подтверждения оплаты организатором билет станет активным.",
    badgeClass: "border-[#FF5500]/50 bg-[#FF5500]/15 text-[#FF5500]",
  },
  active: {
    label: "Активен",
    desc: "Оплата подтверждена. Покажи этот QR-код на входе в бар.",
    badgeClass: "border-[#00E676]/50 bg-[#00E676]/15 text-[#00E676]",
  },
  used: {
    label: "Использован",
    desc: "Этот QR-код уже отсканирован на входе.",
    badgeClass: "border-neutral-600 bg-neutral-800 text-neutral-300",
  },
};

export default function TicketPage() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTicket = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError("");
      const data = await getTicketById(id);
      setTicket(data.ticket || data);
    } catch (err) {
      setError(err.message || "Не удалось загрузить билет");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTicket();
  }, [id]);

  const statusInfo = STATUS_MAP[ticket?.status] || STATUS_MAP.pending;

  return (
    <div className="min-h-screen bg-[#0D0E10] px-4 py-10 text-white">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-400 uppercase transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            На главную
          </Link>

          <button
            type="button"
            onClick={loadTicket}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-white/30"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Обновить статус
          </button>
        </div>

        {loading && (
          <div className="rounded-xl border border-white/10 bg-[#141619] p-8 text-center text-sm text-neutral-400">
            Загружаем билет...
          </div>
        )}

        {error && !loading && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-6 text-center">
            <p className="text-sm font-bold text-red-200">{error}</p>
            <p className="mt-1 text-xs text-neutral-400">ID: {id}</p>
          </div>
        )}

        {ticket && !loading && (
          <div className="rounded-2xl border border-white/15 bg-[#141619] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-widest text-[#FF5500] uppercase">
                  СЫГРАЕМ ЗАВТРА • LIVE
                </p>
                <h1 className="mt-0.5 font-mono text-lg font-black text-white">
                  {ticket.id}
                </h1>
              </div>

              <span
                className={`rounded-full border px-3 py-1 text-xs font-extrabold uppercase ${statusInfo.badgeClass}`}
              >
                {statusInfo.label}
              </span>
            </div>

            <div className="my-6 flex flex-col items-center justify-center rounded-xl bg-white p-5">
              <QRCodeSVG value={ticket.id} size={196} level="M" />
            </div>

            <p className="text-center text-xs text-neutral-400">{statusInfo.desc}</p>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-400">Гость</span>
                <span className="font-bold text-white">{ticket.full_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Контакт</span>
                <span className="font-medium text-neutral-200">{ticket.contact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Количество</span>
                <span className="font-bold text-[#00E676]">{ticket.quantity} шт.</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}