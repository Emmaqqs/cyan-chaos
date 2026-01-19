import { persistentMap } from '@nanostores/persistent';
import { map } from 'nanostores';

export interface CartItem {
    id: string | number;
    nombre: string;
    precio: number;
    imagen_url: string;
    quantity: number;
}

// Map key = product.id, value = CartItem
export const cart = persistentMap<Record<string, CartItem>>(
    'herbolaria-cart:',
    {},
    {
        encode: JSON.stringify,
        decode: JSON.parse,
    }
);
// export const cart = map<Record<string, CartItem>>({});

export const addItem = (product: Omit<CartItem, 'quantity'>) => {
    const existing = cart.get()[product.id];
    if (existing) {
        cart.setKey(product.id.toString(), {
            ...existing,
            quantity: existing.quantity + 1
        });
    } else {
        cart.setKey(product.id.toString(), {
            ...product,
            quantity: 1
        });
    }
};

export const increaseItem = addItem; // Alias for clarity

export const decreaseItem = (id: string | number) => {
    const existing = cart.get()[id];
    if (existing && existing.quantity > 1) {
        cart.setKey(id.toString(), {
            ...existing,
            quantity: existing.quantity - 1
        });
    } else {
        // If 1, remove it
        cart.setKey(id.toString(), undefined);
    }
};

export const removeItem = (id: string | number) => {
    cart.setKey(id.toString(), undefined);
};

export const clearCart = () => {
    cart.set({});
};
