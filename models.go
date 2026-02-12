package main

// Car represents a rental car
type Car struct {
	ID          int      `json:"id"`
	Model       string   `json:"model"`
	Type        string   `json:"type"`
	Year        int      `json:"year"`
	Mileage     int      `json:"mileage"`
	PricePerDay int      `json:"pricePerDay"`
	Features    []string `json:"features"`
	Image       string   `json:"image"`
	Owner       Owner    `json:"owner"`
}

// Owner represents a car owner
type Owner struct {
	Name   string  `json:"name"`
	Phone  string  `json:"phone"`
	Email  string  `json:"email"`
	Rating float64 `json:"rating"`
}
