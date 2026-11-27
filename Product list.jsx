import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: 'Aromatic Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?auto=format&fit=crop&w=600&q=80',
          description: 'Calming fragrance and purple blooms.',
          cost: '$15',
        },
        {
          name: 'Jasmine',
          image: 'https://images.unsplash.com/photo-1592729645009-b2195e60bf15?auto=format&fit=crop&w=600&q=80',
          description: 'Sweet-scented blossoms for indoor light.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: 'https://images.unsplash.com/photo-1515586838455-8f8f9408d3ec?auto=format&fit=crop&w=600&q=80',
          description: 'Fragrant evergreen herb for kitchen and sun.',
          cost: '$12',
        },
        {
          name: 'Mint',
          image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80',
          description: 'Fresh aromatic leaves that grow quickly.',
          cost: '$10',
        },
        {
          name: 'Lemon Balm',
          image: 'https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&w=600&q=80',
          description: 'Citrus-scented leaves with soothing aroma.',
          cost: '$11',
        },
        {
          name: 'Eucalyptus',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
          description: 'Refreshing silvery foliage with crisp scent.',
          cost: '$19',
        },
      ],
    },
    {
      category: 'Medicinal Plants',
      plants: [
        {
          name: 'Aloe Vera',
          image: 'https://images.unsplash.com/photo-1509423350716-9f20460e6d56?auto=format&fit=crop&w=600&q=80',
          description: 'Soothing gel leaves and easy succulent care.',
          cost: '$14',
        },
        {
          name: 'Chamomile',
          image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
          description: 'Delicate daisy-like flowers used for tea.',
          cost: '$13',
        },
        {
          name: 'Basil',
          image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=600&q=80',
          description: 'Classic culinary and herbal green plant.',
          cost: '$10',
        },
        {
          name: 'Echinacea',
          image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80',
          description: 'Hardy flowering herb suited to sunny spots.',
          cost: '$16',
        },
        {
          name: 'Ginger',
          image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
          description: 'Tropical root plant with lush green stalks.',
          cost: '$17',
        },
        {
          name: 'Peppermint',
          image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
          description: 'Cooling aromatic herb with vibrant leaves.',
          cost: '$11',
        },
      ],
    },
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
          description: 'Toleration for low light and minimal watering.',
          cost: '$20',
        },
        {
          name: 'Spider Plant',
          image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80',
          description: 'Arching green-and-white leaves with offshoots.',
          cost: '$15',
        },
        {
          name: 'Peace Lily',
          image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
          description: 'Glossy dark leaves and white blooms.',
          cost: '$22',
        },
        {
          name: 'Boston Fern',
          image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?auto=format&fit=crop&w=600&q=80',
          description: 'Lush feathery fronds for humid spaces.',
          cost: '$18',
        },
        {
          name: 'Rubber Plant',
          image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
          description: 'Bold burgundy-green leaves for indoor decor.',
          cost: '$24',
        },
        {
          name: 'Pothos',
          image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&w=600&q=80',
          description: 'Trailing vine that thrives in many conditions.',
          cost: '$14',
        },
      ],
    },
  ];

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <div onClick={onHomeClick} style={{ cursor: 'pointer' }}>
          <strong>Paradise Nursery</strong>
        </div>
        <div className="nav-links">
          <button onClick={onHomeClick}>Home</button>
          <button onClick={() => setShowCart(false)}>Plants</button>
          <button onClick={() => setShowCart(true)}>Cart ({totalQuantity})</button>
        </div>
      </nav>

      {!showCart ? (
        <div className="categories-container">
          {plantsArray.map((categoryObj) => (
            <div key={categoryObj.category} style={{ marginBottom: '2rem' }}>
              <h2>{categoryObj.category}</h2>
              <div className="plants-grid">
                {categoryObj.plants.map((plant) => {
                  const isAdded = Boolean(addedToCart[plant.name]);
                  return (
                    <div key={plant.name} className="plant-card">
                      <img src={plant.image} alt={plant.name} />
                      <h3>{plant.name}</h3>
                      <p>{plant.description}</p>
                      <p><strong>{plant.cost}</strong></p>
                      <button
                        disabled={isAdded}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {isAdded ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
