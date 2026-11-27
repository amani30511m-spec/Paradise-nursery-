import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  const handleGoHome = () => {
    setShowProductList(false);
  };

  return (
    <div className="App">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Where Green Meets Serenity</p>
            <button className="get-started-btn" onClick={handleGetStarted}>
              Get Started / ابدأ الآن
            </button>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={handleGoHome} />
      )}
    </div>
  );
}

export default App;
