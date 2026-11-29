import { useState } from 'react';

function App() {
    const [search, setSearch] = useState('');
    const [selectedCar, setSelectedCar] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice] = useState('All');
    const [sortOrder, setSortOrder] = useState('default');

    const [showEnquiry, setShowEnquiry] = useState(false);
    const [enquiryCar, setEnquiryCar] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    const cars = [
        { id: 1, name: 'Mercedes-Benz C300', brand: 'Mercedes-Benz', year: 2023, price: '$45,000', priceValue: 45000, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200', mileage: '12,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience luxury and performance with this premium Mercedes-Benz C300.' },
        { id: 2, name: 'BMW 5 Series', brand: 'BMW', year: 2022, price: '$38,000', priceValue: 38000, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200', mileage: '18,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Blue', description: 'A perfect combination of comfort, technology and driving performance.' },
        { id: 3, name: 'Audi A6', brand: 'Audi', year: 2023, price: '$42,000', priceValue: 42000, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200', mileage: '9,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'Discover modern German engineering with the elegant Audi A6.' },
        { id: 4, name: 'Toyota Camry', brand: 'Toyota', year: 2023, price: '$32,000', priceValue: 32000, image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200', mileage: '8,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'Enjoy reliability, comfort and modern technology with the Toyota Camry.' },
        { id: 5, name: 'Range Rover Sport', brand: 'Land Rover', year: 2023, price: '$75,000', priceValue: 75000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '10,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience premium SUV luxury and commanding road presence.' },
        { id: 6, name: 'Porsche 911', brand: 'Porsche', year: 2022, price: '$110,000', priceValue: 110000, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200', mileage: '6,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Silver', description: 'Discover iconic sports car performance and timeless Porsche design.' },
        { id: 7, name: 'Lexus RX 350', brand: 'Lexus', year: 2023, price: '$55,000', priceValue: 55000, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200', mileage: '11,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'Enjoy refined comfort, elegant styling and advanced technology.' },
        { id: 8, name: 'Tesla Model 3', brand: 'Tesla', year: 2024, price: '$40,000', priceValue: 40000, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200', mileage: '5,000 km', transmission: 'Automatic', fuel: 'Electric', color: 'White', description: 'Experience electric driving with modern technology and impressive efficiency.' },
        { id: 9, name: 'Honda Accord', brand: 'Honda', year: 2022, price: '$28,000', priceValue: 28000, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200', mileage: '20,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A stylish sedan offering everyday practicality and comfortable driving.' },
        { id: 10, name: 'Ford Mustang GT', brand: 'Ford', year: 2023, price: '$52,000', priceValue: 52000, image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=1200', mileage: '7,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'Enjoy legendary American muscle car performance and bold styling.' },
        { id: 11, name: 'Chevrolet Camaro', brand: 'Chevrolet', year: 2022, price: '$48,000', priceValue: 48000, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200', mileage: '9,500 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Yellow', description: 'A powerful sports coupe built for exciting driving experiences.' },
        { id: 12, name: 'Nissan Altima', brand: 'Nissan', year: 2023, price: '$26,000', priceValue: 26000, image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200', mileage: '14,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Silver', description: 'A comfortable and practical sedan with modern features.' },
        { id: 13, name: 'Hyundai Sonata', brand: 'Hyundai', year: 2023, price: '$27,000', priceValue: 27000, image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200', mileage: '12,500 km', transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'Modern design meets comfort and everyday driving convenience.' },
        { id: 14, name: 'Kia Sportage', brand: 'Kia', year: 2023, price: '$31,000', priceValue: 31000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '10,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A versatile SUV designed for comfort, practicality and adventure.' },
        { id: 15, name: 'Volkswagen Golf GTI', brand: 'Volkswagen', year: 2022, price: '$34,000', priceValue: 34000, image: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=1200', mileage: '15,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Grey', description: 'A sporty hatchback combining everyday practicality with exciting performance.' },
        { id: 16, name: 'Lamborghini Huracan', brand: 'Lamborghini', year: 2022, price: '$230,000', priceValue: 230000, image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200', mileage: '4,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Orange', description: 'Experience exotic Italian engineering and breathtaking supercar performance.' },
        { id: 17, name: 'Ferrari 488 GTB', brand: 'Ferrari', year: 2021, price: '$250,000', priceValue: 250000, image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1200', mileage: '5,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'An extraordinary Italian sports car with unmistakable Ferrari styling.' },
        { id: 18, name: 'Bentley Continental GT', brand: 'Bentley', year: 2022, price: '$190,000', priceValue: 190000, image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200', mileage: '8,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Exceptional craftsmanship, refined luxury and grand touring performance.' },
        { id: 19, name: 'Rolls-Royce Ghost', brand: 'Rolls-Royce', year: 2022, price: '$310,000', priceValue: 310000, image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=1200', mileage: '3,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Experience extraordinary luxury and exceptional attention to detail.' },
        { id: 20, name: 'Jaguar F-Type', brand: 'Jaguar', year: 2021, price: '$65,000', priceValue: 65000, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200', mileage: '9,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Blue', description: 'A beautifully designed sports car with dynamic performance.' },
        { id: 21, name: 'Mazda CX-5', brand: 'Mazda', year: 2023, price: '$30,000', priceValue: 30000, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200', mileage: '13,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Red', description: 'A refined SUV with attractive styling and everyday versatility.' },
        { id: 22, name: 'Subaru WRX', brand: 'Subaru', year: 2022, price: '$33,000', priceValue: 33000, image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200', mileage: '16,000 km', transmission: 'Manual', fuel: 'Petrol', color: 'Blue', description: 'A performance-focused sedan with a strong motorsport heritage.' },
        { id: 23, name: 'Jeep Wrangler', brand: 'Jeep', year: 2023, price: '$43,000', priceValue: 43000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '8,500 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Green', description: 'Built for adventure with rugged styling and off-road capability.' },
        { id: 24, name: 'Volvo XC90', brand: 'Volvo', year: 2023, price: '$58,000', priceValue: 58000, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200', mileage: '11,000 km', transmission: 'Automatic', fuel: 'Hybrid', color: 'Silver', description: 'A sophisticated family SUV with comfort, safety and Scandinavian design.' },
        { id: 25, name: 'Maserati Ghibli', brand: 'Maserati', year: 2022, price: '$62,000', priceValue: 62000, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200', mileage: '10,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'Italian elegance meets distinctive styling and sporty performance.' },
        { id: 26, name: 'Acura MDX', brand: 'Acura', year: 2023, price: '$49,000', priceValue: 49000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '12,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'White', description: 'A premium SUV offering space, comfort and modern technology.' },
        { id: 27, name: 'Cadillac Escalade', brand: 'Cadillac', year: 2023, price: '$85,000', priceValue: 85000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '7,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A commanding luxury SUV with a spacious interior and bold presence.' },
        { id: 28, name: 'Toyota Land Cruiser', brand: 'Toyota', year: 2022, price: '$78,000', priceValue: 78000, image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200', mileage: '20,000 km', transmission: 'Automatic', fuel: 'Diesel', color: 'White', description: 'Legendary durability and off-road capability in a premium SUV.' },
        { id: 29, name: 'BMW X5', brand: 'BMW', year: 2023, price: '$68,000', priceValue: 68000, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200', mileage: '9,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'A premium SUV delivering impressive performance and luxurious comfort.' },
        { id: 30, name: 'Mercedes-Benz G63 AMG', brand: 'Mercedes-Benz', year: 2023, price: '$175,000', priceValue: 175000, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200', mileage: '6,000 km', transmission: 'Automatic', fuel: 'Petrol', color: 'Black', description: 'The iconic G-Class combines powerful performance with exceptional luxury.' }
    ];

    const brands = [...new Set(cars.map(car => car.brand))].sort();

    const filteredCars = cars.filter(car => {
        const searchMatch =
            car.name.toLowerCase().includes(search.toLowerCase()) ||
            car.brand.toLowerCase().includes(search.toLowerCase());

        const brandMatch =
            selectedBrand === 'All' || car.brand === selectedBrand;

        const priceMatch =
            maxPrice === 'All' || car.priceValue <= Number(maxPrice);

        return searchMatch && brandMatch && priceMatch;
    });

    const sortedCars = [...filteredCars].sort((a, b) => {
        switch (sortOrder) {
            case 'price-low': return a.priceValue - b.priceValue;
            case 'price-high': return b.priceValue - a.priceValue;
            case 'newest': return b.year - a.year;
            case 'oldest': return a.year - b.year;
            default: return a.id - b.id;
        }
    });

    const resetFilters = () => {
        setSearch('');
        setSelectedBrand('All');
        setMaxPrice('All');
        setSortOrder('default');
    };

    const openEnquiry = (car = null) => {
        setEnquiryCar(car);
        setSubmitted(false);
        setShowEnquiry(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const closeEnquiry = () => {
        setShowEnquiry(false);
        setSubmitted(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleEnquirySubmit = (event) => {
        event.preventDefault();
        setSubmitted(true);
    };

    return (
        <div>

            {/* NAVIGATION */}

            <nav className="navbar">
                <h2 className="logo">
                    DRIVE<span>MAX</span>
                </h2>

                <div className="nav-links">
                    <a href="#home" onClick={() => {
                        setShowEnquiry(false);
                        setSelectedCar(null);
                    }}>Home</a>

                    <a href="#cars" onClick={() => {
                        setShowEnquiry(false);
                        setSelectedCar(null);
                    }}>Cars</a>

                    <a href="#contact" onClick={() => {
                        setShowEnquiry(false);
                        setSelectedCar(null);
                    }}>Contact</a>
                </div>

                <button
                    className="nav-button"
                    onClick={() => {
                        setShowEnquiry(false);
                        setSelectedCar(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                >
                    Get Started
                </button>
            </nav>

            {/* CUSTOMER ENQUIRY FORM */}

            {showEnquiry ? (

                <section className="enquiry-section">

                    <div className="enquiry-container">

                        <button
                            type="button"
                            className="back-button"
                            onClick={closeEnquiry}
                        >
                            ← Back to Website
                        </button>

                        {!submitted ? (

                            <>
                                <div className="enquiry-heading">
                                    <p className="tagline">LET'S GET YOU MOVING</p>
                                    <h1>Make an <span>Enquiry.</span></h1>
                                    <p>
                                        Tell us what you're looking for.
                                        Our team will be ready to assist you.
                                    </p>
                                </div>

                                <form
                                    className="enquiry-form"
                                    onSubmit={handleEnquirySubmit}
                                >

                                    <div className="form-group">
                                        <label htmlFor="customer-name">
                                            Full Name
                                        </label>
                                        <input
                                            id="customer-name"
                                            name="name"
                                            type="text"
                                            placeholder="Enter your full name"
                                            required
                                            minLength="2"
                                        />
                                    </div>

                                    <div className="form-row">

                                        <div className="form-group">
                                            <label htmlFor="customer-phone">
                                                Phone Number
                                            </label>
                                            <input
                                                id="customer-phone"
                                                name="phone"
                                                type="tel"
                                                placeholder="Enter your phone number"
                                                required
                                                minLength="6"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="customer-email">
                                                Email Address
                                            </label>
                                            <input
                                                id="customer-email"
                                                name="email"
                                                type="email"
                                                placeholder="Enter your email"
                                                required
                                            />
                                        </div>

                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="customer-vehicle">
                                            Vehicle of Interest
                                        </label>

                                        <select
                                            id="customer-vehicle"
                                            name="vehicle"
                                            defaultValue={enquiryCar?.id || ''}
                                            required
                                        >
                                            <option value="" disabled>
                                                Select a vehicle
                                            </option>

                                            {cars.map(car => (
                                                <option
                                                    key={car.id}
                                                    value={car.id}
                                                >
                                                    {car.name} — {car.price}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="customer-message">
                                            Your Message
                                        </label>
                                        <textarea
                                            id="customer-message"
                                            name="message"
                                            rows="5"
                                            placeholder="Tell us how we can help you..."
                                            required
                                            minLength="10"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="enquiry-submit"
                                    >
                                        Submit Enquiry →
                                    </button>

                                    <p className="form-note">
                                        Your information will be used to respond
                                        to your vehicle enquiry.
                                    </p>

                                </form>
                            </>

                        ) : (

                            <div className="success-message">

                                <div className="success-icon">✓</div>

                                <p className="tagline">THANK YOU</p>

                                <h1>Enquiry <span>Ready!</span></h1>

                                <p>
                                    Your form passed the validation checks.
                                    This is currently a frontend demonstration:
                                    your enquiry has not yet been sent or saved.
                                </p>

                                <button
                                    className="enquiry-submit"
                                    onClick={closeEnquiry}
                                >
                                    Return to DriveMax
                                </button>

                            </div>

                        )}

                    </div>

                </section>

            ) : selectedCar ? (

                /* VEHICLE DETAILS PAGE */

                <section className="details-section">

                    <button
                        className="back-button"
                        onClick={() => {
                            setSelectedCar(null);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                    >
                        ← Back to Vehicles
                    </button>

                    <div className="details-container">

                        <div className="details-image">
                            <img
                                src={selectedCar.image}
                                alt={selectedCar.name}
                            />
                        </div>

                        <div className="details-content">

                            <p className="tagline">VEHICLE INFORMATION</p>

                            <h1>{selectedCar.name}</h1>

                            <p className="details-year">
                                Model Year: {selectedCar.year}
                            </p>

                            <h2 className="details-price">
                                {selectedCar.price}
                            </h2>

                            <p className="details-description">
                                {selectedCar.description}
                            </p>

                            <div className="specifications">

                                <div>
                                    <span>Mileage</span>
                                    <strong>{selectedCar.mileage}</strong>
                                </div>

                                <div>
                                    <span>Transmission</span>
                                    <strong>{selectedCar.transmission}</strong>
                                </div>

                                <div>
                                    <span>Fuel Type</span>
                                    <strong>{selectedCar.fuel}</strong>
                                </div>

                                <div>
                                    <span>Exterior Color</span>
                                    <strong>{selectedCar.color}</strong>
                                </div>

                            </div>

                            <button
                                className="contact-dealer"
                                onClick={() => openEnquiry(selectedCar)}
                            >
                                Contact Dealer
                            </button>

                        </div>
                    </div>
                </section>

            ) : (

                <>

                    {/* HERO SECTION */}

                    <section className="hero" id="home">
                        <div className="hero-content">

                            <p className="tagline">
                                YOUR JOURNEY STARTS HERE
                            </p>

                            <h1>
                                Find Your Perfect <span>Drive.</span>
                            </h1>

                            <p>
                                Discover quality vehicles, compare prices
                                and find the car that matches your lifestyle.
                            </p>

                            <a href="#cars" className="primary-button">
                                Explore Cars
                            </a>

                        </div>
                    </section>

                    {/* VEHICLE COLLECTION */}

                    <section className="cars-section" id="cars">

                        <div className="section-heading">

                            <p className="tagline">OUR COLLECTION</p>

                            <h2>Featured Vehicles</h2>

                            <p>
                                Explore our selection of premium vehicles.
                            </p>

                        </div>

                        {/* FILTERS */}

                        <div className="filter-row">

                            <input
                                type="text"
                                placeholder="Search by car name or brand..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="search-input"
                            />

                            <select
                                value={selectedBrand}
                                onChange={e => setSelectedBrand(e.target.value)}
                                className="filter-select"
                            >
                                <option value="All">All Brands</option>

                                {brands.map(brand => (
                                    <option key={brand} value={brand}>
                                        {brand}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={maxPrice}
                                onChange={e => setMaxPrice(e.target.value)}
                                className="filter-select"
                            >
                                <option value="All">Any Price</option>
                                <option value="30000">Under $30,000</option>
                                <option value="40000">Under $40,000</option>
                                <option value="50000">Under $50,000</option>
                                <option value="75000">Under $75,000</option>
                                <option value="100000">Under $100,000</option>
                                <option value="150000">Under $150,000</option>
                                <option value="250000">Under $250,000</option>
                            </select>

                            <select
                                value={sortOrder}
                                onChange={e => setSortOrder(e.target.value)}
                                className="filter-select"
                            >
                                <option value="default">Default Order</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                            </select>

                            <button
                                className="filter-button"
                                onClick={resetFilters}
                            >
                                Reset Filters
                            </button>

                        </div>

                        <p className="results-count">
                            Showing {sortedCars.length} of {cars.length} vehicles
                        </p>

                        {/* VEHICLE GRID */}

                        <div className="car-grid">

                            {sortedCars.map(car => (
                                <div className="car-card" key={car.id}>

                                    <img
                                        src={car.image}
                                        alt={car.name}
                                        loading="lazy"
                                    />

                                    <div className="car-info">

                                        <p>{car.year}</p>

                                        <h3>{car.name}</h3>

                                        <h2>{car.price}</h2>

                                        <button
                                            onClick={() => {
                                                setSelectedCar(car);
                                                window.scrollTo({
                                                    top: 0,
                                                    behavior: 'smooth'
                                                });
                                            }}
                                        >
                                            View Details
                                        </button>

                                    </div>
                                </div>
                            ))}

                        </div>

                        {sortedCars.length === 0 && (
                            <p className="no-results">
                                No matching vehicles found.
                                Try changing your search or filters.
                            </p>
                        )}

                    </section>

                    {/* CONTACT SECTION */}

                    <section className="contact-section" id="contact">

                        <h2>Ready for Your Next Drive?</h2>

                        <p>
                            Let DriveMax help you find your next vehicle.
                        </p>

                        <button onClick={() => openEnquiry()}>
                            Make an Enquiry
                        </button>

                    </section>

                    {/* FOOTER */}

                    <footer>

                        <h2>
                            DRIVE<span>MAX</span>
                        </h2>

                        <p>
                            © 2026 DriveMax. All rights reserved.
                        </p>

                    </footer>

                </>
            )}

        </div>
    );
}

export default App;