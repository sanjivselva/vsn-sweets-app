// src/lib/CartContext.tsx
'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';

export interface Product { id: number; nameTamil: string; nameEnglish: string; price: number; image: string; }
export interface CartItem extends Product { quantity: number; }

type CartState = { items: CartItem[]; };
type CartAction = { type: 'ADD_TO_CART'; payload: Product } | { type: 'REMOVE_FROM_CART'; payload: number } | { type: 'INCREMENT'; payload: number } | { type: 'DECREMENT'; payload: number };

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) return { ...state, items: state.items.map(item => item.id === action.payload.id ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item) };
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART': return { ...state, items: state.items.filter(item => item.id !== action.payload) };
    case 'INCREMENT': return { ...state, items: state.items.map(item => item.id === action.payload ? { ...item, quantity: Math.min(item.quantity + 1, 10) } : item) };
    case 'DECREMENT': return { ...state, items: state.items.map(item => item.id === action.payload && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item) };
    default: return state;
  }
};

const CartContext = createContext<{
  state: CartState; addToCart: (product: Product) => void; removeFromCart: (id: number) => void;
  incrementQuantity: (id: number) => void; decrementQuantity: (id: number) => void;
  cartTotal: number; cartItemsCount: number;
} | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  useEffect(() => { try { const stored = localStorage.getItem('vsn-cart'); if (stored) dispatch({ type: 'ADD_TO_CART', payload: JSON.parse(stored) }); } catch (e) { console.error(e); } }, []);
  useEffect(() => { try { localStorage.setItem('vsn-cart', JSON.stringify(state.items)); } catch (e) { console.error(e); } }, [state.items]);

  const addToCart = (product: Product) => dispatch({ type: 'ADD_TO_CART', payload: product });
  const removeFromCart = (id: number) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });
  const incrementQuantity = (id: number) => dispatch({ type: 'INCREMENT', payload: id });
  const decrementQuantity = (id: number) => dispatch({ type: 'DECREMENT', payload: id });

  const cartTotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0);
  const cartItemsCount = state.items.reduce((total, item) => total + item.quantity, 0);

  return <CartContext.Provider value={{ state, addToCart, removeFromCart, incrementQuantity, decrementQuantity, cartTotal, cartItemsCount }}>{children}</CartContext.Provider>;
};

export const useCart = () => { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used within a CartProvider'); return context; };