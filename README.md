# TNPSC Photo Tool — Complete Static Website

> Production-ready static website for TNPSC photo & signature resizing.
> No build step. No server. No database. Just HTML, CSS, and JavaScript.

---

## What You Get

| Feature | Status |
|---------|--------|
| TNPSC Photo Resizer (200×230 px, 20-50 KB) | ✅ |
| TNPSC Signature Resizer (200×80 px, 10-20 KB) | ✅ |
| Name/Date Imprinting (TNPSC requirement) | ✅ |
| Tamil Language Support | ✅ |
| Mobile-First Design | ✅ |
| SEO Optimized (titles, meta, OG, schema) | ✅ |
| AEO Ready (FAQ Schema, HowTo Schema) | ✅ |
| GEO Optimized (Entity mentions, freshness signals) | ✅ |
| AdSense-Safe Layout (placeholder zones) | ✅ |
| Legal Pages (Privacy, About, Disclaimer, Contact) | ✅ |
| Sitemap.xml + Robots.txt | ✅ |
| Trust Signals (local processing badge, privacy message) | ✅ |

---

## File Structure

```
tnpsc-photo-tool-site/
├── index.html                          # Homepage (SEO powerhouse)
├── sitemap.xml                         # Search Console sitemap
├── robots.txt                          # Crawler instructions
│
├── tools/
│   ├── tnpsc-photo-tool.html           # Photo resizer tool
│   └── tnpsc-signature-tool.html       # Signature resizer tool
│
├── ta/
│   └── tnpsc-photo-tool.html           # Tamil version
│
├── blog/
│   ├── tnpsc-photo-guide.html          # 2000+ word guide
│   └── common-photo-rejection-reasons.html  # Traffic article
│
├── legal/
│   ├── privacy.html                    # Required for AdSense
│   ├── about.html
│   ├── disclaimer.html
│   └── contact.html
│
├── styles/
│   └── custom.css                      # Mobile-first custom styles
│
├── scripts/
│   └── processor.js                    # Image processing engine
│
└── README.md                           # This file
```

---

## How to Deploy (Step by Step for Non-Tech Users)

### Step 1: Buy a Domain (₹500-1000/year)

1. Go to **Namecheap.com** or **GoDaddy.in**
2. Search for: `tnpscphototool.in` or `examresize.in`
3. Buy the `.in` domain (cheapest, best for Indian audience)
4. Note down your domain name

### Step 2: Create a GitHub Account (Free)

1. Go to **github.com**
2. Sign up with email
3. Verify your email

### Step 3: Create a New Repository

1. Click the **+** button → "New repository"
2. Name it: `tnpsc-photo-tool`
3. Make it **Public**
4. Click **Create repository**

### Step 4: Upload These Files

1. On the repository page, click **"Add file"** → **"Upload files"**
2. Drag and drop ALL files from this folder
3. Click **"Commit changes"**

### Step 5: Connect to Cloudflare Pages (Free Hosting)

1. Go to **dash.cloudflare.com** and sign up (free)
2. Click **"Pages"** in the left menu
3. Click **"Create a project"**
4. Choose **"Connect to Git"**
5. Authorize GitHub and select your `tnpsc-photo-tool` repository
6. Click **"Begin setup"**
7. **Framework preset:** Select "None"
8. **Build command:** Leave empty
9. **Build output directory:** Leave empty (or type `/`)
10. Click **"Save and Deploy"**

### Step 6: Add Your Custom Domain

1. In Cloudflare Pages, go to your project
2. Click **"Custom domains"**
3. Click **"Set up a custom domain"**
4. Enter your domain (e.g., `tnpscphototool.in`)
5. Follow Cloudflare's DNS instructions
6. Wait 5-30 minutes for SSL certificate

### Step 7: Update Domain References

**CRITICAL:** Search and replace `yourdomain.in` with your actual domain in ALL files:

- `index.html` — canonical URL, OG tags, schema URLs
- `tools/*.html` — canonical URLs
- `ta/*.html` — canonical URLs, hreflang
- `blog/*.html` — canonical URLs
- `sitemap.xml` — ALL URLs
- `robots.txt` — Sitemap URL

**How to do this:**
1. Download all files from GitHub
2. Use a text editor (Notepad on Windows, TextEdit on Mac)
3. Find: `yourdomain.in`
4. Replace with: `yourdomain.in` (your actual domain)
5. Re-upload to GitHub

### Step 8: Submit to Google Search Console

1. Go to **search.google.com/search-console**
2. Add your domain property
3. Verify via DNS (Cloudflare makes this easy)
4. Submit your sitemap: `https://yourdomain.in/sitemap.xml`
5. Wait 1-7 days for indexing

---

## Before You Apply for AdSense (Do NOT Skip)

You need ALL of these BEFORE applying:

- [ ] Real custom domain (not .pages.dev)
- [ ] Privacy Policy page ✅ (included)
- [ ] About page ✅ (included)
- [ ] Contact page ✅ (included)
- [ ] Disclaimer page ✅ (included)
- [ ] At least 15-20 high-quality articles (you have 2, write 13+ more)
- [ ] Organic traffic (wait 1-2 months after launch)
- [ ] No placeholder ads (remove AdSense placeholders before applying)

**AdSense approval checklist:**
https://support.google.com/adsense/answer/9724

---

## Monetization Timeline (Realistic)

| Month | Action | Expected Revenue |
|-------|--------|-----------------|
| 1 | Launch, fix bugs, get feedback | ₹0 |
| 2 | Write 5 more articles, build backlinks | ₹0 |
| 3 | Apply for AdSense, add first ad unit | ₹0-₹500 |
| 4 | Add affiliate links (test series) | ₹500-₹2000 |
| 5 | Expand to SSC/NEET if TNPSC is working | ₹2000-₹5000 |
| 6+ | Scale content, optimize ads | ₹5000-₹15000 |

---

## Creative Monetization Ideas (Beyond AdSense)

### 1. WhatsApp Lead Generation (Highest ROI)
- After download, show: "Get TNPSC exam alerts on WhatsApp"
- User clicks → pre-filled WhatsApp message
- Collect numbers + exam interest
- Sell leads to coaching centers (₹10-50 per lead)

### 2. Affiliate Marketing (Realistic in India)
- Testbook online test series (30-50% commission)
- Adda247 courses
- Amazon exam books (1-3% commission)
- Place affiliate links in blog articles

### 3. PDF Tool Upsell
- After photo resize, offer: "Need to merge photo + signature into one PDF?"
- Free tier: 3 operations/day
- Premium: ₹49/month unlimited

### 4. "Photo Verification Service" (₹199)
- User uploads photo
- You (or freelancer) verify dimensions, background, clarity
- Send approval or fix instructions within 2 hours
- "If rejected due to photo, full refund"

### 5. Telegram Channel
- "TNPSC Exam Alerts"
- Free exam dates, notification updates
- Monetize via sponsored posts from coaching centers

### 6. YouTube Tutorials
- "How to Resize TNPSC Photo in 30 Seconds"
- Link to your tool in description
- Monetize via YouTube AdSense (separate from website)

---

## Hidden Traps & Danger Zones (Read This)

### ❌ DO NOT:
- Use AI-generated content for blog posts (Google detects and penalizes)
- Buy backlinks (guaranteed penalty)
- Add ads before AdSense approval
- Spam WhatsApp numbers (TRAI ban risk)
- Copy dimensions from other blogs (verify from official TNPSC PDF)
- Launch 50 exam pages at once (doorway page penalty)
- Use trademarked names in domain (TNPSC, UPSC legal risk)
- Promise guaranteed acceptance (liability if photo still rejected)

### ⚠️ WATCH OUT FOR:
- Seasonal traffic (8 months of near-zero income)
- Competitor copying (Testbook could build this in 2 weeks)
- Canvas bugs on budget phones (test on real devices)
- Notification changes (dimensions may change annually)

---

## Next Steps After Deployment

1. **Test on 3 different phones** (budget Android, iPhone, tablet)
2. **Share in 3 TNPSC Telegram groups** for feedback
3. **Write 3 more articles** this week
4. **Create a YouTube video** showing how to use the tool
5. **Apply for Google Search Console** immediately
6. **Wait 30 days** before applying for AdSense

---

## Support

This is a free, open tool. For issues:
- Check the browser console (F12) for error messages
- Test on a different browser
- Clear cache and reload

---

Built with ❤️ for TNPSC candidates.

© 2026 TNPSC Photo Tool
