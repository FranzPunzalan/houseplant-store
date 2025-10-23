import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increase, decrease, removeItem } from '../feature/cartSlice';
import { Link } from 'react-router-dom';
import './Cart';


const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalQuantity = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>No plants in your cart.</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>${item.price}</p>

              <div className="cart-controls">
                <button onClick={() => dispatch(decrease(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increase(item.id))}>+</button>
              </div>

              <button onClick={() => dispatch(removeItem(item.id))} className="delete">Delete</button>
            </div>
          ))}

          <h3>Total Plants: {totalQuantity}</h3>
          <h3>Total Cost: ${totalPrice.toFixed(2)}</h3>

          <div className="cart-buttons">
            <button onClick={() => alert('Checkout Coming Soon!')}>Checkout</button>
            <Link to="/products">
              <button>Continue Shopping</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
