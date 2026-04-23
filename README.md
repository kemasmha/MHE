# Krisbow Material Handling Equipment Website

A modern, fully responsive website for Krisbow Material Handling Equipment - showcasing a comprehensive catalog of industrial lifting and material handling solutions.

## 📋 Features

### Core Functionality
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Product Catalog**: Complete product database with 30+ products across multiple categories
- **Advanced Filtering**: Filter products by category (Hand Trolleys, Pallet Trucks, Stackers, Forklifts, Reach Trucks, Conveyors)
- **Product Details Modal**: Click any product to view detailed specifications, features, and dimensions
- **Contact Form**: Integrated contact form with form validation and submission handling
- **Smooth Navigation**: Smooth scrolling between sections with sticky navigation bar

### Design Features
- **Industrial Aesthetic**: Modern yet professional design reflecting heavy-duty equipment nature
- **Color Scheme**: Bold yellow (#FFD600) primary color with dark blue (#003366) secondary - inspired by Krisbow branding
- **Animations**: Subtle animations and transitions for enhanced user experience
- **Mobile-First**: Optimized layout for all screen sizes
- **Accessibility**: Semantic HTML and keyboard navigation support

### Sections
1. **Navigation Bar**: Sticky navigation with mobile hamburger menu
2. **Hero Section**: Eye-catching introduction with call-to-action buttons
3. **About Section**: Company information with key statistics
4. **Categories Section**: Quick access to product categories
5. **Products Section**: Full product grid with filtering capabilities
6. **Features Section**: Highlights of why customers choose Krisbow
7. **Contact Section**: Contact form and information
8. **Footer**: Comprehensive footer with links and company information

## 📁 File Structure

```
krisbow-website/
├── index.html           # Main HTML file
├── styles.css          # All CSS styling
├── script.js           # JavaScript functionality
├── products-data.js    # Product database
└── README.md          # This file
```

## 🚀 Deployment Guide

### Option 1: Using Netlify (Recommended - Free)

1. **Create a Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Deploy Files**
   - Create a GitHub repository with your website files
   - Connect your repository to Netlify
   - Netlify will automatically deploy

3. **Connect Custom Domain**
   - In Netlify dashboard, go to Domain settings
   - Add your custom domain (e.g., www.krisbow.com)
   - Follow instructions to update DNS settings

### Option 2: Using Vercel (Free)

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub or email

2. **Deploy**
   - Import your project from GitHub
   - Vercel will automatically deploy

3. **Add Domain**
   - Go to project settings > Domains
   - Add your custom domain
   - Update DNS settings

### Option 3: Using Traditional Web Hosting

1. **Purchase Domain**
   - Register domain at GoDaddy, Namecheap, or similar
   - Note the DNS settings

2. **Choose Hosting**
   - Any basic web hosting plan works
   - FTP access required for file upload

3. **Upload Files**
   - Connect via FTP client (FileZilla, WinSCP)
   - Upload all files to public_html folder
   - Update DNS to point to your hosting provider

4. **Configure DNS**
   - Update nameservers at your domain registrar
   - Point to your hosting provider's nameservers

### Option 4: Using GitHub Pages (Free for Static Sites)

1. **Create GitHub Repository**
   - Create new repository named `yourusername.github.io`
   - Upload all files

2. **Enable GitHub Pages**
   - Go to Settings > Pages
   - Select main branch as source
   - Your site will be live at `yourusername.github.io`

3. **Add Custom Domain**
   - In Settings > Pages, add custom domain
   - Update DNS CNAME record to point to GitHub

## 🌐 Domain Purchase

### Recommended Domain Registrars
- [Namecheap](https://www.namecheap.com) - Affordable, good support
- [GoDaddy](https://www.godaddy.com) - Popular, extensive features
- [Google Domains](https://domains.google) - Simple, integrated
- [Bluehost](https://www.bluehost.com) - All-in-one solution

### Steps to Purchase Domain
1. Choose your domain registrar
2. Search for your desired domain (e.g., www.krisbow.com)
3. Check availability and pricing
4. Complete purchase
5. Configure DNS settings to point to your hosting/deployment platform

## 🛠️ Customization Guide

### Update Company Information
Edit the following sections in `index.html`:

```html
<!-- Contact Information -->
<p><a href="mailto:info@krisbow.com">info@krisbow.com</a></p>
<p><a href="tel:+1234567890">+1 (234) 567-8900</a></p>
<p><a href="https://www.krisbow.com">www.krisbow.com</a></p>
```

### Change Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-color: #FFD600;      /* Change primary color */
    --secondary-color: #003366;    /* Change secondary color */
    --accent-color: #FF6B35;       /* Change accent color */
}
```

### Add or Modify Products
Edit `products-data.js`:

```javascript
{
    id: 31,
    name: "Your Product Name",
    model: "MODEL001",
    category: "hand-trolleys",
    image: "📦",
    capacity: "XXX kg",
    material: "Steel",
    // ... add more specifications
    features: [
        "Feature 1",
        "Feature 2"
    ]
}
```

### Update Social Media Links
In `index.html`, find the social links section and update URLs:

```html
<div class="social-links">
    <a href="https://linkedin.com/company/krisbow">LinkedIn</a>
    <a href="https://facebook.com/krisbow">Facebook</a>
    <a href="https://instagram.com/krisbow">Instagram</a>
    <a href="https://youtube.com/krisbow">YouTube</a>
</div>
```

## 📧 Form Submission Setup

Currently, the contact form displays a success message. To actually send emails:

### Option 1: Using Formspree (Free)
1. Go to [formspree.io](https://formspree.io)
2. Create new form project
3. Get your form endpoint
4. Update form action in `index.html`:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- form fields -->
</form>
```

### Option 2: Using EmailJS (Free tier available)
1. Go to [emailjs.com](https://www.emailjs.com)
2. Create account and get API keys
3. Update `script.js` with EmailJS integration:

```javascript
emailjs.init('YOUR_PUBLIC_KEY');
emailjs.send('service_id', 'template_id', templateParams);
```

## 🔍 SEO Optimization

### Meta Tags (Already Included)
The website includes important meta tags for SEO. Customize in `index.html`:

```html
<meta name="description" content="Your SEO description here">
<meta name="keywords" content="material handling, forklifts, equipment">
<meta name="author" content="Your Company">
```

### Google Analytics (Optional)
Add to `index.html` before closing `</body>` tag:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Security Considerations

1. **HTTPS**: Always use HTTPS (all hosting providers offer free SSL)
2. **Form Validation**: Contact form includes client-side validation
3. **No Sensitive Data**: All contact form data should be handled securely on server
4. **Regular Updates**: Keep contact form endpoints secure

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance

- Optimized CSS with minimal file size
- No external dependencies or heavy libraries
- Fast page load times
- Mobile-optimized images and lazy loading

## 🎯 Quick Start Checklist

- [ ] Update company contact information
- [ ] Configure form submission (Formspree/EmailJS)
- [ ] Add Google Analytics ID
- [ ] Update social media links
- [ ] Customize product information as needed
- [ ] Choose hosting platform (Netlify/Vercel recommended)
- [ ] Purchase custom domain
- [ ] Deploy website
- [ ] Configure DNS settings
- [ ] Test on multiple devices
- [ ] Submit to Google Search Console
- [ ] Monitor analytics

## 📞 Support & Customization

For additional customization or technical assistance:
- Review the code comments throughout HTML, CSS, and JavaScript files
- Consult hosting provider's documentation for deployment issues
- Use browser developer tools to test changes
- Validate HTML/CSS at W3C validators

## 📄 License

This website template is provided as-is for use by Krisbow and authorized parties.

## 🎉 You're Ready!

Your Krisbow Material Handling Equipment website is ready for deployment. Follow the deployment guide above to get your site live with a custom domain.

### Next Steps:
1. Choose your hosting platform (Netlify/Vercel recommended for easiest setup)
2. Purchase your domain
3. Deploy the website
4. Configure email form submission
5. Add analytics
6. Monitor and optimize based on user feedback

Your professional material handling equipment website is now live!
