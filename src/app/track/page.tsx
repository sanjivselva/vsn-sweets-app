// src/app/track/page.tsx
import { Check, Package, Truck, Home } from 'lucide-react';

const TrackPage = () => {
    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Track Your Order</h1>
            <div className="max-w-2xl mx-auto">
                <p className="text-center text-gray-600 mb-8">Order #VSN12345</p>
                <div className="relative">
                    <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-gray-300"></div>
                    <div className="space-y-8">
                        <div className="flex items-center">
                            <div className="bg-green-500 text-white p-3 rounded-full z-10"><Check size={24} /></div>
                            <div className="ml-4">
                                <p className="font-semibold">Order Placed</p>
                                <p className="text-sm text-gray-500">Your order has been received.</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="bg-green-500 text-white p-3 rounded-full z-10"><Package size={24} /></div>
                            <div className="ml-4">
                                <p className="font-semibold">Processing</p>
                                <p className="text-sm text-gray-500">We are preparing your items.</p>
                            </div>
                        </div>
                        <div className="flex items-center opacity-50">
                            <div className="bg-gray-300 text-white p-3 rounded-full z-10"><Truck size={24} /></div>
                            <div className="ml-4">
                                <p className="font-semibold">Shipped</p>
                                <p className="text-sm text-gray-500">Your order is on the way.</p>
                            </div>
                        </div>
                         <div className="flex items-center opacity-50">
                            <div className="bg-gray-300 text-white p-3 rounded-full z-10"><Home size={24} /></div>
                            <div className="ml-4">
                                <p className="font-semibold">Delivered</p>
                                <p className="text-sm text-gray-500">Order has been delivered.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default TrackPage;