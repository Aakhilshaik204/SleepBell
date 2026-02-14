import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './layouts/Layout';
import LandingPage from './pages/LandingPage';
import DreamWall from './pages/DreamWall';
import ProfilePage from './pages/ProfilePage';
import { AuthProvider } from './contexts/AuthContext';

import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ComposeDreamPage from './pages/ComposeDreamPage';
import MuseumPage from './pages/MuseumPage';
import LibraryPage from './pages/LibraryPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-night-900 min-h-screen text-starlight-100 font-sans selection:bg-gold-500/30">
          <Layout>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dream-wall" element={<DreamWall />} />
              <Route path="/compose" element={<ComposeDreamPage />} />
              <Route path="/profile/:userId" element={<ProfilePage />} />
              <Route path="/museum" element={<MuseumPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
