package db

import (
	"log"
	"os"
	"time"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

// Ticket — модель билета в базе данных.
// В Go имена полей начинаются с заглавной буквы, чтобы они были видны другим пакетам.
type Ticket struct {
	ID        string     `gorm:"primaryKey" json:"id"`            // Уникальный код для QR, например TKT-9F2A1C
	FullName  string     `json:"full_name"`                       // ФИО гостя
	Contact   string     `json:"contact"`                         // Telegram или телефон
	Quantity  int        `json:"quantity"`                        // Количество билетов в заказе
	Status    string     `gorm:"default:'pending'" json:"status"` // pending | active | used
	CreatedAt time.Time  `json:"created_at"`                      // Когда создан заказ
	UsedAt    *time.Time `json:"used_at,omitempty"`               // Когда отсканировали на входе (указатель, т.к. сначала null)
}

// Connect подключается к PostgreSQL через pooler и автоматически создает таблицу tickets.
func Connect() *gorm.DB {
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		log.Fatal("Ошибка: переменная DATABASE_URL не задана в .env")
	}

	database, err := gorm.Open(postgres.New(postgres.Config{
		DSN:                  dsn,
		PreferSimpleProtocol: true,
	}), &gorm.Config{})
	if err != nil {
		log.Fatal("Не удалось подключиться к PostgreSQL:", err)
	}

	// Авто-миграция: создаст таблицу tickets, если её еще нет
	if err := database.AutoMigrate(&Ticket{}); err != nil {
		log.Fatal("Ошибка при создании таблицы tickets:", err)
	}

	log.Println("База данных подключена, таблица tickets готова")
	return database
}
