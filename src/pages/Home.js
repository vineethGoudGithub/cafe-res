import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingMenu from '../components/FloatingMenu';
import '../App.css';

console.log('Header,Footer,FloatingMenu =>', Header, Footer, FloatingMenu);

export default function Home() {
  return (
    <div className="app">
      <Header />

      {/* Main Content - Background image section */}
      <div className="main-background">
        <div className="background-image"></div>
      </div>

      {/* What We Offer Section */}
      <section className="section offer-section">
        <div className="section-header">
          <p className="section-label">we offer</p>
          <h2 className="section-title">Unforgettable<br />Dining Experience</h2>
        </div>
        
        <div className="offer-grid">
          <div className="offer-card offer-food">
            <div className="card-content">
              <h3 className="card-title">Food</h3>
              <p className="card-text">Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our</p>
            </div>
          </div>
          
          <div className="offer-card offer-drinks">
            <div className="card-content">
              <h3 className="card-title">Drinks</h3>
              <p className="card-text">Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our</p>
            </div>
          </div>
          
          <div className="offer-card offer-atmosphere">
            <div className="card-content">
              <h3 className="card-title">Atmosphere</h3>
              <p className="card-text">Bavette was born from a passion for bringing the finest cuts of beef to the table, with a commitment to sustainability and premium quality. Every dish is a labor of love, crafted by our</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Categories Section */}
      <section className="section menu-section">
        <div className="section-header">
          <p className="section-label">Explore menu</p>
          <h2 className="section-title">Our Menu</h2>
        </div>
        
        <div className="menu-grid">
          <div className="menu-category category-italian">
            <div className="category-overlay"></div>
            <h3 className="category-title">Italian dishes</h3>
            <button className="view-menu-btn">View Menu</button>
          </div>
          
          <div className="menu-category category-pastry">
            <div className="category-overlay"></div>
            <h3 className="category-title">Pastry</h3>
            <button className="view-menu-btn">View Menu</button>
          </div>
          
          <div className="menu-category category-coffee">
            <div className="category-overlay"></div>
            <h3 className="category-title">Coffee</h3>
            <button className="view-menu-btn">View Menu</button>
          </div>
        </div>
        <button className="cta-button center-btn">View menu</button>
      </section>

      {/* Specials Section */}
      <section className="section specials-section">
        <div className="section-header">
          <p className="section-label">Our Menu</p>
          <h2 className="section-title">Our Specials</h2>
        </div>
        
        <div className="specials-container">
          <div className="special-item">
            <div className="price-badge">
              <span className="currency">€ </span>
              <span className="amount">30</span>
            </div>
            <h3 className="dish-name">Classic<br />Ribeye Steak</h3>
            <svg className="star-icon-large" viewBox="0 0 59 59" width="59" height="59">
              <circle cx="29.5" cy="29.5" r="28.25" stroke="#BC995D" strokeWidth="1.5" fill="none"/>
              <path d="M29.5 1 L36.7 20.3 L59 23.1 L43.3 38.5 L47.6 60.7 L29.5 49.8 L11.4 60.7 L15.7 38.5 L0 23.1 L22.3 20.3 Z" fill="#BC995D"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Monthly Highlights Section */}
      <section className="section highlights-section">
        <div className="section-header">
          <p className="section-label">Our top picks this month</p>
          <h2 className="section-title">Monthly Highlights</h2>
        </div>
        
        <div className="highlights-grid">
          <div className="highlight-item">
            <div className="highlight-image highlight-adana"></div>
            <h3 className="highlight-title">Adana Kebab</h3>
            <p className="highlight-price">€ 120</p>
          </div>
          
          <div className="highlight-item">
            <div className="highlight-image highlight-meze"></div>
            <h3 className="highlight-title">Meze Platter</h3>
            <p className="highlight-price">€ 120</p>
          </div>
          
          <div className="highlight-item">
            <div className="highlight-image highlight-baklava"></div>
            <h3 className="highlight-title">Baklava</h3>
            <p className="highlight-price">€ 120</p>
          </div>
          
          <div className="highlight-item">
            <div className="highlight-image highlight-kebab"></div>
            <h3 className="highlight-title">Kebab Platter</h3>
            <p className="highlight-price">€ 120</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section reviews-section">
        <div className="section-header">
          <p className="section-label">Reviews</p>
          <h2 className="section-title">Hear Our Guests</h2>
        </div>
        
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-header">
              <div className="avatar avatar-anna"></div>
              <div className="reviewer-info">
                <h4 className="reviewer-name">Anna Mathew</h4>
                <p className="review-date">one day ago</p>
              </div>
            </div>
            <div className="stars">
              <svg className="star-icon" viewBox="0 0 59 59" width="59" height="59">
                <circle cx="29.5" cy="29.5" r="28.25" stroke="#BC995D" strokeWidth="1.5" fill="none"/>
                <path d="M29.5 1 L36.7 20.3 L59 23.1 L43.3 38.5 L47.6 60.7 L29.5 49.8 L11.4 60.7 L15.7 38.5 L0 23.1 L22.3 20.3 Z" fill="#BC995D"/>
              </svg>
            </div>
            <p className="review-text">Bavette delivers an unforgettable steak experience! The food, service, and ambiance are second to none. We will definitely be coming back We booked private dining for our</p>
          </div>
          
          <div className="review-card">
            <div className="review-header">
              <div className="avatar avatar-gerrin"></div>
              <div className="reviewer-info">
                <h4 className="reviewer-name">Gerrin Tom</h4>
                <p className="review-date">one day ago</p>
              </div>
            </div>
            <div className="stars">
              <svg className="star-icon" viewBox="0 0 59 59" width="59" height="59">
                <circle cx="29.5" cy="29.5" r="28.25" stroke="#BC995D" strokeWidth="1.5" fill="none"/>
                <path d="M29.5 1 L36.7 20.3 L59 23.1 L43.3 38.5 L47.6 60.7 L29.5 49.8 L11.4 60.7 L15.7 38.5 L0 23.1 L22.3 20.3 Z" fill="#BC995D"/>
              </svg>
            </div>
            <p className="review-text">We booked private dining for our anniversary, and everything was perfect. The steak was melt-in-your-mouth delicious, and the staff was amazing!</p>
          </div>
          
          <div className="review-card">
            <div className="review-header">
              <div className="avatar avatar-mery"></div>
              <div className="reviewer-info">
                <h4 className="reviewer-name">Mery Elza</h4>
                <p className="review-date">one day ago</p>
              </div>
            </div>
            <div className="stars">
              <svg className="star-icon" viewBox="0 0 59 59" width="59" height="59">
                <circle cx="29.5" cy="29.5" r="28.25" stroke="#BC995D" strokeWidth="1.5" fill="none"/>
                <path d="M29.5 1 L36.7 20.3 L59 23.1 L43.3 38.5 L47.6 60.7 L29.5 49.8 L11.4 60.7 L15.7 38.5 L0 23.1 L22.3 20.3 Z" fill="#BC995D"/>
              </svg>
            </div>
            <p className="review-text">Best steak I've ever had! The quality of the meat was outstanding, and the truffle fries were to die for. Highly recommend!</p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="section booking-section">
        <div className="booking-background"></div>
        <div className="booking-content">
          <div className="section-header">
            <p className="section-label">Booking</p>
            <h2 className="section-title">Private & Group Dining</h2>
          </div>
          <p className="section-description">
            At Bavette, we specialize in creating memorable dining experiences, whether you're seeking an intimate gathering or a grand celebration. Our private and group dining options are designed to meet your unique needs with personalized service, exceptional food, and a welcoming atmosphere.
          </p>
          <button className="cta-button">Book Now</button>
        </div>
      </section>

      {/* Social Media & Gallery Section */}
      <section className="section social-gallery-section">
        <div className="social-section">
          <div className="section-header">
            <p className="section-label">Galley</p>
            <h2 className="section-title">follow us</h2>
          </div>
          <div className="social-card">
            <svg className="instagram-icon" viewBox="0 0 46 46" width="46" height="46">
              <circle cx="23" cy="23" r="22.5" stroke="#FFFFFF" strokeWidth="0.837" fill="none"/>
              <path d="M23 11c-6.63 0-12 5.37-12 12s5.37 12 12 12 12-5.37 12-12-5.37-12-12-12zm0 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-13c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" fill="#FFFFFF"/>
              <circle cx="29.8" cy="18.2" r="1.5" fill="#FFFFFF"/>
            </svg>
            <p>Check out our instagram</p>
          </div>
        </div>
        <div className="gallery-grid">
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
          <div className="gallery-item"></div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section">
        <div className="section-header">
          <p className="section-label">Connect with us</p>
          <h2 className="section-title">Contact Us</h2>
        </div>
        
        <div className="contact-grid">
          <div className="contact-card">
            <p className="contact-label">Booking request</p>
            <p className="contact-value">0161 795 5502</p>
          </div>
          
          <div className="contact-card">
            <p className="contact-label">Location</p>
            <p className="contact-value">2 Bury Old Road,<br />Manchester, M8 9JN</p>
          </div>
          
          <div className="contact-card">
            <p className="contact-label">Opening Hours</p>
            <p className="contact-value">Monday to Saturday<br />11:00am - 11:30pm<br />Sunday 12:00pm - 11:00pm</p>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingMenu />
    </div>
  );
}

