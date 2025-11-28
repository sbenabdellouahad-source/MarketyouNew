'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Section from '../ui/Section';

const stats = [
  { value: '+340%', label: 'LinkedIn Visibility' },
  { value: '+150%', label: 'Inbound Opportunities' },
  { value: '12x', label: 'Speaking Invitations' },
];

export default function StatsSection() {
  return (
    <Section background="primary" spacing="md">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-2">
              {stat.value}
            </div>
            <div className="text-lg md:text-xl text-gray-200">{stat.label}</div>
          </motion.div>
        ))}
      </div>
      <p className="text-center text-gray-300 mt-8 text-sm">
        *Average results from executive clients over 6 months
      </p>
    </Section>
  );
}
