import { useEffect,useState } from 'react';

export default function Orders(){

  const [orders,setOrders]=useState([]);

  useEffect(()=>{
    fetch('http://localhost:8080/api/order/history')
      .then(r=>r.json())
      .then(setOrders);
  },[]);

  return(
    <div style={{padding:'20px'}}>
      <h2>Order History</h2>

      {orders.map(o=>(
        <div key={o.id} style={{
          background:'white',
          padding:'10px',
          margin:'10px 0'
        }}>
          Product ID: {o.productId} | Qty: {o.quantity} | ?{o.price}
        </div>
      ))}
    </div>
  );
}
