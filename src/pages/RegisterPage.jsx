import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../api/authApi.js';
import styles from './AuthPage.module.css';

function RegisterPage() {
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });

    const [confirmPassword, setConfirmPassword] = useState('');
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

        if (credentials.password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            await register(credentials);
            navigate('/login');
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
                <h2>Register</h2>

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}

                <label htmlFor="username">Username</label>

                <input
                    id="username"
                    name="username"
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
                    autoComplete="new-password"
                    required
                />

                <label htmlFor="confirmPassword">
                    Confirm password
                </label>

                <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={event =>
                        setConfirmPassword(event.target.value)
                    }
                    autoComplete="new-password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </button>

                <p>
                    Already have an account?{' '}
                    <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
}

export default RegisterPage;