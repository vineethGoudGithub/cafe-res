import React from 'react';
import heroVideo from '../images/5792372_Coll_wavebreak_Waiter_1920x1080.mp4';
import MenuSection from './MenuSection';

const topBarItems = [
  {
    icon: "/general---location-pin.svg",
    text: "2 Bury Old Road, Manchester, M8 9JN",
  },
  {
    icon: "/icon-outline-clock.svg",
    text: "Mon-Sat 11am - 11:30pm, Sun 12pm - 11pm",
  },
  {
    icon: "/communication---phone.svg",
    text: "0161 795 5502",
  },
  {
    icon: "/communication---email.svg",
    text: "reservations@istanbulrestaurantmanchester.co.uk",
  },
];

export default function Header() {
  return (
    <>
      <header className="header">
        {/* top info row (horizontal) */}
        <div className="top-info" style={{ zIndex: 2 }}>
          <div className="top-info-inner" style={{display: 'flex', gap: '36px', alignItems: 'center', justifyContent: 'center', padding: '12px 24px'}}>
            {topBarItems.map((item, idx) => (
              <div className="info-item-small" key={idx} style={{display: 'flex', gap: '12px', alignItems: 'center', color: '#fff', fontSize: '14px'}}>
                <img src={item.icon} alt="" style={{width: 18, height: 18, objectFit: 'contain', filter: 'invert(1)'}} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* video background */}
        <video
          className="header-video"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />

        <div className="top-bar">
          <div className="logo">Galley</div>
          <nav className="navbar">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#menu" className="nav-link">Menu</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
          <button className="book-btn">Book Table</button>
        </div>
        
        <div className="hero-section">
          <h1 className="hero-title">Welcome To<br />Cafe Italia</h1>
          <button className="cta-button">View Menu</button>
        </div>
      </header>

      <MenuSection />
    </>
  );
}