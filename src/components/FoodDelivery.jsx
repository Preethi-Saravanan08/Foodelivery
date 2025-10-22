import React, { useState } from 'react';
import './FoodDelivery.css';

const FoodDelivery = ({ onNavigate }) => {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const restaurants = [
    {
      id: 1,
      name: "Spice Garden",
      rating: 4.5,
      deliveryTime: "25-30 min",
      cuisine: "North Indian",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Madras Cafe",
      rating: 4.7,
      deliveryTime: "30-35 min",
      cuisine: "South Indian",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Royal Darbar",
      rating: 4.8,
      deliveryTime: "35-40 min",
      cuisine: "Mughlai",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Punjabi Dhaba",
      rating: 4.6,
      deliveryTime: "20-25 min",
      cuisine: "Punjabi",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      name: "Goan Flavors",
      rating: 4.4,
      deliveryTime: "40-45 min",
      cuisine: "Coastal",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      name: "Street Bites",
      rating: 4.3,
      deliveryTime: "15-20 min",
      cuisine: "Street Food",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=300&h=200&fit=crop"
    }
  ];

  const foodItems = [
    // North Indian
    {
      id: 1,
      name: "Butter Chicken",
      price: 320,
      category: "north-indian",
      restaurant: "Spice Garden",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop"
    },
    {
      id: 2,
      name: "Paneer Butter Masala",
      price: 280,
      category: "north-indian",
      restaurant: "Spice Garden",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=150&fit=crop"
    },
    {
      id: 3,
      name: "Dal Makhani",
      price: 180,
      category: "north-indian",
      restaurant: "Spice Garden",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=150&fit=crop"
    },
    {
      id: 4,
      name: "Rogan Josh",
      price: 350,
      category: "north-indian",
      restaurant: "Royal Darbar",
      image: "https://images.unsplash.com/photo-1565299585323-38174c13f12b?w=200&h=150&fit=crop"
    },

    // South Indian
    {
      id: 5,
      name: "Masala Dosa",
      price: 120,
      category: "south-indian",
      restaurant: "Madras Cafe",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=150&fit=crop"
    },
    {
      id: 6,
      name: "Idli Sambhar",
      price: 80,
      category: "south-indian",
      restaurant: "Madras Cafe",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=150&fit=crop"
    },
    {
      id: 7,
      name: "Hyderabadi Biryani",
      price: 280,
      category: "south-indian",
      restaurant: "Madras Cafe",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=200&h=150&fit=crop"
    },
    {
      id: 8,
      name: "Medu Vada",
      price: 60,
      category: "south-indian",
      restaurant: "Madras Cafe",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=200&h=150&fit=crop"
    },

    // Punjabi
    {
      id: 9,
      name: "Sarson Ka Saag",
      price: 200,
      category: "punjabi",
      restaurant: "Punjabi Dhaba",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=150&fit=crop"
    },
    {
      id: 10,
      name: "Makki Ki Roti",
      price: 40,
      category: "punjabi",
      restaurant: "Punjabi Dhaba",
      image: "https://images.unsplash.com/photo-1565299585323-38174c13f12b?w=200&h=150&fit=crop"
    },
    {
      id: 11,
      name: "Chole Bhature",
      price: 150,
      category: "punjabi",
      restaurant: "Punjabi Dhaba",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=150&fit=crop"
    },
    {
      id: 12,
      name: "Lassi",
      price: 60,
      category: "punjabi",
      restaurant: "Punjabi Dhaba",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=150&fit=crop"
    },

    // Mughlai
    {
      id: 13,
      name: "Chicken Biryani",
      price: 300,
      category: "mughlai",
      restaurant: "Royal Darbar",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=200&h=150&fit=crop"
    },
    {
      id: 14,
      name: "Mutton Korma",
      price: 380,
      category: "mughlai",
      restaurant: "Royal Darbar",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=150&fit=crop"
    },
    {
      id: 15,
      name: "Naan",
      price: 30,
      category: "mughlai",
      restaurant: "Royal Darbar",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=150&fit=crop"
    },
    {
      id: 16,
      name: "Seekh Kebab",
      price: 220,
      category: "mughlai",
      restaurant: "Royal Darbar",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=200&h=150&fit=crop"
    },

    // Coastal
    {
      id: 17,
      name: "Fish Curry",
      price: 280,
      category: "coastal",
      restaurant: "Goan Flavors",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=150&fit=crop"
    },
    {
      id: 18,
      name: "Prawn Masala",
      price: 350,
      category: "coastal",
      restaurant: "Goan Flavors",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&h=150&fit=crop"
    },
    {
      id: 19,
      name: "Coconut Rice",
      price: 120,
      category: "coastal",
      restaurant: "Goan Flavors",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&h=150&fit=crop"
    },

    // Street Food
    {
      id: 20,
      name: "Pani Puri",
      price: 50,
      category: "street-food",
      restaurant: "Street Bites",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=200&h=150&fit=crop"
    },
    {
      id: 21,
      name: "Pav Bhaji",
      price: 100,
      category: "street-food",
      restaurant: "Street Bites",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=150&fit=crop"
    },
    {
      id: 22,
      name: "Vada Pav",
      price: 25,
      category: "street-food",
      restaurant: "Street Bites",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=200&h=150&fit=crop"
    },
    {
      id: 23,
      name: "Samosa",
      price: 20,
      category: "street-food",
      restaurant: "Street Bites",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200&h=150&fit=crop"
    },
    {
      id: 24,
      name: "Chai",
      price: 15,
      category: "street-food",
      restaurant: "Street Bites",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=150&fit=crop"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'north-indian', name: 'North Indian' },
    { id: 'south-indian', name: 'South Indian' },
    { id: 'punjabi', name: 'Punjabi' },
    { id: 'mughlai', name: 'Mughlai' },
    { id: 'coastal', name: 'Coastal' },
    { id: 'street-food', name: 'Street Food' }
  ];

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(cart.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const formatPrice = (price) => {
    return `₹${price}`;
  };

  const filteredItems = activeCategory === 'all' 
    ? foodItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.restaurant.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : foodItems.filter(item => 
        item.category === activeCategory && 
        (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         item.restaurant.toLowerCase().includes(searchTerm.toLowerCase()))
      );

  const clearCart = () => {
    setCart([]);
  };

  const proceedToCheckout = () => {
    if (cart.length > 0) {
      alert('Order placed successfully! Thank you for your order.');
      clearCart();
    }
  };

  return (
    <div className="food-delivery">
      {/* Header */}
      <header className="header">
        <div className="container">
          {/* <h1 className="logo">🍛 SpiceExpress</h1> */}
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search for restaurants or food..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="header-actions">
            <button 
              className="nav-btn"
              onClick={() => onNavigate('home')}
            >
              ← Back to Home
            </button>
            <div className="cart-icon">
              🛒 Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2>Order Delicious Indian Food</h2>
          <p>Freshly prepared meals delivered to your doorstep in 30 minutes</p>
        </div>
      </section>

      <div className="container main-content">
        <div className="content-wrapper">
          {/* Restaurants Section */}
          <section className="restaurants-section">
            <h3>Popular Restaurants</h3>
            <div className="restaurants-grid">
              {restaurants.map(restaurant => (
                <div key={restaurant.id} className="restaurant-card">
                  <img src={restaurant.image} alt={restaurant.name} />
                  <div className="restaurant-info">
                    <h4>{restaurant.name}</h4>
                    <p className="cuisine-type">{restaurant.cuisine}</p>
                    <div className="restaurant-meta">
                      <span className="rating">⭐ {restaurant.rating}</span>
                      <span className="delivery-time">{restaurant.deliveryTime}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Food Items Section */}
          <section className="food-section">
            <div className="section-header">
              <h3>Menu Items</h3>
              {searchTerm && (
                <p className="search-results">
                  Showing results for "{searchTerm}" ({filteredItems.length} items found)
                </p>
              )}
            </div>
            
            {/* Categories */}
            <div className="categories">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Food Items Grid */}
            <div className="food-grid">
              {filteredItems.length > 0 ? (
                filteredItems.map(item => (
                  <div key={item.id} className="food-card">
                    <img src={item.image} alt={item.name} />
                    <div className="food-info">
                      <h4>{item.name}</h4>
                      <p className="restaurant-name">{item.restaurant}</p>
                      <div className="price-add">
                        <span className="price">{formatPrice(item.price)}</span>
                        <button 
                          className="add-btn"
                          onClick={() => addToCart(item)}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <h4>No items found</h4>
                  <p>Try adjusting your search or browse different categories</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Shopping Cart */}
        <aside className="cart-sidebar">
          <div className="cart-header">
            <h3>Your Order</h3>
            {cart.length > 0 && (
              <button className="clear-cart" onClick={clearCart}>
                Clear All
              </button>
            )}
          </div>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty</p>
              <p className="empty-cart-subtitle">Add some delicious items to get started!</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-info">
                      <h5>{item.name}</h5>
                      <p>{formatPrice(item.price)} × {item.quantity}</p>
                      <p className="item-subtotal">
                        Subtotal: {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <div className="total-line">
                  <span>Subtotal:</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="total-line">
                  <span>Delivery Fee:</span>
                  <span>₹30</span>
                </div>
                <div className="total-line grand-total">
                  <span>Total:</span>
                  <span>{formatPrice(getTotalPrice() + 30)}</span>
                </div>
                <button className="checkout-btn" onClick={proceedToCheckout}>
                  Proceed to Checkout
                </button>
                <p className="delivery-note">Free delivery on orders above ₹500</p>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default FoodDelivery;