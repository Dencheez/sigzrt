const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function createOrder({ full_name, contact, quantity }) {
  const res = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name, contact, quantity }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Ошибка при создании заказа");
  }
  return data;
}

export async function getTicketById(id) {
  const res = await fetch(`${API_URL}/api/tickets/${encodeURIComponent(id)}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Билет не найден");
  }
  return data;
}

export async function getAllTickets(secret) {
  const res = await fetch(`${API_URL}/api/admin/tickets`, {
    headers: { "X-Admin-Secret": secret },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Ошибка доступа к админке");
  }
  return data;
}

export async function confirmTicketPayment(id, secret) {
  const res = await fetch(`${API_URL}/api/admin/confirm/${encodeURIComponent(id)}`, {
    method: "POST",
    headers: { "X-Admin-Secret": secret },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Не удалось подтвердить оплату");
  }
  return data;
}

export async function verifyTicketOnEntry(ticketId, secret) {
  const res = await fetch(`${API_URL}/api/scanner/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Admin-Secret": secret,
    },
    body: JSON.stringify({ ticket_id: ticketId }),
  });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}