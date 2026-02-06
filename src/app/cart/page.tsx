// src/app/cart/page.tsx
'use client';
import { useCart } from '@/lib/CartContext';
import CartItem from '@/components/CartItem';
import CheckoutModal from '@/components/CheckoutModal';
import { useState } from 'react';

export default function CartPage() {
    const { state, cartTotal } = useCart();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
            {state.items.length === 0 ? (<p className="text-center text-gray-500">Your cart is empty.</p>) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {state.items.map(item => (<CartItem key={item.id} item={item} />))}
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm h-fit">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="flex justify-between text-lg font-semibold border-t pt-4">
                            <span>Total:</span>
                            <span>₹{cartTotal.toFixed(2)}</span>
                        </div>
                        <button onClick={() => setIsModalOpen(true)} className="w-full mt-6 bg-amber-600 text-white font-bold py-3 rounded-lg hover:bg-amber-700 transition-colors">Proceed to Checkout</button>
                    </div>
                </div>
            )}
            <CheckoutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} total={cartTotal} />
        </main>
    );
}