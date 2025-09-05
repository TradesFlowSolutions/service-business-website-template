
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, Facebook, Star } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result?.success) {
        toast.success(result?.message || 'Thank you for your inquiry!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          message: ''
        });
      } else {
        toast.error(result?.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: '7400 Millstone Cir SW\nConcord, NC 28025',
      link: 'https://maps.google.com/?q=7400+Millstone+Cir+SW+Concord+NC+28025'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '(704) 804-4513',
      link: 'tel:7048044513'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'raphael@happyhomespainting.net',
      link: 'mailto:raphael@happyhomespainting.net'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: 'Mon-Fri: 7AM-6PM\nSat: 8AM-4PM\nSun: By appointment'
    }
  ];

  return (
    <section id="contact" className="section-padding warm-bg">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get Your Free Estimate
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to transform your home? Contact us today for a free consultation and estimate
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Name *
                      </label>
                      <Input
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                        className="border-gray-300 focus:ring-painting-blue focus:border-painting-blue"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="border-gray-300 focus:ring-painting-blue focus:border-painting-blue"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Phone
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="(704) 555-0123"
                        className="border-gray-300 focus:ring-painting-blue focus:border-painting-blue"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Service Needed
                      </label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger className="border-gray-300 focus:ring-painting-blue focus:border-painting-blue">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="interior-painting">Interior Painting</SelectItem>
                          <SelectItem value="exterior-painting">Exterior Painting</SelectItem>
                          <SelectItem value="cabinet-refinishing">Cabinet Refinishing</SelectItem>
                          <SelectItem value="room-painting">Room Painting</SelectItem>
                          <SelectItem value="wallpaper-removal">Wallpaper Removal</SelectItem>
                          <SelectItem value="room-staining">Room Staining</SelectItem>
                          <SelectItem value="color-consultation">Color Consultation</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Project Details *
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      rows={4}
                      required
                      className="border-gray-300 focus:ring-painting-blue focus:border-painting-blue"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-painting-blue hover:bg-painting-blue-dark text-white py-3 text-lg font-semibold"
                  >
                    {isSubmitting ? 'Sending...' : 'Get Free Estimate'}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    We'll get back to you within 24 hours with your free estimate
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={info.title} className="flex items-start gap-4">
                    <div className="bg-painting-blue/10 p-3 rounded-lg">
                      <info.icon className="h-6 w-6 text-painting-blue" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-600 hover:text-painting-blue transition-colors whitespace-pre-line"
                          {...(info.link.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p className="text-gray-600 whitespace-pre-line">{info.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Area */}
            <Card className="bg-painting-blue/5 border-painting-blue/20">
              <CardContent className="p-6">
                <h4 className="font-bold text-gray-900 mb-3">Service Areas</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  We proudly serve Charlotte, Concord, and surrounding areas in North Carolina. 
                  Contact us to confirm if we service your specific location.
                </p>
              </CardContent>
            </Card>

            {/* Social Links & Reviews */}
            <Card className="bg-white border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-bold text-gray-900 mb-4">Follow & Review Us</h4>
                <div className="space-y-4">
                  <a
                    href="https://www.facebook.com/happypainting"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                    <span>Follow us on Facebook</span>
                  </a>
                  <a
                    href="https://www.yelp.com/biz/happy-homes-painting-concord-3?osq=Small+businesses"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-600 hover:text-red-600 transition-colors"
                  >
                    <Star className="h-5 w-5" />
                    <span>Review us on Yelp</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
