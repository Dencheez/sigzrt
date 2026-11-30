import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import TicketPage from "./pages/TicketPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import ScannerPage from "./pages/ScannerPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ticket/:id" element={<TicketPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/scanner" element={<ScannerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
