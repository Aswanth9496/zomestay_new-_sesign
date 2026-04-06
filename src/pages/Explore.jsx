import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, Grid, Filter } from 'lucide-react';
import FilterBar from '../components/FilterBar';
import PropertyGrid from '../components/PropertyGrid';
import { stays } from '../data/stays';
import './Explore.css';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredStays = useMemo(() => {
    return stays.filter(stay => {
      const matchSearch = stay.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          stay.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = activeCategory === 'all' || 
                            stay.badge.toLowerCase() === activeCategory.toLowerCase() || 
                            (activeCategory === 'resort' && stay.badge.toLowerCase() === 'resort') ||
                            (activeCategory === 'villa' && stay.badge.toLowerCase() === 'villa') ||
                            (activeCategory === 'hotel' && stay.badge.toLowerCase() === 'hotel') ||
                            (activeCategory === 'homestay' && stay.badge.toLowerCase() === 'homestay');
      
      // Note: In a real app, 'beach', 'mountain', etc. would be tags or types in the data.
      // For this demo, let's assume 'types' filter works on title/location or we add them to data.
      const matchType = activeCategory === 'beach' ? stay.location.toLowerCase().includes('maldives') || stay.location.toLowerCase().includes('santorini') :
                        activeCategory === 'mountain' ? stay.location.toLowerCase().includes('switzerland') || stay.location.toLowerCase().includes('new zealand') :
                        activeCategory === 'tropical' ? stay.location.toLowerCase().includes('bali') :
                        activeCategory === 'heritage' ? stay.location.toLowerCase().includes('morocco') : true;

      return matchSearch && matchCategory && matchType;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="explore-page">
      <header className="explore-header fade-in">
        <h1 className="explore-title">Discover <em>Exceptional</em> Stays</h1>
        
        <div className="explore-search-container">
          <div className="explore-search-bar">
            <Search className="search-icon" size={20} color="var(--ash-green-light)" />
            <input 
              type="text" 
              className="explore-search-input" 
              placeholder="Search by destination or property name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="explore-search-btn">
              <Search size={20} />
            </button>
          </div>
          
          <div className="explore-stats">
            {filteredStays.length} {filteredStays.length === 1 ? 'Property' : 'Properties'} found
          </div>
        </div>
      </header>

      <FilterBar 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory + searchQuery}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <PropertyGrid staysList={filteredStays} hideHeader={true} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Explore;
