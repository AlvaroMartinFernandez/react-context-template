import { useEffect, useState } from "react";
import {  ArrowLeft, ArrowRight } from "lucide-react";
import pokemonServices from "../services/pokemonServices";
import useGlobalReducer from "../hooks/useGlobalReducer";
import CardPokemon from "../components/CardPokemon"

export const Home = () => {
  const { store, dispatch } = useGlobalReducer()
  const pokemons = store.pokemonListByPage;
  const [next,setNext] = useState(null)
  const [previous,setPrevious] =useState(null)

  const [loading, setLoading] = useState(false);

  async function handleNextPage(){
  setLoading(true);

      const data = await pokemonServices.getPokemonInfo(next)
      setNext(data.next)
      setPrevious(data.previous)

      const promisesPokemonDetail = data.results.map(result => pokemonServices.getPokemonInfo(result.url))
      const pokemonsDetailData = await Promise.all(promisesPokemonDetail)
      console.log(pokemonsDetailData);

      dispatch({ type: 'setPokemonList', payload: pokemonsDetailData })
      setLoading(false);
    }
    

 async function handlePreviousPage(){
     setLoading(true);

      const data = await pokemonServices.getPokemonInfo(previous)
      setNext(data.next)
      setPrevious(data.previous)

      const promisesPokemonDetail = data.results.map(result => pokemonServices.getPokemonInfo(result.url))
      const pokemonsDetailData = await Promise.all(promisesPokemonDetail)
      console.log(pokemonsDetailData);

      dispatch({ type: 'setPokemonList', payload: pokemonsDetailData })
      setLoading(false);
  }



  useEffect(() => {
    if(pokemons.length) return
    async function fetchPokemons() {
      setLoading(true);

      const data = await pokemonServices.getAllPokemons()
      setNext(data.next)
      setPrevious(data.previous)

      const promisesPokemonDetail = data.results.map(result => pokemonServices.getPokemonInfo(result.url))
      const pokemonsDetailData = await Promise.all(promisesPokemonDetail)
      console.log(pokemonsDetailData);

      dispatch({ type: 'setPokemonList', payload: pokemonsDetailData })
      setLoading(false);
    }

    fetchPokemons();
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Pokédex</h1>

      {loading && <div className="text-center">Cargando Pokémon...</div>}


      <div className="row justify-content-center">
        {pokemons.length > 0 && !loading ? (
          pokemons.map((pokemon, index) => (<CardPokemon key={index} pokemon={pokemon} />))
        ) : !loading  ? (
          <div className="text-center">No se encontró el Pokémon.</div>
        ) : null}
      </div>

      <div className="d-flex justify-content-center gap-2">
        <button className="btn btn-primary" style={{ "width": "5rem" }} onClick={handlePreviousPage}>
          <ArrowLeft />
        </button>

        <button className="btn btn-primary" style={{ "width": "5rem" }} onClick={handleNextPage}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
