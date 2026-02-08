import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - Hush Wellness</title>
      </Head>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="heading-xl mb-8">Privacy Policy</h1>
              
              <div className="prose prose-invert max-w-none space-y-6 text-white/70">
                <p className="text-lg">
                  <strong>Last Updated:</strong> February 2026
                </p>

                <div className="glass-card p-6">
                  <h2 className="text-2xl font-semibold text-white mb-4">Our Commitment to Your Privacy</h2>
                  <p>
                    At Hush Wellness, your privacy is not just a policy - it's our promise. We understand the sensitive nature of our products and are committed to maintaining your complete confidentiality.
                  </p>
                </div>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Information We Collect</h2>
                <p>
                  <strong>Personal Information:</strong> When you place an order, we collect your name, email address, phone number, and delivery address. This information is used solely to process and deliver your order.
                </p>
                <p>
                  <strong>Payment Information:</strong> All payment data is processed securely through Paystack. We do not store your credit card information on our servers.
                </p>
                <p>
                  <strong>Browsing Data:</strong> We collect basic analytics to improve our website experience, including pages visited and time spent on site. This data is anonymized.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">How We Use Your Information</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Process and fulfill your orders</li>
                  <li>Send order confirmations and shipping updates</li>
                  <li>Respond to customer service inquiries</li>
                  <li>Improve our website and services</li>
                  <li>Send promotional emails (only if you opt-in)</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Information Sharing</h2>
                <p>
                  <strong>We NEVER:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Sell your personal information to third parties</li>
                  <li>Share your order details with anyone except our delivery partners</li>
                  <li>Display your purchase history publicly</li>
                  <li>Use your information for marketing without your consent</li>
                </ul>
                <p className="mt-4">
                  <strong>We ONLY share information with:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Payment processors (Paystack) - for secure transactions</li>
                  <li>Delivery partners - only your name, phone, and address for delivery purposes</li>
                  <li>Legal authorities - only if required by law</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Data Security</h2>
                <p>
                  We implement industry-standard security measures including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>SSL encryption for all data transmission</li>
                  <li>Secure servers with restricted access</li>
                  <li>Regular security audits</li>
                  <li>Encrypted databases</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Request a copy of your data</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Cookies</h2>
                <p>
                  We use essential cookies to maintain your shopping cart and preferences. We also use analytics cookies to understand how visitors use our site. You can disable cookies in your browser settings.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
                <p>
                  For any privacy-related questions or to exercise your rights, contact us at:
                  <br />
                  Email: privacy@hushwellness.co.ke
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
