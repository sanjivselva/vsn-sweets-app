// src/components/Navbar.tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { useState } from 'react';

const Navbar = () => {
    const { cartItemsCount } = useCart();
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 flex justify-between items-center py-4">
                <Link href="/" className="text-2xl font-bold text-gray-800">VSN Savouries & Sweets</Link>
                <div className="hidden md:flex space-x-6 items-center">
                    <Link href="/" className={`text-gray-600 hover:text-amber-600 ${pathname === '/' ? 'text-amber-600 font-semibold' : ''}`}>Home</Link>
                    <Link href="/track" className={`text-gray-600 hover:text-amber-600 ${pathname === '/track' ? 'text-amber-600 font-semibold' : ''}`}>Track Order</Link>
                    <Link href="/cart" className={`flex items-center text-gray-600 hover:text-amber-600 ${pathname === '/cart' ? 'text-amber-600 font-semibold' : ''}`}>
                        <ShoppingCart className="w-5 h-5 mr-1" /> Cart
                        {cartItemsCount > 0 && <span className="ml-1 bg-amber-600 text-white text-xs rounded-full px-2 py-0.5">{cartItemsCount}</span>}
                    </Link>
                </div>
                <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle mobile menu">{isMobileMenuOpen ? <X /> : <Menu />}</button>
            </div>
            {isMobileMenuOpen && (<div className="md:hidden bg-white border-t px-4 py-2 space-y-2"><Link href="/" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>Home</Link><Link href="/track" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>Track Order</Link><Link href="/cart" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>Cart ({cartItemsCount})</Link></div>)}
        </nav>
    );
};

export default Navbar;