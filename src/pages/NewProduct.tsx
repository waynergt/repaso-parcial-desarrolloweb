import { useNavigate } from "react-router-dom";
import { createProduct, type Product } from "../api/products";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../hooks/useProducts";

export default function NewProduct() {
  const navigate = useNavigate();
  const { dispatch } = useProducts();

  const handleCreate = async (product: Product) => {
    const newProduct = await createProduct(product);
    dispatch({ type: "ADD", payload: newProduct });
    navigate("/");
  };

  return (
    <div>

      <ProductForm onSubmit={handleCreate} />
    </div>
  );
}
