import { Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from './components/layout/MainLayout.jsx';

import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import PokedexPage from './pages/PokedexPage.jsx';
import PlaythroughsPage from './pages/PlaythroughsPage.jsx';
import CollectionsPage from './pages/CollectionsPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import AdminRoute from './routes/AdminRoute.jsx';

function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<MainLayout />}>
                    <Route
                        index
                        element={<Navigate to="dashboard" replace />}
                    />

                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="pokedex" element={<PokedexPage />} />
                    <Route path="playthroughs" element={<PlaythroughsPage />} />
                    <Route path="collections" element={<CollectionsPage />} />

                    <Route element={<AdminRoute />}>
                        <Route path="admin" element={<AdminPage />} />
                    </Route>

                    <Route path="*" element={<h1>404 - Page not found</h1>} />
                </Route>
            </Route>
        </Routes>
    );
}

export default App;