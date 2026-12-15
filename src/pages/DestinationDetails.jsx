import { Link, useParams } from 'react-router-dom'
import destinations from '../data/destinations'
import './DestinationDetails.css'

function DestinationDetails() {
  const { id } = useParams()
  const destination = destinations.find((item) => item.id === id)

  if (!destination) {
    return (
      <main className="details details-missing">
        <h1>Destination not found</h1>
        <p>We could not find that place in our list.</p>
        <Link to="/" className="details-back">
          Back to Home
        </Link>
      </main>
    )
  }

  return (
    <main className="details">
      <div className="details-hero">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          className="details-image"
        />
        <div className="details-hero-overlay" />
        <div className="details-hero-text">
          <p className="details-country">{destination.country}</p>
          <h1 className="details-name">{destination.name}</h1>
        </div>
      </div>

      <section className="details-body">
        <Link to="/" className="details-back">
          ← Back to Home
        </Link>
        <h2 className="details-section-title">About this destination</h2>
        <p className="details-description">{destination.description}</p>
        <div className="details-best-time">
          <h3>Best time to visit</h3>
          <p>{destination.bestTimeToVisit}</p>
        </div>
      </section>
    </main>
  )
}

export default DestinationDetails
