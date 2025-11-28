'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Video, Globe, Newspaper } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const services = [
  {
    icon: Camera,
    title: 'Photo Shooting',
    description: 'Professional executive photography for LinkedIn, press, and personal branding materials.',
  },
  {
    icon: Video,
    title: 'Video Shooting',
    description: 'Professional video content—interviews, thought leadership pieces, company introductions.',
  },
  {
    icon: Globe,
    title: 'Personal Website (OnePage)',
    description: 'Your own branded landing page—professional, elegant, conversion-focused.',
  },
  {
    icon: Newspaper,
    title: 'PR Support',
    description: 'Media relations, press coverage, interview preparation, and strategic visibility.',
  },
];

export default function AlaCartePage() {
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
            À La Carte — Targeted Solutions
          </h1>
          <p className="text-xl text-gray-700">
            Individual services for specific needs. Perfect as standalone projects or
            supplements to your ongoing support.
          </p>
        </motion.div>
      </Section>

      {/* Services */}
      <Section background="gray">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="h-full">
                <service.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section background="white">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-accent-50 border-2 border-accent">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Why Choose À La Carte Services?
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  <strong>Flexible:</strong> Get exactly what you need, when you need it
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  <strong>Professional Quality:</strong> Executive-level deliverables
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  <strong>Complementary:</strong> Perfect additions to Pack Discovery or Monthly Support
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span className="text-gray-700">
                  <strong>Standalone:</strong> Works independently for specific projects
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Have a Specific Need?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let&apos;s discuss how we can help you achieve your goals with our targeted services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary" size="lg">
              Discuss Your Needs
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View All Services
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
