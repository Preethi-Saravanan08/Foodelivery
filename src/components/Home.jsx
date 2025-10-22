import React from 'react';
import './Home.css';

const Home = ({ onNavigate }) => {
  const features = [
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your food delivered within 30 minutes'
    },
    {
      icon: '🍛',
      title: 'Authentic Taste',
      description: '100% authentic Indian flavors prepared by expert chefs'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Affordable prices without compromising on quality'
    },
    {
      icon: '⭐',
      title: 'Top Rated',
      description: 'Rated 4.8+ by thousands of happy customers'
    }
  ];

  const popularDishes = [
    {
      name: 'Butter Chicken',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop',
      price: '₹320'
    },
    {
      name: 'Biryani',
      image: 'https://assets.cntraveller.in/photos/6218cfdbd84ae9ad8ecff426/master/w_1600%2Cc_limit/sp%2520biryani.jpg',
      price: '₹280'
    },
    {
      name: 'Masala Dosa',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop',
      price: '₹120'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-home">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to SpiceExpress</h1>
            <p>Experience the authentic taste of India delivered right to your doorstep. From spicy curries to sweet desserts, we bring you the best of Indian cuisine.</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => onNavigate('food-delivery')}>
                Order Now
              </button>
              <button className="btn-secondary" onClick={() => onNavigate('variety')}>
                Explore Menu
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop" alt="Indian Food" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose SpiceExpress?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="popular-dishes">
        <div className="container">
          <h2>Popular Dishes</h2>
          <div className="dishes-grid">
            {popularDishes.map((dish, index) => (
              <div key={index} className="dish-card">
                <img src={dish.image} alt={dish.name} />
                <div className="dish-info">
                  <h4>{dish.name}</h4>
                  <span className="dish-price">{dish.price}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={() => onNavigate('food-delivery')}>
            View Full Menu
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <h3>10,000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat">
              <h3>50+</h3>
              <p>Restaurant Partners</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Cities</p>
            </div>
            <div className="stat">
              <h3>30 min</h3>
              <p>Average Delivery</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;