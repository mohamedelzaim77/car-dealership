// Sample car inventory data
const cars = [
    {
        id: 1,
        make: 'toyota',
        model: 'Camry',
        year: 2023,
        price: 28500,
        mileage: '12,000',
        transmission: 'Automatic',
        emoji: '🚗'
    },
    {
        id: 2,
        make: 'honda',
        model: 'Accord',
        year: 2022,
        price: 26900,
        mileage: '18,500',
        transmission: 'Automatic',
        emoji: '🚙'
    },
    {
        id: 3,
        make: 'bmw',
        model: '3 Series',
        year: 2023,
        price: 45000,
        mileage: '8,000',
        transmission: 'Automatic',
        emoji: '🏎️'
    },
    {
        id: 4,
        make: 'mercedes',
        model: 'C-Class',
        year: 2023,
        price: 48500,
        mileage: '5,200',
        transmission: 'Automatic',
        emoji: '🚘'
    },
    {
        id: 5,
        make: 'ford',
        model: 'F-150',
        year: 2022,
        price: 42000,
        mileage: '15,000',
        transmission: 'Automatic',
        emoji: '🚐'
    },
    {
        id: 6,
        make: 'toyota',
        model: 'RAV4',
        year: 2023,
        price: 32500,
        mileage: '9,800',
        transmission: 'Automatic',
        emoji: '🚙'
    },
    {
        id: 7,
        make: 'honda',
        model: 'CR-V',
        year: 2022,
        price: 30900,
        mileage: '22,000',
        transmission: 'Automatic',
        emoji: '🚗'
    },
    {
        id: 8,
        make: 'bmw',
        model: 'X5',
        year: 2023,
        price: 65000,
        mileage: '3,500',
        transmission: 'Automatic',
        emoji: '🚙'
    },
    {
        id: 9,
        make: 'mercedes',
        model: 'GLE',
        year: 2022,
        price: 62000,
        mileage: '11,200',
        transmission: 'Automatic',
        emoji: '🚘'
    }
];

// Load cars on page load
document.addEventListener('DOMContentLoaded', () => {
    displayCars(cars);
});

// Display cars in the grid
function displayCars(carsToShow) {
    const carGrid = document.getElementById('carGrid');
    carGrid.innerHTML = '';

    if (carsToShow.length === 0) {
        carGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; font-size: 1.2rem; color: #666;">No vehicles found matching your criteria.</p>';
        return;
    }

    carsToShow.forEach(car => {
        const carCard = `
            <div class="car-card">
                <div class="car-image">${car.emoji}</div>
                <div class="car-details">
                    <h3>${car.year} ${car.make.charAt(0).toUpperCase() + car.make.slice(1)} ${car.model}</h3>
                    <div class="car-specs">
                        📏 ${car.mileage} miles • ⚙️ ${car.transmission}
                    </div>
                    <div class="car-price">$${car.price.toLocaleString()}</div>
                    <button class="car-button" onclick="contactAboutCar('${car.year} ${car.model}')">
                        Contact Us
                    </button>
                </div>
            </div>
        `;
        carGrid.innerHTML += carCard;
    });
}

// Filter cars based on selection
function filterCars() {
    const makeFilter = document.getElementById('makeFilter').value.toLowerCase();
    const priceFilter = document.getElementById('priceFilter').value;

    let filtered = cars;

    // Filter by make
    if (makeFilter) {
        filtered = filtered.filter(car => car.make === makeFilter);
    }

    // Filter by price
    if (priceFilter) {
        const [min, max] = priceFilter.split('-').map(Number);
        if (max) {
            filtered = filtered.filter(car => car.price >= min && car.price <= max);
        } else {
            filtered = filtered.filter(car => car.price >= min);
        }
    }

    displayCars(filtered);
}

// Handle contact form submission
function handleSubmit(event) {
    event.preventDefault();
    alert('Thank you for your inquiry! We will contact you shortly.');
    event.target.reset();
}

// Contact about specific car
function contactAboutCar(carName) {
    alert(`Thank you for your interest in the ${carName}! Our sales team will contact you shortly.`);
    // Scroll to contact section
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});