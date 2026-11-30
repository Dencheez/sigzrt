package handlers

import (
	"os"
	"strings"
	"time"

	"concert-backend/internal/db"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type StaffHandler struct {
	DB *gorm.DB
}

type verifyRequest struct {
	TicketID string `json:"ticket_id"`
}

// Проверяем секретный пароль организатора из заголовка X-Admin-Secret
func checkAdminSecret(c *fiber.Ctx) bool {
	secret := os.Getenv("ADMIN_SECRET")
	if secret == "" {
		return false
	}
	return c.Get("X-Admin-Secret") == secret
}

// GET /api/admin/tickets — список всех заявок для админки
func (h *StaffHandler) ListTickets(c *fiber.Ctx) error {
	if !checkAdminSecret(c) {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Неверный пароль организатора",
		})
	}

	var tickets []db.Ticket
	if err := h.DB.Order("created_at DESC").Find(&tickets).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Ошибка чтения билетов из базы",
		})
	}

	return c.JSON(tickets)
}

// POST /api/admin/confirm/:id — подтверждение оплаты (pending -> active)
func (h *StaffHandler) ConfirmTicket(c *fiber.Ctx) error {
	if !checkAdminSecret(c) {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Неверный пароль организатора",
		})
	}

	id := strings.TrimSpace(c.Params("id"))
	var ticket db.Ticket
	if err := h.DB.First(&ticket, "id = ?", id).Error; err != nil {
		return c.Status(fiber.StatusNotFound).JSON(fiber.Map{
			"error": "Билет не найден",
		})
	}

	if ticket.Status == "used" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Билет уже использован, статус менять нельзя",
		})
	}

	ticket.Status = "active"
	if err := h.DB.Save(&ticket).Error; err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Не удалось обновить статус билета",
		})
	}

	return c.JSON(ticket)
}

// POST /api/scanner/verify — сканер QR на входе в бар
func (h *StaffHandler) VerifyTicket(c *fiber.Ctx) error {
	if !checkAdminSecret(c) {
		return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
			"error": "Нет доступа к сканеру",
		})
	}

	var req verifyRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Некорректный запрос",
		})
	}

	ticketID := strings.TrimSpace(strings.ToUpper(req.TicketID))
	if ticketID == "" {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Пустой ID билета",
		})
	}

	var ticket db.Ticket

	// Транзакция гарантирует, что при одновременном сканировании пройдет только один запрос
	err := h.DB.Transaction(func(tx *gorm.DB) error {
		if err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).First(&ticket, "id = ?", ticketID).Error; err != nil {
			return fiber.NewError(fiber.StatusNotFound, "Билет не найден")
		}

		switch ticket.Status {
		case "pending":
			return fiber.NewError(fiber.StatusPaymentRequired, "Оплата еще не подтверждена")
		case "used":
			return fiber.NewError(fiber.StatusConflict, "Билет уже был использован")
		case "active":
			now := time.Now()
			ticket.Status = "used"
			ticket.UsedAt = &now
			return tx.Save(&ticket).Error
		default:
			return fiber.NewError(fiber.StatusBadRequest, "Неизвестный статус билета")
		}
	})

	if err != nil {
		if fiberErr, ok := err.(*fiber.Error); ok {
			return c.Status(fiberErr.Code).JSON(fiber.Map{
				"error":  fiberErr.Message,
				"ticket": ticket,
			})
		}
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Ошибка при проверке билета",
		})
	}

	return c.JSON(fiber.Map{
		"message": "Проход разрешен",
		"ticket":  ticket,
	})
}
