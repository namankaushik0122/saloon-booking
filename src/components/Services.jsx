import { Link } from 'react-router-dom';
import { services } from '../data/services';
import './Services.css';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services-inner">
        <div className="section-header">
          <div className="ornament-divider">Our Craft</div>
          <h2 className="section-title">Signature Services</h2>
          <p className="section-sub">
            Every service is a ritual. Every visit, a transformation.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className="service-card animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="service-icon">{svc.icon}</div>
              <div className="service-category">{svc.category}</div>
              <h3 className="service-name">{svc.name}</h3>
              <p className="service-desc">{svc.description}</p>
              <div className="service-footer">
                <div className="service-meta">
                  <span className="service-duration">{svc.duration} min</span>
                  <span className="service-price">₹{svc.price.toLocaleString()}</span>
                </div>
                <Link
                  to={`/book?service=${svc.id}`}
                  className="service-book-btn"
                >
                  Book →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
