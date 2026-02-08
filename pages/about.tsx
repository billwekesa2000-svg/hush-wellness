import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Shield, Truck, Award, Users, Lock } from 'lucide-react';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - Hush Wellness</title>
        <meta name="description" content="Learn about Hush Wellness - Kenya's trusted source for intimate wellness and self-care products." />
      </Head>

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="heading-xl mb-4">
              Welcome to <span className="text-gradient">Hush Wellness</span>
            </h1>
            <p className="text-xl text-white/70">
              Your trusted partner in intimate wellness and self-care across Kenya
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="heading-lg mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-white/70 leading-relaxed text-left">
                <p>
                  Hush Wellness was born from a simple belief: everyone deserves access to quality intimate wellness products without judgment, shame, or compromised privacy.
                </p>
                <p>
                  We noticed a gap in the Kenyan market - while wellness products were available, many people felt uncomfortable purchasing them due to lack of discretion and privacy concerns. We set out to change that.
                </p>
                <p>
                  Today, Hush Wellness is Kenya's leading online destination for intimate wellness products. We've served thousands of satisfied customers across the country, always maintaining our commitment to complete discretion, premium quality, and exceptional service.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gradient-to-b from-primary/5 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-lg mb-4">What We Stand For</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our values guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Lock,
                title: 'Privacy First',
                description: 'Your privacy is sacred. From browsing to delivery, we ensure complete discretion at every step.',
              },
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'We only stock products from trusted brands, made with body-safe materials and rigorous quality standards.',
              },
              {
                icon: Shield,
                title: 'Safe & Secure',
                description: 'Bank-level security for your payments and personal information. Your data is encrypted and protected.',
              },
              {
                icon: Truck,
                title: 'Discreet Delivery',
                description: 'Plain, unmarked packaging with no indication of contents. Delivered quickly and privately.',
              },
              {
                icon: Users,
                title: 'Customer Care',
                description: 'Friendly, non-judgmental support via Telegram. We\'re here to help, not to judge.',
              },
              {
                icon: Heart,
                title: 'Wellness Focused',
                description: 'We believe intimate wellness is part of overall health and happiness. It\'s natural, normal, and important.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-white/70">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12"
            >
              <h2 className="heading-md mb-8 text-center">Why Choose Hush Wellness?</h2>
              <div className="space-y-6 text-white/70">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Nationwide Delivery</h3>
                  <p>
                    We deliver across Kenya - from Nairobi to Mombasa, Kisumu to Eldoret. Fast, reliable, and always discreet.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Curated Selection</h3>
                  <p>
                    Every product is carefully selected and tested. We don't just sell products - we stand behind their quality.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Educational Resources</h3>
                  <p>
                    We believe informed choices lead to better experiences. Our product descriptions include honest, helpful information.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Community Trust</h3>
                  <p>
                    Thousands of satisfied customers across Kenya trust us for their wellness needs. Read our reviews and see why.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-b from-black to-primary/10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto"
          >
            <h2 className="heading-md mb-4">Ready to Start Your Wellness Journey?</h2>
            <p className="text-white/70 mb-8">
              Browse our carefully curated collection of premium products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop" className="btn-primary">
                Explore Products
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
