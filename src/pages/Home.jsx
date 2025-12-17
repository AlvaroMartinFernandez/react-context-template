import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Image as ImageIcon } from "lucide-react";
import pokemonServices from "../services/pokemonServices";

export const Home = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const nameFilter = searchParams.get("name") || null;
  const [inputValue, setInputValue] = useState(nameFilter);

  useEffect(() => {
    async function fetchPokemons() {
      setLoading(true);
      setError(null);
      const data = nameFilter
        ? await pokemonServices.getPokemonByName(nameFilter)
        : await pokemonServices.getAllPokemons();
      console.log(data);
      setPokemons([...data]);

      //   setError("No se encontró el Pokémon");
      setLoading(false);
    }

    fetchPokemons();
    console.log(pokemons);
  }, [nameFilter]);

  const handleInput = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue) {
      setSearchParams({ name: inputValue });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Pokédex</h1>
      <div className="text-center mb-4">
        <img src={rigoImageUrl} alt="Rigo" />
      </div>
      <form
        className="mb-4 d-flex justify-content-center"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          className="form-control w-50 me-2"
          placeholder="Buscar Pokémon por nombre..."
          value={inputValue}
          onChange={handleInput}
        />
        <button className="btn btn-success" type="submit">
          <Search size={18} className="me-1" /> Buscar
        </button>
      </form>
      {loading && <div className="text-center">Cargando Pokémon...</div>}
      {error && <div className="alert alert-danger text-center">{error}</div>}
      <div className="row justify-content-center">
        {pokemons.length > 0 && !loading ? (
          pokemons.map((pokemon) => (
            <div className="col-md-4 mb-4" key={pokemon.id}>
              <div className="card shadow-sm h-100">
                <div className="card-body text-center">
                  <h5 className="card-title text-capitalize mb-3 d-flex align-items-center justify-content-center">
                    {pokemon.name}
                  </h5>
                  <Link
                    to={`/pokemon/${pokemon.name}`}
                    className="btn btn-primary btn-sm"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : !loading && nameFilter ? (
          <div className="text-center">No se encontró el Pokémon.</div>
        ) : null}
      </div>
    </div>
  );
};
