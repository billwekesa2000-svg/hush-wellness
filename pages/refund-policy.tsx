import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function RefundPolicy() {
  return (
    <>
      <Head>
        <title>Refund Policy - Hush Wellness</title>
      </Head>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="heading-xl mb-8">Refund Policy</h1>
              
              <div className="prose prose-invert max-w-none space-y-6 text-white/70">
                <p className="text-lg">
                  <strong>Last Updated:</strong> February 2026
                </p>

                <div className="glass-card p-6">
                  <p>
                    Your satisfaction is important to us. Due to the intimate nature of our products, we have specific policies regarding returns and refunds to ensure hygiene and safety for all customers.
                  </p>
                </div>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Eligible Returns</h2>
                <p>
                  We accept returns under the following conditions:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Unopened Products:</strong> Products in original, sealed packaging within 14 days of delivery</li>
                  <li><strong>Defective Products:</strong> Items that arrive damaged or defective (with photo evidence)</li>
                  <li><strong>Wrong Items:</strong> If you received an incorrect product</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Non-Returnable Items</h2>
                <p>
                  For health and hygiene reasons, we CANNOT accept returns for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Opened or used products</li>
                  <li>Products with broken seals or damaged packaging</li>
                  <li>Lubricants, massage oils, or any liquid products (once opened)</li>
                  <li>Sale or clearance items (unless defective)</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Return Process</h2>
                <p>
                  To initiate a return:
                </p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Contact us via Telegram (@lordstaxx) or email within 14 days of delivery</li>
                  <li>Provide your order number and reason for return</li>
                  <li>For defective items, include clear photos</li>
                  <li>Wait for return authorization before sending items back</li>
                  <li>Package items securely in original packaging</li>
                  <li>Ship to the address provided (return shipping costs apply for non-defective items)</li>
                </ol>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Refund Timeline</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Processing:</strong> Once we receive and inspect your return (2-3 business days)</li>
                  <li><strong>Approval:</strong> You'll receive email confirmation of refund approval</li>
                  <li><strong>Refund:</strong> Funds returned to original payment method within 5-10 business days</li>
                  <li><strong>Bank Processing:</strong> Additional 3-5 days depending on your bank</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Defective Products</h2>
                <p>
                  If your product arrives defective or damaged:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact us immediately with photos of the defect</li>
                  <li>We'll provide a replacement or full refund (your choice)</li>
                  <li>We cover return shipping for defective items</li>
                  <li>Expedited replacement shipping at no extra cost</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Wrong Item Received</h2>
                <p>
                  If you received the wrong product:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact us within 48 hours of delivery</li>
                  <li>We'll arrange pickup of the wrong item</li>
                  <li>Correct item shipped immediately at no cost</li>
                  <li>No return shipping charges</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Partial Refunds</h2>
                <p>
                  Partial refunds may be granted for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Products returned after 14 days (at our discretion)</li>
                  <li>Products not in original condition</li>
                  <li>Products with visible signs of use</li>
                  <li>Products missing accessories or packaging</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Exchanges</h2>
                <p>
                  We offer exchanges for:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Different size/variant of the same product</li>
                  <li>Equal or lesser value products</li>
                  <li>Subject to availability</li>
                  <li>Must be unopened and in original packaging</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Shipping Costs</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Defective Items:</strong> We cover all shipping costs</li>
                  <li><strong>Wrong Items:</strong> We cover all shipping costs</li>
                  <li><strong>Change of Mind:</strong> Customer pays return shipping</li>
                  <li><strong>Exchanges:</strong> Customer pays return shipping; we cover delivery of replacement</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Discretion Guaranteed</h2>
                <p>
                  Even for returns, your privacy is protected:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All return communications are confidential</li>
                  <li>Return packaging can be discreet upon request</li>
                  <li>Refund descriptions on statements are generic</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
                <p>
                  For returns or refund questions:
                  <br />
                  Telegram: @lordstaxx (fastest response)
                  <br />
                  Email: returns@hushwellness.co.ke
                  <br />
                  Response time: Within 24 hours
                </p>

                <div className="glass-card p-6 mt-8">
                  <p className="text-white font-semibold">
                    We're committed to making this right. If you're unsure whether your situation qualifies for a return or refund, please reach out - we're here to help!
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
