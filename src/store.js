export const initialStore=()=>{
  return{
    message: null,
    pokemonList: [],
    pokemonListByPage:[]
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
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
  pokemonListByPage:pokemonList
};
      
    case 'SetOnePokemon':
      const newPokemon = action.payload

      return {
        ...store,
        pokemonList: [...store.pokemonList,newPokemon],
        pokemonListByPage:[newPokemon]
      };
    default:
      throw Error('Unknown action.');
  }    
}
