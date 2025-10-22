import React, { useState } from 'react';
import './Feedback.css';

const Feedback = ({ onNavigate }) => {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    rating: 5,
    category: 'general',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback({
      ...feedback,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFeedback({
        name: '',
        email: '',
        rating: 5,
        category: 'general',
        message: ''
      });
    }, 3000);
  };

  const customerReviews = [
    {
      name: 'Priya Sharma',
      rating: 5,
      comment: 'The butter chicken was absolutely delicious! Delivery was quick and food was piping hot.',
      date: '2 days ago'
    },
    {
      name: 'Rahul Kumar',
      rating: 4,
      comment: 'Great service and tasty food. The biryani had authentic flavors. Will order again!',
      date: '1 week ago'
    },
    {
      name: 'Anita Patel',
      rating: 5,
      comment: 'Best Indian food delivery app! The masala dosa was perfect and delivery was on time.',
      date: '3 days ago'
    }
  ];

  return (
    <div className="feedback">
      <div className="container">
        <h1>Customer Feedback</h1>
        <p className="feedback-subtitle">We value your opinion. Share your experience with us!</p>

        <div className="feedback-content">
          <div className="feedback-form-section">
            <h2>Share Your Feedback</h2>
            {submitted ? (
              <div className="success-message">
                <h3>Thank You! 🎉</h3>
                <p>Your feedback has been submitted successfully. We appreciate your input!</p>
              </div>
            ) : (
              <form className="feedback-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={feedback.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={feedback.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="rating">Rating</label>
                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <label key={star} className="star-label">
                          <input
                            type="radio"
                            name="rating"
                            value={star}
                            checked={parseInt(feedback.rating) === star}
                            onChange={handleChange}
                          />
                          <span className="star">⭐</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="category">Feedback Category</label>
                    <select
                      id="category"
                      name="category"
                      value={feedback.category}
                      onChange={handleChange}
                    >
                      <option value="general">General Feedback</option>
                      <option value="food-quality">Food Quality</option>
                      <option value="delivery">Delivery Service</option>
                      <option value="app-experience">App Experience</option>
                      <option value="suggestion">Suggestion</option>
                      <option value="complaint">Complaint</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Feedback</label>
                  <textarea
                    id="message"
                    name="message"
                    value={feedback.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Please share your detailed feedback..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary">Submit Feedback</button>
              </form>
            )}
          </div>

          <div className="reviews-section">
            <h2>What Our Customers Say</h2>
            <div className="reviews-grid">
              {customerReviews.map((review, index) => (
                <div key={index} className="review-card">
                  <div className="review-header">
                    <h4>{review.name}</h4>
                    <div className="review-rating">
                      {'⭐'.repeat(review.rating)}
                    </div>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                  <span className="review-date">{review.date}</span>
                </div>
              ))}
            </div>

            <div className="stats-card">
              <h3>Overall Rating</h3>
              <div className="overall-rating">
                <span className="rating-score">4.8</span>
                <div className="rating-stars-large">⭐⭐⭐⭐⭐</div>
                <p>Based on 1,234 reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;