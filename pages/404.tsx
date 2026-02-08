import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, Search } from 'lucide-react';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>Page Not Found - Hush Wellness</title>
      </Head>

      <section className="section-padding min-h-[80vh] flex items-center justify-center">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="text-9xl font-bold text-gradient mb-6">404</div>
            <h1 className="heading-lg mb-4">Page Not Found</h1>
            <p className="text-xl text-white/70 mb-8">
              Oops! The page you're looking for doesn't exist or has been moved.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/" className="btn-primary flex items-center justify-center space-x-2">
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <Link href="/shop" className="btn-secondary flex items-center justify-center space-x-2">
                <Search className="w-5 h-5" />
                <span>Browse Products</span>
              </Link>
            </div>

            <div className="glass-card p-6">
              <p className="text-white/70 mb-4">Popular pages:</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/shop" className="text-primary-light hover:text-primary transition-colors">
                  Shop
                </Link>
                <Link href="/about" className="text-primary-light hover:text-primary transition-colors">
                  About
                </Link>
                <Link href="/faq" className="text-primary-light hover:text-primary transition-colors">
                  FAQ
                </Link>
                <Link href="/contact" className="text-primary-light hover:text-primary transition-colors">
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
