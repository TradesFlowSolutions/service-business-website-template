
// 🎨 EXAMPLE BUSINESS CONFIGURATION
// ================================
// This is an example using Happy Homes Painting data
// Copy this to business-config.ts and customize with your business info

export const businessConfig = {
  // 📝 BASIC BUSINESS INFORMATION
  business: {
    name: "Happy Homes Painting",
    tagline: "Transform Your Home with Professional Painting",
    description: "Professional painting services with expert craftsmanship since 2007",
    established: "2007",
    experience: "36+ years",
    location: {
      city: "Charlotte",
      state: "NC",
      fullLocation: "Charlotte, NC and surrounding areas"
    }
  },

  // 📞 CONTACT INFORMATION
  contact: {
    phone: "(980) 949-5200",
    email: "raphael@happyhomespainting.net",
    website: "www.happyhomespainting.com",
    businessHours: {
      weekdays: "8:00 AM - 6:00 PM",
      weekend: "9:00 AM - 4:00 PM"
    }
  },

  // 👨‍💼 OWNER/CONTRACTOR INFORMATION
  owner: {
    name: "Andrew Raphael",
    title: "Licensed Painting Contractor",
    experience: "36+ years",
    certifications: [
      "Licensed Contractor",
      "Insured",
      "Sherwin Williams Certified"
    ]
  },

  // 🛠️ SERVICES OFFERED
  services: [
    {
      name: "Interior Painting",
      description: "Professional interior repaints using premium Sherwin Williams paint",
      icon: "Home",
      features: [
        "Premium Sherwin Williams paint",
        "Expert color consultation",
        "Clean, professional finish"
      ]
    },
    {
      name: "Exterior Painting",
      description: "Weather-resistant exterior painting to protect and beautify your home",
      icon: "Building",
      features: [
        "Weather-resistant coatings",
        "Pressure washing included",
        "5-year warranty"
      ]
    },
    {
      name: "Cabinet Refinishing",
      description: "Transform your kitchen with professional cabinet painting and refinishing",
      icon: "ChefHat",
      features: [
        "Custom color matching",
        "Durable finish",
        "Kitchen makeover expertise"
      ]
    }
  ],

  // 💬 CUSTOMER TESTIMONIALS
  testimonials: [
    {
      name: "Sarah Johnson",
      location: "Myers Park, Charlotte",
      rating: 5,
      text: "Andrew and his team did an amazing job painting our entire home interior. Professional, clean, and the results exceeded our expectations!",
      service: "Interior Painting"
    },
    {
      name: "Mike Chen",
      location: "SouthPark, Charlotte",
      rating: 5,
      text: "Best painting contractor in Charlotte! The cabinet refinishing completely transformed our kitchen. Highly recommend!",
      service: "Cabinet Refinishing"
    },
    {
      name: "Jennifer Martinez",
      location: "Dilworth, Charlotte",
      rating: 5,
      text: "Outstanding exterior painting service. The team was professional, timely, and the quality is exceptional. Our home looks brand new!",
      service: "Exterior Painting"
    }
  ],

  // 📸 PHOTO GALLERY CONFIGURATION
  gallery: {
    categories: [
      "All Projects",
      "Interior Painting",
      "Exterior Painting",
      "Kitchen Cabinets",
      "Living Rooms",
      "Bedrooms"
    ],
    photos: [
      {
        src: "/uploads/sample-project-01.jpg",
        alt: "Beautiful dramatic ceiling feature with navy blue paint and white trim details",
        category: "Interior Painting",
        title: "Dramatic Ceiling Feature",
        description: "Navy Blue Ceiling with White Trim"
      },
      {
        src: "/uploads/sample-project-02.jpg",
        alt: "Elegant living room interior painting in warm gray with modern fireplace and high ceilings",
        category: "Living Rooms",
        title: "Modern Living Room",
        description: "Gray Walls with Statement Fireplace"
      },
      {
        src: "/uploads/sample-project-03.jpg",
        alt: "Kitchen cabinet refinishing transformation from wood to clean white with modern hardware",
        category: "Kitchen Cabinets",
        title: "Kitchen Cabinet Makeover",
        description: "Wood to White Cabinet Transformation"
      }
    ]
  },

  // 🎨 BRAND COLORS
  colors: {
    primary: "#1B4B66",    // Deep blue
    secondary: "#D4AF37",  // Gold
    accent: "#2D5F3F",     // Forest green
    neutral: {
      50: "#F8FAFC",
      100: "#F1F5F9",
      200: "#E2E8F0",
      300: "#CBD5E1",
      400: "#94A3B8",
      500: "#64748B",
      600: "#475569",
      700: "#334155",
      800: "#1E293B",
      900: "#0F172A"
    }
  },

  // 🔍 SEO SETTINGS
  seo: {
    title: "Happy Homes Painting - Professional Painting Services in Charlotte, NC",
    description: "Transform your Charlotte home with Happy Homes Painting. 36+ years experience, licensed contractor, interior & exterior painting, cabinet refinishing. Free estimates!",
    keywords: "painting contractor Charlotte NC, interior painting, exterior painting, cabinet refinishing, Sherwin Williams paint, home painting services",
    ogImage: "https://cdn.abacus.ai/images/16a0ba3a-dcb3-4c82-945e-a87a6ed870a5.png"
  },

  // 🎭 BRANDING ASSETS
  branding: {
    logo: {
      src: "https://cdn.abacus.ai/images/16a0ba3a-dcb3-4c82-945e-a87a6ed870a5.png",
      alt: "Happy Homes Painting Logo",
      width: 200,
      height: 120
    },
    favicon: "/favicon.ico"
  },

  // 🏠 HERO SECTION SETTINGS
  hero: {
    backgroundImage: "https://media.architecturaldigest.com/photos/64af203965d14ac27d571158/16:9/w_2560%2Cc_limit/AD050119_ED_LETTER_01.jpg",
    backgroundAlt: "Beautiful modern living room with professional interior painting",
    headline: "Professional Painting Services in Charlotte",
    subheadline: "Transform your home with expert craftsmanship and premium materials",
    ctaButtons: [
      {
        text: "Free Estimate",
        type: "primary",
        action: "estimate"
      },
      {
        text: "Color Consultation",
        type: "secondary",
        action: "consultation"
      }
    ]
  },

  // ✅ KEY FEATURES/BENEFITS
  features: [
    "36+ years of painting experience",
    "Licensed and insured contractor",
    "Premium Sherwin Williams paint",
    "Free color consultation",
    "Clean, professional service",
    "Satisfaction guaranteed"
  ],

  // 📱 SOCIAL MEDIA LINKS (Optional)
  social: {
    facebook: "",
    instagram: "",
    google: ""
  }
};

export type BusinessConfig = typeof businessConfig;
