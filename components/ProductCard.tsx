import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../data/products';
import { useCartStore } from '../store/cartStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const [isAdded, setIsAdded] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card-hover group"
    >
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-t-2xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {product.featured && (
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full gradient-primary text-white text-xs font-semibold">
              Featured
            </div>
          )}
          
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/30"
            onClick={(e) => {
              e.preventDefault();
              // Add to wishlist functionality
            }}
          >
            <Heart className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="p-6">
          <div className="text-sm text-primary-light mb-2">{product.category}</div>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-light transition-colors">
            {product.name}
          </h3>
          <p className="text-white/60 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gradient">
              KES {product.price.toLocaleString()}
            </div>
            
            <motion.button
              onClick={handleAddToCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full flex items-center space-x-2 transition-all ${
                isAdded
                  ? 'bg-green-500 text-white'
                  : 'gradient-primary text-white hover:shadow-lg'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm font-medium">
                {isAdded ? 'Added!' : 'Add'}
              </span>
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
