
# 🎨 Service Business Website Template

## 🚀 Quick Start
**Ready to deploy out of the box!** This template is pre-configured with Happy Homes Painting data as an example.

```bash
yarn install
yarn dev
```

## ✨ What You Get
- **Professional responsive website** for service businesses
- **Lead generation forms** with email notifications
- **Photo gallery** with categories and search
- **SEO optimized** and mobile-first
- **Easy customization** through single config file

## 🛠️ For New Business Setup

### Option 1: Use DeepAgent (Recommended)
Upload this template to DeepAgent and say:
> *"I have a service business website template. Help me customize it for my [BUSINESS TYPE] called [BUSINESS NAME]."*

### Option 2: Manual Setup
1. Edit `config/business-config.ts` 
2. Replace all `[BRACKETED PLACEHOLDERS]` with your info
3. Upload your photos to `/uploads/` folder
4. Update gallery section in config
5. Get Resend API key for email notifications

### Option 3: Use Setup Script
```bash
node scripts/setup-new-business.js
```

## 📝 Key Configuration

**Main config file:** `config/business-config.ts`

```typescript
business: {
  name: "[YOUR BUSINESS NAME]",           // Replace with your name
  phone: "[YOUR PHONE]",                  // Replace with your phone  
  email: "[YOUR EMAIL]",                  // Replace with your email
  city: "[YOUR CITY]",                   // Replace with your city
  // ... more settings
}
```

## 🎨 Brand Customization

```typescript
colors: {
  primary: "#1B4B66",        // Change to your brand color
  secondary: "#D4AF37",      // Change to your accent color  
  accent: "#2D5F3F"         // Change to secondary accent
}
```

## 📧 Email Setup
1. Get free API key from [resend.com](https://resend.com)
2. Add to `.env.local`:
```env
RESEND_API_KEY=your_api_key_here
```

## 🖼️ Photo Gallery
1. Upload photos to `/uploads/` folder
2. Update `gallery.photos` in config:
```typescript
gallery: {
  photos: [
    {
      src: "/uploads/your-photo.jpg",
      alt: "Descriptive alt text", 
      category: "Interior Painting",
      title: "Project Title",
      description: "Brief description"
    }
  ]
}
```

## 🏢 Perfect For:
- Painting contractors
- Home improvement services  
- Landscaping companies
- Cleaning services
- HVAC contractors
- Any local service business

## 📖 Documentation
- `HOW_TO_USE_TEMPLATE.md` - Complete DeepAgent usage guide
- `SETUP_INSTRUCTIONS.md` - Detailed manual setup
- `config/business-config-example.ts` - Example configuration

**Ready to launch your service business website in minutes!** 🚀
