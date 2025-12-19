import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import ParticlesBackground from './components/ParticlesBackground';
import Header from './components/Header';
import Footer from './components/Footer/Footer';
import { ThemeProvider } from './context/ThemeContext'; // Import ThemeProvider
import 'semantic-ui-css/semantic.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  const ProtectedRoute = ({ children }) => {
    if (!userData) {
      return <Navigate to="/" replace />;
    }
    return children;
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        {/* Background Particles behind everything */}
        <ParticlesBackground />

        {/* Main Content Overlay */}
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Routes>
            <Route path="/" element={<Home setUserData={setUserData} />} />
            <Route
              path="/quiz"
              element={
                <ProtectedRoute>
                  <Quiz userData={userData} setUserData={setUserData} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/result"
              element={
                <ProtectedRoute>
                  <Result userData={userData} setUserData={setUserData} />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
