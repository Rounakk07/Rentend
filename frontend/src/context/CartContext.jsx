import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();

  const [cart, setCart] = useState({
    items: [],
    totalMonthlyRent: 0,
    totalSecurityDeposit: 0,
    estimatedFirstMonthPayable: 0,
    itemCount: 0
  });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      // Local fallback for guest user if not yet logged in
      const guestCart = localStorage.getItem('rentease_guest_cart');
      if (guestCart) {
        try {
          setCart(JSON.parse(guestCart));
        } catch (e) {
          console.error(e);
        }
      } else {
        setCart({ items: [], totalMonthlyRent: 0, totalSecurityDeposit: 0, estimatedFirstMonthPayable: 0, itemCount: 0 });
      }
      return;
    }

    try {
      setLoading(true);
      const res = await api.get('/cart');
      if (res.data.success) {
        setCart(res.data.data);
      }
    } catch (err) {
      console.error('Failed to fetch cart', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, duration = 3, quantity = 1) => {
    if (!isAuthenticated) {
      addToast('Please log in or create an account to start renting items!', 'info');
      return { requireLogin: true };
    }

    try {
      const res = await api.post('/cart/items', { productId, duration, quantity });
      if (res.data.success) {
        setCart(res.data.data);
        addToast('Item added to your rental cart!', 'success');
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not add item to cart';
      addToast(msg, 'error');
      return { success: false, message: msg };
    }
  };

  const updateCartItem = async (itemId, { duration, quantity }) => {
    try {
      const res = await api.put(`/cart/items/${itemId}`, { duration, quantity });
      if (res.data.success) {
        setCart(res.data.data);
        addToast('Cart updated', 'success');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not update cart';
      addToast(msg, 'error');
    }
  };

  const removeCartItem = async (itemId) => {
    try {
      const res = await api.delete(`/cart/items/${itemId}`);
      if (res.data.success) {
        setCart(res.data.data);
        addToast('Item removed from cart', 'info');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not remove item';
      addToast(msg, 'error');
    }
  };

  const clearCart = async () => {
    try {
      await api.delete('/cart');
      setCart({ items: [], totalMonthlyRent: 0, totalSecurityDeposit: 0, estimatedFirstMonthPayable: 0, itemCount: 0 });
    } catch (err) {
      console.error('Failed to clear cart', err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateCartItem,
        removeCartItem,
        clearCart,
        refreshCart: fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
