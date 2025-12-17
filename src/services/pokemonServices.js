async function getAllPokemons() {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon`);
  const data = await response.json();
  return data.results;
}

async function getPokemonByName(nameFilter) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${nameFilter.toLowerCase()}`
  );
  const data = await response.json();
  return [data];
}

const pokemonServices = {
  getAllPokemons,
  getPokemonByName,
};
export default pokemonServices;
