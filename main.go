package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"
)

func main() {
	// Serve static files
	http.Handle("/", http.FileServer(http.Dir("./static")))

	// API endpoint for cars
	http.HandleFunc("/api/cars", handleGetCars)

	// Start server
	port := ":8080"
	log.Printf("Server starting on http://localhost%s", port)
	if err := http.ListenAndServe(port, nil); err != nil {
		log.Fatal(err)
	}
}

// handleGetCars returns all cars or filtered cars based on query parameters
func handleGetCars(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	// Get filter parameters
	searchQuery := strings.ToLower(r.URL.Query().Get("search"))
	carType := r.URL.Query().Get("type")

	// Filter cars
	var filteredCars []Car
	for _, car := range getAllCars() {
		// Check search query
		if searchQuery != "" {
			matchesSearch := strings.Contains(strings.ToLower(car.Model), searchQuery) ||
				strings.Contains(strings.ToLower(car.Owner.Name), searchQuery)
			if !matchesSearch {
				continue
			}
		}

		// Check car type filter
		if carType != "" && car.Type != carType {
			continue
		}

		filteredCars = append(filteredCars, car)
	}

	w.Header().Set("Access-Control-Allow-Origin", "*")
	json.NewEncoder(w).Encode(filteredCars)
}

// getAllCars returns all available cars
func getAllCars() []Car {
	return []Car{
		{
			ID:          1,
			Model:       "Honda Civic",
			Type:        "Sedan",
			Year:        2023,
			Mileage:     5000,
			PricePerDay: 50,
			Features:    []string{"Air Conditioning", "Automatic", "Power Windows", "ABS"},
			Image:       "🚗",
			Owner: Owner{
				Name:   "John Smith",
				Phone:  "+1 (555) 123-4567",
				Email:  "john.smith@email.com",
				Rating: 4.8,
			},
		},
		{
			ID:          2,
			Model:       "Toyota RAV4",
			Type:        "SUV",
			Year:        2023,
			Mileage:     8000,
			PricePerDay: 75,
			Features:    []string{"All-Wheel Drive", "Cruise Control", "Bluetooth", "Backup Camera"},
			Image:       "🛻",
			Owner: Owner{
				Name:   "Sarah Johnson",
				Phone:  "+1 (555) 234-5678",
				Email:  "sarah.j@email.com",
				Rating: 4.9,
			},
		},
		{
			ID:          3,
			Model:       "Ford Focus",
			Type:        "Hatchback",
			Year:        2022,
			Mileage:     12000,
			PricePerDay: 45,
			Features:    []string{"Fuel Efficient", "Manual Transmission", "Alloy Wheels", "Power Steering"},
			Image:       "🚙",
			Owner: Owner{
				Name:   "Michael Brown",
				Phone:  "+1 (555) 345-6789",
				Email:  "m.brown@email.com",
				Rating: 4.7,
			},
		},
		{
			ID:          4,
			Model:       "BMW 3 Series",
			Type:        "Sedan",
			Year:        2024,
			Mileage:     2000,
			PricePerDay: 120,
			Features:    []string{"Luxury Interior", "Panoramic Sunroof", "Premium Sound", "Navigation"},
			Image:       "🚘",
			Owner: Owner{
				Name:   "Emma Davis",
				Phone:  "+1 (555) 456-7890",
				Email:  "emma.d@email.com",
				Rating: 5.0,
			},
		},
		{
			ID:          5,
			Model:       "Nissan Rogue",
			Type:        "SUV",
			Year:        2023,
			Mileage:     7500,
			PricePerDay: 70,
			Features:    []string{"Spacious", "Child Safety Locks", "Climate Control", "Power Liftgate"},
			Image:       "🛻",
			Owner: Owner{
				Name:   "Robert Martinez",
				Phone:  "+1 (555) 567-8901",
				Email:  "r.martinez@email.com",
				Rating: 4.6,
			},
		},
		{
			ID:          6,
			Model:       "Mazda 3",
			Type:        "Hatchback",
			Year:        2023,
			Mileage:     6000,
			PricePerDay: 55,
			Features:    []string{"Good Handling", "Sporty Design", "Apple CarPlay", "Fog Lights"},
			Image:       "🚗",
			Owner: Owner{
				Name:   "Jennifer Wilson",
				Phone:  "+1 (555) 678-9012",
				Email:  "j.wilson@email.com",
				Rating: 4.8,
			},
		},
		{
			ID:          7,
			Model:       "Chevrolet Tahoe",
			Type:        "SUV",
			Year:        2022,
			Mileage:     15000,
			PricePerDay: 95,
			Features:    []string{"Large Capacity", "Towing", "3rd Row Seating", "Adventure Ready"},
			Image:       "🛻",
			Owner: Owner{
				Name:   "David Lee",
				Phone:  "+1 (555) 789-0123",
				Email:  "d.lee@email.com",
				Rating: 4.7,
			},
		},
		{
			ID:          8,
			Model:       "Volkswagen Golf",
			Type:        "Hatchback",
			Year:        2023,
			Mileage:     4500,
			PricePerDay: 60,
			Features:    []string{"European Engineering", "Efficient Engine", "Modern Tech", "Compact Design"},
			Image:       "🚗",
			Owner: Owner{
				Name:   "Lisa Anderson",
				Phone:  "+1 (555) 890-1234",
				Email:  "l.anderson@email.com",
				Rating: 4.9,
			},
		},
	}
}
