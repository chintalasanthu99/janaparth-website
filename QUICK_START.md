# ⚡ Quick Start Guide - 5 Minutes to Launch

**Time needed**: 5 minutes for local testing + customization time

## Step 1: Download & Install (2 minutes)

```bash
# Already done in v0
# But if setting up fresh:
git clone <your-repo>
cd janaparth-academy
npm install
```

## Step 2: Start Development Server (1 minute)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

You should see:
- ✅ Professional header with navigation
- ✅ Hero section with headline
- ✅ Course cards
- ✅ Instructor profiles
- ✅ Student testimonials
- ✅ Footer with links

## Step 3: Customize Key Content (Varies - 30 mins to 2 hours)

Open `CUSTOMIZATION_GUIDE.md` and update these files **in this order**:

### Quick Customization (Must Do)
1. **Company Name**
   - File: `components/header.tsx` (line ~20)
   - File: `components/footer.tsx` (line ~20)
   - File: `app/layout.tsx` (line ~10)

2. **Courses**
   - File: `components/courses.tsx` (line ~10-50)
   - Update: names, prices, instructor names

3. **Contact Info**
   - File: `components/footer.tsx` (line ~80)
   - File: `app/contact/page.tsx` (line ~30)
   - Update: email, phone, address

4. **Faculty**
   - File: `components/faculty.tsx` (line ~10-50)
   - Update: instructor names and credentials

### Important (Before Going Live)
5. **Privacy Policy**
   - File: `app/privacy/page.tsx`
   - Update: company name, data practices

6. **Terms & Conditions**
   - File: `app/terms/page.tsx`
   - Update: your policies

7. **Refund Policy**
   - File: `app/refund/page.tsx`
   - Update: refund terms

See `CUSTOMIZATION_GUIDE.md` for every detail with line numbers.

## Step 4: Test Locally (5 minutes)

While dev server is running:

```bash
# Test navigation
✅ Click all links
✅ Check all pages load
✅ Test mobile responsive (F12 → toggle device toolbar)
✅ Check forms submit
✅ Verify all images load
```

## Step 5: Deploy to Production (15 minutes)

### Option A: Deploy to Vercel (Easiest - Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready to launch"
   git push origin main
   ```

2. **Deploy**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repo
   - Click "Deploy"
   - Wait 2-3 minutes

3. **Add Custom Domain**
   - In Vercel: Settings > Domains
   - Add your domain (janaparth.in)
   - Update DNS records (Vercel shows instructions)
   - Wait for SSL (usually < 5 minutes)

4. **Test Live**
   - Visit https://janaparth.in
   - Verify all pages work
   - Check mobile responsive

✅ **Done! Site is live!**

### Option B: Deploy to AWS

See `DEPLOYMENT_GUIDE.md` → "Option 2: Deploy to AWS"

### Option C: Self-hosted

See `DEPLOYMENT_GUIDE.md` → "Option 3: Self-hosted Deployment"

## Step 6: First Week Actions (Ongoing)

After going live:

```
Day 1:
- ✅ Monitor website is up
- ✅ Test all functionality
- ✅ Check no errors in logs

Day 2-3:
- ✅ Submit to Google Search Console
- ✅ Add Google Analytics
- ✅ Setup monitoring

Day 7:
- ✅ Review analytics
- ✅ Respond to inquiries
- ✅ Monitor performance
```

---

## 📁 File Locations

**If you need to find something fast:**

```
Update Company Name       → header.tsx, footer.tsx
Update Courses           → components/courses.tsx
Update Faculty           → components/faculty.tsx
Update Testimonials      → components/testimonials.tsx
Update Colors/Design     → app/globals.css
Update Contact Info      → footer.tsx, app/contact/page.tsx
Update Legal Pages       → app/privacy/page.tsx, terms/page.tsx, refund/page.tsx
Update Home Headline     → components/hero.tsx
Update Features          → components/why-choose-us.tsx
```

---

## 🎨 Customization Examples

### Change Hero Headline
File: `components/hero.tsx` (Line ~14)
```tsx
// Change this:
<h1>Crack Government Exams with Expert Mentors</h1>

// To your headline:
<h1>Master APPSC & UPSC with India's Top Coaches</h1>
```

### Change Course Price
File: `components/courses.tsx` (Line ~30)
```tsx
// Find this section:
{
  price: '₹4,999',  // ← Change price
  name: 'APPSC Prelims & Mains',  // ← Change name
  instructor: 'Rajesh Kumar',  // ← Change instructor
}
```

### Change Company Email
File: `components/footer.tsx` (Line ~100)
```tsx
// Find this:
<a href="mailto:janaparthofficial@gmail.com">
  janaparthofficial@gmail.com  // ← Change to your email
</a>
```

---

## ❓ Common Questions

### Q: Will the site work without customization?
**A**: Yes, but placeholder content will show. Customize before launching.

### Q: How long does deployment take?
**A**: 5 minutes to Vercel, 30 minutes for domain DNS to propagate.

### Q: Can I change colors?
**A**: Yes! Edit `app/globals.css`. See `CUSTOMIZATION_GUIDE.md` for details.

### Q: How do I add images?
**A**: Save to `/public/` folder and reference like:
```tsx
<img src="/my-image.jpg" alt="Description" />
```

### Q: What if something breaks?
**A**: 
1. Check console for errors (F12)
2. Review the file you changed
3. Look at the error message carefully
4. Revert the change if needed

### Q: How do I add more courses?
**A**: Edit `components/courses.tsx` - duplicate a course object and update details.

### Q: Do I need to pay for anything?
**A**: 
- Domain: ~$10/year
- Vercel: Free tier or $20/month Pro
- Razorpay: Only when you get paid (2% fee)

---

## ✅ Pre-Launch Checklist

Before going live, verify:

- [ ] Company name updated everywhere
- [ ] All course information correct
- [ ] Faculty details updated
- [ ] Student testimonials are real (with permission)
- [ ] Contact info is correct
- [ ] Legal pages customized
- [ ] No broken links
- [ ] Mobile responsive
- [ ] Fast loading (< 3 seconds)
- [ ] No console errors

See `PRODUCTION_CHECKLIST.md` for comprehensive list.

---

## 🚀 You're Ready!

**Timeline:**
- Customization: 30 mins - 2 hours
- Deployment: 15 minutes
- Total to live: < 3 hours

That's it! Your production website is ready.

---

## 📚 Documentation

For more details:
- **Full Project Info**: Read `PROJECT_SUMMARY.md`
- **Detailed Customization**: Read `CUSTOMIZATION_GUIDE.md`
- **Deployment Options**: Read `DEPLOYMENT_GUIDE.md`
- **Pre-Launch Checklist**: Read `PRODUCTION_CHECKLIST.md`
- **Project Setup**: Read `README.md`

---

## 💬 Need Help?

1. Check the documentation files first
2. Look for comments in the code
3. Review the error message (usually helpful!)
4. Search for the error online

---

**Status**: ✅ Ready for Production  
**Time to Launch**: < 3 hours  
**Good to go!** 🎉

Let's make it live! 🚀
