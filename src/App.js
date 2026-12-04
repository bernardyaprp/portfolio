import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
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
};

function AppContent() {
  const [selectedProject, setSelectedProject] = useState(null);
  const navigate = useNavigate();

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
      <div style={styles.container}>
        <Navbar onResetProject={handleResetProject} />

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
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
