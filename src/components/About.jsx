import React from 'react';

const About = ({ onNavigate }) => {
  return (
    <div className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h1>About SpiceExpress</h1>
            <p className="about-intro">
              SpiceExpress is your premier destination for authentic Indian cuisine, 
              bringing the rich flavors and diverse culinary traditions of India right to your doorstep.
            </p>
            
            <div className="about-story">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, SpiceExpress began as a small family venture with a passion for 
                sharing authentic Indian flavors. Today, we've grown into a trusted platform 
                connecting food lovers with the best Indian restaurants in their city.
              </p>
            </div>

            <div className="about-mission">
              <h2>Our Mission</h2>
              <p>
                To make authentic Indian cuisine accessible to everyone while maintaining 
                the highest standards of quality, taste, and hygiene. We believe that good food 
                has the power to bring people together and create memorable experiences.
              </p>
            </div>

            <div className="about-values">
              <h2>Our Values</h2>
              <div className="values-grid">
                <div className="value-card">
                  <h3>Quality</h3>
                  <p>We use only the freshest ingredients and traditional recipes</p>
                </div>
                <div className="value-card">
                  <h3>Authenticity</h3>
                  <p>100% authentic flavors prepared by experienced chefs</p>
                </div>
                <div className="value-card">
                  <h3>Innovation</h3>
                  <p>Constantly evolving to bring you new and exciting dishes</p>
                </div>
                <div className="value-card">
                  <h3>Community</h3>
                  <p>Supporting local restaurants and delivery partners</p>
                </div>
              </div>
            </div>

            <button className="btn-primary" onClick={() => onNavigate('food-delivery')}>
              Order Now
            </button>
          </div>
          
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&h=600&fit=crop" alt="About SpiceExpress" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;