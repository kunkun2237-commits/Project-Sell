// Context/CartContext.jsx
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'LOAD_CART':
            return { items: action.payload };
        case 'ADD_ITEM':
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, qty: item.qty + 1 }
                            : item
                    )
                };
            }
            return { items: [...state.items, { ...action.payload, qty: 1 }] };
        case 'REMOVE_ITEM':
            return { items: state.items.filter(item => item.id !== action.payload) };
        case 'CHANGE_QTY':
            return {
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, qty: Math.max(0, item.qty + action.payload.amount) }
                        : item
                ).filter(item => item.qty > 0)
            };
        case 'CLEAR_CART':
            return { items: [] };
        default:
            return state;
    }
};

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    // Load cart from localStorage on component mount
    useEffect(() => {
        const savedCart = localStorage.getItem('techNestCart');
        if (savedCart) {
            try {
                const parsedCart = JSON.parse(savedCart);
                dispatch({ type: 'LOAD_CART', payload: parsedCart });
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
                dispatch({ type: 'LOAD_CART', payload: [] });
            }
        }
    }, []);

    // Save cart to localStorage whenever items change
    useEffect(() => {
        localStorage.setItem('techNestCart', JSON.stringify(state.items));
    }, [state.items]);

    const addItem = (product) => {
        dispatch({ type: 'ADD_ITEM', payload: product });
    };

    const removeItem = (id) => {
        dispatch({ type: 'REMOVE_ITEM', payload: id });
    };

    const changeQty = (id, amount) => {
        dispatch({ type: 'CHANGE_QTY', payload: { id, amount } });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const cartCount = state.items.reduce((total, item) => total + item.qty, 0);

    return (
        <CartContext.Provider value={{
            items: state.items,
            addItem,
            removeItem,
            changeQty,
            clearCart,
            cartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};