import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import TicketPage from "./pages/TicketPage.jsx";

function PlaceholderPage({ title }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0D0E10] px-4 text-center text-white">
      <h1 className="text-2xl font-black uppercase">{title}</h1>
      <p className="mt-2 text-sm text-neutral-400">Этот экран соберем следующим шагом.</p>
      <a
        href="/"
        className="mt-6 rounded bg-[#00E676] px-5 py-2.5 text-xs font-extrabold text-[#0D0E10] uppercase"
      >
        На главную
      </a>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ticket/:id" element={<TicketPage />} />
        <Route path="/admin" element={<PlaceholderPage title="Админка оргов" />} />
        <Route path="/scanner" element={<PlaceholderPage title="Сканер QR на входе" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}