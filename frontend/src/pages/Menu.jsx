import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { menuAPI } from '../api';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        setError('');
        const items = await menuAPI.getAll();
        setMenuItems(items);
      } catch (err) {
        setError('Failed to load data');
        console.error('Menu fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    // Check if token exists
    const token = localStorage.getItem('foodapp_token');
    if (!token) {
      navigate('/login');
      return;
    }

    fetchMenu();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('foodapp_token');
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading menu...</div>;
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>🍔 Food Menu</h1>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {error && <div className="error-container">{error}</div>}

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="item-footer">
              <span className="price">${item.price.toFixed(2)}</span>
              <span className="category">{item.category}</span>
            </div>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>

      {menuItems.length === 0 && !error && (
        <div className="empty-menu">No menu items available</div>
      )}
    </div>
  );
};

export default Menu;
