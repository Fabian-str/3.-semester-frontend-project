import { apiFetch } from './apiClient.js';

export function getPokemon(id) {
    return apiFetch(`/pokemon/${id}`);
}

export function getPokemonDetails(id) {
    return apiFetch(`/pokemon/${id}/details`);
}