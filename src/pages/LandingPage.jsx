// src/pages/LandingPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../pages/LandingPage';

const LandingPage = () => {
  const navigate = useNavigate();
  
  return (
    <div className="landing-background">
      <div className="landing-content">
        <h1>Green Haven Nursery</h1>
        <p>
          Welcome to Green Haven, your one-stop shop for healthy indoor plants
          that bring life and freshness to your home.
        </p>
        <button onClick={() => navigate('/products')} className="get-started">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
