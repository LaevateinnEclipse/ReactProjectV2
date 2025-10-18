// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Navbar';
import ProductsPage from './ProductsPage';
import CartPage from './CartPage';

const App = () => {
  return (
    <div className="app">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Navigate to="/products" />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </div>
  );
};

export default App;
