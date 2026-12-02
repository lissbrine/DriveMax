import { useState, useEffect } from 'react';

const API = '/api';

function App() {
    // --- data from API ---
    const [cars, setCars]       = useState([]);
    const [brands, setBrands]   = useState([]);
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState(null);

    // --- filters (applied client-side after fetch) ---
    const [search, setSearch]           = useState('');
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [maxPrice, setMaxPrice]       = useState('All');
    const [sortOrder, setSortOrder]     = useState('default');

    // --- navigation state ---
    const [selectedCar, setSelectedCar] = useState(null);

    // --- enquiry form ---
    const [showEnquiry, setShowEnquiry]   = useState(false);
    const [enquiryCar, setEnquiryCar]     = useState(null);
    const [submitted, setSubmitted]       = useState(false);
    const [submitting, setSubmitting]     = useState(false);
    const [formError, setFormError]       = useState(null);

    // -------------------------------------------------
    // Load cars + brands on mount
    // -------------------------------------------------
    useEffect(() => {
        Promise.all([
            fetch(`${API}/cars`).then(r => r.json()),
            fetch(`${API}/cars/brands/list`).then(r => r.json()),
        ])
            .then(([carsData, brandsData]) => {
                setCars(carsData.cars);
                setBrands(brandsData.brands);
                setLoading(false);
            })
            .catch(() => {
                setApiError('Could not connect to the server. Make sure the backend is running on port 4000.');
                setLoading(false);
            });
    }, []);

    // -------------------------------------------------
    // Filter + sort (client-side, instant feel)
    // -------------------------------------------------
    const filteredCars = cars.filter(car => {
        const searchMatch =
            car.name.toLowerCase().includes(search.toLowerCase()) ||
            car.brand.toLowerCase().includes(search.toLowerCase());
        const brandMatch = selectedBrand === 'All' || car.brand === selectedBrand;
        const priceMatch = maxPrice === 'All' || car.priceValue <= Number(maxPrice);
        return searchMatch && brandMatch && priceMatch;
    });

    const sortedCars = [...filteredCars].sort((a, b) => {
        switch (sortOrder) {
            case 'price-low':  return a.priceValue - b.priceValue;
            case 'price-high': return b.priceValue - a.priceValue;
            case 'newest':     return b.year - a.year;
            case 'oldest':     return a.year - b.year;
            default:           return a.id - b.id;
        }
    });

    const resetFilters = () => {
        setSearch('');
        setSelectedBrand('All');
        setMaxPrice('All');
        setSortOrder('default');
    };

    // -------------------------------------------------
    // Enquiry helpers
    // -------------------------------------------------
    const openEnquiry = (car = null) => {
        setEnquiryCar(car);
        setSubmitted(false);
        setFormError(null);
        setShowEnquiry(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const closeEnquiry = () => {
        setShowEnquiry(false);
        setSubmitted(false);
        setFormError(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleEnquirySubmit = async (event) => {
        event.preventDefault();
        setSubmitting(true);
        setFormError(null);

        const form = event.target;
        const body = {
            name:    form.name.value,
            phone:   form.phone.value,
            email:   form.email.value,
            message: form.message.value,
            carId:   form.vehicle.value ? Number(form.vehicle.value) : undefined,
        };

        try {
            const res = await fetch(`${API}/enquiries`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await res.json();

            if (!res.ok) {
                setFormError(data.error || 'Something went wrong. Please try again.');
            } else {
                setSubmitted(true);
            }
        } catch {
            setFormError('Network error. Make sure the backend is running.');
        } finally {
            setSubmitting(false);
        }
    };

    // -------------------------------------------------
    // Loading / error screen
    // -------------------------------------------------
    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner" />
                <p>Loading vehicles...</p>
            </div>
        );
    }

    if (apiError) {
        return (
            <div className="loading-screen">
                <p className="error-text">{apiError}</p>
            </div>
        );
    }

    // -------------------------------------------------
    // Main render
    // -------------------------------------------------
    return (
        <div>

            {/* NAVIGATION */}
            <nav className="navbar">
                <h2 className="logo">DRIVE<span>MAX</span></h2>

                <div className="nav-links">
                    <a href="#home" onClick={() => { setShowEnquiry(false); setSelectedCar(null); }}>Home</a>
                    <a href="#cars" onClick={() => { setShowEnquiry(false); setSelectedCar(null); }}>Cars</a>
                    <a href="#contact" onClick={() => { setShowEnquiry(false); setSelectedCar(null); }}>Contact</a>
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

            {/* ── ENQUIRY FORM ────────────────────────────── */}
            {showEnquiry ? (
                <section className="enquiry-section">
                    <div className="enquiry-container">

                        <button type="button" className="back-button" onClick={closeEnquiry}>
                            ← Back to Website
                        </button>

                        {!submitted ? (
                            <>
                                <div className="enquiry-heading">
                                    <p className="tagline">LET'S GET YOU MOVING</p>
                                    <h1>Make an <span>Enquiry.</span></h1>
                                    <p>Tell us what you're looking for. Our team will be ready to assist you.</p>
                                </div>

                                <form className="enquiry-form" onSubmit={handleEnquirySubmit}>

                                    <div className="form-group">
                                        <label htmlFor="customer-name">Full Name</label>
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
                                            <label htmlFor="customer-phone">Phone Number</label>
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
                                            <label htmlFor="customer-email">Email Address</label>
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
                                        <label htmlFor="customer-vehicle">Vehicle of Interest</label>
                                        <select
                                            id="customer-vehicle"
                                            name="vehicle"
                                            defaultValue={enquiryCar?.id || ''}
                                            required
                                        >
                                            <option value="" disabled>Select a vehicle</option>
                                            {cars.map(car => (
                                                <option key={car.id} value={car.id}>
                                                    {car.name} — {car.price}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="customer-message">Your Message</label>
                                        <textarea
                                            id="customer-message"
                                            name="message"
                                            rows="5"
                                            placeholder="Tell us how we can help you..."
                                            required
                                            minLength="10"
                                        />
                                    </div>

                                    {formError && (
                                        <p className="form-error">{formError}</p>
                                    )}

                                    <button
                                        type="submit"
                                        className="enquiry-submit"
                                        disabled={submitting}
                                    >
                                        {submitting ? 'Sending...' : 'Submit Enquiry →'}
                                    </button>

                                    <p className="form-note">
                                        Your information will be used to respond to your vehicle enquiry.
                                    </p>
                                </form>
                            </>
                        ) : (
                            <div className="success-message">
                                <div className="success-icon">✓</div>
                                <p className="tagline">THANK YOU</p>
                                <h1>Enquiry <span>Sent!</span></h1>
                                <p>
                                    Your enquiry has been saved. A member of our team will
                                    be in touch with you shortly.
                                </p>
                                <button className="enquiry-submit" onClick={closeEnquiry}>
                                    Return to DriveMax
                                </button>
                            </div>
                        )}
                    </div>
                </section>

            ) : selectedCar ? (

                /* ── VEHICLE DETAILS ────────────────────────── */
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
                            <img src={selectedCar.image} alt={selectedCar.name} />
                        </div>

                        <div className="details-content">
                            <p className="tagline">VEHICLE INFORMATION</p>
                            <h1>{selectedCar.name}</h1>
                            <p className="details-year">Model Year: {selectedCar.year}</p>
                            <h2 className="details-price">{selectedCar.price}</h2>
                            <p className="details-description">{selectedCar.description}</p>

                            <div className="specifications">
                                <div><span>Mileage</span><strong>{selectedCar.mileage}</strong></div>
                                <div><span>Transmission</span><strong>{selectedCar.transmission}</strong></div>
                                <div><span>Fuel Type</span><strong>{selectedCar.fuel}</strong></div>
                                <div><span>Exterior Color</span><strong>{selectedCar.color}</strong></div>
                            </div>

                            <button className="contact-dealer" onClick={() => openEnquiry(selectedCar)}>
                                Contact Dealer
                            </button>
                        </div>
                    </div>
                </section>

            ) : (

                <>
                    {/* ── HERO ────────────────────────────────── */}
                    <section className="hero" id="home">
                        <div className="hero-content">
                            <p className="tagline">YOUR JOURNEY STARTS HERE</p>
                            <h1>Find Your Perfect <span>Drive.</span></h1>
                            <p>Discover quality vehicles, compare prices and find the car that matches your lifestyle.</p>
                            <a href="#cars" className="primary-button">Explore Cars</a>
                        </div>
                    </section>

                    {/* ── VEHICLE COLLECTION ──────────────────── */}
                    <section className="cars-section" id="cars">

                        <div className="section-heading">
                            <p className="tagline">OUR COLLECTION</p>
                            <h2>Featured Vehicles</h2>
                            <p>Explore our selection of premium vehicles.</p>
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
                                    <option key={brand} value={brand}>{brand}</option>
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

                            <button className="filter-button" onClick={resetFilters}>
                                Reset Filters
                            </button>
                        </div>

                        <p className="results-count">
                            Showing {sortedCars.length} of {cars.length} vehicles
                        </p>

                        {/* GRID */}
                        <div className="car-grid">
                            {sortedCars.map(car => (
                                <div className="car-card" key={car.id}>
                                    <img src={car.image} alt={car.name} loading="lazy" />
                                    <div className="car-info">
                                        <p>{car.year}</p>
                                        <h3>{car.name}</h3>
                                        <h2>{car.price}</h2>
                                        <button
                                            onClick={() => {
                                                setSelectedCar(car);
                                                window.scrollTo({ top: 0, behavior: 'smooth' });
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
                                No matching vehicles found. Try changing your search or filters.
                            </p>
                        )}

                    </section>

                    {/* ── CONTACT ─────────────────────────────── */}
                    <section className="contact-section" id="contact">
                        <h2>Ready for Your Next Drive?</h2>
                        <p>Let DriveMax help you find your next vehicle.</p>
                        <button onClick={() => openEnquiry()}>Make an Enquiry</button>
                    </section>

                    {/* ── FOOTER ──────────────────────────────── */}
                    <footer>
                        <h2>DRIVE<span>MAX</span></h2>
                        <p>© 2026 DriveMax. All rights reserved.</p>
                    </footer>
                </>
            )}
        </div>
    );
}

export default App;
