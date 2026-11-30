import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, RefreshCw, CheckCircle2, Lock, QrCode } from "lucide-react";
import { getAllTickets, confirmTicketPayment } from "../api/ticketsApi";

const STATUS_BADGE = {
  pending: {
    label: "Ожидает оплаты",
    cls: "border-[#FF5500]/50 bg-[#FF5500]/15 text-[#FF5500]",
  },
  active: {
    label: "Активен",
    cls: "border-[#00E676]/50 bg-[#00E676]/15 text-[#00E676]",
  },
  used: {
    label: "Использован",
    cls: "border-neutral-600 bg-neutral-800 text-neutral-300",
  },
};

export default function AdminPage() {
  const [secret, setSecret] = useState(
    () => sessionStorage.getItem("sigzrt_admin_secret") || ""
  );
  const [tickets, setTickets] = useState([]);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [confirmingId, setConfirmingId] = useState(null);
  const [error, setError] = useState("");

  const fetchTickets = async (currentSecret = secret) => {
    const trimmed = currentSecret.trim();
    if (!trimmed) {
      setError("Введи пароль организатора (X-Admin-Secret).");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const data = await getAllTickets(trimmed);
      const list = Array.isArray(data) ? data : data.tickets || [];
      setTickets(list);
      setAuthenticated(true);
      sessionStorage.setItem("sigzrt_admin_secret", trimmed);
    } catch (err) {
      setError(err.message || "Не удалось загрузить заказы");
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async (id) => {
    try {
      setConfirmingId(id);
      setError("");
      await confirmTicketPayment(id, secret.trim());
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: "active" } : t))
      );
    } catch (err) {
      setError(err.message || "Ошибка при подтверждении оплаты");
    } finally {
      setConfirmingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E10] px-4 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-neutral-400 uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>
            <h1 className="mt-2 text-2xl font-black uppercase sm:text-3xl">
              Админка <span className="text-[#FF5500]">оргов</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/scanner"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:border-white/30"
            >
              <QrCode className="h-4 w-4 text-[#00E676]" />
              Сканер
            </Link>
            {authenticated && (
              <button
                type="button"
                onClick={() => fetchTickets()}
                disabled={loading}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#00E676] px-3.5 py-2 text-xs font-extrabold text-[#0D0E10] uppercase transition hover:bg-[#33eb91]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                Обновить
              </button>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchTickets();
          }}
          className="mb-6 flex flex-col gap-3 rounded-xl border border-white/10 bg-[#141619] p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-neutral-400 uppercase">
            <Lock className="h-4 w-4 text-[#FF5500]" />
            <span>Секрет</span>
          </div>
          <input
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="ADMIN_SECRET..."
            className="flex-1 rounded-lg border border-white/15 bg-[#0D0E10] px-3.5 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#FF5500]"
          />
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer rounded-lg bg-[#FF5500] px-5 py-2 text-xs font-black tracking-wider text-white uppercase transition hover:bg-[#ff6a1f] disabled:opacity-60"
          >
            {loading ? "Загрузка..." : "Войти"}
          </button>
        </form>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
            {error}
          </div>
        )}

        {authenticated && (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#141619]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-[#0D0E10]/70 text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Гость</th>
                  <th className="px-4 py-3">Контакт</th>
                  <th className="px-4 py-3">Кол-во</th>
                  <th className="px-4 py-3">Статус</th>
                  <th className="px-4 py-3 text-right">Действие</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {tickets.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-neutral-400">
                      Заказов пока нет.
                    </td>
                  </tr>
                ) : (
                  tickets.map((t) => {
                    const badge = STATUS_BADGE[t.status] || STATUS_BADGE.pending;
                    return (
                      <tr key={t.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-mono text-xs font-bold text-white">
                          <Link to={`/ticket/${encodeURIComponent(t.id)}`} className="hover:underline">
                            {t.id}
                          </Link>
                        </td>
                        <td className="px-4 py-3 font-semibold text-white">{t.full_name}</td>
                        <td className="px-4 py-3 text-neutral-300">{t.contact}</td>
                        <td className="px-4 py-3 font-bold text-[#00E676]">{t.quantity} шт.</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          {t.status === "pending" ? (
                            <button
                              type="button"
                              onClick={() => handleConfirm(t.id)}
                              disabled={confirmingId === t.id}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#00E676] px-3 py-1.5 text-xs font-extrabold text-[#0D0E10] uppercase transition hover:bg-[#33eb91] disabled:opacity-60"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {confirmingId === t.id ? "..." : "Подтвердить"}
                            </button>
                          ) : (
                            <span className="text-xs text-neutral-500">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
