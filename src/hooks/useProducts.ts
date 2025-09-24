import { useEffect, useReducer } from "react";
import { getProducts } from "../api/products";   // función (valor real)
import type { Product } from "../api/products";  // tipo


type State = {
  loading: boolean;
  error: string | null;
  products: Product[];
};

type Action =
  | { type: "FETCH_START" }
  | { type: "FETCH_SUCCESS"; payload: Product[] }
  | { type: "FETCH_ERROR"; payload: string }
  | { type: "ADD"; payload: Product }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { loading: false, error: null, products: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD":
      return { ...state, products: [action.payload, ...state.products] };
    case "UPDATE":
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case "DELETE":
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
}

export function useProducts() {
  const [state, dispatch] = useReducer(reducer, {
    loading: false,
    error: null,
    products: [],
  });

  useEffect(() => {
    (async () => {
      dispatch({ type: "FETCH_START" });
      try {
        const data = await getProducts();
        dispatch({ type: "FETCH_SUCCESS", payload: data });
      } catch (err: unknown) {
        dispatch({ type: "FETCH_ERROR", payload: err instanceof Error ? err.message : "Error desconocido" });
      }
    })();
  }, []);

  return { state, dispatch };
}