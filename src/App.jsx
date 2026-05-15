import CTA from './components/CTA';
import Divider from './components/Divider';
import FAQ from './components/Faq';
import Features from './components/Features';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import TrendingNow from './components/TrendinNow';

function App() {
  return (
    <>
      <div className='bg-black'>
        <Navbar />
        <Hero />
        <Divider />
        <TrendingNow />
        <Features />
        <FAQ />
        <CTA />
        <Footer />
      </div>
    </>
  );
}

export default App;
