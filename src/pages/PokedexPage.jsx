import { useState, useEffect } from 'react';
import { getPokemon } from '../api/pokemonApi.js';

function PokedexPage() {
    const [pokemon, setPokemon] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadPokemon() {
            try {
                const data = await getPokemon(25);
                setPokemon(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadPokemon();
    }, []);

    if (loading) {
        return <p>Loading Pokémon...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div>
            <h1>Pokédex</h1>

            {pokemon && (
                <div>
                    <h2>{pokemon.name}</h2>

                    <img
                        src={pokemon.sprite}
                        alt={pokemon.name}
                    />

                    <p>Pokédex ID: {pokemon.id}</p>

                    <p>Types: {pokemon.types.join(', ')}</p>
                </div>
            )}
        </div>
    );
}

export default PokedexPage;