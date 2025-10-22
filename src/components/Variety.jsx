import React, { useState } from 'react';
import './Variety.css';

const Variety = ({ onNavigate }) => {
  const [activeRegion, setActiveRegion] = useState('all');

  const foodVarieties = [
    {
      id: 'north-indian',
      name: 'North Indian Cuisine',
      region: 'North',
      description: 'Rich, creamy gravies and tandoori delights from the northern states',
      dishes: [
        { name: 'Butter Chicken', price: '₹320', popular: true },
        { name: 'Rogan Josh', price: '₹350', popular: true },
        { name: 'Dal Makhani', price: '₹180', popular: false },
        { name: 'Paneer Tikka', price: '₹280', popular: true }
      ],
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop'
    },
    {
      id: 'south-indian',
      name: 'South Indian Cuisine',
      region: 'South',
      description: 'Spicy, aromatic dishes with rice and coconut-based curries',
      dishes: [
        { name: 'Masala Dosa', price: '₹120', popular: true },
        { name: 'Hyderabadi Biryani', price: '₹280', popular: true },
        { name: 'Idli Sambhar', price: '₹80', popular: false },
        { name: 'Medu Vada', price: '₹60', popular: false }
      ],
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop'
    },
    {
      id: 'punjabi',
      name: 'Punjabi Cuisine',
      region: 'North',
      description: 'Hearty, robust flavors with generous use of dairy and grains',
      dishes: [
        { name: 'Sarson Ka Saag', price: '₹200', popular: true },
        { name: 'Chole Bhature', price: '₹150', popular: true },
        { name: 'Makki Ki Roti', price: '₹40', popular: false },
        { name: 'Lassi', price: '₹60', popular: true }
      ],
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
    },
    {
      id: 'bengali',
      name: 'Bengali Cuisine',
      region: 'East',
      description: 'Subtle flavors with emphasis on fish and mustard oil',
      dishes: [
        { name: 'Macher Jhol', price: '₹300', popular: true },
        { name: 'Shorshe Ilish', price: '₹400', popular: false },
        { name: 'Cholar Dal', price: '₹160', popular: false },
        { name: 'Rasgulla', price: '₹90', popular: true }
      ],
      image: 'https://images.unsplash.com/photo-1565299585323-38174c13f12b?w=400&h=300&fit=crop'
    },
    {
      id: 'gujarati',
      name: 'Gujarati Cuisine',
      region: 'West',
      description: 'Mostly vegetarian with a perfect balance of sweet and savory',
      dishes: [
        { name: 'Dhokla', price: '₹70', popular: true },
        { name: 'Khandvi', price: '₹80', popular: false },
        { name: 'Gujarati Thali', price: '₹250', popular: true },
        { name: 'Thepla', price: '₹50', popular: false }
      ],
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop'
    },
    {
      id: 'rajasthani',
      name: 'Rajasthani Cuisine',
      region: 'North',
      description: 'Royal dishes with rich spices and preserved foods',
      dishes: [
        { name: 'Dal Baati Churma', price: '₹220', popular: true },
        { name: 'Gatte Ki Sabzi', price: '₹180', popular: false },
        { name: 'Laal Maas', price: '₹380', popular: true },
        { name: 'Mirchi Vada', price: '₹40', popular: false }
      ],
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop'
    }
  ];

  const regions = [
    { id: 'all', name: 'All Regions' },
    { id: 'North', name: 'North Indian' },
    { id: 'South', name: 'South Indian' },
    { id: 'East', name: 'East Indian' },
    { id: 'West', name: 'West Indian' }
  ];

  const filteredVarieties = activeRegion === 'all' 
    ? foodVarieties 
    : foodVarieties.filter(variety => variety.region === activeRegion);

  return (
    <div className="variety">
      <div className="container">
        <div className="variety-header">
          <h1>Indian Food Variety</h1>
          <p>Explore the diverse and rich culinary traditions from different regions of India</p>
        </div>

        {/* Region Filter */}
        <div className="region-filter">
          {regions.map(region => (
            <button
              key={region.id}
              className={`region-btn ${activeRegion === region.id ? 'active' : ''}`}
              onClick={() => setActiveRegion(region.id)}
            >
              {region.name}
            </button>
          ))}
        </div>

        {/* Food Varieties Grid */}
        <div className="varieties-grid">
          {filteredVarieties.map(variety => (
            <div key={variety.id} className="variety-card">
              <div className="variety-image">
                <img src={variety.image} alt={variety.name} />
                <div className="region-badge">{variety.region} India</div>
              </div>
              
              <div className="variety-content">
                <h3>{variety.name}</h3>
                <p className="variety-description">{variety.description}</p>
                
                <div className="dishes-list">
                  <h4>Popular Dishes:</h4>
                  {variety.dishes.map((dish, index) => (
                    <div key={index} className={`dish-item ${dish.popular ? 'popular' : ''}`}>
                      <span className="dish-name">{dish.name}</span>
                      <span className="dish-price">{dish.price}</span>
                      {dish.popular && <span className="popular-badge">🔥</span>}
                    </div>
                  ))}
                </div>

                <button 
                  className="btn-primary"
                  onClick={() => onNavigate('food-delivery')}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Indian Food Facts */}
        <div className="food-facts">
          <h2>Did You Know?</h2>
          <div className="facts-grid">
            <div className="fact-card">
              <h3>🌶️ Spice Diversity</h3>
              <p>India produces and consumes more spices than any other country in the world</p>
            </div>
            <div className="fact-card">
              <h3>🍛 Regional Variety</h3>
              <p>Each of India's 28 states has its own distinct culinary traditions</p>
            </div>
            <div className="fact-card">
              <h3>🥘 Ancient Recipes</h3>
              <p>Some Indian recipes date back more than 5000 years</p>
            </div>
            <div className="fact-card">
              <h3>🌱 Vegetarian Rich</h3>
              <p>India has the world's largest vegetarian population</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Variety;