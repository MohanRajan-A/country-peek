import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'

function CountryCard({ country }) {
  const {
    name,
    population,
    region,
    capital,
    flags,
    cca3,
  } = country

  // 2. favourites context
  const { favourites, dispatch } = useFavourites()

  // 3. check if already saved
  const isSaved = favourites.some(
    (f) => f.cca3 === cca3
  )

  return (
    <Link to={`/country/${cca3}`} className="card">
      <img
        src={flags.svg}
        alt={name.common}
        className="card__flag"
      />

      <div className="card__body">
        <h2 className="card__title">{name.common}</h2>

        <p>
          <strong>Population:</strong>{' '}
          {population.toLocaleString()}
        </p>

        <p>
          <strong>Region:</strong> {region}
        </p>

        <p>
          <strong>Capital:</strong> {capital?.[0]}
        </p>

        {/* 4. favourite button */}
        <button
          className={`fav-btn ${
            isSaved ? 'fav-btn--saved' : ''
          }`}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()

            if (isSaved) {
              dispatch({
                type: 'REMOVE_FAVOURITE',
                payload: cca3,
              })
            } else {
              dispatch({
                type: 'ADD_FAVOURITE',
                payload: country,
              })
            }
          }}
        >
          {isSaved ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
    </Link>
  )
}

export default CountryCard