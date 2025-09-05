# 🎨 SERVICE BUSINESS WEBSITE TEMPLATE INSTRUCTIONS

## 📋 DeepAgent: Please Create Complete Website

I have uploaded key template files for a service business website. Please generate the complete, professional website based on these instructions:

## 🎯 Template Overview
This template creates professional websites for service businesses like:
- 🎨 **Painting Contractors** (interior, exterior, cabinets)
- 🌿 **Landscaping Services** (design, maintenance, hardscaping)
- 🧽 **Cleaning Services** (residential, commercial, move-in/out)
- 🔧 **Home Improvement** (general contractors, repairs)
- ❄️ **HVAC Contractors** (heating, cooling, maintenance)

## 🛠️ What You Need to Generate:

### 1. **Project Structure**
Create proper Next.js 14 app directory structure with:
- `/app` directory with layout.tsx and page.tsx
- `/components` directory for all UI components
- `/lib` directory for utilities
- Configuration files (tailwind.config.ts, next.config.js, etc.)

### 2. **UI Components** (`/components/ui/`)
Create these essential UI components:
- `button.tsx` - Styled button component
- `input.tsx` - Form input component  
- `textarea.tsx` - Form textarea component
- `dialog.tsx` - Modal dialog component
- `label.tsx` - Form label component

### 3. **Main Components** (`/components/`)
Generate these website sections:
- `navigation.tsx` - Top navigation bar
- `hero-section.tsx` - Hero with business branding
- `about-section.tsx` - Owner/business info section
- `services-section.tsx` - Services showcase (customize for business type)
- `gallery-section.tsx` - Photo gallery with categories
- `testimonials-section.tsx` - Customer reviews
- `contact-section.tsx` - Contact form and info
- `footer.tsx` - Site footer
- `free-estimate-modal.tsx` - Lead generation modal
- `color-consultation-modal.tsx` - Service-specific modal

### 4. **API Routes** (`/app/api/`)
Create API endpoints:
- `/api/contact/route.ts` - Contact form submission
- `/api/quote/route.ts` - Quote request handling
- Both should use Resend for email notifications

### 5. **Configuration Files**
Generate these config files:
- `tailwind.config.ts` - Tailwind CSS configuration
- `next.config.js` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `postcss.config.js` - PostCSS configuration
- `.env.example` - Environment variables template

## 🎨 Design Requirements:

### **Visual Style**
- Modern, clean, professional design
- Mobile-first responsive layout
- Use colors from `business-config.ts`
- Consistent typography with Inter font
- Subtle animations and hover effects

### **Layout Structure**
1. **Navigation Bar** - Sticky header with logo, menu, phone CTA
2. **Hero Section** - Full-screen with background image, headline, CTAs
3. **About Section** - Owner photo, experience, certifications
4. **Services Section** - Service cards with icons and descriptions
5. **Gallery Section** - Photo grid with category filters
6. **Testimonials** - Customer reviews with ratings
7. **Contact Section** - Form + business info sidebar
8. **Footer** - Links, contact info, social media

### **Interactive Elements**
- Free Estimate modal triggered by CTA buttons
- Color Consultation modal for painting businesses
- Photo gallery with lightbox functionality
- Smooth scrolling navigation
- Form validation and success states

## 📱 Responsive Design:
- Mobile: Single column, stacked layout
- Tablet: Two-column where appropriate
- Desktop: Full multi-column layouts
- All images optimized and responsive

## 🔧 Technical Requirements:

### **Next.js 14 Features**
- App Router architecture
- Server Components where appropriate
- Client Components for interactivity
- API Routes for form handling
- Image optimization with next/image

### **Styling**
- Tailwind CSS for all styling
- CSS custom properties for theme colors
- Responsive utilities
- Dark mode support (optional)

### **Forms & Validation**
- React Hook Form for form management
- Zod for validation schemas
- Toast notifications for feedback
- Email integration with Resend

### **Performance**
- Optimized images (WebP format)
- Lazy loading for gallery
- Minimal JavaScript bundle
- Fast loading times

## 📧 Email Integration:
Set up contact forms to send emails using Resend:
- Contact form submissions
- Quote requests
- Service inquiries
- Include business details in email templates

## 🎯 Business Customization:
The template should be easily customizable by editing `business-config.ts`:
- Business name, contact info, services
- Colors, branding, logo
- Service-specific content
- Gallery photos and categories
- Customer testimonials

## 📋 Checklist for DeepAgent:
- [ ] Generate complete Next.js 14 project structure
- [ ] Create all UI components with proper TypeScript
- [ ] Implement responsive design for all screen sizes
- [ ] Set up API routes for contact forms
- [ ] Configure Tailwind with custom colors
- [ ] Add proper SEO meta tags
- [ ] Include loading states and error handling
- [ ] Test all interactive elements
- [ ] Ensure accessibility compliance
- [ ] Optimize for performance

## 🚀 Final Result:
A complete, production-ready website that can be:
1. Deployed immediately to Vercel/Netlify
2. Easily customized for any service business
3. Used as a template for future projects
4. Maintained by the business owner

**Please generate the complete website now using the uploaded template files as your foundation.**