'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Shield, Target, Heart } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const stats = [
  { value: '21+', label: 'Years Combined Experience' },
  { value: '4', label: 'Continents Served' },
  { value: '50+', label: 'Executive Clients' },
  { value: '100%', label: 'Confidentiality' },
];

const team = [
  {
    name: 'Salwa Benabdellouahad',
    role: 'Co-Founder & Head of Coaching',
    bio: "With more than 21 years of experience—including 9 years in digital marketing—in communication, marketing, training, and consulting across diverse structures from SMEs to multinationals, Salwa has accompanied dozens of clients in creating and implementing their marketing and communication strategies.",
    industries: [
      'Real Estate (Mubawab, Dyar Dakhama)',
      'Telecom (Orange/Meditel)',
      'Automotive (Maserati, Iveco)',
      'Cosmetics (L\'Oréal)',
      'Insurance (RMA Watanya)',
      'Transport (AtlasBlue/Royal Air Maroc, ONCF)',
      'Training (SimpNess, PNLMaroc, CoachingMaroc)',
      'Media (Eco-Media Group: L\'Economiste, Assabah)',
      'Tobacco (Philip Morris International)',
    ],
    leadership: 'Leads all coaching programs, client strategy, and personal branding implementation.',
  },
  {
    name: 'Piernicola De Maria',
    role: 'Co-Founder & Chief Strategist',
    bio: "Business strategist and entrepreneur with 25+ years helping companies scale. Author of multiple bestselling business books with over 200,000 copies sold. Hosts a business podcast reaching 200,000+ listeners. Expert in business optimization, strategic positioning, and helping founders build systems that work.",
    expertise: [
      'Business strategy and optimization',
      'Entrepreneurial positioning',
      'Content strategy and thought leadership',
      'Executive advisory',
    ],
    leadership: 'Strategic oversight, business development, and high-level client advisory.',
  },
];

const philosophy = [
  {
    icon: Shield,
    title: 'Confidentiality is Paramount',
    description: 'We work with absolute discretion. Your privacy is our priority. No case studies without explicit permission.',
  },
  {
    icon: Target,
    title: 'Focus on Business Outcomes',
    description: 'We measure success in board seats, speaking invitations, and inbound opportunities—not likes and followers.',
  },
  {
    icon: Users,
    title: 'Sophisticated & Strategic',
    description: 'Your brand will be aligned with your professional stature and organizational expectations.',
  },
  {
    icon: Heart,
    title: 'Human-Sized Approach',
    description: 'We\'re not a factory. We work closely with a select number of clients to deliver exceptional results.',
  },
];

export default function AboutPage() {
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
            Business Strategists Who Understand Your World
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            We&apos;re not social media managers. We&apos;re business builders with decades
            of corporate and entrepreneurial experience who happen to master digital strategy.
          </p>
          <p className="text-lg text-gray-600">
            MarketYou is a Personal Branding consulting cabinet that combines executive-level
            business acumen with deep digital expertise. We work exclusively with leaders who
            want results, not vanity metrics.
          </p>
        </motion.div>
      </Section>

      {/* Stats */}
      <Section background="primary" spacing="md">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-200">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section background="gray">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            The Leadership Behind MarketYou
          </h2>
          <p className="text-xl text-gray-700">
            Decades of business experience combined with digital mastery
          </p>
        </div>

        <div className="space-y-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="max-w-4xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  {member.name}
                </h3>
                <p className="text-accent font-semibold mb-4 text-lg">{member.role}</p>
                <p className="text-gray-700 mb-4 leading-relaxed">{member.bio}</p>

                {member.industries && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-primary mb-2">Industry Experience:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {member.industries.map((industry) => (
                        <li key={industry} className="flex items-start">
                          <span className="text-accent mr-2">•</span>
                          <span className="text-gray-700 text-sm">{industry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {member.expertise && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-primary mb-2">Expertise:</h4>
                    <ul className="space-y-2">
                      {member.expertise.map((item) => (
                        <li key={item} className="flex items-start">
                          <span className="text-accent mr-2">•</span>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-gray-700 italic border-l-4 border-accent pl-4 mt-4">
                  <strong>Role at MarketYou:</strong> {member.leadership}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto bg-white">
            <h3 className="text-xl font-bold text-primary mb-3">Imane Benabdellouahad</h3>
            <p className="text-accent font-semibold mb-2">Marketing Manager</p>
            <p className="text-gray-700">
              Manages digital marketing operations, content production, and client campaign execution.
            </p>
          </Card>
        </div>
      </Section>

      {/* Philosophy */}
      <Section background="white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Our Philosophy: Results Over Vanity
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            We believe a personal brand for an executive should be a strategic asset, not a hobby.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {philosophy.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="h-full">
                <item.icon className="w-10 h-10 text-accent mb-3" />
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="gray">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to stop being your industry&apos;s best-kept secret?
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            Book Your Strategy Call
          </Button>
        </div>
      </Section>
    </>
  );
}
