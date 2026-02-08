import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Truck, Lock, Award, ChevronRight, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <Head>
        <title>Hush Wellness - Intimate Wellness & Self-Care in Kenya</title>
        <meta
          name="description"
          content="Premium intimate wellness products in Kenya. Discreet delivery, secure payments, and quality guaranteed. Explore our curated collection of personal care essentials."
        />
        <meta
          name="keywords"
          content="intimate wellness, personal care, Kenya, Nairobi, wellness products, self-care, discreet delivery"
        />
        
        {/* Open Graph */}
        <meta property="og:title" content="Hush Wellness - Intimate Wellness & Self-Care in Kenya" />
        <meta
          property="og:description"
          content="Premium intimate wellness products in Kenya. Discreet delivery, secure payments, and quality guaranteed."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={process.env.NEXT_PUBLIC_SITE_URL} />
        <meta property="og:image" content={`${process.env.NEXT_PUBLIC_SITE_URL}/og-image.jpg`} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hush Wellness - Intimate Wellness & Self-Care" />
        <meta
          name="twitter:description"
          content="Premium intimate wellness products in Kenya. Discreet delivery, secure payments."
        />
        
        {/* Schema.org */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Store',
              name: 'Hush Wellness',
              description: 'Premium intimate wellness and self-care products',
              url: process.env.NEXT_PUBLIC_SITE_URL,
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'KE',
                addressLocality: 'Nairobi',
              },
              priceRange: '$$',
            }),
          }}
        />
      </Head>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 gradient-dark opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-rose-gold/20"></div>
        
        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/20 blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-rose-gold/20 blur-3xl"
        ></motion.div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="heading-xl mb-6">
                Your Journey to{' '}
                <span className="text-gradient">Intimate Wellness</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/80 mb-8 leading-relaxed">
                Discover a world of self-care and personal wellness. Discreet, elegant, and delivered with privacy in mind.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/shop" className="btn-primary text-lg">
                  Explore Collection
                  <ChevronRight className="inline-block ml-2 w-5 h-5" />
                </Link>
                <Link href="/about" className="btn-secondary text-lg">
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {[
                { icon: Shield, text: 'Quality Guaranteed' },
                { icon: Truck, text: 'Discreet Delivery' },
                { icon: Lock, text: 'Secure Payments' },
                { icon: Award, text: 'Premium Products' },
              ].map((badge, index) => (
                <div key={index} className="glass-card p-4 text-center">
                  <badge.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-sm text-white/80">{badge.text}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-gradient-to-b from-black to-primary/5">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg mb-4">Featured Collection</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Carefully curated products for your wellness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/shop" className="btn-primary text-lg">
              View All Products
              <ChevronRight className="inline-block ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="heading-lg mb-6">
                Wellness is a{' '}
                <span className="text-gradient">Personal Journey</span>
              </h2>
              <p className="text-lg text-white/70 mb-6 leading-relaxed">
                At Hush Wellness, we believe that self-care and intimate wellness are essential parts of a healthy, fulfilling life. Our carefully selected products are designed to support your journey towards better physical and emotional wellbeing.
              </p>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Every product is chosen with care, tested for quality, and packaged with complete discretion. Your privacy and satisfaction are our top priorities.
              </p>
              <Link href="/about" className="btn-primary">
                Our Story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-semibold mb-6">Why Choose Hush?</h3>
              <ul className="space-y-4">
                {[
                  'Premium quality products from trusted brands',
                  'Completely discreet packaging and delivery',
                  'Secure payment options including Paystack',
                  'Fast delivery within Nairobi (24-48 hours)',
                  'Educational resources for informed choices',
                  'Private customer support via Telegram',
                ].map((point, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Star className="w-5 h-5 text-primary flex-shrink-0 mt-1" fill="currentColor" />
                    <span className="text-white/80">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-b from-primary/5 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg mb-4">What Our Customers Say</h2>
            <p className="text-xl text-white/70">Real experiences from real people</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aisha M.',
                rating: 5,
                text: 'The packaging was so discreet, and the product quality exceeded my expectations. Will definitely order again!',
              },
              {
                name: 'James K.',
                rating: 5,
                text: 'Fast delivery to Nairobi and excellent customer service. The couples kit was perfect for us.',
              },
              {
                name: 'Linda W.',
                rating: 5,
                text: 'Finally, a store that takes privacy seriously. Great products and seamless checkout process.',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary" fill="currentColor" />
                  ))}
                </div>
                <p className="text-white/80 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-primary-light font-semibold">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="heading-lg mb-4">Common Questions</h2>
              <p className="text-xl text-white/70">Quick answers to help you decide</p>
            </motion.div>

            <div className="space-y-4">
              {[
                {
                  q: 'Is delivery discreet?',
                  a: 'Absolutely! All orders are packaged in plain, unmarked boxes with no indication of contents.',
                },
                {
                  q: 'How fast is shipping in Nairobi?',
                  a: 'We deliver within 24-48 hours in Nairobi. Other areas in Kenya take 3-5 business days.',
                },
                {
                  q: 'Are payments secure?',
                  a: 'Yes! We use Paystack, Kenya\'s most trusted payment gateway with bank-level security.',
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-6"
                >
                  <h3 className="text-xl font-semibold mb-2 text-primary-light">{faq.q}</h3>
                  <p className="text-white/70">{faq.a}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/faq" className="btn-secondary">
                View All FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-gradient-to-b from-black to-primary/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto"
          >
            <h2 className="heading-md mb-4">Stay Connected</h2>
            <p className="text-white/70 mb-6">
              Get wellness tips, exclusive offers, and new product updates delivered privately to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-primary"
                required
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-xs text-white/40 mt-4">
              We respect your privacy. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
