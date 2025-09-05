# Service Business Website Template

A professional, customizable website template for service-based businesses including painters, landscapers, cleaning services, HVAC contractors, and general home improvement companies.

## 🎯 Template Overview

This Next.js 14 template creates modern, responsive websites for service businesses with:

- **Professional Design** - Clean, modern layout that builds trust
- **Lead Generation** - Built-in contact forms and quote request modals
- **Mobile Responsive** - Optimized for all devices
- **SEO Optimized** - Built with Next.js for excellent search engine performance
- **Easy Customization** - Simple configuration file for quick setup
- **Gallery System** - Showcase your work with organized photo galleries
- **Service Showcase** - Highlight your services with custom sections

## 🏢 Perfect For

- 🎨 **Painting Contractors** (interior, exterior, cabinets)
- 🌿 **Landscaping Services** (design, maintenance, hardscaping)
- 🧽 **Cleaning Services** (residential, commercial, move-in/out)
- 🔧 **Home Improvement** (general contractors, repairs)
- ❄️ **HVAC Contractors** (heating, cooling, maintenance)
- 🚿 **Plumbing Services**
- ⚡ **Electrical Services**
- 🏠 **Roofing Contractors**

## 🚀 Quick Start

### Method 1: Use Key Template Files (Recommended)

Upload these 5 key files to your AI assistant (Claude, ChatGPT, etc.) and ask them to generate the complete website:

1. `business-config.ts` - Business configuration
2. `package.json` - Dependencies and scripts
3. `layout.tsx` - Root layout component
4. `page.tsx` - Homepage component
5. `globals.css` - Global styles

**Prompt to use:**
```
Please create a complete Next.js 14 website using these template files. Generate all necessary components, API routes, and configuration files for a professional service business website.
```

### Method 2: Manual Setup

```bash
# Clone this repository
git clone [your-repo-url]
cd service-business-website-template

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

## ⚙️ Customization

### 1. Business Configuration

Edit `config/business-config.ts` to customize:

```typescript
export const businessConfig = {
  business: {
    name: "Your Business Name",
    tagline: "Your Professional Tagline",
    phone: "(555) 123-4567",
    email: "contact@yourbusiness.com",
    address: {
      street: "123 Main St",
      city: "Your City",
      state: "ST",
      zip: "12345"
    }
  },
  services: [
    {
      name: "Service Name",
      description: "Service description",
      price: "Starting at $X",
      features: ["Feature 1", "Feature 2"]
    }
  ],
  // ... more configuration options
}
```

### 2. Colors & Branding

Update `tailwind.config.ts` for your brand colors:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#your-color-50',
        500: '#your-primary-color',
        600: '#your-color-600',
        // ... other shades
      }
    }
  }
}
```

### 3. Images & Gallery

1. Add your business photos to `public/images/`
2. Update gallery configuration in `components/gallery-section.tsx`
3. Replace logo and favicon in `public/`

### 4. Content Updates

- **Services**: Edit service array in `business-config.ts`
- **About Section**: Update owner info in `business-config.ts`
- **Testimonials**: Add customer reviews in `business-config.ts`
- **Contact Info**: Update all contact details in `business-config.ts`

## 📁 Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   └── api/               # API routes
│       ├── contact/       # Contact form endpoint
│       └── quote/         # Quote request endpoint
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   └── dialog.tsx
│   ├── navigation.tsx    # Site navigation
│   ├── hero-section.tsx  # Homepage hero
│   ├── about-section.tsx # About/owner section
│   ├── services-section.tsx # Services showcase
│   ├── gallery-section.tsx # Photo gallery
│   ├── testimonials-section.tsx # Customer reviews
│   ├── contact-section.tsx # Contact form
│   ├── footer.tsx        # Site footer
│   ├── free-estimate-modal.tsx # Lead generation
│   └── color-consultation-modal.tsx # Service modal
├── config/               # Configuration
│   └── business-config.ts # Main business configuration
├── lib/                  # Utilities
│   ├── utils.ts         # Helper functions
│   └── validations.ts   # Form validation schemas
├── public/               # Static assets
│   ├── images/          # Business photos
│   ├── favicon.ico
│   └── logo.png
└── hooks/               # Custom React hooks
    └── use-intersection-observer.ts
```

## 🎨 Customization Examples

### For Painting Contractors
```typescript
services: [
  {
    name: "Interior Painting",
    description: "Transform your home's interior with professional painting",
    price: "Starting at $2,500",
    features: ["Color consultation", "Premium paints", "Clean finish"]
  },
  {
    name: "Exterior Painting",
    description: "Protect and beautify your home's exterior",
    price: "Starting at $4,500",
    features: ["Weather-resistant paints", "Surface preparation", "Warranty"]
  }
]
```

### For Landscaping Services
```typescript
services: [
  {
    name: "Landscape Design",
    description: "Custom landscape design and installation",
    price: "Starting at $3,000",
    features: ["3D design", "Plant selection", "Installation"]
  },
  {
    name: "Lawn Maintenance",
    description: "Regular lawn care and maintenance services",
    price: "Starting at $150/month",
    features: ["Weekly mowing", "Fertilization", "Weed control"]
  }
]
```

## 📧 Contact Form Setup

1. Sign up for [Resend](https://resend.com) (free tier available)
2. Get your API key
3. Add to `.env.local`:
```
RESEND_API_KEY=your_api_key_here
CONTACT_EMAIL=your_business_email@domain.com
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Other Platforms
- **Netlify**: Connect GitHub repo and deploy
- **Railway**: Deploy with one click
- **DigitalOcean App Platform**: Connect and deploy

## 🔧 Development

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Adding New Features
1. Create components in `components/` directory
2. Add to main page in `app/page.tsx`
3. Update configuration in `business-config.ts`
4. Test thoroughly before deployment

## 📱 Features Included

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Contact form with email notifications
- ✅ Quote request system
- ✅ Photo gallery with categories
- ✅ Customer testimonials
- ✅ Service showcase
- ✅ SEO optimized
- ✅ Fast loading (Next.js optimization)
- ✅ Accessibility compliant
- ✅ Google Analytics ready
- ✅ Social media integration

## 🎯 Lead Generation Features

- **Free Estimate Modal** - Captures leads with quote requests
- **Contact Forms** - Multiple contact points throughout site
- **Phone Click-to-Call** - Easy mobile contact
- **Service-Specific CTAs** - Targeted calls-to-action
- **Social Proof** - Testimonials and reviews

## 📈 SEO Features

- **Meta Tags** - Proper title and description tags
- **Structured Data** - Schema markup for local business
- **Sitemap** - Automatic sitemap generation
- **Fast Loading** - Optimized images and code
- **Mobile Friendly** - Responsive design

## 🆘 Support

### Documentation
- Review `TEMPLATE_INSTRUCTIONS.md` for detailed setup
- Check component files for inline documentation
- Reference `business-config.ts` for all customization options

### Common Issues
1. **Images not loading**: Check file paths in `public/images/`
2. **Contact form not working**: Verify Resend API key in environment variables
3. **Styling issues**: Check Tailwind classes and custom CSS

## 📄 License

This template is provided for commercial use. You may use it to create websites for your clients or your own business.

## 🔄 Updates

This template is regularly updated with:
- Security patches
- New features
- Performance improvements
- Bug fixes

Keep your template updated by pulling the latest changes from this repository.

---

**Ready to create your professional service business website?** Start by customizing `business-config.ts` with your business details!