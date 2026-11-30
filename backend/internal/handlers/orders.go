package handlers

import (
	"crypto/rand"
	"encoding/hex"
	"strings"
	"time"

	"concert-backend/internal/db"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

type OrderHandler struct {
	DB *gorm.DB
}

type createOrderRequest struct {
	FullName string `json:"full_name"`
	Contact  string `json:"contact"`
	Quantity int    `json:"quantity"`
}

// Генерирует уникальный код вида TKT-8F3A1B
func generateTicketID() string {
	b := make([]byte, 3)
	_, _ = rand.Read(b)
	return "TKT-" + strings.ToUpper(hex.EncodeToString(b))
}

// POST /api/orders — создание заказа на билет(ы)
func (h *OrderHandler) CreateOrder(c *fiber.Ctx) error {
	var req createOrderRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Некорректный формат JSON",
		})
	}

	req.FullName = strings.TrimSpace(req.FullName)
	req.Contact = strings.TrimSpace(req.Contact)

	if req.FullName == "" || req.Contact == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Укажи имя и контакт (Telegram или телефон)",
		})
	}

	if req.Quantity < 1 || req.Quantity > 10 {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Количество билетов должно быть от 1 до 10",
		})
	}

	ticket := db.Ticket{
		ID:        generateTicketID(),
		FullName:  req.FullName,
		Contact:   req.Contact,
		Quantity:  req.Quantity,
		Status:    "pending", // Ожидает подтверждения перевода организатором
		CreatedAt: time.Now(),
	}

	if err := h.DB.Create(&ticket).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Не удалось сохранить заказ в базе",
		})
	}

	return c.Status(fiber.StatusCreated).JSON(ticket)
}

// GET /api/tickets/:id — получение билета для показа QR-кода
func (h *OrderHandler) GetTicket(c *fiber.Ctx) error {
	id := strings.TrimSpace(c.Params("id"))
	if id == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Не указан ID билета",
		})
	}

	var ticket db.Ticket
	if err := h.DB.First(&ticket, "id = ?", id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Билет не найден",
		})
	}

	return c.JSON(ticket)
}
