
# 🚀 SERVICE BUSINESS WEBSITE TEMPLATE - QUICK SETUP

## ⚡ Super Quick Setup (5 minutes)

### 1. **Upload Template to DeepAgent**
- Upload the entire project folder to DeepAgent
- Install dependencies: `yarn install`

### 2. **Configure Your Business** 
Edit `config/business-config.ts` and replace ALL bracketed placeholders:

```typescript
// Example: Change this...
name: "[YOUR BUSINESS NAME]"

// To this...
name: "Elite Painting Services"
```

**Key sections to update:**
- ✅ `business.name` - Your company name
- ✅ `contact.phone` & `contact.email` - Your contact info  
- ✅ `business.location` - Your city and state
- ✅ `owner.name` - Owner/contractor name
- ✅ `services` - Your specific services
- ✅ `testimonials` - Real customer reviews
- ✅ `colors.primary` & `colors.secondary` - Your brand colors
- ✅ `branding.logo.src` - Your logo URL
- ✅ `seo.title` & `seo.description` - SEO settings

### 3. **Add Your Photos**
- Upload project photos to `/uploads/` folder
- Update `gallery.photos` in config with your image paths
- Add descriptive alt text and categories

### 4. **Set Up Email Notifications**
- Get free API key from [resend.com](https://resend.com)
- Add to `.env.local`: `RESEND_API_KEY=your_key_here`
- Verify your domain in Resend

### 5. **Deploy**
```bash
yarn dev    # Test locally
yarn build  # Build for production
```

## 🎯 What You Get

- ✅ **Professional responsive website**
- ✅ **Lead generation forms** (Free Estimate & Color Consultation)
- ✅ **Photo gallery** with categories
- ✅ **Email notifications** for all form submissions
- ✅ **SEO optimized**
- ✅ **Mobile-first design**

## 🎨 Easy Customization

### Brand Colors
```typescript
colors: {
  primary: "#YOUR_COLOR",    // Main brand color
  secondary: "#YOUR_COLOR",  // Accent color
  accent: "#YOUR_COLOR"      // Additional accent
}
```

### Services
```typescript
services: [
  {
    name: "Interior Painting",
    description: "Professional interior painting services",
    icon: "Home",  // Choose: Home, Building, ChefHat, Palette, Brush, Wrench
    features: ["Feature 1", "Feature 2", "Feature 3"]
  }
]
```

### Photos
```typescript
gallery: {
  photos: [
    {
      src: "/uploads/your-photo.jpg",     // Upload to /uploads/ first
      alt: "Descriptive alt text",        // Important for SEO
      category: "Interior Painting",      // Must match categories
      title: "Project Title",
      description: "Brief description"
    }
  ]
}
```

## 🆘 Need Help?

1. **Check the config file** - Most issues are missing brackets [ ] in business-config.ts
2. **Verify image paths** - Make sure photos are uploaded to `/uploads/`
3. **Test email** - Check Resend API key and domain verification
4. **Build errors** - Run `yarn build` to check for issues

## ✅ Launch Checklist

- [ ] All `[BRACKETS]` replaced in business-config.ts
- [ ] Logo uploaded and URL added
- [ ] Brand colors updated
- [ ] All services configured
- [ ] Real testimonials added
- [ ] Project photos uploaded and configured
- [ ] Email API key added
- [ ] SEO settings updated
- [ ] Site tested on mobile and desktop
- [ ] Forms working (test with your email)

**You're ready to launch!** 🎉
