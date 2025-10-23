// src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <div style={styles.headerWrapper}>
      <header style={styles.header}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/products" style={styles.link}>Products</Link>
        <Link to="/cart" style={styles.link}>
          🛒 Cart ({totalQuantity})
        </Link>
      </header>
    </div>
  );
};

const styles = {
  headerWrapper: {
    width: '100vw',
    background: 'transparent',
    display: 'flex',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#2e7d32',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    minWidth: 360,
    maxWidth: 900,
    width: '100%',
    borderRadius: 0,
    padding: '15px 0',
    margin: '20px auto',
    boxSizing: 'border-box',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    margin: '0 30px',
  }
};

export default Header;
