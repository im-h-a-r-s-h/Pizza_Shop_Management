import './Navbar.css';

export default function Navbar({setPage}) {
  return (
    <div className='navbar'>
      <div className='logo'>Retail Ordering Website </div>

      <input className='search' placeholder='Search products...' />

      <div className='actions'>
        <button onClick={()=>setPage('home')}>Home</button>
        <button onClick={()=>setPage('cart')}>Cart</button>
        <button onClick={()=>setPage('orders')}>Orders</button>
      </div>
    </div>
  );
}
