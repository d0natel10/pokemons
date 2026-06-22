import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
});

export async function getPokemonList(limit = 10) {
  const { data } = await api.get(`/pokemon?limit=${limit}`);
  return data.results;
}

export async function getPokemonByName(name) {
  const { data } = await api.get(`/pokemon/${name}`);
  return {
    id:     data.id,
    name:   data.name,
    height: data.height,
    sprite: data.sprites.front_default,
    attack: data.stats.find((s) => s.stat.name === 'attack')?.base_stat,
  };
}

export async function getAllPokemons(limit = 10) {
  const list = await getPokemonList(limit);
  const pokemons = await Promise.all(
    list.map((p) => getPokemonByName(p.name))
  );

  return pokemons;
}