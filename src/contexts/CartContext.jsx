import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const FREE_DELIVERY_THRESHOLD = 500;
const STANDARD_DELIVERY_FEE = 50;

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // Initialize from LocalStorage so data persists on refresh
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('localCart');
        const parsed = savedCart ? JSON.parse(savedCart) : [];

        // Helper check for customization support
        const checkCustomizable = (item) => {
            if (item.option_groups && Array.isArray(item.option_groups) && item.option_groups.length > 0) return true;
            if (item.slug === "fermented-vegetables") return true;
            if (Array.isArray(item.selectedCustomizations)) return true;
            return false;
        };

        // Sanitize and merge any duplicate "-none-..." items into a single stable cartItemId
        const normalized = [];
        for (const item of parsed) {
            const isCustomizable = checkCustomizable(item);
            const hasCustomizations = item.selectedCustomizations && item.selectedCustomizations.length > 0;

            let cartItemId = item.cartItemId;
            if (isCustomizable) {
                if (hasCustomizations) {
                    const sortedCustomizations = [...item.selectedCustomizations].sort().join('|');
                    cartItemId = `${item.id}-${sortedCustomizations}`;
                } else {
                    // Stable ID for customizable items with no selections
                    cartItemId = `${item.id}-none`;
                }
            } else {
                // Stable ID for standard items
                cartItemId = `${item.id}-`;
            }

            const existingIndex = normalized.findIndex((i) => i.cartItemId === cartItemId);
            if (existingIndex > -1) {
                normalized[existingIndex] = {
                    ...normalized[existingIndex],
                    quantity: normalized[existingIndex].quantity + (item.quantity || 1),
                };
            } else {
                normalized.push({ ...item, cartItemId });
            }
        }
        return normalized;
    });

    const [scheduledDelivery, setScheduledDelivery] = useState(() => {
        const savedSchedule = localStorage.getItem('localSchedule');
        return savedSchedule ? JSON.parse(savedSchedule) : null;
    });

    const [createdOrderId, setCreatedOrderIdState] = useState(() => {
        return localStorage.getItem('createdOrderId') || null;
    });

    const setCreatedOrderId = useCallback((id) => {
        setCreatedOrderIdState(id);
        if (id) {
            localStorage.setItem('createdOrderId', id);
        } else {
            localStorage.removeItem('createdOrderId');
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('localCart', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        if (scheduledDelivery) {
            localStorage.setItem('localSchedule', JSON.stringify(scheduledDelivery));
        } else {
            localStorage.removeItem('localSchedule');
        }
    }, [scheduledDelivery]);

    const isProductCustomizable = (product) => {
        if (product.option_groups && Array.isArray(product.option_groups) && product.option_groups.length > 0) {
            return true;
        }
        if (product.slug === "fermented-vegetables" || Array.isArray(product.selectedCustomizations)) {
            return true;
        }
        return false;
    };

    const getCartItemId = (product) => {
        const isCustomizable = isProductCustomizable(product);
        const customizations = product.selectedCustomizations || [];

        if (isCustomizable) {
            if (customizations.length > 0) {
                const sortedCustomizations = [...customizations].sort().join('|');
                return `${product.id}-${sortedCustomizations}`;
            } else {
                // Stable ID so adding a dish without choosing options merges quantity (#34 fix)
                return `${product.id}-none`;
            }
        } else {
            // Standard product gets a stable identifier
            return `${product.id}-`;
        }
    };

    const addToCart = (product) => {
        const cartItemId = getCartItemId(product);
        const productWithCartId = { ...product, cartItemId };
        setCart((prev) => {
            if (product.stock_status === "out_of_stock" || (product.stock_quantity !== undefined && product.stock_quantity !== null && product.stock_quantity <= 0)) {
                return prev;
            }
            if (product.stock_quantity !== undefined && product.stock_quantity !== null) {
                const totalQuantityInCart = prev
                    .filter((item) => item.id === product.id)
                    .reduce((sum, item) => sum + item.quantity, 0);
                if (totalQuantityInCart + 1 > product.stock_quantity) {
                    return prev;
                }
            }
            const existing = prev.find((item) => item.cartItemId === cartItemId);
            if (existing) {
                return prev.map((item) =>
                    item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...productWithCartId, quantity: 1 }];
        });
        return cartItemId;
    };

    const updateQuantity = (cartItemId, amount) => {
        setCart((prev) => {
            const targetItem = prev.find((item) => item.cartItemId === cartItemId);
            if (!targetItem) return prev;
            if (amount > 0) {
                if (targetItem.stock_quantity !== undefined && targetItem.stock_quantity !== null) {
                    const totalQuantityInCart = prev
                        .filter((item) => item.id === targetItem.id)
                        .reduce((sum, item) => sum + item.quantity, 0);
                    if (totalQuantityInCart + amount > targetItem.stock_quantity) {
                        return prev;
                    }
                }
            }
            return prev.map((item) =>
                item.cartItemId === cartItemId ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
            );
        });
    };

    // this function is used to remove a product from the cart
    const removeFromCart = (cartItemId) => {
        setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
    };

    // Logic to calculate sub total
    const totalCost = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const deliveryFee = cart.length === 0 || totalCost > FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE;

    // this function is used to clear the cart
    const clearCart = useCallback(() => {
        setCart([]);
        setCreatedOrderId(null);
        localStorage.removeItem('createdOrderDetails');
        localStorage.removeItem('createdOrderCheckoutToken');
    }, [setCreatedOrderId]);

    return (
        <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, totalCost, deliveryFee, freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD, scheduledDelivery, setScheduledDelivery, createdOrderId, setCreatedOrderId }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);