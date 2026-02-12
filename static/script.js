// Theme Management
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load theme preference
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        html.classList.add('dark-theme');
        themeToggle.innerHTML = '<span class="theme-icon">☀️</span>';
    } else {
        html.classList.remove('dark-theme');
        themeToggle.innerHTML = '<span class="theme-icon">🌙</span>';
    }
}

// Toggle theme
themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark-theme');
    const isDark = html.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark ? '<span class="theme-icon">☀️</span>' : '<span class="theme-icon">🌙</span>';
});

// Page Navigation
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected page
    const pageElement = document.getElementById(`${page}-page`);
    if (pageElement) {
        pageElement.classList.add('active');
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${page}"]`).classList.add('active');
    
    // Load cars if navigating to cars page
    if (page === 'cars' && cars.length === 0) {
        loadCars();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Setup navigation links
document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.getAttribute('data-page');
        navigateTo(page);
    });
});

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Car data and API
let cars = [];

// DOM elements
const carsGrid = document.getElementById('carsGrid');
const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const modal = document.getElementById('carModal');
const closeBtn = document.querySelector('.close');
const modalBody = document.getElementById('modalBody');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    navigateTo('home');
    setupEventListeners();
});

// Load cars from API or use fallback data
async function loadCars() {
    try {
        // Try to fetch from Go API
        const response = await fetch('/api/cars');
        if (response.ok) {
            cars = await response.json();
        } else {
            cars = getFallbackCars();
        }
    } catch (error) {
        console.log('Could not fetch from API, using fallback data');
        cars = getFallbackCars();
    }
    
    displayCars(cars);
}

// Fallback car data (used if API is not available)
function getFallbackCars() {
    return [
        {
            id: 1,
            model: "Honda Civic",
            type: "Sedan",
            year: 2023,
            mileage: 5000,
            pricePerDay: 50,
            features: ["Air Conditioning", "Automatic", "Power Windows", "ABS"],
            image: "🚗",
            owner: {
                name: "John Smith",
                phone: "+1 (555) 123-4567",
                email: "john.smith@email.com",
                rating: 4.8
            }
        },
        {
            id: 2,
            model: "Toyota RAV4",
            type: "SUV",
            year: 2023,
            mileage: 8000,
            pricePerDay: 75,
            features: ["All-Wheel Drive", "Cruise Control", "Bluetooth", "Backup Camera"],
            image: "🛻",
            owner: {
                name: "Sarah Johnson",
                phone: "+1 (555) 234-5678",
                email: "sarah.j@email.com",
                rating: 4.9
            }
        },
        {
            id: 3,
            model: "Ford Focus",
            type: "Hatchback",
            year: 2022,
            mileage: 12000,
            pricePerDay: 45,
            features: ["Fuel Efficient", "Manual Transmission", "Alloy Wheels", "Power Steering"],
            image: "🚙",
            owner: {
                name: "Michael Brown",
                phone: "+1 (555) 345-6789",
                email: "m.brown@email.com",
                rating: 4.7
            }
        },
        {
            id: 4,
            model: "BMW 3 Series",
            type: "Sedan",
            year: 2024,
            mileage: 2000,
            pricePerDay: 120,
            features: ["Luxury Interior", "Panoramic Sunroof", "Premium Sound", "Navigation"],
            image: "🚘",
            owner: {
                name: "Emma Davis",
                phone: "+1 (555) 456-7890",
                email: "emma.d@email.com",
                rating: 5.0
            }
        },
        {
            id: 5,
            model: "Nissan Rogue",
            type: "SUV",
            year: 2023,
            mileage: 7500,
            pricePerDay: 70,
            features: ["Spacious", "Child Safety Locks", "Climate Control", "Power Liftgate"],
            image: "🛻",
            owner: {
                name: "Robert Martinez",
                phone: "+1 (555) 567-8901",
                email: "r.martinez@email.com",
                rating: 4.6
            }
        },
        {
            id: 6,
            model: "Mazda 3",
            type: "Hatchback",
            year: 2023,
            mileage: 6000,
            pricePerDay: 55,
            features: ["Good Handling", "Sporty Design", "Apple CarPlay", "Fog Lights"],
            image: "🚗",
            owner: {
                name: "Jennifer Wilson",
                phone: "+1 (555) 678-9012",
                email: "j.wilson@email.com",
                rating: 4.8
            }
        },
        {
            id: 7,
            model: "Chevrolet Tahoe",
            type: "SUV",
            year: 2022,
            mileage: 15000,
            pricePerDay: 95,
            features: ["Large Capacity", "Towing", "3rd Row Seating", "Adventure Ready"],
            image: "🛻",
            owner: {
                name: "David Lee",
                phone: "+1 (555) 789-0123",
                email: "d.lee@email.com",
                rating: 4.7
            }
        },
        {
            id: 8,
            model: "Volkswagen Golf",
            type: "Hatchback",
            year: 2023,
            mileage: 4500,
            pricePerDay: 60,
            features: ["European Engineering", "Efficient Engine", "Modern Tech", "Compact Design"],
            image: "🚗",
            owner: {
                name: "Lisa Anderson",
                phone: "+1 (555) 890-1234",
                email: "l.anderson@email.com",
                rating: 4.9
            }
        }
    ];
}

// Setup event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', filterCars);
    typeFilter.addEventListener('change', filterCars);
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

// Display cars
function displayCars(carsToDisplay) {
    carsGrid.innerHTML = '';
    
    if (carsToDisplay.length === 0) {
        carsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.2rem; color: #999;">No cars found. Try different filters.</p>';
        return;
    }

    carsToDisplay.forEach(car => {
        const carCard = createCarCard(car);
        carsGrid.appendChild(carCard);
    });
}

// Create car card
function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    
    card.innerHTML = `
        <div class="car-image">${car.image}</div>
        <div class="car-info">
            <div class="car-model">${car.model}</div>
            <div class="car-type">${car.type}</div>
            <div class="car-details">
                <p><strong>Year:</strong> ${car.year}</p>
                <p><strong>Mileage:</strong> ${car.mileage.toLocaleString()} km</p>
            </div>
            <div class="car-price">$${car.pricePerDay}/day</div>
            <div class="car-owner">
                <div class="owner-name">Owner: ${car.owner.name}</div>
                <div class="owner-contact">📞 ${car.owner.phone}</div>
                <div class="owner-contact">📧 ${car.owner.email}</div>
                <div style="margin-top: 0.5rem; color: #f39c12;">⭐ ${car.owner.rating}/5</div>
            </div>
            <button class="view-details-btn" onclick="openModal(${car.id})">View Details</button>
        </div>
    `;
    
    return card;
}

// Filter cars
function filterCars() {
    const searchValue = searchInput.value.toLowerCase();
    const typeValue = typeFilter.value;
    
    const filtered = cars.filter(car => {
        const matchesSearch = car.model.toLowerCase().includes(searchValue) || 
                            car.owner.name.toLowerCase().includes(searchValue);
        const matchesType = !typeValue || car.type === typeValue;
        
        return matchesSearch && matchesType;
    });
    
    displayCars(filtered);
}

// Open modal
function openModal(carId) {
    const car = cars.find(c => c.id === carId);
    if (!car) return;
    
    modalBody.innerHTML = `
        <div style="text-align: center; font-size: 3rem; margin-bottom: 1rem;">${car.image}</div>
        <h3>${car.model}</h3>
        <p><strong>Type:</strong> ${car.type}</p>
        <p><strong>Year:</strong> ${car.year}</p>
        <p><strong>Mileage:</strong> ${car.mileage.toLocaleString()} km</p>
        <p><strong>Price:</strong> $${car.pricePerDay}/day</p>
        
        <h3 style="margin-top: 1.5rem; border-top: 2px solid #eee; padding-top: 1rem;">Features</h3>
        <ul style="margin-left: 1.5rem; margin-top: 0.5rem;">
            ${car.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        
        <h3 style="margin-top: 1.5rem; border-top: 2px solid #eee; padding-top: 1rem;">Owner Information</h3>
        <p><strong>Name:</strong> ${car.owner.name}</p>
        <p><strong>Rating:</strong> ⭐ ${car.owner.rating}/5</p>
        <p><strong>Phone:</strong> <a href="tel:${car.owner.phone.replace(/[^\d+]/g, '')}" class="contact-link">${car.owner.phone}</a></p>
        <p><strong>Email:</strong> <a href="mailto:${car.owner.email}" class="contact-link">${car.owner.email}</a></p>
        
        <button style="width: 100%; margin-top: 1.5rem; padding: 0.75rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 1rem; font-weight: 600;" onclick="alert('Booking feature coming soon!')">Book Now</button>
    `;
    
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
}
