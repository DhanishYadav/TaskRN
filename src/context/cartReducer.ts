import { CartItem, Product } from "../types";

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "INCREASE_QTY"; payload: string }
  | { type: "DECREASE_QTY"; payload: string };

export const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case "ADD_TO_CART":
      const exists = state.find((i) => i.id === action.payload.id);
      if (exists)
        return state.map((i) =>
          i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      return [...state, { ...action.payload, quantity: 1 }];

    case "REMOVE_FROM_CART":
      return state.filter((i) => i.id !== action.payload);

    case "INCREASE_QTY":
      return state.map((i) =>
        i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
      );

    case "DECREASE_QTY":
      return state.map((i) =>
        i.id === action.payload && i.quantity > 1
          ? { ...i, quantity: i.quantity - 1 }
          : i
      );

    default:
      return state;
  }
};