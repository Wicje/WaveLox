import { services } from '../../../data/services'

export default function Services() {
  return (
    <section id="services" className="services container slide-in-left">
      <h2 className="section-title">Our Services</h2>
      <div className="services-grid">
        {services.map((srv, i) => (
          <div key={i} className="service-card fade-in">
            <img src={srv.icon} alt={srv.title} className="service-icon" />
            <h3>{srv.title}</h3>
            <p>{srv.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

