import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import styles from './Sidebar.module.css';

function Sidebar() {
    const { user, logout } = useAuth();

    const navigationItems = [
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/pokedex', label: 'Pokédex' },
        { path: '/playthroughs', label: 'Playthroughs' },
        { path: '/collections', label: 'Collections' },
        {
            path: '/admin',
            label: 'Administration',
            adminOnly: true
        }
    ];

    const visibleItems = navigationItems.filter(item =>
        !item.adminOnly || user?.role === 'ADMIN'
    );

    return (
        <aside className={styles.sidebar}>
            <h2 className={styles.logo}>PokéJourney</h2>

            <nav className={styles.navigation}>
                {visibleItems.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? styles.activeLink : styles.link
                        }
                    >
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className={styles.userSection}>
                <p>{user?.username}</p>
                <button onClick={logout}>Logout</button>
            </div>
        </aside>
    );
}

export default Sidebar;