# Janaparth Academy Website - Deployment Guide

This guide provides step-by-step instructions to deploy the Janaparth Academy website to production.

## Pre-Deployment Checklist

### 1. Content Updates
- [ ] Replace placeholder company name with actual details
- [ ] Update faculty photos and credentials with real information
- [ ] Replace course prices with actual pricing
- [ ] Update email addresses (janaparthofficial@gmail.com, etc.)
- [ ] Update phone numbers with actual contact
- [ ] Update address and office location
- [ ] Add real testimonials from actual students (with permission)
- [ ] Update student success metrics with real data

### 2. Legal Documents
- [ ] Review and customize Privacy Policy
- [ ] Review and customize Terms & Conditions
- [ ] Review and customize Refund Policy
- [ ] Ensure all legal pages are hosted at /privacy, /terms, /refund

### 3. Domain Setup
- [ ] Register domain (e.g., janaparth.in)
- [ ] Configure DNS settings
- [ ] Set up SSL certificate (auto with Vercel)
- [ ] Configure custom domain in Vercel

### 4. Payment Integration
- [ ] Set up Razorpay merchant account
- [ ] Obtain Razorpay API keys
- [ ] Add Razorpay integration to payment pages
- [ ] Test payment flow in sandbox mode
- [ ] Switch to live mode

### 5. Analytics & Monitoring
- [ ] Set up Google Analytics 4
- [ ] Create Google Search Console account
- [ ] Verify domain ownership
- [ ] Set up monitoring alerts
- [ ] Configure error tracking (optional: Sentry)

### 6. Email Configuration
- [ ] Set up professional email (janaparthofficial@gmail.com)
- [ ] Configure email notifications
- [ ] Set up transactional email service (optional: SendGrid)

### 7. Social & SEO
- [ ] Create social media accounts (LinkedIn, Facebook, Instagram)
- [ ] Write comprehensive meta descriptions
- [ ] Create social preview images (1200x630px)
- [ ] Add structured data (Schema.org)
- [ ] Create sitemap.xml
- [ ] Create robots.txt

## Deployment Steps

### Option 1: Deploy to Vercel (Recommended)

#### Step 1: Prepare Repository
```bash
# Initialize Git (if not already)
git init
git add .
git commit -m "Initial commit: Janaparth Academy website"
```

#### Step 2: Push to GitHub
```bash
# Create repository on GitHub
git remote add origin https://github.com/yourusername/janaparth-academy.git
git branch -M main
git push -u origin main
```

#### Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with your account
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

#### Step 4: Configure Domain
1. In Vercel dashboard, go to Settings > Domains
2. Add your custom domain (janaparth.in)
3. Follow DNS configuration instructions
4. Wait for SSL certificate to be issued (usually 1-5 minutes)

#### Step 5: Configure Environment Variables (if needed)
In Vercel dashboard > Settings > Environment Variables, add:
```
NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key
```

### Option 2: Deploy to AWS

#### Step 1: Build Locally
```bash
npm run build
```

#### Step 2: Set up S3 & CloudFront
1. Create S3 bucket for static files
2. Enable static website hosting
3. Create CloudFront distribution
4. Set S3 as origin
5. Configure custom domain

#### Step 3: Configure DNS
Point your domain to CloudFront distribution

### Option 3: Self-hosted Deployment

#### Step 1: Install Dependencies
```bash
npm install
```

#### Step 2: Build for Production
```bash
npm run build
```

#### Step 3: Start Production Server
```bash
npm start
```

#### Step 4: Use Reverse Proxy (Nginx)
```nginx
server {
    listen 80;
    server_name janaparth.in www.janaparth.in;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Step 5: Set up SSL with Let's Encrypt
```bash
sudo certbot certonly -d janaparth.in
```

## Post-Deployment Verification

### 1. Website Functionality
- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Forms submit successfully
- [ ] Mobile responsive design works
- [ ] Download buttons function
- [ ] All images load properly

### 2. Performance
- [ ] Page load time < 3 seconds
- [ ] Google PageSpeed Score > 90
- [ ] No console errors
- [ ] Images are optimized

### 3. Security
- [ ] SSL certificate installed (check green padlock)
- [ ] All forms use HTTPS
- [ ] Security headers configured
- [ ] No sensitive data in localStorage
- [ ] Password fields properly masked

### 4. SEO
- [ ] Sitemap.xml accessible
- [ ] Robots.txt configured
- [ ] Meta tags present on all pages
- [ ] Open Graph tags working
- [ ] Structured data valid

### 5. Analytics
- [ ] Google Analytics tracking
- [ ] Events firing correctly
- [ ] Conversions tracked
- [ ] Heatmap data collected (if using)

### 6. Legal
- [ ] Privacy Policy accessible
- [ ] Terms & Conditions accessible
- [ ] Refund Policy accessible
- [ ] Contact page working

## Production Configuration

### Environment Variables
```env
# Next.js
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://janaparth.in

# Razorpay (if implementing payments)
NEXT_PUBLIC_RAZORPAY_KEY=your_public_key
RAZORPAY_SECRET_KEY=your_secret_key

# Analytics
NEXT_PUBLIC_GA_ID=your_ga_id

# Firebase (if using)
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id
```

### Recommended Vercel Settings
- **Node Version**: 18.x or higher
- **Build Command**: `npm run build`
- **Output Directory**: `.next`
- **Environment**: Production
- **Auto Deploy**: On push to main

## Monitoring & Maintenance

### Daily
- Check website availability
- Monitor error logs
- Verify email notifications working

### Weekly
- Review analytics
- Check user feedback
- Monitor support tickets

### Monthly
- Update security patches
- Review performance metrics
- Check SEO rankings
- Backup important data

## Troubleshooting

### Website Not Loading
1. Check domain DNS configuration
2. Verify SSL certificate
3. Check Vercel deployment status
4. Review error logs

### Slow Performance
1. Optimize images
2. Enable caching
3. Check database queries
4. Review analytics

### Payment Issues
1. Verify Razorpay API keys
2. Check payment webhook configuration
3. Test in sandbox mode
4. Review transaction logs

## Scaling for Growth

### Step 1: Set up Content Delivery
- Enable Vercel Edge Network
- Configure image optimization
- Set up CDN caching

### Step 2: Database Optimization
- Add database indexing
- Enable query caching
- Monitor database performance

### Step 3: Load Testing
- Test with 1000+ concurrent users
- Monitor response times
- Identify bottlenecks

### Step 4: Auto-scaling
- Configure Vercel Pro/Enterprise
- Set up load balancing
- Enable auto-scaling

## Contact & Support

For technical issues:
- **Email**: tech@janaparth.in
- **Phone**: +91 XXXXX XXXXX
- **Docs**: [Vercel Docs](https://vercel.com/docs)

---

**Last Updated**: January 2024
