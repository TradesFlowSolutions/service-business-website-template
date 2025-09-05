
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Badge, CheckCircle, Star, Award } from 'lucide-react';

export default function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Happy Homes Painting
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bringing professional painting excellence to Charlotte since 2007
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="https://images.squarespace-cdn.com/content/v1/665cca210f92397e75bc9e4a/67d4a964-f955-416d-b828-729d4261d603/bigstock_125573201_.jpg"
                alt="Andrew Raphael professional painter at work"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-xl border">
              <div className="flex items-center gap-2 mb-2">
                <Award className="h-5 w-5 text-painting-blue" />
                <span className="font-semibold text-gray-900">Licensed Contractor</span>
              </div>
              <p className="text-sm text-gray-600">Fully insured & bonded</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Meet Andrew Raphael
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With 36 years of painting experience, Andrew founded Happy Homes Painting in 2007 
                after relocating from Fort Lauderdale, FL to Charlotte. His passion for transforming 
                homes with quality craftsmanship and attention to detail has made Happy Homes Painting 
                a trusted name throughout Charlotte and surrounding areas.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-painting-blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Expert Interior Specialists</h4>
                  <p className="text-gray-600">Specializing in interior repaints using premium Sherwin Williams paint</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-painting-blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Local Charlotte Expert</h4>
                  <p className="text-gray-600">Deep understanding of local homes and climate considerations</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-painting-blue mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Quality Guaranteed</h4>
                  <p className="text-gray-600">Licensed, insured, and committed to exceptional results</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-painting-blue mb-1">36</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-painting-blue mb-1">500+</div>
                <div className="text-sm text-gray-600">Homes Painted</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-painting-blue mb-1">100%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
