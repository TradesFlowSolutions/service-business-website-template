// 🎨 SERVICE BUSINESS TEMPLATE CONFIGURATION
// ==========================================
// DeepAgent will customize this based on your business type and information

export const businessConfig = {
  // 📝 BASIC BUSINESS INFORMATION - DeepAgent will update these
  business: {
    name: "[YOUR BUSINESS NAME]",           // e.g. "Elite Painting Services"
    tagline: "[YOUR BUSINESS TAGLINE]",     // e.g. "Transform Your Space with Expert Painting"
    description: "[BUSINESS DESCRIPTION]",  // Brief description
    established: "[YEAR]",                  // e.g. "2010"
    experience: "[YEARS]+ years",           // e.g. "15+ years"
    location: {
      city: "[YOUR CITY]",                  // e.g. "Atlanta"
      state: "[YOUR STATE]",                // e.g. "GA"
      fullLocation: "[CITY], [STATE] and surrounding areas"
    }
  },

  // 📞 CONTACT INFORMATION - Update with your details
  contact: {
    phone: "[YOUR PHONE NUMBER]",           // e.g. "(555) 123-4567"
    email: "[YOUR EMAIL ADDRESS]",          // e.g. "info@yourbusiness.com"
    website: "www.[YOUR DOMAIN].com",       // e.g. "www.elitepainting.com"
    businessHours: {
      weekdays: "8:00 AM - 6:00 PM",
      weekend: "9:00 AM - 4:00 PM"
    }
  },

  // 👨‍💼 OWNER/CONTRACTOR INFORMATION
  owner: {
    name: "[OWNER NAME]",                   // e.g. "John Smith"
    title: "[OWNER TITLE]",                 // e.g. "Licensed Painting Contractor"
    experience: "[YEARS]+ years",           // e.g. "15+ years"
    certifications: [                       // Update with your certifications
      "[CERTIFICATION 1]",
      "[CERTIFICATION 2]",
      "[CERTIFICATION 3]"
    ]
  },

  // 🛠️ SERVICES - DeepAgent will populate based on your business type
  services: [
    // DeepAgent will generate appropriate services like:
    // - Interior Painting, Exterior Painting, Cabinet Refinishing (for painting)
    // - Landscape Design, Lawn Maintenance, Hardscaping (for landscaping)  
    // - Residential Cleaning, Commercial Cleaning, Move-in/out (for cleaning)
  ],

  // 💬 CUSTOMER TESTIMONIALS - DeepAgent will create realistic examples
  testimonials: [
    // DeepAgent will generate appropriate testimonials for your business type
  ],

  // 📸 PHOTO GALLERY - Add your project photos here
  gallery: {
    categories: [
      // DeepAgent will create categories based on your services
    ],
    photos: [
      // Upload your photos to /uploads/ folder and DeepAgent will configure
    ]
  },

  // 🎨 BRAND COLORS - Customize these for your brand
  colors: {
    primary: "#1B4B66",      // Main brand color - CHANGE THIS
    secondary: "#D4AF37",    // Accent color - CHANGE THIS
    accent: "#2D5F3F"        // Secondary accent - CHANGE THIS
  },

  // 🔍 SEO SETTINGS - DeepAgent will optimize for your business
  seo: {
    title: "[SEO TITLE]",
    description: "[SEO DESCRIPTION]", 
    keywords: "[SEO KEYWORDS]",
    ogImage: "[LOGO URL]"
  },

  // 🎭 BRANDING - Add your logo
  branding: {
    logo: {
      src: "[YOUR LOGO URL]",               // Upload logo and add URL
      alt: "[BUSINESS NAME] Logo",
      width: 200,
      height: 120
    },
    favicon: "/favicon.ico"
  },

  // 🏠 HERO SECTION
  hero: {
    backgroundImage: "[HERO IMAGE URL]",
    backgroundAlt: "[HERO IMAGE DESCRIPTION]",
    headline: "[MAIN HEADLINE]",
    subheadline: "[SUBHEADLINE]",
    ctaButtons: [
      { text: "Free Estimate", type: "primary", action: "estimate" },
      { text: "Get Quote", type: "secondary", action: "consultation" }
    ]
  },

  // ✅ KEY FEATURES - DeepAgent will customize for your business
  features: [
    // DeepAgent will generate relevant features
  ],

  // 📱 SOCIAL MEDIA (Optional)
  social: {
    facebook: "",
    instagram: "",
    google: ""
  }
};

export type BusinessConfig = typeof businessConfig;