import Hero from '../components/Hero';
import Services from '../components/Services';
import './Home.css';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />

      {/* Why Us */}
      <section className="why-us">
        <div className="why-inner">
          <div className="ornament-divider">The Standard</div>
          <h2 className="section-title" style={{ textAlign: 'center', marginTop: 16, marginBottom: 48 }}>
            Why The Monarch?
          </h2>

          <div className="why-grid">
            {[
              { icon: '◈', title: 'Master Craftsmen', desc: 'Our barbers bring decades of combined experience and a passion for the craft that shows in every cut.' },
              { icon: '◎', title: 'Premium Products', desc: 'We use only the finest grooming products — traditional formulations with modern efficacy.' },
              { icon: '✦', title: 'Relaxed Ambiance', desc: 'Step into a space designed for calm. No rush, no noise — just the ritual of a perfect appointment.' },
              { icon: '◇', title: 'Guaranteed Quality', desc: 'Not satisfied? We\'ll make it right. Your confidence in us is the foundation of everything.' },
            ].map((item, i) => (
              <div key={item.title} className="why-card animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="ornament-divider">Reserve Your Chair</div>
          <h2 className="cta-title">Ready for the Monarch Experience?</h2>
          <p className="cta-sub">Book your slot today. Walk in a gentleman, leave a king.</p>
          <a href="/book" className="cta-btn">Book Your Appointment</a>
        </div>
      </section>
    </main>
  );
}
