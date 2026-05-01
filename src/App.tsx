import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Location from './components/Location';
import Footer from './components/Footer';
import { useScrollSpy } from './hooks/useScrollSpy';
import type { SectionType } from './store/uiSlice';

function App() {
  // Initialize scroll spy with section IDs
  useScrollSpy(['hero', 'story', 'menu', 'location'] as SectionType[]);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
