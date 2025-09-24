import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import NewProduct from "./pages/NewProduct";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Gestión de Productos</h1>
        <nav>
          <Link to="/" className="mr-4">Inicio</Link>
          <Link to="/nuevo">Añadir</Link>
        </nav>
      </header>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nuevo" element={<NewProduct />} />
        </Routes>
      </main>
    </div>
  );
}
