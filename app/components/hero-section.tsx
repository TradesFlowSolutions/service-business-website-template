
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import FreeEstimateModal from './free-estimate-modal';
import ColorConsultationModal from './color-consultation-modal';
import { businessConfig } from '@/config/business-config';

export default function HeroSection() {
  const [showEstimateModal, setShowEstimateModal] = useState(false);
  const [showConsultationModal, setShowConsultationModal] = useState(false);

  const handleQuoteClick = () => {
    setShowEstimateModal(true);
  };

  const handleConsultationClick = () => {
    setShowConsultationModal(true);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src={businessConfig.hero.backgroundImage}
            alt={businessConfig.hero.backgroundAlt}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-white/30"></div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="relative w-48 h-32 mx-auto mb-8 sm:w-64 sm:h-40 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <Image
              src={businessConfig.branding.logo.src}
              alt={businessConfig.branding.logo.alt}
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-xl border border-white/20">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              {businessConfig.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-gray-900 mb-0 max-w-2xl mx-auto leading-relaxed font-medium">
              {businessConfig.hero.subheadline}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            className="bg-painting-blue hover:bg-painting-blue-dark text-white px-8 py-4 text-lg font-semibold shadow-lg hover-lift"
            onClick={handleQuoteClick}
          >
            <Phone className="mr-2 h-5 w-5" />
            Free Estimate
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-painting-blue text-painting-blue hover:bg-painting-blue hover:text-white px-8 py-4 text-lg font-semibold shadow-lg hover-lift"
            onClick={handleConsultationClick}
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Color Consultation
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12"
        >
          <div className="bg-white/75 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-gray-800">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-painting-blue mr-2">36</span>
                <span className="text-sm">Years Experience</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-gray-300"></div>
              <div className="flex items-center">
                <span className="text-2xl font-bold text-painting-blue mr-2">2007</span>
                <span className="text-sm">Established</span>
              </div>
              <div className="hidden sm:block w-px h-8 bg-gray-300"></div>
              <div className="flex items-center">
                <span className="text-2xl font-bold text-painting-blue mr-2">100%</span>
                <span className="text-sm">Licensed & Insured</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <FreeEstimateModal
        isOpen={showEstimateModal}
        onClose={() => setShowEstimateModal(false)}
      />
      <ColorConsultationModal
        isOpen={showConsultationModal}
        onClose={() => setShowConsultationModal(false)}
      />
    </section>
  );
}
