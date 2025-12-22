export const initialStore = () => {
  return {
    pokemonList: [],
    pokemonListByPage: []
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'setPokemonList':

      const pokemonList = action.payload

      const merged = [...store.pokemonList, ...pokemonList].reduce(
        (acc, pokemon) => {
          acc[pokemon.id] = pokemon;
          return acc;
        },
        {}
      );

      return {
        ...store,
        pokemonList: Object.values(merged),
        pokemonListByPage: pokemonList
      };


    default:
      throw Error('Unknown action.');
  }
}
