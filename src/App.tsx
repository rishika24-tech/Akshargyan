import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Impact from './components/Impact';
import Gallery from './components/Gallery';
import Recruitment from './components/Recruitment';
import Donation from './components/Donation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Events />
      <Impact />
      <Gallery />
      <Recruitment />
      <Donation />
      <Footer />
    </div>
  );
}

export default App;