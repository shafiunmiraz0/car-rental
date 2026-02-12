# Build stage
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Copy go mod files
COPY go.mod go.sum ./

# Download dependencies
RUN go mod download || true

# Copy source code
COPY *.go ./

# Build the application
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o car-rental .

# Final stage
FROM alpine:latest

WORKDIR /app

# Copy the built binary
COPY --from=builder /app/car-rental .

# Copy static files
COPY static ./static

# Expose port 8080
EXPOSE 8080

# Run the application
CMD ["./car-rental"]
