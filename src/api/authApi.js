import { apiFetch } from './apiClient.js';

export function login(credentials) {
    return apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    });
}

export function register(credentials) {
    return apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(credentials)
    });
}