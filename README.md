# 🦊 FITFOX STUDIO - Premium Fitness Center Website

[![React Version](https://img.shields.io/badge/react-v18.2.0-blue.svg?logo=react)](https://react.dev/)
[![Vite Version](https://img.shields.io/badge/vite-v5.0.8-646CFF.svg?logo=vite)](https://vitejs.dev/)
[![TailwindCSS Version](https://img.shields.io/badge/tailwindcss-v3.4.0-06B6D4.svg?logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-Proprietary-red.svg)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/your-username/fitfox-studio/pulls)

A premium, state-of-the-art, high-conversion landing page designed and built specifically for **FITFOX STUDIO**, a modern fitness and strength conditioning center located in Kurnool, Andhra Pradesh. 

This responsive Single-Page Application (SPA) features harmonious design aesthetics, fluid micro-animations, structured user journey flows, and high-impact call-to-actions (CTAs) connected directly to WhatsApp to maximize lead capture and customer conversions.

---

## 📖 Project Overview

**FITFOX STUDIO** is a visually premium, high-conversion promotional website optimized to introduce prospective gym members to the facility, its core fitness programs, flexible pricing structures, and expert trainers. 

The application utilizes a strategic landing page hierarchy designed around the classic **AIDA (Attention, Interest, Desire, Action)** marketing model:
1. **Attention**: Catchy headlines, elegant cyan-blue gradients, and trust badges in the Hero section.
2. **Interest**: Direct showcasing of specialized fitness programs (Weight Training, Cardio, Personal Training) with clean iconography.
3. **Desire**: High-resolution Before/After transformations and interactive workspace galleries.
4. **Action**: Dynamic pricing tables, operating calendars, and an interactive contact form leading directly to instant WhatsApp conversations.

---

## ✨ Features

- 🎨 **Light Premium Design**: Sleek, spacious, modern layout implementing a custom aesthetic with clean glassmorphic elements (`backdrop-blur`), soft shadows (`shadow-md`), and rounded components (`rounded-2xl`).
- ⚡ **Seamless Animations**: Elegant fade-in-up animations and soft hover scales driven by a custom Intersection Observer hook that triggers transitions only when elements enter the viewport.
- 📱 **Fully Responsive Layout**: Built with a mobile-first philosophy, adapting fluidly across ultra-wide monitors, tablets, and smartphones.
- 💬 **WhatsApp Lead Routing**: Multi-point CTA triggers and an interactive lead capture form that validates entries and redirects users to WhatsApp with automatically generated, personalized messages.
- 🔄 **Before/After Transformations**: Social proof layout showcasing impressive physical transformations of actual gym members side-by-side using zoom-on-hover transition layouts.
- 🖼️ **Interactive Lightbox Gallery**: A custom responsive media grid displaying physical facilities with a fully interactive modal viewer supporting navigation controls, backdrop closing, and body scroll lock.
- 📅 **Dynamic Timings Tracker**: Operating schedule grid that automatically calculates the current day, highlights it with an active status badge ("Today"), and handles split morning/evening shifts and weekend closings.
- 🗺️ **Embedded Live Navigation**: A responsive, custom-embedded Google Map pinpointing the exact physical location of the studio with single-click navigation links.
- 🛎️ **Persistent Action Bar**: Non-obtrusive floating widgets for direct phone calls and instant WhatsApp support, remaining accessible at all times.

---

## 🛠️ Tech Stack

| Technology Layer | Tool / Library | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | **React (v18.2.0)** | Component-driven frontend structure, state management, and lifecycle handling. |
| **Build & Tooling** | **Vite (v5.0.8)** | Ultra-fast development server, Hot Module Replacement (HMR), and highly optimized bundle compiling. |
| **Styling (CSS)** | **Tailwind CSS (v3.4.0)** | Responsive layout utilities, utility-first styling patterns, transitions, and hover state mechanics. |
| **CSS Processing** | **PostCSS & Autoprefixer** | Vendor-prefix automation and post-processing for cross-browser styling compatibility. |
| **Typography** | **Google Fonts (Inter)** | Premium, high-readability sans-serif typeface. |
| **Vector Icons** | **Lucide React (v0.294.0)** | Lightweight, scalable vector icons (dumbbell, heart, user, clock, checkCircle, etc.). |
| **Hosting Platform** | **Static Web Hosting** | Optimized for deployment on zero-overhead edge platforms (Vercel, Netlify, Cloudflare Pages). |

---

## 📂 Folder Structure

```
FITFOX STUDIO /
├── package.json               # Project manifest, dependencies, and execution scripts
├── vite.config.js             # Vite compiler config with React plugin loading
├── tailwind.config.js         # Tailwind configuration defining core typography, colors, and content paths
├── postcss.config.js          # PostCSS processor configuration (loading autoprefixer & tailwind)
├── index.html                 # Main entry HTML document with SEO meta and Google Fonts preconnect
├── public/                    # Pure static assets loaded directly by the browser
│   └── img/                   # Local image files representing gym interior & classes
│       ├── 1.jpg, 2.jpg...    # High-resolution JPEG images (interior, cardio, strength, group training)
└── src/                       # Application source folder
    ├── main.jsx               # React DOM bootstrapping file
    ├── App.jsx                # Main layout coordinator importing and assembling components
    ├── index.css              # Root stylesheet containing Tailwind layers and custom keyframe animations
    ├── hooks/                 # Custom React state hooks
    │   └── useInView.js       # Intersection Observer hook tracking component entry to trigger animations
    ├── utils/                 # Utility helpers and core configurations
    │   └── constants.js       # Central data models (timings, programs, prices, reviews, links)
    └── components/            # Reusable React layout components
        ├── Navbar.jsx         # Sticky header with scrolling anchor links and toggling mobile drawer
        ├── Hero.jsx           # Main presentation banner with bold typography and dual conversion CTAs
        ├── Services.jsx       # Grid list of specialized training programs with vector icons
        ├── Transformations.jsx# Grid showing side-by-side member physical progress cards
        ├── Plans.jsx          # Membership pricing options highlighting standard/premium choices
        ├── Gallery.jsx        # Facade images with a custom modal slider and backdrop locks
        ├── Trainers.jsx       # Cards detailing head coach profiles, experience, and photos
        ├── Testimonials.jsx   # Carousel/grid of member reviews with star scoring
        ├── CTASection.jsx     # Strategic middle-page banner urging readers to join
        ├── GymTimings.jsx     # Operating hours card list featuring automatic "Today" highlighting
        ├── GoogleMap.jsx      # Embedded interactive map component using native Google Map iframe
        ├── Contact.jsx        # Dual-column section grouping phone/address info cards and the contact form
        ├── ContactForm.jsx    # React interactive form featuring user validation and WhatsApp routing
        ├── Footer.jsx         # Clean site map containing links, operating hours, and credits
        └── FloatingButtons.jsx# Persistent bottom-right floating quick-action triggers
```

---

## 📥 Installation & Setup

Follow these steps to run the FITFOX STUDIO project locally on your machine:

### 1. Prerequisites
Ensure you have **Node.js** installed (version 18.0.0 or higher is highly recommended) along with **npm** (Node Package Manager).

### 2. Clone the Repository
Clone the codebase into your local directory:
```bash
git clone https://github.com/your-username/fitfox-studio.git
cd fitfox-studio
```

### 3. Install Dependencies
Run the package installation command to pull all required node modules:
```bash
npm install
```

### 4. Run the Development Server
Launch Vite's fast local development server:
```bash
npm run dev
```
Once initialized, open your browser and navigate to:
👉 **`http://localhost:5173`**

### 5. Build for Production
To generate a highly optimized, minified production build ready for deployment:
```bash
npm run build
```
Vite will compile your assets, tree-shake unused code, and save the final assets into the `/dist` directory.

### 6. Preview the Production Build
To preview the compiled production assets locally to verify performance:
```bash
npm run preview
```

---

## 🌐 Environment Variables

This project operates as a **static frontend single-page application** with no backend dependencies. As such, it does not require a `.env` file for core operation. 

However, if you wish to externalize configuration variables for different deployment pipelines (e.g., changing the WhatsApp phone number or Maps Embed URL dynamically), you can convert the constants in `src/utils/constants.js` to utilize Vite environment variables.

To implement this, create a `.env` file in the root project folder:
```env
# FITFOX STUDIO Environment Configurations
VITE_WHATSAPP_PHONE=919440492924
VITE_PHONE_DISPLAY=9440492924
VITE_PHONE_DIAL=+919440492924
VITE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3823.123!2d78.0371745!3d15.8071907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5dd11c2283dc7%3A0xceff599bef303545!2sFITFOX%20STUDIO!5e0!3m2!1sen!2sin!4v1234567890
```

Then, update `src/utils/constants.js` to dynamically load these variables:
```javascript
export const PHONE_NUMBER = import.meta.env.VITE_PHONE_DIAL || "+919440492924";
export const PHONE_DISPLAY = import.meta.env.VITE_PHONE_DISPLAY || "9440492924";
// Dynamic WhatsApp url generator...
```

---

## ⚙️ Architecture & Data Flow

The project's architectural workflow represents a modern serverless approach to building client-oriented commercial landing pages. Instead of maintaining expensive databases, servers, or email routing integrations, the application leverages direct web routing to external services.

### 🔄 Client-to-Service Integration Flow
The following sequence diagram outlines how the user interacts with the application, how client-side validations are managed, and how the WhatsApp redirect compiles the message payload:

```mermaid
sequenceDiagram
    autonumber
    actor User as Prospective Gym Member
    participant UI as React SPA (FITFOX STUDIO)
    participant HW as Custom useInView Hook
    participant WA as Public WhatsApp Send API

    User->>UI: Visits FitFox Studio Website
    Note over UI: Eagerly loads Hero assets (LCP)
    UI->>User: Renders high-quality landing page
    
    loop On Scroll
        UI->>HW: Triggers Intersection Observer
        Note over HW: Detects component entry
        HW->>UI: Applies fadeInUp Tailwind animations
    end

    User->>UI: Fills out Contact Form (Name, Phone, Goal, Message)
    User->>UI: Clicks "Send via WhatsApp"
    
    rect rgb(240, 248, 255)
        Note over UI: Validates Form Data
        alt Validation Fails (e.g. invalid phone/empty name)
            UI->>User: Displays specific alert error
        else Validation Passes
            UI->>UI: URL-Encodes form values into message payload
            UI->>User: Renders green redirection success overlay
            UI->>WA: Launches wa.me URL redirect in a new browser tab
            WA->>User: Opens WhatsApp chat with pre-written message details
        end
    end
```

---

## 📋 Database Schema & Constants

Because there is no remote SQL or NoSQL database server, all data models are represented as statically optimized, easily maintainable structured constants inside `src/utils/constants.js`. 

Here is a summary of the data schemas managed in the codebase:

### `GYM_INFO` Model
Stores physical location, embed attributes, and weekly operating shifts.
```javascript
{
  name: "FITFOX STUDIO",
  address: "Shilpa Birla Compound Rd, Krishna Reddy Nagar, B Camp, Kurnool, Andhra Pradesh 518002",
  googleMapsUrl: "https://www.google.com/maps/place/FITFOX+STUDIO/...",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=...",
  timings: {
    monday: "6:00 AM – 12:00 AM, 5:00 PM – 8:30 PM",
    tuesday: "6:00 AM – 12:00 AM...",
    // ... Saturday
    sunday: "Closed"
  }
}
```

### `SERVICES` Array
Defines the list of 6 distinct training fields displayed in the service grid.
```typescript
interface Service {
  title: string;       // e.g., "Weight Training"
  description: string; // e.g., "Build strength with modern equipment..."
  icon: string;        // Vector icon mapping identifier (dumbbell, heart, user, etc.)
}
```

### `PLANS` Array
Manages membership options, features, pricing, and visual highlighting states.
```typescript
interface MembershipPlan {
  name: string;        // e.g., "Standard"
  price: string;       // e.g., "₹1,499"
  period: string;      // e.g., "/month"
  features: string[];  // Array of services included in this tier
  highlighted: boolean;// If true, card styles change to active gradient layout
}
```

---

## 💬 Interactive WhatsApp Lead Capture Integration

The application contains a advanced, custom contact form (`ContactForm.jsx`) which functions as an elegant lead routing system.

### 1. Form Validation Logic
Prior to executing any messaging hooks, the frontend performs the following operations to filter spam and secure lead accuracy:
- **Empty Field Checks**: Ensures Name, Phone, and Fitness Goal are filled.
- **Phone Number Regex Verification**: Sanitizes whitespace and processes input using `^([0-9]){10}$` to guarantee that only valid 10-digit Indian phone numbers are allowed.

### 2. Message Payload Construction
Once validated, the React component maps the data into a beautifully constructed text message, URL encodes it, and dynamically launches the target redirection link:

```javascript
// Data Payload Compilation
const whatsappMessage = `Hi, my name is ${formData.name}. My phone number is ${formData.phone}. My goal is ${formData.goal}. ${formData.message ? formData.message : ''}`;

// URL Encoding & URL Generation
const encodedMessage = encodeURIComponent(whatsappMessage);
const whatsappLink = `https://wa.me/9440492924?text=${encodedMessage}`;

// User Redirection Hook
window.open(whatsappLink, '_blank');
```

---

## 🔒 Security Features

1. **Client-Side Data Validation**: Extensive regex sanitization protects forms from malformed submissions or empty mock inputs before redirection occurs.
2. **Reverse Tab-Nabbing Protection**: All anchor tags pointing to external domains (such as WhatsApp API or Google Maps) implement `target="_blank"` coupled with `rel="noopener noreferrer"` attributes, preventing secondary tabs from accessing the `window.opener` object and mitigating potential phishing attacks.
3. **No Database Exposure**: Since the landing page does not communicate with database servers or maintain an API endpoint, there are absolutely no vulnerability vectors for SQL injections, remote code executions, cross-site request forgeries (CSRF), or server data leaks.

---

## ⚡ Performance Optimizations

To deliver an ultra-fast loading time, high Google Lighthouse score, and smooth visual response, the following optimizations have been built into the architecture:

- 🚀 **Intersection Observer Animation Hooks**: The custom React hook `useInView` utilizes the browser's native **Intersection Observer API**. This allows components to remain invisible (`opacity-0`) and only trigger their rendering animations when they are scrolled into the viewport. Unobserving elements after they animate prevents constant background CPU calculations.
- 📦 **Treeshaking & Minification by Vite**: During compile time (`npm run build`), Vite optimizes the Rollup bundler to tree-shake unused Lucide icons, minifies CSS, and slices large bundles into dynamic chunks, resulting in lightning-fast initial load times.
- 🖼️ **Image Optimization & Lazy Loading**:
  - **Native Lazy Loading**: All transformation and gallery images inside components implement `loading="lazy"` to defer image fetching until they are close to entering the screen.
  - **Eager Preloading**: The crucial background/hero images use `loading="eager"` to speed up the **Largest Contentful Paint (LCP)** metric.
- 💨 **Smooth Hardware-Accelerated Animations**: CSS animation classes (`animate-fade-in`, `animate-fade-in-up`) use optimized `transform` and `opacity` properties which are compiled using the browser's GPU rendering layer instead of expensive CPU painting blocks.

---

## 📦 Deployment Guides

Since the project compiles down to optimized static `HTML5`, `CSS3`, and `JavaScript` assets, it is highly suited for instant deployment on any modern static hosting service:

### Deploying to Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run `vercel` from the root directory and follow the prompt.
3. Recommended settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Deploying to Netlify
1. Log in to Netlify and click **Add new site** > **Import an existing project**.
2. Select your repository.
3. Input the following settings:
   - **Branch**: `main` or `master`
   - **Build Command**: `vite build`
   - **Publish directory**: `dist`
4. Click **Deploy Site**.

### Deploying to GitHub Pages
1. Install the GitHub Pages deploy utility: `npm install gh-pages --save-dev`
2. Add the following scripts to your `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run `npm run deploy` to automatically compile assets and push them to the `gh-pages` branch.

---

## 📸 Screenshots & Previews

*(Below are placeholders for screenshots of the live interface)*

| Desktop Hero View | Mobile Timing Tracker | Lightbox Gallery Modal |
| :---: | :---: | :---: |
| ![Desktop Mockup](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=350&h=200&fit=crop) | ![Mobile Navigation](https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=350&h=200&fit=crop) | ![Gallery Modal](https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=350&h=200&fit=crop) |
| *Modern blue-cyan hero* | *Dynamic weekday highlighting* | *Fluid lightbox modal drawer* |

---

## 🛠️ Known Issues & Limitations

- **Browser Dependency**: The animation triggers use the `IntersectionObserver` API. If a customer is running an outdated or legacy browser (e.g., Internet Explorer 11), components will load but fallback gracefully to static elements without scroll animations.
- **WhatsApp Client Requirement**: Redirection assumes the user has the WhatsApp application installed on their desktop/mobile device or has access to WhatsApp Web. The redirect will load a landing screen prompting them to proceed if they do not have it open.

---

## 🔮 Future Improvements

1. **Dynamic Admin Panel**: Add an administrative dashboard built with a serverless backend (such as Supabase or Firebase) to allow the gym owner to dynamically modify trainers, pricing plans, and timings without altering code.
2. **Online Membership Payments**: Integrate payment gateway checkouts (e.g., Razorpay, Stripe, or UPI links) to allow users to pay for their monthly plans directly through the portal.
3. **Interactive Gym Schedule Booking**: Build a training session booking calendar for members to reserve private slots or group fitness sessions in advance.
4. **Automated Email Backups**: Connect the form submissions to an automated email sender utility (e.g., EmailJS) to email a copy of the fitness inquiries to the gym administrator as a fail-safe backup.

---

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **Proprietary & Confidential License**. All rights reserved. 
Unauthorized copying, distribution, modification, or commercial exploitation of this project's code, files, or imagery is strictly prohibited without explicit written permission from **FITFOX STUDIO** management.

---

## 👤 Author & Contact

Developed and maintained with ❤️ for **FITFOX STUDIO** by:

- **FITFOX STUDIO Kurnool**
- **📍 Address**: Shilpa Birla Compound Rd, Krishna Reddy Nagar, B Camp, Kurnool, Andhra Pradesh 518002
- **📞 Phone**: [+91 9440492924](tel:+919440492924)
- **💬 WhatsApp**: [Connect on WhatsApp](https://wa.me/9440492924?text=Hi)
- **🗺️ Live Directions**: [Google Maps Route Link](https://www.google.com/maps/place/FITFOX+STUDIO/@15.8071907,78.0371745,17z/data=!4m6!3m5!1s0x3bb5dd11c2283dc7:0xceff599bef303545!8m2!3d15.8071907!4d78.0397494!16s%2Fg%2F11q7bc15f4?entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D)
