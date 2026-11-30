import { useState } from "react";
import { Link } from "react-router-dom";
import { Scanner } from "@yudiel/react-qr-scanner";
import { ArrowLeft, CheckCircle2, XCircle, Lock, ShieldCheck } from "lucide-react";
import { verifyTicketOnEntry } from "../api/ticketsApi";

export default function ScannerPage() {
  const [secret, setSecret] = useState(
    () => sessionStorage.getItem("sigzrt_admin_secret") || ""
  );
  const [manualId, setManualId] = useState("");
  const [lastScanned, setLastScanned] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { ok, title, message, ticket }
  const [cameraPaused, setCameraPaused] = useState(false);

  const handleVerify = async (rawValue) => {
    const ticketId = (rawValue || "").trim();
    if (!ticketId || loading) return;

    if (!secret.trim()) {
      setResult({
        ok: false,
        title: "Нет пароля доступа",
        message: "Введи ADMIN_SECRET сверху перед проверкой билетов.",
      });
      return;
    }

    try {
      setLoading(true);
      setCameraPaused(true);
      sessionStorage.setItem("sigzrt_admin_secret", secret.trim());

      const { ok, data } = await verifyTicketOnEntry(ticketId, secret.trim());
      const ticket = data.ticket || null;

      if (ok) {
        setResult({
          ok: true,
          title: "ПРОХОД РАЗРЕШЕН",
          message: data.message || "Билет погашен, можно запускать в бар.",
          ticket,
        });
      } else {
        setResult({
          ok: false,
          title: ticket?.status === "used" ? "БИЛЕТ УЖЕ ИСПОЛЬЗОВАН" : "ОШИБКА ПРОВЕРКИ",
          message: data.error || data.message || "Билет не найден или не оплачен.",
          ticket,
        });
      }
    } catch (err) {
      setResult({
        ok: false,
        title: "ОШИБКА СЕТИ",
        message: err.message || "Не удалось связаться с сервером.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleScan = (detectedCodes) => {
    if (!detectedCodes?.length || cameraPaused || loading) return;
    const value = detectedCodes[0]?.rawValue?.trim();
    if (!value || value === lastScanned) return;
    setLastScanned(value);
    handleVerify(value);
  };

  const resetForNext = () => {
    setResult(null);
    setLastScanned("");
    setManualId("");
    setCameraPaused(false);
  };

  return (
    <div className="min-h-screen bg-[#0D0E10] px-4 py-8 text-white">
      <div className="mx-auto max-w-lg">
        <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-neutral-400 uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              На главную
            </Link>
            <h1 className="mt-2 text-2xl font-black uppercase">
              Сканер <span className="text-[#00E676]">входа</span>
            </h1>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold tracking-wider text-neutral-200 uppercase hover:border-white/30"
          >
            <ShieldCheck className="h-4 w-4 text-[#FF5500]" />
            Админка
          </Link>
        </div>

        <div className="mb-5 rounded-xl border border-white/10 bg-[#141619] p-3.5">
          <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
            <Lock className="h-3.5 w-3.5 text-[#FF5500]" />
            Пароль персонала (ADMIN_SECRET)
          </label>
          <input
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            placeholder="Введи секрет..."
            className="w-full rounded-lg border border-white/15 bg-[#0D0E10] px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#FF5500]"
          />
        </div>

        {result ? (
          <div
            className={`rounded-2xl border-2 p-6 text-center shadow-2xl ${
              result.ok
                ? "border-[#00E676] bg-[#00E676]/15"
                : "border-red-500 bg-red-500/15"
            }`}
          >
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-black/30">
              {result.ok ? (
                <CheckCircle2 className="h-9 w-9 text-[#00E676]" />
              ) : (
                <XCircle className="h-9 w-9 text-red-400" />
              )}
            </div>

            <h2
              className={`text-2xl font-black uppercase ${
                result.ok ? "text-[#00E676]" : "text-red-300"
              }`}
            >
              {result.title}
            </h2>
            <p className="mt-2 text-sm text-neutral-200">{result.message}</p>

            {result.ticket && (
              <div className="mt-4 rounded-xl border border-white/10 bg-[#0D0E10]/80 p-3 text-left text-xs space-y-1">
                <div>
                  <span className="text-neutral-400">ID: </span>
                  <span className="font-mono font-bold">{result.ticket.id}</span>
                </div>
                <div>
                  <span className="text-neutral-400">Гость: </span>
                  <span className="font-bold">{result.ticket.full_name}</span>
                </div>
                <div>
                  <span className="text-neutral-400">Количество: </span>
                  <span className="font-bold text-[#00E676]">{result.ticket.quantity} шт.</span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={resetForNext}
              className="mt-6 w-full cursor-pointer rounded-xl bg-white px-5 py-3 text-xs font-black tracking-wider text-[#0D0E10] uppercase transition hover:bg-neutral-200"
            >
              Сканировать следующий
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#141619]">
              <div className="aspect-square w-full">
                <Scanner
                  onScan={handleScan}
                  paused={cameraPaused || loading}
                  constraints={{ facingMode: "environment" }}
                />
              </div>
              <div className="border-t border-white/10 px-4 py-2.5 text-center text-xs text-neutral-400">
                {loading ? "Проверяем билет..." : "Наведи камеру на QR-код гостя"}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleVerify(manualId);
              }}
              className="flex gap-2 rounded-xl border border-white/10 bg-[#141619] p-3.5"
            >
              <input
                type="text"
                value={manualId}
                onChange={(e) => setManualId(e.target.value)}
                placeholder="Ручной ввод ID (например TKT-B443D7)"
                className="flex-1 rounded-lg border border-white/15 bg-[#0D0E10] px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none focus:border-[#00E676]"
              />
              <button
                type="submit"
                disabled={loading}
                className="cursor-pointer rounded-lg bg-[#00E676] px-4 py-2 text-xs font-black tracking-wider text-[#0D0E10] uppercase transition hover:bg-[#33eb91] disabled:opacity-60"
              >
                Проверить
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
