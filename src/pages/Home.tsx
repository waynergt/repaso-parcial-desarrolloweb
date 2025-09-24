import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductTable from "../components/ProductTable";
import Modal from "../components/Modal";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { updateProduct, deleteProduct, type Product } from "../api/products";

export default function Home() {
  const { state, dispatch } = useProducts();
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  if (state.loading) return <Loader />;
  if (state.error) return <p className="text-red-600">{state.error}</p>;

  const handleUpdate = async (product: Product) => {
    if (!product.id) return;
    dispatch({ type: "UPDATE", payload: product }); // optimistic
    await updateProduct(product.id, product);
    setEditProduct(null);
  };

  const handleDelete = async (id: number) => {
    dispatch({ type: "DELETE", payload: id }); // optimistic
    await deleteProduct(id);
    setDeleteId(null);
  };

  return (
    <div>
      <ProductTable
        products={state.products}
        onEdit={setEditProduct}
        onDelete={setDeleteId}
      />

      {/* Modal Editar */}
      <Modal isOpen={!!editProduct} onClose={() => setEditProduct(null)}>
        <h2 className="text-xl mb-4">Editar producto</h2>
        {editProduct && (
          <ProductForm initial={editProduct} onSubmit={handleUpdate} />
        )}
      </Modal>

      {/* Modal Eliminar */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)}>
        <h2 className="text-xl mb-4">¿Eliminar producto?</h2>
        <div className="flex gap-2">
          <button
            onClick={() => handleDelete(deleteId!)}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Sí
          </button>
          <button
            onClick={() => setDeleteId(null)}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            No
          </button>
        </div>
      </Modal>
    </div>
  );
}
