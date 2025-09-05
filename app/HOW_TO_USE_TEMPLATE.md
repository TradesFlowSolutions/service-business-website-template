
# 🚀 HOW TO USE THIS TEMPLATE WITH DEEPAGENT

## ✨ Template Overview
This is a complete service business website template created from the Happy Homes Painting website. It's designed for painting contractors, home service businesses, landscaping companies, cleaning services, and similar local businesses.

## 📦 What's Included
- ✅ **Fully functional Next.js website** with all features
- ✅ **Lead generation forms** (Free Estimate & Color Consultation modals)
- ✅ **Photo gallery** with categories and pagination  
- ✅ **Email notifications** for form submissions
- ✅ **Mobile-responsive design**
- ✅ **SEO optimization**
- ✅ **Easy customization system** - change ONE file to rebrand entire site!

## 🎯 How to Use This Template

### Step 1: Upload to DeepAgent
1. **Upload this entire folder** to DeepAgent
2. Tell DeepAgent: *"I have a service business website template. Please help me customize it for [YOUR BUSINESS TYPE] called [YOUR BUSINESS NAME]"*

### Step 2: Quick Customization 
DeepAgent will help you edit `config/business-config.ts` by replacing placeholders like:

```typescript
// Change these bracketed placeholders:
name: "[YOUR BUSINESS NAME]"        → name: "Elite Painting Co"
phone: "[YOUR PHONE NUMBER]"        → phone: "(555) 123-4567"  
email: "[YOUR EMAIL]"               → email: "info@elitepainting.com"
city: "[YOUR CITY]"                 → city: "Atlanta"
state: "[YOUR STATE]"               → state: "GA"

// And your brand colors:
primary: "#1B4B66"                  → primary: "#YOUR_COLOR"
secondary: "#D4AF37"                → secondary: "#YOUR_COLOR"
```

### Step 3: Add Your Content
Ask DeepAgent to help you:
- ✅ **Upload your logo** and update the URL in config
- ✅ **Add your project photos** to `/uploads/` folder  
- ✅ **Update gallery section** with your photo paths
- ✅ **Add real testimonials** from customers
- ✅ **Customize services** for your business type
- ✅ **Set up email notifications** (Resend API key)

### Step 4: Deploy
```bash
yarn install
yarn dev      # Test locally
yarn build    # Build for production
```

## 🎨 Easy Customization Examples

### For a Landscaping Company:
```typescript
business: {
  name: "Green Thumb Landscaping",
  tagline: "Transform Your Outdoor Space"
},
services: [
  {
    name: "Landscape Design", 
    icon: "Trees",
    description: "Custom landscape design and installation"
  }
]
```

### For a Cleaning Service:
```typescript  
business: {
  name: "Sparkling Clean Services",
  tagline: "Your Home, Perfectly Clean"
},
services: [
  {
    name: "House Cleaning",
    icon: "Home", 
    description: "Comprehensive residential cleaning services"
  }
]
```

## 💡 DeepAgent Prompts to Use

### Initial Setup:
*"I have a service business website template. Help me customize it for my [BUSINESS TYPE] called [BUSINESS NAME]. Please update the config file with my business information."*

### Adding Photos:
*"Help me add my project photos to the gallery. I have [NUMBER] photos of [DESCRIPTION OF PROJECTS]."*

### Brand Customization:
*"Change the website colors to match my brand. My primary color is [COLOR] and secondary color is [COLOR]."*

### Content Updates:
*"Help me write professional service descriptions for [YOUR SERVICES] and add customer testimonials."*

### Email Setup:
*"Set up email notifications for the contact forms using Resend email service."*

## 📁 Key Files to Know

- `config/business-config.ts` - **MAIN CONFIG FILE** - Edit this to customize everything
- `config/business-config-example.ts` - Example with Happy Homes Painting data
- `SETUP_INSTRUCTIONS.md` - Detailed setup guide
- `scripts/setup-new-business.js` - Automated setup script
- `/uploads/` - Folder for your project photos
- `/components/` - Website components (usually don't need to edit)

## 🔧 What the Template Includes

### Lead Generation Features:
- Free estimate modal form
- Color consultation modal form  
- Contact form at bottom of page
- All forms email notifications to your address

### Professional Sections:
- Hero section with your branding
- About section with owner info
- Services showcase
- Photo gallery with categories
- Customer testimonials
- Contact information

### Technical Features:
- Mobile-first responsive design
- SEO optimization with your keywords
- Fast loading with Next.js
- Professional animations
- Form validation and error handling

## 🚀 Deployment Ready

The template is production-ready and includes:
- Environment variable setup
- Build configuration
- SEO meta tags
- Performance optimization
- Error handling

Just customize the config file, add your content, and deploy! 

## 🆘 Get Help from DeepAgent

If you need help with any customization, just ask DeepAgent things like:
- *"Change the hero section headline to..."*
- *"Add a new service called..."*  
- *"Update the contact information to..."*
- *"Change the website colors to..."*
- *"Help me add more customer testimonials"*

**The template is designed to be easily customized through conversation with DeepAgent!** 🎉
