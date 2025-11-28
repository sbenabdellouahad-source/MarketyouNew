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
            Invisible Expertise = Zero Opportunities
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            You&apos;ve spent years mastering your craft. But if decision-makers
            can&apos;t find you online, your expertise might as well not exist.
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-10">
            <strong>Unleash your personal branding.</strong> We transform C-level executives
            and entrepreneurs into visible authorities who attract premium opportunities,
            close bigger deals, and get invited where it matters.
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
