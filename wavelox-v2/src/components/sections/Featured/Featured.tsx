import portfolio from '../../../data/portfolio';

export default function Featured() {
  return (
    <section id="featured" className="featured container fade-in">
      <h2 className="section-title">Featured Projects</h2>
      <div className="featured-grid">
        {portfolio.map((item, i) => (
          <div key={i} className="featured-item zoom-in">
            <img src={item.image} alt={item.title} className="featured-img" />
            <div className="featured-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

