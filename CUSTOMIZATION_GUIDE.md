# Janaparth Academy - Customization Guide

This guide shows you exactly where to update each piece of content.

## 🏠 Homepage Sections

### 1. Header & Navigation
**File**: `components/header.tsx`

```tsx
// Change logo text
<span className="font-bold text-lg text-foreground hidden sm:inline">
  Your Company Name  // ← Change this
</span>

// Update navigation links
<Link href="#courses">Courses</Link>
<Link href="#faculty">Faculty</Link>
// Add/remove as needed
```

**Update**:
- Company name in logo
- Navigation menu items
- Download app link
- Button text

---

### 2. Hero Section
**File**: `components/hero.tsx`

Key elements to customize:
```tsx
<h1 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">
  Crack Government Exams with Expert Mentors  // ← Main headline
</h1>

<p className="text-xl text-foreground/70 text-balance">
  Join 10,000+ students mastering APPSC, UPSC, SSC & RRB exams...  // ← Subheading
</p>

// Trust signals
<span className="font-medium">10,000+ Students</span>  // ← Update numbers
<span className="font-medium">94% Satisfaction</span>  // ← Update metrics
<span className="font-medium">2+ Years Online</span>   // ← Update timeline
```

**Update**:
- Main headline (your value proposition)
- Subheading (describe what you offer)
- Trust signal numbers (real data)
- Button text and links
- Features list at bottom

---

### 3. Why Choose Us Section
**File**: `components/why-choose-us.tsx`

```tsx
const features = [
  {
    title: 'Expert Mentors',  // ← Change feature title
    description: 'Learn from APPSC & UPSC toppers with 3+ years of teaching experience',  // ← Update description
  },
  // ... more features
]
```

**Update**:
- Feature titles
- Feature descriptions
- Number of features (currently 6)
- Icons (from lucide-react)

Example: If you want to emphasize affordability:
```tsx
{
  icon: DollarSign,
  title: 'Affordable Pricing',
  description: 'Get premium coaching at 1/10th the cost of offline institutes',
}
```

---

### 4. Courses Section
**File**: `components/courses.tsx`

```tsx
const courses = [
  {
    id: 1,
    name: 'APPSC Prelims & Mains',      // ← Course name
    exam: 'APPSC',                       // ← Exam type
    instructor: 'Rajesh Kumar - APPSC Topper 2020',  // ← Instructor
    hours: '120+ hours',                 // ← Content hours
    tests: '50+ tests',                  // ← Number of tests
    price: '₹4,999',                    // ← Price
    students: '2,000+',                 // ← Enrolled count
    highlights: [                        // ← Key features
      'Complete prelims coverage',
      'Mains answer writing',
      'Interview coaching'
    ],
  },
  // ... more courses
]
```

**Update**:
- Course names and details
- Instructor names and credentials
- Actual hours of content
- Number of test series
- Correct pricing
- Real enrollment numbers
- Course highlights/features

---

### 5. Faculty Section
**File**: `components/faculty.tsx`

```tsx
const faculty = [
  {
    id: 1,
    name: 'Rajesh Kumar',               // ← Instructor name
    credential: 'APPSC Topper 2020',    // ← Their achievement
    experience: '3+ years teaching',     // ← Experience
    rating: 4.9,                        // ← Student rating
    students: '2,000+',                 // ← Students taught
    bio: 'Specializes in APPSC prelims & mains...',  // ← Bio
    photo: '👨‍🏫',  // ← Replace with actual image
  },
]
```

**Update**:
- Instructor names (use REAL names)
- Credentials (actual achievements)
- Experience years
- Ratings (real student feedback)
- Student count
- Bio (their expertise)
- Photo (IMPORTANT: Use real photos, not emojis)

**To add real photos**:
1. Save photo as `/public/faculty-name.jpg`
2. Replace emoji with: `<Image src="/faculty-name.jpg" alt="Name" ... />`

---

### 6. Testimonials Section
**File**: `components/testimonials.tsx`

```tsx
const testimonials = [
  {
    id: 1,
    name: 'Priya Reddy',                // ← Student name (REAL)
    location: 'Vijayawada, Telangana',   // ← Where they're from
    exam: 'APPSC 2023',                 // ← Which exam
    score: 'Rank 45',                   // ← Their result
    message: 'Janaparth Academy\'s structured approach...',  // ← Their review
    rating: 5,
    photo: '👩‍💼',  // ← Replace with actual photo
  },
]
```

**Update**:
- Student names (with PERMISSION)
- Location
- Exam they took
- Their actual result
- Their feedback (with permission)
- Photo (real student photo with permission)
- Rating (honest rating)

**IMPORTANT**: Never use fake testimonials. Better to have 2 real ones than 10 fake ones.

---

### 7. FAQ Section
**File**: `components/faq.tsx`

```tsx
const faqs = [
  {
    id: 1,
    question: 'What exams are covered in your courses?',  // ← Update Q&A
    answer: 'We offer comprehensive programs for APPSC (Prelims & Mains), UPSC IAS, SSC CGL, RRB NTPC, and RRB Group-D...',
  },
  // ... more FAQs
]
```

**Update**:
- Real questions from prospective students
- Clear, helpful answers
- Include refund policy details
- Include course access details
- Include support information

**Example new FAQ**:
```tsx
{
  id: 99,
  question: 'Do you offer batch discounts?',
  answer: 'Yes! Contact us for group discounts...',
}
```

---

## 📄 Legal Pages

### 1. Privacy Policy
**File**: `app/privacy/page.tsx`

Key sections to customize:
```tsx
// Update company name
Janaparth Academy ("we", "us", "our")

// Update data collection
<li>Target exam, exam date, educational background</li>

// Update third-party services
<li>Firebase: For authentication and analytics</li>
<li>Razorpay: For payment processing</li>

// Update contact info
<li>Email: privacy@janaparth.in</li>
<li>Phone: +91 98765 43210</li>
<li>Address: Janaparth Academy, Vijayawada, Telangana, India</li>
```

**Key points**:
- Specify EXACTLY what data you collect
- List all third-party services
- Be honest about data retention
- Include user rights
- Provide clear contact info

### 2. Terms & Conditions
**File**: `app/terms/page.tsx`

Update:
- Your company name and policies
- Refund terms (must match Terms of Service)
- Liability disclaimers
- User conduct rules
- Exam result disclaimers
- Governing law (India if applicable)

### 3. Refund Policy
**File**: `app/refund/page.tsx`

Critical to update:
- Actual refund timeframe (7 days in template)
- Content access limit before ineligible (20% in template)
- Refund method and timeline
- Exceptions and special cases
- Clear contact info

---

## 📞 Contact Page
**File**: `app/contact/page.tsx`

Update:
```tsx
// Email
<a href="mailto:janaparthofficial@gmail.com">
  janaparthofficial@gmail.com  // ← Your email
</a>

// Phone
<a href="tel:+919876543210">
  +91 98765 43210  // ← Your phone
</a>

// Office Hours
<p>Monday - Friday: 9:00 AM - 6:00 PM IST</p>
<p>Saturday: 10:00 AM - 4:00 PM IST</p>

// Address
<p>Janaparth Academy, Vijayawada, Telangana, India</p>
```

---

## 🎨 Design System
**File**: `app/globals.css`

Colors:
```css
:root {
  --primary: oklch(0.35 0.2 257);      /* Deep Blue - Main color */
  --secondary: oklch(0.45 0.15 165);   /* Emerald Green - Success/Progress */
  --accent: oklch(0.6 0.18 50);        /* Amber/Gold - Highlights */
  --background: oklch(1 0 0);          /* White - Background */
  --foreground: oklch(0.15 0 0);       /* Dark gray - Text */
}
```

To change brand colors:
1. Update the oklch values above
2. All components will automatically update
3. Test dark mode colors too (.dark section)

---

## 📧 Footer
**File**: `components/footer.tsx`

Update:
- Company name and logo
- Company description
- Social media links (LinkedIn, Facebook, etc.)
- Quick links to courses
- Legal page links (should work automatically)
- Contact information
- Office address
- Copyright year

---

## 🔧 Layout Metadata
**File**: `app/layout.tsx`

```tsx
export const metadata: Metadata = {
  title: 'Janaparth Academy - Government Exam Preparation Courses',  // ← Page title (important for SEO)
  description: 'Expert-led APPSC, UPSC, SSC, and RRB exam preparation courses...',  // ← Meta description
  keywords: ['APPSC coaching', 'UPSC preparation', ...],  // ← SEO keywords
  // ... more metadata
}
```

Update:
- Page title (50-60 characters, include keywords)
- Meta description (150-160 characters)
- Keywords (most important search terms)
- Social preview image

---

## 🖼️ Adding Images

### Steps:
1. Save image as `/public/image-name.jpg`
2. Use in code:
   ```tsx
   import Image from 'next/image'
   
   <Image 
     src="/image-name.jpg"
     alt="Descriptive text"  // ← Important for accessibility
     width={800}
     height={600}
   />
   ```

### Image Tips:
- Use high-quality images
- Optimize file size (< 100KB recommended)
- Use WebP format if possible
- Add descriptive alt text
- Faculty photos: Use real, professional headshots
- Course images: Show actual content/materials
- testimonial photos: Real student photos (with permission)

---

## 🚀 Quick Update Checklist

Before launching, update these in order:

- [ ] Hero section headline and tagline
- [ ] Company name and logo everywhere
- [ ] Course information (names, prices, descriptions)
- [ ] Faculty section with real instructors
- [ ] Testimonials with real students
- [ ] Contact information (email, phone, address)
- [ ] All legal pages (privacy, terms, refund)
- [ ] Footer information
- [ ] Meta tags and SEO info
- [ ] Color scheme (if desired)
- [ ] Social media links
- [ ] Payment information

---

## 🎯 Content Guidelines

### Headlines
- ✅ Specific: "Crack APPSC in 6 months with proven strategy"
- ❌ Generic: "Transform Your Future"

### Course Descriptions
- ✅ Detailed: "120+ hours of video, 50+ test series, live doubt sessions"
- ❌ Vague: "Comprehensive exam prep"

### Faculty Bios
- ✅ Credible: "Rajesh Kumar - APPSC Topper 2020, teaching for 3+ years"
- ❌ Marketing-speak: "Expert instructor with passion for excellence"

### Testimonials
- ✅ Specific: "Scored 450+ in UPSC, improved from 350 in mock tests"
- ❌ Generic: "Great course, highly recommended"

---

## 📱 Mobile Responsiveness

The site is fully responsive. To test:
1. Open dev tools (F12)
2. Click device toolbar
3. Test on Mobile (375px), Tablet (768px), Desktop (1024px+)

All text should be readable and images should scale properly.

---

## 💾 File Structure Quick Reference

```
Most Important Files to Update:
├── components/
│   ├── header.tsx ................. Company name, navigation
│   ├── hero.tsx ................... Main headline, features
│   ├── why-choose-us.tsx ......... Key differentiators
│   ├── courses.tsx ............... Course info & pricing
│   ├── faculty.tsx ............... Instructor details
│   ├── testimonials.tsx .......... Student reviews
│   ├── faq.tsx ................... Q&A
│   └── footer.tsx ................ Contact & links
│
├── app/
│   ├── page.tsx .................. Homepage (imports above)
│   ├── layout.tsx ................ Metadata & fonts
│   ├── privacy/page.tsx .......... Privacy Policy
│   ├── terms/page.tsx ............ Terms & Conditions
│   ├── refund/page.tsx ........... Refund Policy
│   └── contact/page.tsx .......... Contact Page
│
└── app/
    └── globals.css ............... Colors & design system
```

---

## ✅ Done Customizing?

Once you've updated everything:
1. Run `npm run dev`
2. Review the site locally
3. Fix any broken links
4. Test all forms
5. Check mobile responsiveness
6. Deploy to production!

See `DEPLOYMENT_GUIDE.md` for next steps.

---

**Last Updated**: January 2024  
**Questions?** Check README.md or DEPLOYMENT_GUIDE.md
