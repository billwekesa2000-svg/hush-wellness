import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Filter } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProducts = products.filter((product) =>
    selectedCategory === 'All' ? true : product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return b.featured ? 1 : -1;
    }
  });

  return (
    <>
      <Head>
        <title>Shop All Products - Hush Wellness</title>
        <meta
          name="description"
          content="Browse our complete collection of intimate wellness products. Premium quality, discreet delivery across Kenya."
        />
        <meta property="og:title" content="Shop All Products - Hush Wellness" />
        <meta
          property="og:description"
          content="Browse our complete collection of intimate wellness products."
        />
      </Head>

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="heading-xl mb-4">Explore Our Collection</h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Premium wellness products for every journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Shop Content */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Filters */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
              {/* Category Filter */}
              <div className="w-full lg:w-auto">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Categories</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`px-4 py-2 rounded-full transition-all ${
                      selectedCategory === 'All'
                        ? 'gradient-primary text-white'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full transition-all ${
                        selectedCategory === category
                          ? 'gradient-primary text-white'
                          : 'bg-white/10 text-white/70 hover:bg-white/20'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm mb-2 text-white/70">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white focus:outline-none focus:border-primary"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Results Count */}
            <div className="mt-6 text-white/60">
              Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-white/60">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
