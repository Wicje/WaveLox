export default function Hero() {
  return (
    <section id="hero" className="hero">
      <video autoPlay muted loop playsInline className="hero-video">
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-overlay">
        <h1 className="hero-title zoom-in">Wavelox Cinematic Experience</h1>
        <p className="hero-tagline fade-in">Crafting immersive stories that move the world</p>
        <button className="cta-btn slide-in-up">Explore More</button>
      </div>
      <div className="hero-floating">
        <img src="/images/hero/shot1.jpg" alt="Scene" className="zoom-in" />
        <img src="/images/hero/shot2.jpg" alt="Scene" className="zoom-in" />
        <img src="/images/hero/shot3.jpg" alt="Scene" className="zoom-in" />
      </div>
    </section>
  )
}

