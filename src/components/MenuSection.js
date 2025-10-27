import React from "react";

/**
 * MenuSection - place this after the hero/video.
 * Replace image URLs with your real assets (public/ or imported).
 */
export default function MenuSection() {
  return (
    <section className="menu-section-component" style={{padding: '80px 0', textAlign: 'center', background: '#000'}}>
      <p className="section-label" style={{color: '#CCAD64', letterSpacing: '4px', marginBottom: '12px'}}>EXPLORE MENU</p>
      <h2 className="section-title" style={{color: '#FFF4E3', fontSize: '56px', fontWeight: 700, marginBottom: '48px'}}>Our Menu</h2>

      <div className="menu-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', width: '100%', maxWidth: 1100, margin: '0 auto 40px'}}>
        <div className="menu-category category-italian" style={{position: 'relative', height: 420, borderRadius: 6, overflow: 'hidden', backgroundImage: "url('https://images.unsplash.com/photo-1547592166-7a3ec9e9b7d9?auto=format&fit=crop&w=800&q=60')", backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.6) 100%)'}} />
          <div style={{position: 'absolute', left: 24, bottom: 32, color: '#fff', textAlign: 'left'}}>
            <h3 style={{fontSize: 24, fontWeight: 700}}>Italian dishes</h3>
            <button style={{marginTop: 8, color: '#CCAD64', background: 'transparent', border: 'none'}}>VIEW MENU</button>
          </div>
        </div>

        <div className="menu-category category-pastry" style={{position: 'relative', height: 420, borderRadius: 6, overflow: 'hidden', backgroundImage: "url('https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=800&q=60')", backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.6) 100%)'}} />
          <div style={{position: 'absolute', left: 24, bottom: 32, color: '#fff', textAlign: 'left'}}>
            <h3 style={{fontSize: 24, fontWeight: 700}}>Pastry</h3>
            <button style={{marginTop: 8, color: '#CCAD64', background: 'transparent', border: 'none'}}>VIEW MENU</button>
          </div>
        </div>

        <div className="menu-category category-coffee" style={{position: 'relative', height: 420, borderRadius: 6, overflow: 'hidden', backgroundImage: "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=60')", backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.6) 100%)'}} />
          <div style={{position: 'absolute', left: 24, bottom: 32, color: '#fff', textAlign: 'left'}}>
            <h3 style={{fontSize: 24, fontWeight: 700}}>Coffee</h3>
            <button style={{marginTop: 8, color: '#CCAD64', background: 'transparent', border: 'none'}}>VIEW MENU</button>
          </div>
        </div>
      </div>

      <div style={{display: 'flex', justifyContent: 'center'}}>
        <button className="center-cta" style={{background: '#CCAD64', color: '#282828', padding: '18px 36px', fontWeight: 700, borderRadius: 4}}>VIEW MENU →</button>
      </div>
    </section>
  );
}
