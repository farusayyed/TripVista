import destinations from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import './Home.css'

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-brand">TripVista</h1>
          <p className="hero-tagline">Discover places that stay with you.</p>
          <a href="#destinations" className="hero-cta">
            Explore destinations
          </a>
        </div>
      </section>

      <section id="destinations" className="destinations-section">
        <h2 className="section-title">Popular destinations</h2>
        <p className="section-subtitle">
          Six places travelers love — tap a card to learn more.
        </p>
        <div className="destinations-grid">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home
