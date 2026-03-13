import { createContext, useContext, useReducer, type JSX } from 'react';
import type { CartItem, Product } from '../types';

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; newQuantity: number } };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useAppWithCartContext must be used within AppWithCartProvider');
  }
  return context;
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find((p) => p.product.id === action.payload.product.id);
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((p) =>
            p.product.id === action.payload.product.id
              ? { ...p, quantity: p.quantity + action.payload.quantity }
              : p
          ),
          totalItems: state.totalItems + action.payload.quantity,
          totalPrice: state.totalPrice + action.payload.quantity * action.payload.product.price,
        };
      }
      
      return {
        ...state,
        items: [...state.items, { id: action.payload.product.id, product: action.payload.product, quantity: action.payload.quantity }],
        totalItems: state.totalItems + action.payload.quantity,
        totalPrice: state.totalPrice + action.payload.quantity * action.payload.product.price,
      };
    }

    case 'REMOVE_ITEM': {
      const removed = state.items.find((p) => p.id === action.payload.productId);
      if (!removed) return state;
      const price = removed.product.price * removed.quantity;
      return {
        ...state,
        items: state.items.filter((p) => p.id !== action.payload.productId),
        totalItems: state.totalItems - removed.quantity,
        totalPrice: state.totalPrice - price,
      };
    }

    case 'UPDATE_QUANTITY': {
      const updated = state.items.find((p) => p.id === action.payload.productId);
      if (!updated || updated.quantity <= 0) return state;
      const price = updated.product.price * updated.quantity;
      return {
        ...state,
        items: state.items.map((p) =>
          p.id === action.payload.productId
            ? { ...p, quantity: action.payload.newQuantity }
            : p
        ),
        totalItems: state.totalItems - updated.quantity + action.payload.newQuantity,
        totalPrice: state.totalPrice - price + action.payload.newQuantity * updated.product.price,
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: JSX.Element }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  });

  return (
    <CartContext value={{ state, dispatch }}>
      {children}
    </CartContext>
  );
}

export default CartProvider;
