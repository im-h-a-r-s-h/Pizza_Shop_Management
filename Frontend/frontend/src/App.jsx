import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import ProductList from './components/ProductList/ProductList';
import Cart from './components/Cart/Cart';
import Orders from './components/Orders/Orders';

export default function App() {

  const [page,setPage]=useState('home');

  return (
    <>
      <Navbar setPage={setPage}/>

      {page==='home' && <ProductList/>}
      {page==='cart' && <Cart/>}
      {page==='orders' && <Orders/>}
    </>
  );
}
