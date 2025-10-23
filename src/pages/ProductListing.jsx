// src/pages/ProductListing.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../feature/cartSlice';
import '../pages/ProductListing';

const sampleProducts = [
  { id: 1, name: 'Aloe Vera', price: 10, category: 'Succulent', image: 'src/pages/Plants/aloe_leaf.jpg' },
  { id: 2, name: 'Snake Plant', price: 15, category: 'Succulent', image: 'src/pages/Plants/snek.jpeg' },
  { id: 3, name: 'Fern', price: 12, category: 'Leafy', image: 'src/pages/Plants/fern-fossil-01-701x416.jpg' },
  { id: 4, name: 'Peace Lily', price: 18, category: 'Flowering', image: 'src/pages/Plants/lily.jpg' },
  { id: 5, name: 'Cactus', price: 8, category: 'Succulent', image: 'src/pages/Plants/cactus.jpg' },
  { id: 6, name: 'Pothos', price: 14, category: 'Leafy', image: 'src/pages/Plants/pothos.jpg' },
];

const ProductListing = () => {
  const dispatch = useDispatch();
  const [added, setAdded] = useState({});
  
  const handleAdd = (plant) => {
    dispatch(addItem({ ...plant, quantity: 1 }));
    setAdded({ ...added, [plant.id]: true });
  };

  const categories = [...new Set(sampleProducts.map(p => p.category))];

  
  return (
    <div className="product-page">
      {categories.map(cat => (
        <div key={cat} className="category-block">
          <h2>{cat}</h2>
          <div className="product-grid">
            {sampleProducts.filter(p => p.category === cat).map(plant => (
              <div key={plant.id} className="product-card">
                <img src={plant.image} alt={plant.name} />
                <h3>{plant.name}</h3>
                <p>${plant.price}</p>
                <button
                  disabled={added[plant.id]}
                  onClick={() => handleAdd(plant)}
                >
                  {added[plant.id] ? 'Added' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
