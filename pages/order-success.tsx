import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { CheckCircle, Package, MessageCircle, Home } from 'lucide-react';

export default function OrderSuccess() {
  const router = useRouter();
  const { ref } = router.query;

  return (
    <>
      <Head>
        <title>Order Successful - Hush Wellness</title>
      </Head>

      <section className="section-padding min-h-[80vh] flex items-center justify-center">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-24 h-24 rounded-full gradient-primary mx-auto mb-6 flex items-center justify-center"
            >
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>

            <h1 className="heading-lg mb-4">Order Confirmed!</h1>
            <p className="text-xl text-white/70 mb-2">
              Thank you for your purchase
            </p>
            {ref && (
              <p className="text-primary-light font-mono mb-8">
                Reference: {ref}
              </p>
            )}

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6">
                <Package className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Discreet Delivery</h3>
                <p className="text-sm text-white/60">
                  Your order will be delivered in plain, unmarked packaging within 24-48 hours in Nairobi.
                </p>
              </div>

              <div className="glass-card p-6">
                <MessageCircle className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Order Updates</h3>
                <p className="text-sm text-white/60">
                  You'll receive order updates via email. Contact us on Telegram for any questions.
                </p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="glass-card p-6 mb-8 text-left">
              <h3 className="text-xl font-semibold mb-4">What happens next?</h3>
              <ol className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    1
                  </span>
                  <span className="text-white/70">
                    You'll receive an order confirmation email within minutes
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    2
                  </span>
                  <span className="text-white/70">
                    We'll prepare your order with complete discretion
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    3
                  </span>
                  <span className="text-white/70">
                    Your package will be delivered in plain packaging (24-48 hours in Nairobi)
                  </span>
                </li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-primary flex items-center justify-center space-x-2">
                <Home className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <Link href="/shop" className="btn-secondary">
                Continue Shopping
              </Link>
            </div>

            {/* Support */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/60 mb-4">
                Need help with your order?
              </p>
              <a
                href="https://t.me/lordstaxx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-primary-light hover:text-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat with us on Telegram</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
