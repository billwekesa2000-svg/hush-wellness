import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';

export default function ShippingPolicy() {
  return (
    <>
      <Head>
        <title>Shipping & Discreet Packaging - Hush Wellness</title>
      </Head>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="heading-xl mb-8">Shipping & Discreet Packaging</h1>
              
              <div className="prose prose-invert max-w-none space-y-6 text-white/70">
                <p className="text-lg">
                  <strong>Last Updated:</strong> February 2026
                </p>

                <div className="glass-card p-6 bg-gradient-to-br from-primary/20 to-rose-gold/20">
                  <h3 className="text-xl font-semibold text-white mb-3">Our Privacy Promise</h3>
                  <p className="text-white">
                    Your privacy is our absolute priority. Every order is packaged and delivered with complete discretion - no one will know what's inside except you.
                  </p>
                </div>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Discreet Packaging</h2>
                <p>
                  <strong>What makes our packaging discreet:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Plain boxes:</strong> Unmarked cardboard boxes with no logos or branding</li>
                  <li><strong>Generic labels:</strong> Return address shows a generic business name, not "Hush Wellness"</li>
                  <li><strong>No product descriptions:</strong> Shipping labels contain no information about contents</li>
                  <li><strong>Sealed securely:</strong> Tamper-evident packaging to ensure privacy</li>
                  <li><strong>Interior protection:</strong> Products wrapped in neutral materials</li>
                  <li><strong>No promotional materials:</strong> No marketing materials that identify our business</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Delivery Times</h2>
                
                <div className="glass-card p-6 mb-4">
                  <h3 className="text-xl font-semibold text-white mb-3">Nairobi & Surrounding Areas</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Standard delivery:</strong> 24-48 hours</li>
                    <li><strong>Express delivery:</strong> Same day or next day (order before 2 PM)</li>
                    <li><strong>Free shipping:</strong> On all orders</li>
                  </ul>
                </div>

                <div className="glass-card p-6 mb-4">
                  <h3 className="text-xl font-semibold text-white mb-3">Major Cities (Mombasa, Kisumu, Nakuru, Eldoret)</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Standard delivery:</strong> 2-4 business days</li>
                    <li><strong>Shipping cost:</strong> FREE on orders over KES 5,000</li>
                  </ul>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">Other Areas in Kenya</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Standard delivery:</strong> 3-5 business days</li>
                    <li><strong>Remote areas:</strong> 5-7 business days</li>
                    <li><strong>Shipping cost:</strong> FREE on orders over KES 7,000</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Order Processing</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Order verification:</strong> 1-2 hours after payment confirmation</li>
                  <li><strong>Packaging:</strong> Same business day for orders before 2 PM</li>
                  <li><strong>Dispatch:</strong> Within 24 hours of order placement</li>
                  <li><strong>Weekend orders:</strong> Processed on next business day</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Tracking Your Order</h2>
                <p>Stay informed every step of the way:</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li><strong>Order Confirmation:</strong> Immediate email after payment</li>
                  <li><strong>Processing Update:</strong> Email when order is being prepared</li>
                  <li><strong>Dispatch Notification:</strong> Tracking number sent when shipped</li>
                  <li><strong>Delivery Confirmation:</strong> Notification when delivered</li>
                  <li><strong>Real-time Updates:</strong> Track package via courier's website or contact us on Telegram</li>
                </ol>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Delivery Options</h2>
                
                <p><strong>Standard Delivery:</strong></p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Delivery to your address during business hours</li>
                  <li>Signature may be required</li>
                  <li>SMS notification before delivery</li>
                  <li>Safe drop-off available upon request</li>
                </ul>

                <p><strong>Collection Points:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Deliver to nearby collection point for pickup</li>
                  <li>Pick up at your convenience</li>
                  <li>ID required for collection</li>
                  <li>Available in select areas</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Delivery Instructions</h2>
                <p>
                  During checkout, you can provide special instructions such as:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Preferred delivery time window</li>
                  <li>Gate codes or access instructions</li>
                  <li>Alternative contact person</li>
                  <li>Leave at door (contactless delivery)</li>
                  <li>Call before delivery</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Failed Delivery</h2>
                <p>
                  If delivery cannot be completed:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>You'll receive SMS and email notification</li>
                  <li>Courier will attempt delivery again next business day</li>
                  <li>After 2 failed attempts, package held at depot</li>
                  <li>Contact us to arrange collection or re-delivery</li>
                  <li>Packages held for 7 days before return</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">International Shipping</h2>
                <p>
                  Currently, we only ship within Kenya. We're working on expanding to other East African countries. Contact us if you're interested in international delivery.
                </p>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Damaged or Lost Packages</h2>
                <p>
                  <strong>Damaged Packages:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Inspect package before accepting delivery</li>
                  <li>Note any damage on delivery receipt</li>
                  <li>Take photos and contact us within 24 hours</li>
                  <li>We'll arrange replacement or refund immediately</li>
                </ul>

                <p>
                  <strong>Lost Packages:</strong>
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>If tracking shows no movement for 5+ days, contact us</li>
                  <li>We'll investigate with courier</li>
                  <li>Replacement shipped or full refund provided</li>
                  <li>No questions asked</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">COVID-19 Safety</h2>
                <p>
                  We follow enhanced safety protocols:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Staff wear masks and gloves during packaging</li>
                  <li>Regular sanitization of work areas</li>
                  <li>Contactless delivery available</li>
                  <li>Health screening for delivery partners</li>
                </ul>

                <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Contact Us</h2>
                <p>
                  Questions about shipping or your order?
                  <br />
                  <br />
                  <strong>Telegram:</strong> @lordstaxx (fastest - instant responses)
                  <br />
                  <strong>Email:</strong> shipping@hushwellness.co.ke
                  <br />
                  <strong>Hours:</strong> Monday-Saturday, 9 AM - 7 PM EAT
                </p>

                <div className="glass-card p-6 mt-8 bg-gradient-to-br from-primary/20 to-rose-gold/20">
                  <p className="text-white font-semibold text-center">
                    Remember: Your package will arrive discreetly with no indication of contents. Your privacy is guaranteed.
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
