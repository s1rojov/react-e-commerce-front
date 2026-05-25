import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import Admin from './pages/admin';
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/product';
import Login from './pages/auth/login'; // Login import qilindi
import Register from './pages/auth/register'; // Register import qilindi

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Saytning ochiq qismlari */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin yopiq qismi (Ichma-ich routing) */}
        <Route path="/admin" element={<Admin />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
