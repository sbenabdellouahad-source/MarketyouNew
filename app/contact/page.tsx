'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, MapPin, Building2, CheckCircle } from 'lucide-react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company: string;
  goal: string;
  message: string;
  contactMethod: 'email' | 'phone' | 'whatsapp';
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // In a real application, this would send the data to your backend
    console.log('Form submitted:', data);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    reset();

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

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
            Let&apos;s Talk
          </h1>
          <p className="text-xl text-gray-700">
            We will be delighted to support and assist you in this journey.
          </p>
        </motion.div>
      </Section>

      {/* Contact Form & Info */}
      <Section background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <h2 className="text-2xl font-bold text-primary mb-6">Direct Contact</h2>

              <div className="space-y-4">
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-700">Email</p>
                    <a
                      href="mailto:contact@marketyou.com"
                      className="text-accent hover:text-accent-700"
                    >
                      contact@marketyou.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-700">Location</p>
                    <p className="text-gray-600">Dubai, UAE</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Building2 className="w-6 h-6 text-accent mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-700">Company</p>
                    <p className="text-gray-600">THE FOUNDER UPGRADE L.L.C-FZ</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-semibold text-gray-700 mb-3">Or book directly:</h3>
                <Button href="#" variant="secondary" className="w-full">
                  Book a Strategy Call
                </Button>
                <p className="text-sm text-gray-600 mt-2">
                  30 minutes · No obligation · Complete confidentiality
                </p>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-2xl font-bold text-primary mb-6">Send us a message</h2>

              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg flex items-start"
                >
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-green-800">Message sent successfully!</p>
                    <p className="text-green-700 text-sm">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>

                {/* Company / Role */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                    Company / Role *
                  </label>
                  <input
                    id="company"
                    type="text"
                    {...register('company', { required: 'Company or role is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  {errors.company && (
                    <p className="text-red-600 text-sm mt-1">{errors.company.message}</p>
                  )}
                </div>

                {/* Goal */}
                <div>
                  <label htmlFor="goal" className="block text-sm font-semibold text-gray-700 mb-2">
                    What are you looking to achieve? *
                  </label>
                  <select
                    id="goal"
                    {...register('goal', { required: 'Please select a goal' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  >
                    <option value="">Select an option</option>
                    <option value="build-reputation">Build my reputation</option>
                    <option value="boost-business">Boost my business</option>
                    <option value="career-advancement">Career advancement</option>
                    <option value="career-transition">Career transition</option>
                    <option value="highlight-expertise">Highlight my expertise</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.goal && (
                    <p className="text-red-600 text-sm mt-1">{errors.goal.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register('message', { required: 'Message is required' })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                  {errors.message && (
                    <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Contact Method */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred contact method *
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="email"
                        {...register('contactMethod', { required: true })}
                        className="mr-2"
                      />
                      <span className="text-gray-700">Email</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="phone"
                        {...register('contactMethod', { required: true })}
                        className="mr-2"
                      />
                      <span className="text-gray-700">Phone</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="whatsapp"
                        {...register('contactMethod', { required: true })}
                        className="mr-2"
                      />
                      <span className="text-gray-700">WhatsApp</span>
                    </label>
                  </div>
                  {errors.contactMethod && (
                    <p className="text-red-600 text-sm mt-1">Please select a contact method</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
