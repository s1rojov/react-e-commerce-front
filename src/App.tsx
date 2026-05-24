import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Admin from "./pages/admin";
import Dashboard from "./pages/admin/dashboard";
import Products from "./pages/admin/product";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Admin ichma-ich (Nested) routeri */}
        <Route path="/admin" element={<Admin />}>
          {/* /admin bo'lganda defaut holatda Dashboard ochiladi */}
          <Route index element={<Dashboard />} />
          {/* /admin/products bo'lganda Products ochiladi */}
          <Route path="products" element={<Products />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
