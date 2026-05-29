import { useTheme } from './hooks/useTheme';
import { ThemeContext } from './hooks/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import SectionHome from './components/SectionHome';
import SectionProjects from './components/SectionProjects';
import SectionAbout from './components/SectionAbout';
import SectionContacts from './components/SectionContacts';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  const themeValue = useTheme();

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className="portfolio-root">
        <Sidebar />
        <div className="main-content">
          <Header />
          <main>
            <SectionHome />
            <SectionProjects />
            <SectionAbout />
            <SectionContacts />
          </main>
          <Footer />
        </div>
        <ScrollToTop />
      </div>
    </ThemeContext.Provider>
  );
}

export default App
