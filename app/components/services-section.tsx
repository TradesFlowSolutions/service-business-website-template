
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Cabinet Refinishing',
    description: 'Transform your kitchen with professional cabinet refinishing and custom color matching.',
    icon: 'https://cdn.abacus.ai/images/57857b0d-9b0e-46ab-9457-fbe3de33e970.png',
    features: ['Custom color matching', 'Hardware replacement', 'Protective coating']
  },
  {
    title: 'Exterior Painting',
    description: 'Protect and beautify your home\'s exterior with weather-resistant paint systems.',
    icon: 'https://cdn.abacus.ai/images/28a10176-38a4-483b-b187-87708febb03a.png',
    features: ['Weather protection', 'Power washing prep', 'Premium exterior paints']
  },
  {
    title: 'Interior Painting',
    description: 'Create beautiful interior spaces with expert color consultation and flawless application.',
    icon: 'https://cdn.abacus.ai/images/6f7f4b24-080a-4e5d-814b-902bab52a224.png',
    features: ['Color consultation', 'Sherwin Williams paints', 'Smooth finish guarantee']
  },
  {
    title: 'Room Painting',
    description: 'Complete room transformations including walls, ceilings, and trim work.',
    icon: 'https://cdn.abacus.ai/images/7f2598a1-1dc1-469b-857f-85cd06e4fbc4.png',
    features: ['Complete room makeovers', 'Ceiling painting', 'Trim and molding']
  },
  {
    title: 'Wallpaper Removal',
    description: 'Professional wallpaper removal and surface preparation for painting.',
    icon: 'https://cdn.abacus.ai/images/7b957cfe-4f1d-4f87-8de5-568c03af7c1d.png',
    features: ['Safe removal techniques', 'Wall repair services', 'Surface preparation']
  },
  {
    title: 'Room Staining',
    description: 'Expert wood staining services to enhance and protect natural wood surfaces.',
    icon: 'https://cdn.abacus.ai/images/f059d41a-d0a0-45f8-b0b5-2dbb7579bba7.png',
    features: ['Custom stain colors', 'Wood protection', 'Professional application']
  }
];

export default function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleGetQuote = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="https://cdn.abacus.ai/images/d2cc6d6a-a711-4b40-a17b-ff149a4498bb.png"
            alt="Professional painting tools and equipment background"
            fill
            className="object-cover"
            priority={false}
          />
          <div className="absolute inset-0 bg-white/30"></div>
        </div>
      </div>

      {/* Services Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive painting solutions for every room and surface in your home
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="h-full shadow-lg hover-lift border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-8">
                  <div className="relative w-16 h-16 mx-auto mb-6">
                    <Image
                      src={service.icon}
                      alt={`${service.title} icon`}
                      fill
                      className="object-contain"
                    />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 text-center leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-painting-blue rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    variant="outline"
                    className="w-full border-painting-blue text-painting-blue hover:bg-painting-blue hover:text-white"
                    onClick={handleGetQuote}
                  >
                    Get Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
