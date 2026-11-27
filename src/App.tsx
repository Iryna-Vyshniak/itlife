import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TeamSection } from './components/TeamSection';

export default function App() {
  return (
    <>
      <a className="u-skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <TeamSection />
      </main>
      <Footer />
    </>
  );
}
