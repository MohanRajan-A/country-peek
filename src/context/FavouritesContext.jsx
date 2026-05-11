import { createContext, useReducer, useEffect, useContext } from 'react'

// 1. reducer function
function favouritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE':
      // add new country to favourites
      return [...state, action.payload]

    case 'REMOVE_FAVOURITE':
      // remove country by cca3
      return state.filter(
        (country) => country.cca3 !== action.payload
      )

    default:
      return state
  }
}

// 2. create context
const FavouritesContext = createContext()

export function FavouritesProvider({ children }) {
  // 3. load initial state from localStorage
  const initialState = JSON.parse(
    localStorage.getItem('favourites') || '[]'
  )

  // 4. useReducer
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    initialState
  )

  // 5. save to localStorage whenever favourites change
  useEffect(() => {
    localStorage.setItem(
      'favourites',
      JSON.stringify(favourites)
    )
  }, [favourites])

  // 6. provider
  return (
    <FavouritesContext.Provider
      value={{ favourites, dispatch }}
    >
      {children}
    </FavouritesContext.Provider>
  )
}

// 7. custom hook
export function useFavourites() {
  return useContext(FavouritesContext)
}