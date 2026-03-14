export const initFavourites = () => {
  try {
    const localData = localStorage.getItem('favourites');
    return localData ? JSON.parse(localData) : [];
  } catch {
    return [];
  }
};

export function favouritesReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const isFavourite = state.includes(action.payload);
      if (isFavourite) {
        return state.filter(id => id !== action.payload);
      } else {
        return [...state, action.payload];
      }
    }
    default:
      return state;
  }
}
