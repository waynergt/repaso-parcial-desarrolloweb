const BASE_URL = "https://fakestoreapi.com";

export interface Product {
  id?: number;
  title: string;
  price: number;
  description: string;
  category?: string;
  image?: string;
}

export const getProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error("Error al cargar productos");
  return res.json();
};

export const createProduct = async (product: Product) => {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
};

export const updateProduct = async (id: number, product: Product) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
};

export const deleteProduct = async (id: number) => {
  const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
  return res.json();
};
