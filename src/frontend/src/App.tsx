import { useEffect } from 'react';
import { useActor } from './hooks/useActor';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import HeroSection from './components/HeroSection';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';

function App() {
  const { actor } = useActor();

  useEffect(() => {
    if (actor) {
      actor.initialize().catch(console.error);
    }
  }, [actor]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <SearchBar />
      <HeroSection />
      <HomePage />
      <Footer />
    </div>
  );
}

export default App;
