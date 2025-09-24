import { useState } from "react";
import type { Product } from "../api/products";

interface Props {
  initial?: Product;
  onSubmit: (p: Product) => void;
}

export default function ProductForm({ initial, onSubmit }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [price, setPrice] = useState(initial?.price ?? 0);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [image, setImage] = useState(initial?.image ?? "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || price <= 0) return;
    onSubmit({ ...initial, title, price, description, category, image });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {initial ? "Editar Producto" : "Nuevo Producto"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* Columna izquierda */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Título <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Ej: Camiseta deportiva"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Precio <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
              min={1}
              placeholder="Ej: 49.99"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Categoría
            </label>
            <input
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Ej: Ropa"
            />
          </div>
        </div>

        {/* Columna derecha */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              rows={4}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ej: Camiseta de algodón 100% cómoda para uso diario."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Imagen (URL)
            </label>
            <input
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
            />
            {image && (
              <img
                src={image}
                alt="Vista previa"
                className="mt-3 h-40 w-full object-contain border rounded-lg shadow-sm bg-gray-50"
              />
            )}
          </div>
        </div>

        {/* Botón ocupa toda la fila */}
        <div className="md:col-span-2">
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}