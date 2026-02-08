import React, { useState } from 'react';
import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCart, Check, ChevronLeft, Shield, Truck, RefreshCw } from 'lucide-react';
import { products, Product } from '../../data/products';
import { useCartStore } from '../../store/cartStore';

interface ProductPageProps {
  product: Product;
}

declare global {
  interface Window {
    PaystackPop: any;
  }
}

export default function ProductPage({ product }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    const handler = window.PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      email: 'customer@email.com', // This will be replaced with actual customer email in checkout
      amount: product.price * quantity * 100, // Amount in kobo
      currency: 'KES',
      ref: `${Date.now()}-${product.id}`,
      metadata: {
        productId: product.id,
        productName: product.name,
        quantity: quantity,
      },
      callback: function (response: any) {
        alert('Payment successful! Reference: ' + response.reference);
        // Here you would verify payment on backend and create order
        window.location.href = `/order-success?ref=${response.reference}`;
      },
      onClose: function () {
        alert('Payment window closed');
      },
    });
    handler.openIframe();
  };

  return (
    <>
      <Head>
        <title>{product.name} - Hush Wellness</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={`${product.name} - Hush Wellness`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
        
        {/* Product Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.description,
              image: product.image,
              offers: {
                '@type': 'Offer',
                price: product.price,
                priceCurrency: 'KES',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />
      </Head>

      <section className="section-padding">
        <div className="container-custom">
          {/* Back Button */}
          <Link
            href="/shop"
            className="inline-flex items-center space-x-2 text-white/70 hover:text-white transition-colors mb-8"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Shop</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative aspect-square rounded-2xl overflow-hidden glass-card"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>

            {/* Product Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="mb-4">
                <span className="text-primary-light text-sm font-medium">
                  {product.category}
                </span>
              </div>

              <h1 className="heading-lg mb-4">{product.name}</h1>

              <div className="text-4xl font-bold text-gradient mb-6">
                KES {product.price.toLocaleString()}
              </div>

              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Benefits */}
              <div className="glass-card p-6 mb-8">
                <h3 className="text-xl font-semibold mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span className="text-white/80">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button
                  onClick={handleBuyNow}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 btn-primary text-lg py-4"
                >
                  Buy Now - KES {(product.price * quantity).toLocaleString()}
                </motion.button>
                <motion.button
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 py-4 rounded-full flex items-center justify-center space-x-2 transition-all text-lg ${
                    isAdded
                      ? 'bg-green-500 text-white'
                      : 'btn-secondary'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>{isAdded ? 'Added to Cart!' : 'Add to Cart'}</span>
                </motion.button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-card p-4 text-center">
                  <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-white/70">Quality Assured</p>
                </div>
                <div className="glass-card p-4 text-center">
                  <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-white/70">Discreet Delivery</p>
                </div>
                <div className="glass-card p-4 text-center">
                  <RefreshCw className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-white/70">Easy Returns</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = products.map((product) => ({
    params: { id: product.id },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const product = products.find((p) => p.id === params?.id);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: { product },
  };
};
