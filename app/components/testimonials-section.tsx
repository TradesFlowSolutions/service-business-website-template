
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Mary E',
    location: 'Charlotte, NC',
    rating: 5,
    text: "We had our kitchen painted yesterday and it is stunning. Andrew was quick, affordable, and professional. He even gave me some ideas on finishing touches we could implement with our new color. Really loving our space. Andrew was able to re-paint the base boards to make clean lines and cover up the edges where the previous painters had been lazy. Overall I'm so impressed with the way it came out. Thank you again Andrew!",
    project: 'Kitchen Painting'
  },
  {
    name: 'Kevin D',
    location: 'Charlotte, NC', 
    rating: 5,
    text: "We had our entry way and hallway painted along with our white stair spindles. I contacted Andrew and he came out for a free estimate. Within 15 mins, we had a quote and two days later he was painting. Not only did he paint, he patched up the walls as well. Andrew was extremely professional, quick and affordable. He completed all the work in one day! I highly recommend Andrew. We will use him again in the future for sure!",
    project: 'Entry Way & Hallway'
  },
  {
    name: 'Dameron Z',
    location: 'Charlotte, NC',
    rating: 5,
    text: "Andrew's the best painter we've ever used, he's super clean, fast and detail oriented. He's extremely knowledgeable about Sherwin Williams paints and their colors... he makes great recommendations and has a keen eye for design. He's very professional and his prices are appropriate and affordable. He takes care of everything that comes along with the painting as far as moving furniture, removing pictures and curtain rods from the wall etc. It's the little things that matter! I've already recommended him to two of our neighbors.",
    project: 'Interior Painting'
  }
];

const beforeAfterImages = [
  {
    before: 'https://i.pinimg.com/736x/6b/e1/be/6be1be463b2996ce80e4819b6b1a5fe9.jpg',
    after: 'https://res.cloudinary.com/brickandbatten/images/c_scale,w_464,h_244,dpr_2/f_auto,q_auto/v1716912653/wordpress_assets/87951-actual-BA_106352d3beb/87951-actual-BA_106352d3beb.jpg?_i=AA',
    title: 'Exterior Transformation'
  }
];

export default function TestimonialsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Read what Charlotte homeowners are saying about our painting services
          </p>
        </motion.div>

        {/* Before/After Showcase - Kitchen Cabinet Transformation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-4">
            Amazing Kitchen Cabinet Transformation
          </h3>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            See how we transformed this Charlotte kitchen from outdated oak cabinets to stunning modern white finish
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="overflow-hidden shadow-lg hover-lift">
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src="https://cdn.abacus.ai/images/8bc400f7-fccc-4b14-8995-ed984eb841e3.png"
                  alt="Before kitchen cabinet transformation - Original oak cabinets in Charlotte NC"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold shadow-lg">
                  BEFORE
                </div>
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-1">Original Oak Finish</h4>
                <p className="text-sm text-gray-600">Traditional oak cabinets showing their age</p>
              </CardContent>
            </Card>
            <Card className="overflow-hidden shadow-lg hover-lift">
              <div className="relative aspect-[4/3] bg-muted">
                <Image
                  src="https://cdn.abacus.ai/images/427ea9e5-e85b-4c2b-8a0d-31f5eb1cc602.png"
                  alt="After kitchen cabinet transformation - Beautiful white painted cabinets in Charlotte NC"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 bg-green-600 text-white px-3 py-1 rounded text-sm font-semibold shadow-lg">
                  AFTER
                </div>
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-1">Modern White Finish</h4>
                <p className="text-sm text-gray-600">Professional cabinet painting transformation</p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600 italic">
              "Andrew's team completely transformed our kitchen! The cabinet painting looks absolutely perfect." - Happy Charlotte Homeowner
            </p>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
            >
              <Card className="h-full shadow-lg hover-lift border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <Quote className="h-8 w-8 text-painting-blue mr-3" />
                    <div className="flex">{renderStars(testimonial.rating)}</div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {testimonial.name}
                        </p>
                        <p className="text-sm text-gray-600">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-painting-blue font-medium mt-2 bg-painting-blue/10 px-2 py-1 rounded inline-block">
                      {testimonial.project}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16 bg-painting-blue/5 rounded-2xl p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-painting-blue mb-2">5.0★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-painting-blue mb-2">500+</div>
              <div className="text-sm text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-painting-blue mb-2">17+</div>
              <div className="text-sm text-gray-600">Years in Charlotte</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
