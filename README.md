# Car Rental Website

A car rental website built with a **Go backend** and vanilla JavaScript frontend, serving static files with a RESTful API.

## Features

- Go backend serving static frontend files
- RESTful API endpoints for car data
- Browse available rental cars
- Filter cars by type (Sedan, SUV, Hatchback)
- Search cars by model name or owner name
- View detailed car information
- Access owner contact details (phone, email, rating)
- Responsive design for mobile and desktop
- Docker containerization for easy deployment

## Car Information Included

Each car listing includes:
- Car model and type
- Year and mileage
- Daily rental price
- Car features
- Owner contact details
- Owner rating

## Project Structure

```
akash-car/
├── main.go              # Go HTTP server and API endpoints
├── models.go            # Go data structures (Car, Owner)
├── go.mod               # Go module definition
├── go.sum               # Go dependencies
├── Dockerfile           # Multi-stage Docker build for Go
├── docker-compose.yml   # Docker Compose configuration
├── static/              # Frontend static files
│   ├── index.html       # Main HTML file
│   ├── styles.css       # CSS styling
│   └── script.js        # JavaScript functionality
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Running Locally

### Option 1: Using Docker Compose (Recommended)

```bash
cd akash-car
docker-compose up --build
```

The site will be available at `http://localhost:8080`

### Option 2: Using Docker

```bash
docker build -t car-rental-go .
docker run -p 8080:8080 car-rental-go
```

### Option 3: Running Go Directly

Make sure you have Go 1.21+ installed:

```bash
go run main.go models.go
```

Then visit `http://localhost:8080`

## API Endpoints

### Get All Cars
```
GET /api/cars
```
Returns JSON array of all cars

### Get Filtered Cars
```
GET /api/cars?search=Honda&type=Sedan
```
Query parameters:
- `search` - Filter by car model or owner name (case-insensitive)
- `type` - Filter by car type (Sedan, SUV, Hatchback)

Example response:
```json
[
  {
    "id": 1,
    "model": "Honda Civic",
    "type": "Sedan",
    "year": 2023,
    "mileage": 5000,
    "pricePerDay": 50,
    "features": ["Air Conditioning", "Automatic", "Power Windows", "ABS"],
    "image": "🚗",
    "owner": {
      "name": "John Smith",
      "phone": "+1 (555) 123-4567",
      "email": "john.smith@email.com",
      "rating": 4.8
    }
  }
]
```

## Technologies Used

**Backend:**
- Go 1.21+ (standard library only)
- HTTP server with FileServer for static files

**Frontend:**
- HTML5
- CSS3 (with gradients and animations)
- Vanilla JavaScript (no frameworks)

**Deployment:**
- Docker & Docker Compose
- Alpine Linux (lightweight base image)
- Multi-stage Docker build for minimal image size

## Features Demo

- **API-based Data:** Frontend fetches car data from Go backend API
- **Search:** Filter cars by model name or owner name
- **Filter:** Sort by car type (Sedan, SUV, Hatchback)
- **Details Modal:** Click "View Details" to see full car information
- **Owner Contact:** Direct phone and email links for contacting car owners
- **Responsive Design:** Works on all device sizes

## Browser Support

Works on all modern browsers that support ES6 JavaScript and CSS Flexbox/Grid.

## Customization

To add or modify car listings, edit the `getAllCars()` function in `main.go` with your own car data.

---

Built with Go ❤️ and JavaScript for car rental management
