import React, { useState } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: 'Is delivery discreet?',
    answer: 'Absolutely! All orders are packaged in plain, unmarked boxes with no indication of the contents or company name. Your privacy is our top priority, and we ensure complete discretion from packaging to delivery.',
  },
  {
    question: 'How fast is shipping in Nairobi?',
    answer: 'We deliver within 24-48 hours in Nairobi and surrounding areas. For other parts of Kenya, delivery typically takes 3-5 business days. We provide tracking information so you can monitor your package.',
  },
  {
    question: 'Are payments secure?',
    answer: 'Yes! We use Paystack, Kenya\'s most trusted payment gateway with bank-level security and SSL encryption. Your payment information is completely secure and we never store your card details.',
  },
  {
    question: 'Do you accept returns?',
    answer: 'We accept returns for unopened products within 14 days of delivery. Due to the intimate nature of our products, we cannot accept returns for opened items for hygiene reasons. Please see our Refund Policy for full details.',
  },
  {
    question: 'How private is my order?',
    answer: 'Your order is completely private. We use plain packaging, discreet billing descriptions, and maintain strict confidentiality. Your information is encrypted and never shared with third parties.',
  },
  {
    question: 'How do I track my package?',
    answer: 'Once your order ships, you\'ll receive a tracking number via email. You can also contact us on Telegram for real-time updates on your order status.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major cards (Visa, Mastercard) and M-PESA through Paystack. All transactions are secure and encrypted.',
  },
  {
    question: 'Are your products body-safe?',
    answer: 'Yes! All our products are made from body-safe, non-toxic materials like medical-grade silicone. Each product listing includes detailed material information.',
  },
  {
    question: 'Can I pick up my order instead of delivery?',
    answer: 'Currently, we only offer delivery to maintain discretion and privacy. We don\'t have a physical pickup location to ensure your anonymity.',
  },
  {
    question: 'How do I contact customer support?',
    answer: 'You can reach us via Telegram for instant, private support. We also respond to emails at hello@hushwellness.co.ke within 24 hours.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <Head>
        <title>Frequently Asked Questions - Hush Wellness</title>
        <meta name="description" content="Get answers to common questions about our products, delivery, privacy, and more." />
      </Head>

      {/* Hero */}
      <section className="relative py-20 bg-gradient-to-b from-primary/10 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="heading-xl mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-white/70">
              Everything you need to know about ordering from Hush Wellness
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="mb-4"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full glass-card p-6 text-left flex items-center justify-between hover:bg-white/10 transition-all"
                >
                  <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-primary flex-shrink-0" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 text-white/70 leading-relaxed bg-white/5 rounded-b-2xl">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Still Have Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 text-center max-w-2xl mx-auto mt-12"
          >
            <h2 className="text-2xl font-semibold mb-4">Still have questions?</h2>
            <p className="text-white/70 mb-6">
              Our team is here to help. Reach out via Telegram for instant, private support.
            </p>
            <a
              href="https://t.me/lordstaxx"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              Chat with Us
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
