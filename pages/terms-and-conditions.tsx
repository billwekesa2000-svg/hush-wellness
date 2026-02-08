import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function TermsAndConditions() {
  return (
    <>
      <Head>
        <title>Terms and Conditions - Hush Wellness</title>
      </Head>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="heading-xl mb-8">Terms and Conditions</h1>
              
              <div className="prose prose-invert max-w-none space-y-6 text-white/70">
                <p className="text-lg">
                  <strong>Last Updated:</strong> February 2026
                </p>

                <div className="glass-card p-6">
                  <p>
                    Welcome to Hush Wellness. By accessing and using our website, you agree to be bound by these Terms and Conditions. Please read them carefully.
                  </p>
                </div>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Age Restriction</h2>
                <p>
                  You must be at least 18 years old to purchase from Hush Wellness. By placing an order, you confirm that you are of legal age. We reserve the right to refuse service to anyone.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Product Information</h2>
                <p>
                  We strive to provide accurate product descriptions and images. However, we do not warrant that product descriptions, colors, or other content are error-free. All products are subject to availability.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Pricing</h2>
                <p>
                  All prices are listed in Kenyan Shillings (KES) and include applicable taxes. Prices are subject to change without notice. The price charged will be the price displayed at the time of order placement.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Orders and Payment</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All orders are subject to acceptance and availability</li>
                  <li>We reserve the right to refuse or cancel any order</li>
                  <li>Payment must be received in full before dispatch</li>
                  <li>We accept payment via Paystack (cards and M-PESA)</li>
                  <li>Your order constitutes an offer to purchase</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Delivery</h2>
                <p>
                  Delivery times are estimates and not guaranteed. We are not liable for delays caused by courier services or unforeseen circumstances. Risk of loss passes to you upon delivery.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Returns and Refunds</h2>
                <p>
                  Due to the intimate nature of our products, we can only accept returns of unopened products within 14 days of delivery. Please see our Refund Policy for full details.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Product Use</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Products should be used as intended and per instructions</li>
                  <li>Always read product labels and safety information</li>
                  <li>We are not liable for misuse of products</li>
                  <li>Discontinue use if irritation occurs</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Privacy and Discretion</h2>
                <p>
                  We are committed to your privacy. All orders are packaged discreetly with no indication of contents. See our Privacy Policy for details on how we handle your data.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Intellectual Property</h2>
                <p>
                  All content on this website, including text, images, logos, and design, is the property of Hush Wellness and protected by copyright laws. You may not reproduce, distribute, or use our content without permission.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Limitation of Liability</h2>
                <p>
                  To the fullest extent permitted by law, Hush Wellness shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our products or website.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Governing Law</h2>
                <p>
                  These Terms and Conditions are governed by the laws of Kenya. Any disputes shall be resolved in the courts of Kenya.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Changes to Terms</h2>
                <p>
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the site constitutes acceptance of modified terms.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
                <p>
                  For questions about these Terms and Conditions:
                  <br />
                  Email: hello@hushwellness.co.ke
                  <br />
                  Telegram: @lordstaxx
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
