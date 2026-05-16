import { useEffect, useState } from 'react';

export default function Cart(){

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  const load = () => {
    fetch('http://localhost:8080/api/cart')
      .then(r => r.json())
      .then(setCart);

    fetch('http://localhost:8080/api/products')
      .then(r => r.json())
      .then(setProducts);
  };

  useEffect(() => {
    load();
  }, []);

  const getProduct = (id) => {
    return products.find(p => p.id === id) || {};
  };

  const total = cart.reduce((sum, c) => {
    const p = getProduct(c.productId);
    return sum + (Number(p.price) || 0) * (c.quantity || 0);
  }, 0);

  const placeOrder = () => {
    fetch('http://localhost:8080/api/order/place', { method: 'POST' })
      .then(() => load());
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>

      {/* FIXED TITLE */}
      <h2>🛒 Cart</h2>

      {cart.length === 0 && (
        <p>No items in cart</p>
      )}

      {cart.map(c => {
        const p = getProduct(c.productId);

        return (
          <div
            key={c.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              background: 'white',
              padding: '12px',
              margin: '10px 0',
              borderRadius: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
            }}
          >
            <div>{p.name || "Product"}</div>

            <div>Qty: {c.quantity || 0}</div>

            {/* FIXED PRICE */}
            <div>₹{Number(p.price) || 0}</div>
          </div>
        );
      })}

      {/* FIXED TOTAL */}
      <h3>Total: ₹{total}</h3>

      <button
        onClick={placeOrder}
        style={{
          width: '100%',
          padding: '10px',
          background: '#2874f0',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer'
        }}
      >
        Place Order
      </button>

    </div>
  );
}