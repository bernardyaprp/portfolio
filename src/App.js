import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/home';
import Portfolio from './components/portfolio';
import About from './components/about';
import Contact from './components/contact';

const styles = {
  pageWrapper: {
    backgroundColor: '#111113',
    color: '#FFFFFF',
    minHeight: '100vh',
    fontFamily: "'Montserrat', Arial, sans-serif",
  },
  container: {
    maxWidth: 1000,
    margin: '0 auto',
    padding: 20,
  },
  pageTransition: {
    animation: 'fadeSlideIn 0.25s ease-out forwards',
  },
};

function AppContent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();
  const location = useLocation(); // Detects route changes

  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.backgroundColor = '#111113';
    document.body.style.color = '#FFFFFF';
  }, []);

  const handleResetProject = () => {
    setSelectedProject(null);
  };

  return (
    <div style={styles.pageWrapper}>
      <style>
        {`
          @keyframes fadeSlideIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

      <div style={styles.container}>
        <Navbar onResetProject={handleResetProject} />

        {/* key={location.pathname} replays the fadeSlideIn animation on every page change */}
        <div key={location.pathname} style={styles.pageTransition}>
          <Routes>
            <Route
              path="/"
              element={<Home onViewWork={() => navigate('/portfolio')} />}
            />
            <Route
              path="/portfolio"
              element={
                <Portfolio
                  selectedProject={selectedProject}
                  setSelectedProject={setSelectedProject}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
