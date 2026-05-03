import { Link } from 'react-router-dom';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-pattern" aria-hidden />

      <div className="hero-inner">
        <div className="hero-badge animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="badge">Est. 2008 · Saharanpur</span>
        </div>

        <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.2s' }}>
          The Art of<br />
          <em>Refined</em> Grooming
        </h1>

        <p className="hero-sub animate-fade-up" style={{ animationDelay: '0.35s' }}>
          Precision cuts. Traditional shaves. A sanctuary for the discerning gentleman.
          Book your chair at The Monarch — where craft meets ceremony.
        </p>

        <div className="hero-actions animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <Link to="/book" className="hero-btn hero-btn--primary">
            Book a Slot
          </Link>
          <Link to="/#services" className="hero-btn hero-btn--ghost">
            Our Services
          </Link>
        </div>

        <div className="hero-stats animate-fade-up" style={{ animationDelay: '0.65s' }}>
          {[['3', 'Master Barbers'], ['5000+', 'Happy Clients'], ['15+', 'Years of Craft']].map(
            ([num, label]) => (
              <div key={label} className="hero-stat">
                <span className="hero-stat-num">{num}</span>
                <span className="hero-stat-label">{label}</span>
              </div>
            )
          )}
        </div>
      </div>

      <div className="hero-deco" aria-hidden>
        <div className="deco-circle deco-circle--1" />
        <div className="deco-circle deco-circle--2" />
        <div className="deco-line deco-line--v" />
      </div>
    </section>
  );
}
