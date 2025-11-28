'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const faqs = [
  {
    question: "I don't have time for social media. How does this work?",
    answer: "That's exactly why we exist. Our \"Done For You\" services mean you invest minimal time—typically 1-2 hours per month for strategy calls. We handle everything else: content creation, posting, engagement, optimization. You focus on running your business while your brand builds in the background.",
  },
  {
    question: 'What if people leave negative comments or criticize me online?',
    answer: "Most negative engagement is rare for professional content. We help you develop a response strategy in advance. We monitor your presence and manage any situations that arise. The bigger risk isn't negative comments—it's being invisible while your competitors build their presence.",
  },
  {
    question: "Isn't this too self-promotional?",
    answer: "We're not building influencer brands. Executive personal branding is about strategic visibility—sharing your expertise in a way that adds value to others. The content positions you as a thought leader, not a self-promoter. Our clients are often surprised how comfortable they feel because it authentically represents who they are.",
  },
  {
    question: "What if my company doesn't approve of executives being active online?",
    answer: "Most companies today encourage executive visibility—it's good for recruitment, investor relations, and brand perception. We help you navigate internal policies and create content that enhances both your personal and company brand.",
  },
  {
    question: 'How long until I see results?',
    answer: 'Immediate improvements in profiles and content quality. Meaningful visibility growth within 60-90 days. By 6 months, significant increases in profile views, connections, and inbound opportunities. Executives who commit to 12+ months see transformational career results.',
  },
  {
    question: "Why can't I just do this myself or hire a social media manager?",
    answer: "Executive branding requires different skills. We bring 20+ years of business strategy combined with digital expertise. We understand the corporate world and build brands that generate real business results. A social media manager posts content; we build your professional legacy.",
  },
  {
    question: 'How do you handle confidentiality?',
    answer: 'Discretion is foundational. All engagements are NDA-protected. We never share client information without explicit written permission. Strategy sessions are private. Many of our most successful relationships are completely confidential.',
  },
  {
    question: 'What makes MarketYou different?',
    answer: "Three things: We're business people who understand your world—not social media enthusiasts. We focus on results that matter (opportunities, revenue, career advancement), not vanity metrics. We work exclusively with executives and entrepreneurs. We're not making you famous; we're making you strategically visible to the right people.",
  },
  {
    question: "What's the investment?",
    answer: "We offer different engagement levels. Consider: what's the cost of a missed board opportunity, a deal that went to a competitor with better visibility, or years of being overlooked despite your expertise? Our clients consistently report ROI far exceeds the investment.",
  },
  {
    question: "Won't this conflict with my employer's brand?",
    answer: "Done correctly, your personal brand enhances your company's brand. Executives with strong personal brands help attract talent and build stakeholder trust. We work within corporate guidelines. Many companies invest in executive branding because they understand the value.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
      >
        <h3 className="text-lg font-semibold text-primary pr-8">{faq.question}</h3>
        <ChevronDown
          className={`w-6 h-6 text-accent flex-shrink-0 transition-transform ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-5 text-gray-700 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  return (
    <>
      {/* Hero */}
      <Section background="white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            Questions Executive Clients Ask
          </h1>
          <p className="text-xl text-gray-700">
            Honest answers to the concerns that hold most leaders back from building
            their personal brand.
          </p>
        </motion.div>
      </Section>

      {/* FAQ List */}
      <Section background="gray">
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let&apos;s discuss your specific situation in a confidential strategy call.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Book Your Strategy Call
          </Button>
        </div>
      </Section>
    </>
  );
}
