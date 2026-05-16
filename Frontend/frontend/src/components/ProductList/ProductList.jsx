import { useEffect, useState } from 'react';

export default function ProductList() {

  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [sort, setSort] = useState('NONE');

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(r => r.json())
      .then(setProducts)
      .catch(err => console.log(err));
  }, []);

  // FILTER
  const filtered = products.filter(p => {
    if (filter === 'ALL') return true;
    return p.category === filter;
  });

  // SORT
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'LOW') return (a.price || 0) - (b.price || 0);
    if (sort === 'HIGH') return (b.price || 0) - (a.price || 0);
    return 0;
  });

  // ADD TO CART
  const addToCart = (p) => {
    fetch('http://localhost:8080/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productId: p.id,
        quantity: 1
      })
    });
  };

  return (
    <div style={{ display: 'flex', padding: '20px', fontFamily: 'Arial' }}>

      {/* SIDEBAR FILTER */}
      <div style={{
        width: '220px',
        background: '#fff',
        padding: '15px',
        borderRadius: '10px',
        height: 'fit-content',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
      }}>
        <h3>Filters</h3>

        <button onClick={() => setFilter('ALL')} style={{ margin: '5px' }}>
          All
        </button>

        <button onClick={() => setFilter('PIZZA')} style={{ margin: '5px' }}>
          Pizza
        </button>

        <button onClick={() => setFilter('DRINK')} style={{ margin: '5px' }}>
          Drinks
        </button>

        <h3>Sort</h3>

        <button onClick={() => setSort('LOW')} style={{ margin: '5px' }}>
          Low Price
        </button>

        <button onClick={() => setSort('HIGH')} style={{ margin: '5px' }}>
          High Price
        </button>
      </div>

      {/* PRODUCTS GRID */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        flex: 1,
        paddingLeft: '20px'
      }}>

        {sorted.map(p => (
          <div key={p.id} style={{
            background: 'white',
            padding: '15px',
            borderRadius: '12px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            transition: '0.2s'
          }}>

            {/* PRODUCT NAME */}
            <h3 style={{ marginBottom: '10px' }}>
              {p.name || "Product"}
            </h3>

            {/* PRICE (FIXED - NO '?') */}
            <p style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#388e3c'
            }}>
              ₹{Number(p.price) || 0}
            </p>

            {/* ADD TO CART */}
            <button
              onClick={() => addToCart(p)}
              style={{
                width: '100%',
                padding: '10px',
                background: '#fb641b',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}