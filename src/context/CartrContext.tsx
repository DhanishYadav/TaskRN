import React, { createContext, useReducer, ReactNode } from "react";
import { cartReducer } from "./cartReducer";
import { CartItem, Product } from "../types";

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Product) => void;
  remove: (id: string) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
}

export const CartContext = createContext<CartContextType>({} as CartContextType);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart: (p) => dispatch({ type: "ADD_TO_CART", payload: p }),
        remove: (id) => dispatch({ type: "REMOVE_FROM_CART", payload: id }),
        increase: (id) => dispatch({ type: "INCREASE_QTY", payload: id }),
        decrease: (id) => dispatch({ type: "DECREASE_QTY", payload: id }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};