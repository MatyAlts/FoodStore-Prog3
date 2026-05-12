import type { CartItem } from "../types/product";

// Guarda el carrito completo
export const saveCart = (carrito: CartItem[]) => {
  localStorage.setItem("productos", JSON.stringify(carrito));
};
// Obtiene el carrito (o un arreglo vacío si no hay nada)
export const getCart = (): CartItem[] => {
  const data = localStorage.getItem("productos");
  return data ? JSON.parse(data) : [];
};
// Limpia el carrito
export const clearCart = () => {
  localStorage.removeItem("productos");
};
