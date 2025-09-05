
import Image from 'next/image';
import { MapPin, Phone, Mail, Facebook, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="relative w-40 h-14">
              <Image
                src="https://cdn.abacus.ai/images/16a0ba3a-dcb3-4c82-945e-a87a6ed870a5.png"
                alt="Happy Homes Painting Logo"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Transforming Charlotte homes with professional painting services since 2007. 
              36 years of experience, licensed contractor, quality guaranteed.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">Interior Painting</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">Exterior Painting</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">Cabinet Refinishing</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">Color Consultation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-painting-blue mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  7400 Millstone Cir SW<br />
                  Concord, NC 28025
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-painting-blue flex-shrink-0" />
                <a href="tel:7048044513" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">
                  (704) 804-4513
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-painting-blue flex-shrink-0" />
                <a href="mailto:raphael@happyhomespainting.net" className="text-gray-300 hover:text-painting-blue transition-colors text-sm">
                  raphael@happyhomespainting.net
                </a>
              </div>
            </div>
          </div>

          {/* Social & Reviews */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Connect With Us</h3>
            <div className="space-y-3">
              <a
                href="https://www.facebook.com/happypainting"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-painting-blue transition-colors text-sm"
              >
                <Facebook className="h-4 w-4" />
                Follow us on Facebook
              </a>
              <a
                href="https://www.yelp.com/biz/happy-homes-painting-concord-3?osq=Small+businesses"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-painting-blue transition-colors text-sm"
              >
                <Star className="h-4 w-4" />
                Review us on Yelp
              </a>
            </div>
            
            <div className="pt-4 border-t border-gray-800">
              <p className="text-gray-400 text-xs">
                Licensed Contractor<br />
                Fully Insured & Bonded
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Happy Homes Painting. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 sm:mt-0">
            Serving Charlotte & surrounding areas since 2007
          </p>
        </div>
      </div>
    </footer>
  );
}
