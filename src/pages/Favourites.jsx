import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'
import CountryCard from '../components/CountryCard'

function Favourites() {
  // 1. get favourites from context
  const { favourites } = useFavourites()

  // 2. empty state
  if (favourites.length === 0) {
    return (
      <div className="empty-state">
        <h2>No saved countries yet</h2>

        <p>
          Start exploring and save your favourite
          countries.
        </p>

        <Link to="/" className="btn">
          Explore Countries
        </Link>
      </div>
    )
  }

  // 3. render saved countries
  return (
    <div className="cards-grid">
      {favourites.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
        />
      ))}
    </div>
  )
}

export default Favourites