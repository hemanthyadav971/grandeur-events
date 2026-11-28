# 👑 Grandeur & Co. – Luxury Event Management Company Website

A modern, elegant, fully responsive, and visually impressive website designed for an **International Luxury Event Management Company**.

---

## 🎨 1. Design & Luxury Theme

- **Design Style:** Modern, royal, elegant, creative, and professional.
- **Color Palette:**
  - **Deep Navy Blue:** `#070C18`, `#0B132B`, `#0F1A3A`
  - **Royal Gold Accents:** `#C5A059`, `#D4AF37`, `#EEDDA7`
  - **Pure White & Subtle Light Slate:** `#FFFFFF`, `#F8FAFC`
- **Typography:**
  - Headings: `Playfair Display` (Luxury serif)
  - Body: `Plus Jakarta Sans` / `Inter` (Modern clean sans-serif)
- **Visuals:** High-impact royal ballroom, luxury wedding, and arena concert photography with gold glow effects and refined dark overlays.

---

## 🛠️ 2. Technology Stack

- **Frontend:** React 18 (Vite)
- **Styling:** Tailwind CSS with custom royal navy & gold palette
- **Icons:** Lucide React
- **Backend:** Node.js & Express.js
- **Data Persistence:** Local JSON storage engine (`server/data/inquiries.json`, `registrations.json`, `newsletter.json`) with MongoDB readiness.
- **Form Validation:** Client-side error checking with confirmation dossiers.

---

## 🏛️ 3. Implemented Sections & Features

### A. Sticky Navigation Bar (`Navbar.jsx`)
- Company logo with gold sparkle emblem, responsive links (`Home`, `About Us`, `Services`, `Events`, `Packages`, `Gallery`, `Our Team`, `Testimonials`, `Contact`).
- 24/7 hotline shortcut (`+1 (800) 555-EVENT`) and prominent **"Book an Event"** CTA button.
- Mobile responsive sliding drawer.

### B. Full-Width Hero Section (`Hero.jsx`)
- Main Headline: *"Creating Extraordinary Events, Making Unforgettable Memories."*
- Supporting Text: *"We transform your ideas into exceptional experiences through creativity, innovation, and flawless event execution."*
- Two prominent CTA buttons: **"Book Your Event"** & **"Explore Our Services"**.
- Key Metrics Ticker: **12+ Years of Mastery**, **850+ Events Produced**, **99.8% Client Satisfaction**, **45+ Design Awards**.

### C. About Us Section (`About.jsx`)
- Company background & founding story.
- Mission, Vision, and Philosophy cards.
- 4-photo luxury mosaic and achievement badge.
- Checklist of core differentiators (single-point accountability, 3D architectural rendering, non-disclosure compliance).

### D. Our Services Section (`Services.jsx`)
- 10 core event disciplines with images, category tags, descriptions, starting prices, and interactive **"Learn More"** detail modals:
  1. **Wedding Planning & Management** (Bespoke destination & palace ceremonies)
  2. **Corporate Events & Galas** (Annual summits & executive retreats)
  3. **Milestone Birthday Celebrations** (Golden jubilees & sweet 16s)
  4. **Engagement Ceremonies & Proposals** (Romantic candlelit setups)
  5. **Concerts & Live Shows** (Line array sound, laser lighting, artist riders)
  6. **Conferences & Seminars** (Hybrid live streaming & breakout halls)
  7. **Product Launches & Activations** (Hydraulic reveals & projection mapping)
  8. **Cultural Events & Festivals** (Artisan stages, street food courtyards)
  9. **Exclusive Private Parties** (Discreet villa & yacht takeovers)
  10. **Exhibition & Trade Shows** (Custom modular booths & visitor badges)

### E. Upcoming Events Section (`UpcomingEvents.jsx`)
- Event cards with dates, locations, categories, and seat availability.
- **Category filters:** `All Events`, `Weddings`, `Corporate`, `Entertainment`, `Cultural Events`, `Private Parties`.
- **View Details Modal:** Full event schedule and agenda.
- **Working Register Now Modal:** Submits to `/api/event-register` and returns confirmed ticket code (e.g. `TKT-158475`).

### F. Event Packages & Pricing (`Packages.jsx`)
- **Essential Elegance ($2,499 - Basic):** Consultation, basic decor, venue coordination, ambient lighting, day-of director.
- **Prestige Signature ($5,999 - Premium / Most Popular):** Full concept planning, floral architecture, photo/4K video, catering & mixology, live DJ, 2 dedicated directors.
- **Grand Royal Couture ($12,999+ - Luxury):** 3D rendering, exclusive castles/yachts, celebrity artists, drone videography, chauffeur fleet, Master Executive Director.
- **"Choose Package"** button automatically pre-selects the tier in the booking form.
- Custom package inquiry button.

### G. Portfolio / Gallery (`Gallery.jsx`)
- Grid layout with category filtering (`All`, `Weddings`, `Corporate`, `Concerts`, `Private Parties`, `Cultural`).
- Hover zoom animations with category overlays.
- **Interactive Fullscreen Lightbox Modal:** High-resolution viewer with previous/next image controls.

### H. Customer Testimonials (`Testimonials.jsx`)
- Verified client reviews with customer avatars, names, event types, 5-star ratings, and interactive carousel.

### I. Meet Our Team (`Team.jsx`)
- Profiles of executive leadership:
  - *Aurelia Vance* — Founder & CEO (16+ yrs)
  - *Julian Thorne* — Senior Event Director & Operations Lead (12+ yrs)
  - *Seraphina Rossi* — Creative Director & Floral Architect (10+ yrs)
  - *Harrison Sterling* — Head of Luxury Wedding Planning (9+ yrs)
  - *Elena Rostova* — Decoration & Lighting Designer (8+ yrs)
  - *David Chen* — Marketing & Brand Partnerships (11+ yrs)

### J. Contact Us & Inquiry Form (`InquiryForm.jsx`)
- Global headquarters information: address (Madison Avenue, NYC), phone, email, and Google Maps embed.
- Full interactive inquiry form with validation:
  - Full Name, Email, Phone, Event Category, Target Date, Guest Count, Budget Bracket, Preferred Package, Desired Venue/City, Special Vision/Notes.
  - Submits to `/api/inquiries` and generates a confirmed tracking dossier code (`GRD-XXXXXX`).

### K. FAQ Section (`FAQ.jsx`)
- Expandable accordion answering common questions regarding event scope, booking windows, catering permits, and cancellation policies.

### L. Floating Actions & Footer
- **Floating WhatsApp Button:** Direct link for VIP inquiries.
- **Back-to-Top Button:** Smooth scrolling utility.
- **Footer:** Brand overview, quick navigation, services links, working newsletter subscription form, social icons, and copyright.

---

## 🚀 4. How to Run Locally

### Start Both Backend & Frontend in One Command:
```bash
cd grandeur-events
node start_app.js
```
- **Frontend Client:** `http://localhost:3001`
- **Backend API:** `http://localhost:5001`

### Or Run Separately:

#### Backend API:
```bash
cd grandeur-events/server
npm start
```

#### Frontend Client:
```bash
cd grandeur-events/client
npm run dev
```

### Production Build:
```bash
cd grandeur-events/client
npm run build
```
Compiled output is verified and saved to `client/dist/`.
