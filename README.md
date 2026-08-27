# Gateway Edutech SEA — Official Website

A complete, production-ready, responsive, multi-page web application for **Gateway Edutech SEA**, a Singapore-based international education consultancy.

Built with **Next.js 14+ (App Router)**, **TypeScript**, **Tailwind CSS**, and modern semantic HTML adhering strictly to the consolidated content source document, visual identity guidelines, and WCAG 2.2 AA accessibility standards.

---

## 1. Quick Start & Development

### Prerequisites
- Node.js `v20.18.0` or higher
- npm `10.8.2` or higher

### Installation & Running Locally
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

The application is served locally at `http://localhost:3000`.

---

## 2. Architecture & Site Structure

### All 7 Production Routes
| Route | Page | Purpose & Key Features |
| :--- | :--- | :--- |
| `/` | **Home Page** | High-impact hero, why choose us, 5-step journey, popular study fields, featured destinations, services, NUS SCALE youth programme spotlight, agent CTA, FAQs, final CTA. |
| `/about-us` | **About Us** | Who we are, purpose statement panel, 6 what we do cards, guidance methodology, 4 audience cards, 5 core principles, dual CTAs. |
| `/popular-courses` | **Popular Courses** | Course selection checklist, 8 comprehensive course categories with pre-filled consultation links, 4-step consultation flow, FAQs. |
| `/study-abroad` | **Study Destinations** | Country comparison checklist, immigration disclaimer, 16-country explorer with interactive regional filters and Ukraine caution treatment, FAQs. |
| `/nus-scale-youth-programmes` | **NUS SCALE Youth Programmes** | Prominent dashed-border academic delivery statement, 6 factual glance tiles, Summer & Winter deep dives, side-by-side comparison table, 8-day itinerary, completion criteria, pre-registration checklist, FAQs. |
| `/study-services` | **Study Services** | 9 alternating numbered service blocks with calm compliance disclaimers, complete 7-step student support process, consultation readiness checklist. |
| `/contact-us` | **Contact Us** | Confirmed contact strip, validated Student Enquiry Form (with conditional youth fields), Agent/Partner Form (`#partner-enquiry`) with file upload handling, 4 post-enquiry steps, FAQs. |

### API Endpoints
- `POST /api/enquiry/student`: Validates and processes student consultation enquiries with anti-spam honeypot.
- `POST /api/enquiry/partner`: Validates agent and institutional partnership submissions with document attachment support.

---

## 3. Brand & Visual System

The design system derives its color palette and typography strictly from Gateway's visual identity:

### Color Palette
- **Gateway Navy:** `#14437D`
- **Deep Navy:** `#103865`
- **Institutional Blue:** `#26568E`
- **Gateway Sky Blue:** `#409DCD`
- **Pale Blue:** `#E9F5FB`
- **Cool Blue-Grey:** `#B6CCDA`
- **Off-White Background:** `#F6F8F9`
- **Pure White:** `#FFFFFF`
- **Primary Text:** `#111827`
- **Muted Text:** `#52616B`
- **Soft Border:** `#CCDCE7`

### Typography
- **Headings:** `Manrope` (700–800 weight, loaded via `next/font/google`)
- **Body & UI:** `Inter` (400–600 weight, loaded via `next/font/google`)

---

## 4. How to Update Content, Forms & Settings

All site copy is stored in structured, typed TypeScript files inside `src/data/`:

- `src/data/siteData.ts`: Global navigation, footer links, and company metadata.
- `src/data/homeData.ts`: Homepage hero, statistics, spotlight, and FAQs.
- `src/data/aboutData.ts`: About page narrative, purpose, and principles.
- `src/data/coursesData.ts`: Course categories, descriptions, and common study areas.
- `src/data/destinationsData.ts`: 16 study destinations, regional tags, and caution notes.
- `src/data/nusScaleData.ts`: NUS SCALE Summer/Winter details, 8-day itinerary, and comparison.
- `src/data/servicesData.ts`: 9 student services, disclaimers, and 7-step process.
- `src/data/contactData.ts`: Confirmed contact information, emails, and response policies.

### Configuring Form Endpoints (Production CRM / Email)
To route form submissions to an email provider (e.g. Resend, SendGrid, Postmark) or CRM (e.g. HubSpot, Salesforce), update the handler functions in:
- `src/app/api/enquiry/student/route.ts`
- `src/app/api/enquiry/partner/route.ts`

---

## 5. SEO, OpenGraph & Structured Data

- **Dynamic Sitemap:** Generated at `/sitemap.xml` via `src/app/sitemap.ts`.
- **Robots Configuration:** Generated at `/robots.txt` via `src/app/robots.ts`.
- **JSON-LD Structured Data:**
  - `EducationalOrganization` schema on all pages.
  - `FAQPage` schema on all pages with FAQ sections.
  - `BreadcrumbList` schema on internal pages.

---

## 6. Items Requiring Business Confirmation

The website currently adheres strictly to confirmed information. The following items require business confirmation before deploying to live production:

1. **Additional Phone Number:**
   - The secondary phone number `(+65) 9622 5408` listed on legacy materials was omitted as instructed until confirmed. Only primary phone `(+65) 9021 6575` is currently published.
2. **Authorised Gateway Logo Asset:**
   - Currently rendered using a precision SVG academic seal vector matching the poster. An official transparent raster/vector asset can be placed in `/public` if provided.
3. **Authorised NUS Logo Usage:**
   - The NUS logo has been omitted per instructions until explicit institutional authorization is confirmed.
4. **Verified Student Testimonials:**
   - Omitted placeholder quotes. Can be added to `src/data/homeData.ts` once genuine approved student names, destinations, and photos are provided.
5. **Legal Page URLs:**
   - Privacy Policy and Terms of Service links point to `#` placeholders in the footer.
6. **Social Media Profiles:**
   - Social links are omitted until real company social URLs are supplied.
7. **CRM / Live Email Webhook:**
   - Plug in production SMTP or CRM webhook keys into environment variables (`.env.local`).
8. **Seasonal Intake Dates & Fees:**
   - Specific intake calendar dates and fee schedules can be added to `src/data/nusScaleData.ts` once finalized for upcoming cycles.
