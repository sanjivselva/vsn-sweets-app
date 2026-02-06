// src/components/ProductCard.tsx
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/lib/CartContext';

const ProductCard = ({ product }: { product: Product }) => {
    const { addToCart } = useCart();
    return (
        <div className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
            <div className="aspect-square overflow-hidden">
                <Image src={product.image} alt={product.nameEnglish} width={300} height={300} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-4">
                <h3 className="font-bold text-xl text-gray-800 leading-tight">{product.nameTamil}</h3>
                <p className="text-sm text-gray-500">{product.nameEnglish}</p>
                <div className="flex items-center justify-between mt-3">
                    <span className="text-lg font-semibold text-amber-600">₹{product.price}</span>
                    <button onClick={() => addToCart(product)} className="bg-amber-600 text-white p-2 rounded-full hover:bg-amber-700 transition-colors" aria-label={`Add ${product.nameEnglish} to cart`}>
                        <Plus size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;