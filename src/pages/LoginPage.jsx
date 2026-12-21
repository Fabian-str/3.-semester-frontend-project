import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import styles from './AuthPage.module.css';

function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });

    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setCredentials(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError(null);
        setLoading(true);

        try {
            await login(credentials);
            navigate('/dashboard');
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.page}>
            <form
                className={styles.form}
                onSubmit={handleSubmit}
            >
                <h1>PokéJourney</h1>
                <h2>Login</h2>

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}

                <label htmlFor="username">Username</label>

                <input
                    id="username"
                    name="username"
                    type="text"
                    value={credentials.username}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                />

                <label htmlFor="password">Password</label>

                <input
                    id="password"
                    name="password"
                    type="password"
                    value={credentials.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <p>
                    No account? <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
}

export default LoginPage;