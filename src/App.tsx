import React, { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import HelloWorldCard from './components/HelloWorldCard';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import AboutSection from './components/AboutSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import ProjectsSection from './components/ProjectsSection';
import PaletteView from './components/PaletteView';
import { ColorThemeProvider, useColorTheme } from './context/ColorThemeContext';
import './styles/App.css';

const PalettePage: React.FC = () => {
  const navigate = useNavigate();

  return <PaletteView onBack={() => navigate('/about')} />;
};

let catLogged = false;

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { colors } = useColorTheme();
  const isHomePage = location.pathname === '/';

  const baseGradient = `linear-gradient(180deg, ${colors.gradientPrimary} 0%, ${colors.websiteBackground} 100%)`;
  const blueprintGrid = `repeating-linear-gradient(0deg, ${colors.cardAccentBorder}26 0px, ${colors.cardAccentBorder}26 1px, transparent 1px, transparent 22px), repeating-linear-gradient(90deg, ${colors.cardAccentBorder}26 0px, ${colors.cardAccentBorder}26 1px, transparent 1px, transparent 22px)`;

  useEffect(() => {
    if (catLogged) {
      return;
    }
    catLogged = true;
    const art = [
      ' _._     _,-\'""`-._',
      "(,-.\`._,'(       |\\`-/|",
      "    \`-.-' \\ )-\`( , o o)",
      '          \`-    \\\`_\`"\'-',
      '',
      'Oh no! You have found my cat Sphynx! She is a very shy cat and hides in strange places.',
    ].join('\n');
    console.log('%c' + art, 'color: #D89F9A; font-family: monospace; line-height: 1.5;');
  }, []);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <NavBar />
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: isHomePage ? 'stretch' : 'center',
          flexGrow: 1,
          backgroundImage: isHomePage ? `${blueprintGrid}, ${baseGradient}` : baseGradient,
          padding: 2,
          transition: 'background-image 0.3s ease, background-color 0.3s ease',
        }}
      >
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
          <Routes>
            <Route path='/' element={<HelloWorldCard onButtonClick={() => navigate('/about')} />} />
            <Route path='/about' element={<AboutSection />} />
            <Route path='/palette' element={<PalettePage />} />
            <Route path='/resume' element={<ResumeSection />} />
            <Route path='/projects' element={<ProjectsSection />} />
            <Route path='/contact' element={<ContactSection />} />
          </Routes>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
};

const App: React.FC = () => (
  <ColorThemeProvider>
    <AppContent />
  </ColorThemeProvider>
);

export default App;
