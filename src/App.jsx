import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FilterBar from './components/FilterBar';
import PropertyGrid from './components/PropertyGrid';
import FeaturedBanner from './components/FeaturedBanner';
import Reviews from './components/Reviews';
import StatsStrip from './components/StatsStrip';
import Footer from './components/Footer';
import SignUp from './pages/SignUp';
import OTP from './pages/OTP';
import Explore from './pages/Explore';
import PropertyDetails from './pages/PropertyDetails';

const Home = () => (
  <>
    <Hero />
    <FilterBar />
    <PropertyGrid />
    <FeaturedBanner />
    <Reviews />
    <StatsStrip />
  </>
);

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/otp" element={<OTP />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
