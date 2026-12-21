export async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const response = await fetch(`/api${endpoint}`, {
        ...options,
        headers: {
            ...(options.body
                ? { 'Content-Type': 'application/json' }
                : {}),
            ...(token
                ? { Authorization: `Bearer ${token}` }
                : {}),
            ...options.headers
        }
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);

        throw new Error(
            error?.error || `HTTP error: ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}