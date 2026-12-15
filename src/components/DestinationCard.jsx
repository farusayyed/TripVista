import { Link } from 'react-router-dom'
import './DestinationCard.css'

function DestinationCard({ destination }) {
  return (
    <Link to={`/destination/${destination.id}`} className="destination-card">
      <img
        src={destination.image}
        alt={`${destination.name}, ${destination.country}`}
        className="destination-card-image"
      />
      <div className="destination-card-info">
        <h3 className="destination-card-name">{destination.name}</h3>
        <p className="destination-card-country">{destination.country}</p>
      </div>
    </Link>
  )
}

export default DestinationCard
