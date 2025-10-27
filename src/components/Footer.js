import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-nav">
        <a href="#home" className="footer-link active">home</a>
        <a href="#menu" className="footer-link">Menu</a>
        <a href="#about" className="footer-link">about</a>
        <a href="#contact" className="footer-link">Contact</a>
      </div>
      <p className="footer-text">© 2024 Istanbul Restaurant Manchester. All Rights Reserved</p>
    </footer>
  );
}