import React, { useState } from 'react';
import './App.css';
import FoodDelivery from './components/FoodDelivery';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Feedback from './components/Feedback';
import Variety from './components/Variety';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'food-delivery':
        return <FoodDelivery onNavigate={setCurrentPage} />;
      case 'about':
        return <About onNavigate={setCurrentPage} />;
      case 'contact':
        return <Contact onNavigate={setCurrentPage} />;
      case 'feedback':
        return <Feedback onNavigate={setCurrentPage} />;
      case 'login':
        return <Login onNavigate={setCurrentPage} />;
      case 'signup':
        return <Signup onNavigate={setCurrentPage} />;
      case 'variety':
        return <Variety onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  const Navigation = () => (
    <nav className="main-nav">
      <div className="container">
        <h1 className="logo">🍛 SpiceExpress</h1>
        <ul className="nav-links">
          <li><button className={currentPage === 'home' ? 'active' : ''} onClick={() => setCurrentPage('home')}>Home</button></li>
          <li><button className={currentPage === 'food-delivery' ? 'active' : ''} onClick={() => setCurrentPage('food-delivery')}>Order Food</button></li>
          <li><button className={currentPage === 'variety' ? 'active' : ''} onClick={() => setCurrentPage('variety')}>Food Variety</button></li>
          <li><button className={currentPage === 'about' ? 'active' : ''} onClick={() => setCurrentPage('about')}>About</button></li>
          <li><button className={currentPage === 'contact' ? 'active' : ''} onClick={() => setCurrentPage('contact')}>Contact</button></li>
          <li><button className={currentPage === 'feedback' ? 'active' : ''} onClick={() => setCurrentPage('feedback')}>Feedback</button></li>
          <li><button className={currentPage === 'login' ? 'active' : ''} onClick={() => setCurrentPage('login')}>Log in</button></li>
          <li><button className={currentPage === 'signup' ? 'active' : ''} onClick={() => setCurrentPage('signup')}>Sign up</button></li>
        </ul>
      </div>
    </nav>
  );

  return (
    <div className="App">
      <Navigation />
      {renderPage()}
    </div>
  );
}

export default App;