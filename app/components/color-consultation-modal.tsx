
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, MessageCircle, Palette, Home, Camera } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ColorConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ColorConsultationModal({ isOpen, onClose }: ColorConsultationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    roomTypes: '',
    currentColors: '',
    preferredStyle: '',
    colorPreferences: '',
    inspiration: '',
    consultationType: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          type: 'color-consultation'
        }),
      });

      if (response.ok) {
        toast.success('Color consultation request submitted! We\'ll contact you to schedule your appointment.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          address: '',
          roomTypes: '',
          currentColors: '',
          preferredStyle: '',
          colorPreferences: '',
          inspiration: '',
          consultationType: '',
          message: ''
        });
        onClose();
      } else {
        throw new Error('Failed to submit request');
      }
    } catch (error) {
      toast.error('There was an error submitting your request. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-painting-blue/10 rounded-lg">
                <Palette className="h-6 w-6 text-painting-blue" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Color Consultation</h2>
                <p className="text-sm text-gray-600">Professional color guidance for your space</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-10 w-10 p-0 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-painting-blue" />
                Contact Information
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                    placeholder="(704) 555-0123"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                  placeholder="123 Main St, Charlotte, NC 28202"
                />
              </div>
            </div>

            {/* Consultation Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Palette className="h-5 w-5 text-painting-blue" />
                Consultation Details
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Consultation Type *
                </label>
                <select
                  name="consultationType"
                  value={formData.consultationType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                >
                  <option value="">Select consultation type</option>
                  <option value="in-person">In-Person Consultation</option>
                  <option value="virtual">Virtual Consultation</option>
                  <option value="phone">Phone Consultation</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Home className="inline h-4 w-4 mr-1" />
                    Rooms to Paint *
                  </label>
                  <input
                    type="text"
                    name="roomTypes"
                    value={formData.roomTypes}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                    placeholder="e.g., Living room, bedroom, kitchen"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Colors
                  </label>
                  <input
                    type="text"
                    name="currentColors"
                    value={formData.currentColors}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                    placeholder="e.g., Beige, white, blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Style
                </label>
                <select
                  name="preferredStyle"
                  value={formData.preferredStyle}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                >
                  <option value="">What style do you prefer?</option>
                  <option value="modern">Modern/Contemporary</option>
                  <option value="traditional">Traditional</option>
                  <option value="farmhouse">Farmhouse</option>
                  <option value="coastal">Coastal</option>
                  <option value="rustic">Rustic</option>
                  <option value="transitional">Transitional</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color Preferences
                </label>
                <textarea
                  name="colorPreferences"
                  value={formData.colorPreferences}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                  placeholder="What colors do you love? Any colors to avoid? Neutrals, bold colors, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Camera className="inline h-4 w-4 mr-1" />
                  Inspiration & Goals
                </label>
                <textarea
                  name="inspiration"
                  value={formData.inspiration}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                  placeholder="Describe your vision, inspiration photos, mood you want to create, or specific goals for the space..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-painting-blue focus:border-transparent"
                  placeholder="Any other details about your space, lighting, furniture, or concerns..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-painting-blue hover:bg-painting-blue-dark text-white py-3 text-lg font-semibold"
              >
                {isSubmitting ? 'Submitting...' : 'Schedule My Consultation'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="px-8 py-3 border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Button>
            </div>

            <div className="text-center text-sm text-gray-600">
              <p>We'll contact you to schedule your color consultation at a convenient time.</p>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
