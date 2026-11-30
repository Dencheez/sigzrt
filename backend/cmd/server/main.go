package main

import (
	"log"
	"os"

	"concert-backend/internal/db"
	"concert-backend/internal/handlers"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
)

func main() {
	// Пробуем загрузить .env (работает и при запуске из корня backend/, и из cmd/server/)
	if err := godotenv.Load(".env"); err != nil {
		_ = godotenv.Load("../../.env")
	}

	// Подключаем PostgreSQL и создаем таблицу tickets
	database := db.Connect()

	// Инициализируем хендлеры и передаем им доступ к БД
	orderHandler := &handlers.OrderHandler{DB: database}
	staffHandler := &handlers.StaffHandler{DB: database}

	app := fiber.New()

	// Разрешаем запросы с фронтенда
	app.Use(cors.New(cors.Config{
		AllowOrigins: "*",
		AllowHeaders: "Origin, Content-Type, Accept, X-Admin-Secret",
	}))

	// Проверка, что сервер жив
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{"status": "ok"})
	})

	// Публичные роуты для гостей
	app.Post("/api/orders", orderHandler.CreateOrder)
	app.Get("/api/tickets/:id", orderHandler.GetTicket)

	// Роуты для организаторов и сканера на входе
	app.Get("/api/admin/tickets", staffHandler.ListTickets)
	app.Post("/api/admin/confirm/:id", staffHandler.ConfirmTicket)
	app.Post("/api/scanner/verify", staffHandler.VerifyTicket)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Сервер запущен на http://localhost:%s", port)
	log.Fatal(app.Listen(":" + port))
}
