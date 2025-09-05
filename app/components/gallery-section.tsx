
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export default function GallerySection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [displayedCount, setDisplayedCount] = useState(6);
  
  const ITEMS_PER_PAGE = 6;

  // Happy Homes Painting Gallery - Professional project descriptions with detailed craftsmanship details
  const galleryImages = [
    // INTERIOR PROJECTS - Foyers, bathrooms, bedrooms, living rooms, dining rooms, and sunrooms
    {
      src: "https://cdn.abacus.ai/images/f33eda59-adfb-4e68-8712-027545767f2e.png",
      alt: "Happy Homes Painting elegant foyer entrance with green-gray walls and fireplace - Charlotte NC",
      category: "Interior",
      title: "Elegant Foyer Entrance Transformation",
      description: "Calming green‑gray walls framing a fireplace feature, creating a modern rustic makeover"
    },
    {
      src: "https://cdn.abacus.ai/images/f0c76c5d-47cc-4598-9777-207f650ce300.png",
      alt: "Happy Homes Painting modern bathroom with rich red walls - Bold interior painting Charlotte",
      category: "Interior",
      title: "Modern Bathroom with Rich Red Walls",
      description: "Dramatic red walls with a flawless, even sheen turn this small bath into a showpiece."
    },
    {
      src: "https://cdn.abacus.ai/images/6c1b4601-15e3-4e64-8945-797dc42e2019.png",
      alt: "Happy Homes Painting soft gray bathroom interior - Professional interior painting Charlotte NC",
      category: "Interior",
      title: "Soft Gray Bath Interior Makeover",
      description: "Fresh bathroom interior showcasing soft gray walls, clean lines, and bright professional finish."
    },
    {
      src: "https://cdn.abacus.ai/images/b0a2b154-012a-4d05-b30f-0c2609ecb5e2.png",
      alt: "Happy Homes Painting spacious living room with blue-gray walls - Professional wall painting Charlotte",
      category: "Interior",
      title: "Spacious Living Room Refresh",
      description: "Walls repainted in a serene blue-gray with razor‑sharp white crown and chair rail for a crisp, modern finish."
    },
    {
      src: "https://cdn.abacus.ai/images/551ec66e-4355-4c70-9b9b-8affd941517d.png",
      alt: "Happy Homes Painting cozy bedroom with chocolate accents - Complete room makeover Charlotte NC",
      category: "Interior",
      title: "Cozy Bedroom Transformation",
      description: "Rich chocolate accents and soft neutrals create depth, with crisp trim work and clean edges throughout."
    },
    {
      src: "https://cdn.abacus.ai/images/41a0c006-5964-4049-a031-bf0c0a25aca1.png",
      alt: "Happy Homes Painting dining room nook with gray walls - Charlotte painting services",
      category: "Interior",
      title: "Dining Room Nook Makeover",
      description: "Smooth, warm gray walls and bright white trim elevate the eating area and tie seamlessly into the kitchen."
    },
    {
      src: "https://cdn.abacus.ai/images/ce4a3e39-30db-44ad-92f1-69d7754b0790.png",
      alt: "Happy Homes Painting welcoming bright entrance foyer - Quality painting Charlotte",
      category: "Interior",
      title: "Welcoming Bright Entrance Foyer",
      description: "Fresh white paint throughout the entry and stair hall amplifies light and highlights the architectural details."
    },
    {
      src: "https://cdn.abacus.ai/images/ddddbc44-a576-4051-ba91-488d8d030d7f.png",
      alt: "Happy Homes Painting vaulted lounge with airy blue walls - Charlotte NC painting contractor",
      category: "Interior",
      title: "Vaulted Lounge in Airy Blue",
      description: "Tranquil blue walls and immaculate trim bring out the ceiling height and natural light for a relaxing retreat."
    },
    {
      src: "https://cdn.abacus.ai/images/a92ebad7-5f56-4bb1-beeb-9586edaca73c.png",
      alt: "Happy Homes Painting classic blue exterior siding - Exterior painting Charlotte NC",
      category: "Exterior",
      title: "Classic Blue Exterior Refresh",
      description: "Durable, even-coat blue siding with crisp white trim and black accents delivers standout curb appeal."
    },
    {
      src: "https://cdn.abacus.ai/images/0196d183-99e6-41f3-bb70-7c11e5a238dd.png",
      alt: "Happy Homes Painting sage green exterior repaint - Professional painting service Charlotte",
      category: "Exterior",
      title: "Sage Green Exterior Repaint",
      description: "Smooth sage boards and bright white trim create a timeless, clean look from porch to peak."
    },

    // CABINET PROJECTS - Kitchen cabinet painting and refinishing transformations
    {
      src: "https://cdn.abacus.ai/images/517c18c0-c0ea-4ba7-9eae-fdb6bdd75f3c.png",
      alt: "Happy Homes Painting sleek cabinet refinish in light gray - Professional cabinet painting Charlotte",
      category: "Cabinets",
      title: "Sleek Cabinet Refinish",
      description: "Factory-smooth cabinet enamel in a modern light gray, finished with sharp lines and matte black hardware."
    },
    {
      src: "https://cdn.abacus.ai/images/a3ddc8ca-6591-4cbb-9cb2-8cd939d3991f.png",
      alt: "Happy Homes Painting moss green kitchen cabinets - Cabinet refinishing Charlotte",
      category: "Cabinets",
      title: "Moss Green Kitchen Cabinets",
      description: "Cabinets professionally painted in a soft green with silky, with silver hardware and new backsplash."
    },
    {
      src: "https://cdn.abacus.ai/images/e2dc5307-aca1-4a9d-9d69-035c21ad8522.png",
      alt: "Happy Homes Painting classic white cabinet makeover - Cabinet painting Charlotte NC",
      category: "Cabinets",
      title: "Classic White Cabinet Makeover",
      description: "Refinished kitchen cabinets to a clean, reflective white with elegant brass pulls."
    },
    {
      src: "https://cdn.abacus.ai/images/7f22759e-8144-49cb-b8f0-4a9b243454e4.png",
      alt: "Happy Homes Painting kitchen cabinet before transformation - Expert cabinet refinishing Charlotte",
      category: "Cabinets",
      title: "Kitchen Cabinet \"Before\" Transformation",
      description: "Rich wood cabinets and new counters captured pre‑paint to showcase the dramatic transformation to come"
    },
    {
      src: "https://cdn.abacus.ai/images/658285eb-1f6e-40c9-b3da-a7b06db9ab32.png",
      alt: "Happy Homes Painting kitchen cabinet after transformation - Complete cabinet painting Charlotte",
      category: "Cabinets",
      title: "Kitchen Cabinet \"After\" Transformation",
      description: "Seamless, uniform finish around detailed profiles and crown—bright, durable, and kitchen‑ready."
    },
    {
      src: "https://cdn.abacus.ai/images/dc26a46e-e82b-463a-aba9-ac03bdc05869.png",
      alt: "Happy Homes Painting calm coastal bedroom with gray walls - Interior painting Charlotte",
      category: "Interior",
      title: "Calm Coastal Bedroom",
      description: "Tranquil bedroom featuring soft gray walls with flawless edges set a serene, coastal vibe calming color palette"
    },
    {
      src: "https://cdn.abacus.ai/images/d73a5fea-232b-423d-b085-27371a36006a.png",
      alt: "Happy Homes Painting deep blue island cabinets accent - Professional cabinet painting Charlotte",
      category: "Cabinets",
      title: "Deep Blue Island Cabinets Accent",
      description: "Satin navy island with flawless spray finish and black pulls adds custom contrast to the kitchen."
    },
    {
      src: "https://cdn.abacus.ai/images/a6cb8978-4761-4e07-a740-3f547f228ade.png",
      alt: "Happy Homes Painting compact kitchen cabinet before transformation - Cabinet painting Charlotte",
      category: "Cabinets",
      title: "Compact Kitchen Cabinet Refresh (Before)",
      description: "Original oak cabinetry captured pre-paint to highlight the dramatic upgrade."
    },
    {
      src: "https://cdn.abacus.ai/images/3fafc038-e7d7-495a-8a1d-73bc5fcf91e9.png",
      alt: "Happy Homes Painting compact kitchen cabinet refresh - Cabinet painting Charlotte",
      category: "Cabinets",
      title: "Compact Kitchen Cabinet Refresh (After)",
      description: "Oak cabinets transformed to a bright, durable white with sharp edges and matte black hardware."
    },
    {
      src: "https://cdn.abacus.ai/images/cb55a040-ad64-40d6-9f33-7713c73e7c7e.png",
      alt: "Happy Homes Painting bright white kitchen cabinets - Professional cabinet refinishing Charlotte",
      category: "Cabinets",
      title: "Bright White Kitchen Cabinets",
      description: "Factory-smooth enamel in pure white refreshes the whole kitchen while pairing perfectly with existing granite."
    },
    {
      src: "https://cdn.abacus.ai/images/9b153505-ac5d-46b2-ab18-5c60298343dc.png",
      alt: "Happy Homes Painting sunshine yellow exterior repaint - Charlotte exterior painting",
      category: "Exterior",
      title: "Sunshine Yellow Exterior Repaint",
      description: "Cheerful yellow siding with crisp white trim and clean, cut lines for precise professional finish"
    },
    {
      src: "https://cdn.abacus.ai/images/73235971-be3e-42b1-9e85-6371a6e8a725.png",
      alt: "Happy Homes Painting two-tone ceiling feature room - Interior painting Charlotte NC",
      category: "Interior",
      title: "Two-Tone Ceiling Feature Room",
      description: "Rich, moody ceiling band with pristine white crown and soft gray walls—razor-clean lines showcase the architecture."
    }
  ];

  // Simple filter categories
  const categories = ['All', 'Interior', 'Exterior', 'Cabinets'];
  
  // Simple filtering function
  const getAllFilteredImages = () => {
    let filtered = galleryImages;
    
    // Apply category filter
    if (filter !== 'All') {
      filtered = filtered.filter(img => img.category === filter);
    }
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(img => 
        img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    return filtered;
  };

  const allFilteredImages = getAllFilteredImages();
  
  // Paginated images to display
  const filteredImages = allFilteredImages.slice(0, displayedCount);

  // Reset displayed count when filter or search changes
  const resetPagination = () => {
    setDisplayedCount(6);
  };

  // Handle filter change
  const handleFilterChange = (category: string) => {
    setFilter(category);
    resetPagination();
  };

  // Handle search change  
  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  // Load more images
  const loadMore = () => {
    setDisplayedCount(prev => Math.min(prev + ITEMS_PER_PAGE, allFilteredImages.length));
  };

  // Check if there are more images to load
  const hasMore = displayedCount < allFilteredImages.length;
  
  // Get count for each category
  const getCategoryCount = (category: string) => {
    if (category === 'All') return galleryImages.length;
    return galleryImages.filter(img => img.category === category).length;
  };

  return (
    <section id="gallery" className="py-20 px-4 warm-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Our Work
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            Browse {galleryImages.length} amazing transformations we've completed for Charlotte homeowners. Use filters to find exactly what you're looking for.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects... (e.g., 'kitchen', 'transformation', 'bedroom')"
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full px-6 py-5 pl-14 pr-6 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-3 focus:ring-painting-blue/30 focus:border-painting-blue shadow-lg transition-all duration-200 touch-manipulation"
              />
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              {searchTerm && (
                <button
                  onClick={() => handleSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-5 flex items-center touch-manipulation"
                  aria-label="Clear search"
                >
                  <svg className="h-6 w-6 text-gray-400 hover:text-gray-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
          
          {/* Enhanced Filter Buttons with Counts */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((category) => {
              const count = getCategoryCount(category);
              return (
                <button
                  key={category}
                  onClick={() => handleFilterChange(category)}
                  className={`px-6 py-4 rounded-full text-lg font-semibold transition-all duration-200 flex items-center gap-2 touch-manipulation ${
                    filter === category
                      ? 'bg-painting-blue text-white shadow-xl scale-105'
                      : 'bg-white text-gray-700 hover:bg-painting-blue/10 hover:text-painting-blue active:bg-painting-blue/20 hover:scale-105'
                  } shadow-lg border-2 min-h-[56px] transform hover:shadow-xl`}
                >
                  <span>{category}</span>
                  <span className={`text-sm px-2 py-1 rounded-full font-bold ${
                    filter === category 
                      ? 'bg-white/25 text-white' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Results Summary */}
          <div className="text-lg text-gray-500 mb-6">
            {allFilteredImages.length === galleryImages.length ? (
              `Showing ${displayedCount} of ${allFilteredImages.length} projects`
            ) : (
              `Showing ${displayedCount} of ${allFilteredImages.length} matching projects${searchTerm ? ` for "${searchTerm}"` : ''}`
            )}
            {filter !== 'All' && (
              <span className="ml-2">
                in <span className="font-semibold text-painting-blue">{filter}</span>
              </span>
            )}
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {filteredImages.map((image, index) => (
            <motion.div
              key={`${image.category}-${index}-${image.title}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="hover-lift shadow-2xl border-0 overflow-hidden group transform hover:scale-[1.02] transition-all duration-300">
                <div className="relative aspect-[3/2] bg-muted overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                      <ExternalLink className="h-8 w-8 text-white mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">View Details</p>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-painting-blue bg-painting-blue/10 px-3 py-2 rounded-lg">
                      {image.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{image.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{image.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        {hasMore && filteredImages.length > 0 && (
          <div className="text-center mb-16">
            <motion.button
              onClick={loadMore}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-painting-blue text-white rounded-xl font-semibold text-lg shadow-lg hover:bg-painting-blue-dark transition-all duration-200 hover:shadow-xl"
            >
              Load More Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>
            <p className="text-gray-500 mt-3 text-sm">
              {allFilteredImages.length - displayedCount} more projects available
            </p>
          </div>
        )}

        {/* No Results Message */}
        {allFilteredImages.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-6">
              <svg className="h-20 w-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No projects found</h3>
            <p className="text-gray-600 mb-6 text-lg">
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <button
              onClick={() => {
                handleFilterChange('All');
                handleSearchChange('');
              }}
              className="inline-flex items-center px-8 py-4 border-2 border-painting-blue text-painting-blue rounded-xl hover:bg-painting-blue hover:text-white transition-colors touch-manipulation font-semibold text-lg shadow-lg hover:shadow-xl"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-white rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto border border-gray-100">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Start Your Project?
            </h3>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Let's discuss your vision and create something beautiful for your home
            </p>
            <Button
              size="lg"
              className="bg-painting-blue hover:bg-painting-blue-dark text-white px-10 py-5 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get Free Estimate
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
