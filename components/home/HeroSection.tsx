'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import Container from '../ui/Container';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary via-primary-800 to-primary-900 text-white py-20 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Your Expertise Deserves to Be Visible.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            You&apos;ve spent years building expertise. But in today&apos;s digital world,
            if decision-makers can&apos;t find you online, you&apos;re invisible to the
            opportunities you deserve.
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-10">
            We help C-level executives and entrepreneurs build a powerful personal brand
            that opens doors, attracts opportunities, and positions you as the authority
            in your field.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Book Your Strategy Call
            </Button>
            <Button href="/services" variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-primary">
              Explore Services
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
