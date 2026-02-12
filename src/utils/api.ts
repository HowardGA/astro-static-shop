import type { Category, Product } from "../interface/api.response";

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch('https://fakestoreapi.com/products');
  return res.json();
}

export const fetchCategories = async (): Promise<string[]> => {
  const res = await fetch('https://fakestoreapi.com/products/categories');
  return res.json();
}

export const fetchProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}
