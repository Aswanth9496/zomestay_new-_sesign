import React from 'react';

const categories = [
  { id: 'all', label: 'All Stays', iconPath: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9,22 9,12 15,12 15,22" },
  { id: 'resort', label: 'Resorts', iconPath: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" },
  { id: 'homestay', label: 'Homestays', iconPath: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" },
  { id: 'hotel', label: 'Hotels', iconPath: "M2 7h20v14H2z M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" },
  { id: 'villa', label: 'Villas', iconPath: "M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z" }
];

const types = [
  { id: 'beach', label: 'Beach', iconPath: "M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0" },
  { id: 'mountain', label: 'Mountain', iconPath: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" },
  { id: 'tropical', label: 'Tropical', iconPath: "M12 3v1m0 16v1M4.22 4.22l.71.71m14.14 14.14.71.71M3 12H4m16 0h1M4.22 19.78l.71-.71M18.36 5.64l.71-.71" },
  { id: 'heritage', label: 'Heritage', iconPath: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }
];

const FilterBar = ({ activeCategory, onCategoryChange }) => {
  const active = activeCategory || 'all';

  return (
    <div className="filter-section">
      <div className="filter-inner">
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            className={`filter-pill ${active === cat.id ? 'active' : ''}`}
            onClick={() => onCategoryChange && onCategoryChange(cat.id)}
          >
            <svg viewBox="0 0 24 24"><path d={cat.iconPath} stroke="currentColor" fill="none" strokeWidth="1.5" /></svg>
            {cat.label}
          </button>
        ))}
        
        <div className="filter-divider"></div>
        
        {types.map((type) => (
          <button 
            key={type.id} 
            className={`filter-pill ${active === type.id ? 'active' : ''}`}
            onClick={() => onCategoryChange && onCategoryChange(type.id)}
          >
            <svg viewBox="0 0 24 24"><path d={type.iconPath} stroke="currentColor" fill="none" strokeWidth="1.5" /></svg>
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FilterBar;
