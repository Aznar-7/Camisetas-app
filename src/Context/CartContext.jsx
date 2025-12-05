import React from 'react'
import { createContext, useState, useContext, useEffect } from "react";

const CartContext = createContext();

//componente proveedor (el que envolverá la app)
export const CartProvider = ({ children }) => {
    // Leer de localStorage de forma segura y asegurar que siempre sea un array
    const loadInitialCart = () => {
        try {
            const raw = localStorage.getItem('cart');
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    };

    const [cart, setCart] = useState(loadInitialCart);
    const [isCartOpen, setIsCartOpen] = useState(false);


    // Guardar el carrito en el localStorage cada vez que cambie
    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch {
            // ignore
        }
    }, [cart]);

    // Función para agregar un producto al carrito
    const addToCart = (item) => {
        setCart((prevCart) => {
            // Verificamos si el item ya está en el carrito con ese ID y ese TALLE
            const itemExist = prevCart.find(
                (i) => i.id === item.id && i.selectedSize === item.selectedSize
            );

            // Si existe sumamos uno a la cantidad
            if (itemExist) {
                return prevCart.map((i) =>
                    i.id === item.id && i.selectedSize === item.selectedSize
                        ? { ...i, quantity: (Number(i.quantity) || 0) + 1 }
                        : i
                );
            } else {
                // Si no existe lo agregamos al carrito con cantidad 1
                return [...prevCart, { ...item, quantity: 1 }];
            }
        });
    };

    // Función para eliminar un producto del carrito
    const removeFromCart = (id, size) => {
        setCart((prevCart) => prevCart.filter((item) => !(item.id === id && item.selectedSize === size)));
    };

    // Función para limpiar el carrito
    const clearCart = () => {
        setCart([]);
    };

    // Calcular el total (precio) de forma robusta
    const getTotalPrice = () => {
        return (cart || []).reduce((acc, item) => {
            const price = Number(item?.price) || 0;
            const qty = Number(item?.quantity) || 0;
            return acc + price * qty;
        }, 0);
    };

    // Calcular cantidad total de items (para el numerito rojo del navbar)
    const getTotalItems = () => {
        return (cart || []).reduce((acc, item) => acc + (Number(item?.quantity) || 0), 0);
    };

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    const closeCart = () => {
        setIsCartOpen(false);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                getTotalPrice,
                getTotalItems,
                isCartOpen,
                toggleCart,
                closeCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

//hook para usar el contexto
export const useCart = () => useContext(CartContext)
