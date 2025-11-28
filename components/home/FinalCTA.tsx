'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import Section from '../ui/Section';

export default function FinalCTA() {
  return (
    <Section background="gray">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
          While You Wait, Your Competitors Are Winning.
        </h2>
        <p className="text-xl text-gray-700 mb-8">
          <strong>Personal branding isn&apos;t optional anymore—it&apos;s survival.</strong><br />
          The only question: Will you own your story, or let others write it for you?
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/contact" variant="primary" size="lg">
            Book Your Strategy Call
          </Button>
        </div>
        <p className="text-gray-600 mt-6">
          30-minute call · No obligation · Complete confidentiality
        </p>
        <p className="mt-4">
          <a href="/faq" className="text-accent hover:text-accent-700 font-medium underline">
            Have questions first? Read Our FAQ
          </a>
        </p>
      </motion.div>
    </Section>
  );
}
