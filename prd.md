**ABBYTO Logistic & Global Services – Aviation Booking Agent Website**  
**Detailed Granular Product Requirements Document (PRD)**  
**Version:** 1.1 (Updated with Flight Data Integration)  
**Date:** June 1, 2026  
**Target Launch:** Within 7–10 days using AI coding assistants (Claude, Antigravity, etc.)

---

### 1. Project Overview

**Company Name:** ABBYTO Logistic & Global Services  
**Tagline:** "Reliable Flights, Personal Service"  
**Business Model:** Travel agency connecting clients with flights across multiple airlines via personalized WhatsApp support. **No direct booking or payments** on the website.

**Primary Goal:** Professional, trustworthy, fast-loading website that generates high-quality leads and funnels them into WhatsApp.

**Vision:** Clean, modern aviation-themed website inspired by flyunitednigeria.com, clearly positioned as a **travel agent**.

**Core Value Proposition:**
- Expert flight search assistance with real/semi-real flight data
- Best deals across airlines
- Personal agent support via WhatsApp
- Trusted Nigerian travel service

---

### 2. Brand & Design Guidelines

**Logo:** Use the provided logo (red and blue swoosh with airplane). Place prominently in header and hero.

**Color Palette:**
- **Primary Blue**: `#003087` (Deep Aviation Blue)
- **Accent Red**: `#E30613` (Logo Red)
- **Secondary Blue**: `#00AEEF`
- **Neutral Light**: `#F8F9FA`
- **Text Dark**: `#212529`
- **Success**: `#10B981`
- **Warning**: `#F59E0B`

**Typography:** Headings: Inter (bold); Body: Inter/System font.

**Design Style:** Clean, modern, trustworthy, high-quality travel imagery, ample white space, mobile-first.

---

### 3. Tech Stack (Exact Specification)

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI components
- **Backend/Database**: Supabase (Auth + Postgres + Storage)
- **Hosting**: Vercel (primary)
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React
- **Flight Data**: AviationStack + AeroDataBox (with caching)
- **Analytics**: Vercel Analytics + Google Analytics

---

### 4. User Personas

1. **Chinedu (Business Traveler)** – Needs quick domestic/international options.
2. **Ngozi (Family Traveler)** – Books for family with baggage needs.
3. **Emeka (Student)** – Looks for affordable international flights.

---

### 5. Detailed Page Specifications

#### 5.1. Navbar (Sticky)
- Logo (left)
- Menu: Home, Destinations, Flights, About, Contact
- "Get Quote" button (red accent)
- WhatsApp floating button (bottom right, fixed)

#### 5.2. Home Page (`/`)
- **Hero Section**: Full-width background (airplane), logo, tagline, CTA "Get Flight Quote"
- **Trust Bar**
- **Why Choose Us** cards
- **Popular Routes** grid
- **Testimonials** carousel
- **Smart Inquiry Form**
- **Airlines Partner Logos**

#### 5.3. Destinations Page (`/destinations`)
- Filterable grid of destinations
- Cards with images, sample prices, airlines, "Inquire Now"

#### 5.4. Flights Page (`/flights`) – **Enhanced with Real Flight Data**
- Advanced search bar: From, To, Departure Date, Return Date, Passengers, Class
- Results displayed as cards or table
- **Data Integration**:
  - Primary: **AviationStack** (schedules, real-time status, routes)
  - Secondary/Fallback: **AeroDataBox** (status, airport schedules, aircraft info)
  - **Caching Strategy** (critical for free tiers):
    - Use Next.js `fetch` with `revalidate` (e.g., 3600 seconds / 1 hour) or Vercel KV / Supabase for longer cache.
    - Cache popular routes and daily schedules server-side.
    - Show "Last updated: X minutes ago" + disclaimer: "Schedules are estimates. Contact agent for latest availability and fares."
- Each result card includes:
  - Flight number, airline, departure/arrival times
  - Estimated duration, stops
  - "Inquire About This Flight" button (pre-fills form with selected flight details)

#### 5.5. About Page (`/about`)
- Company story, mission, trust signals.

#### 5.6. Contact Page (`/contact`)
- Details + embedded form.

#### 5.7. Agent Dashboard (`/dashboard`) – Protected
- Simple email/password login (Supabase Auth)
- **Leads Table**: Date, Name, Route, Travel Date, Status, Actions (WhatsApp button, status update)
- Filters, search, CSV export
- Basic stats

---

### 6. Core Feature: Multi-Step Inquiry Form

**Steps:**
1. Trip Details (type, from/to, dates, passengers)
2. Preferences (class, baggage, budget, special requests)
3. Personal Information (name, phone, email)

**On Submit:**
- Zod validation
- Save to Supabase `inquiries` table
- Generate rich WhatsApp message (include selected flight data if from Flights page)
- Open `https://wa.me/2348037275490` with pre-filled message
- Success message

---

### 7. Database Schema (Supabase)

**`inquiries` Table:**
```sql
id: uuid
created_at: timestamp
full_name, phone, email
trip_type, from_location, to_location
departure_date, return_date
adults, children, infants
travel_class, budget, baggage, special_requests
selected_flight_data: jsonb (optional - store flight number, airline, times if selected)
status: text DEFAULT 'New'
agent_notes: text
```

---

### 8. Flight Data Integration (New Detailed Section)

**Strategy for Minimal/No Cost:**
- **AviationStack**:
  - Free tier: **100 requests/month**
  - Endpoints: `/flights` (schedules), real-time status, routes, airports, airlines.
  - Use for main search results.
- **AeroDataBox**:
  - Free tier: **~600 units/month** (via RapidAPI or API.Market)
  - Good for airport schedules, flight status, aircraft details.
  - Use as fallback or for enriched data.
- **Hybrid Approach**:
  1. Start with AviationStack free tier.
  2. Implement aggressive caching (Next.js revalidation + Supabase or Vercel KV).
  3. For high-traffic popular routes (e.g., LOS-ABV, LOS-LHR), pre-cache daily and update once per day.
  4. On Flights page, show cached data primarily; allow "Refresh" button (rate-limited).
  5. Display clear disclaimers on pricing/availability.
- **Fallback**: Static JSON data (popular routes) if API limits reached.
- **Implementation Notes for AI Coders**:
  - Store API keys in Vercel/Supabase environment variables (never commit).
  - Create a `lib/flightService.ts` with functions like `searchFlights(from, to, date)`.
  - Add error handling and graceful degradation.
  - Monitor usage via API dashboards.

**Cost Projection (MVP)**: Likely $0 for first 1–2 months with proper caching. Scale to Basic plan (~$5–$50/mo) only if traffic grows significantly.

---

### 9. Non-Functional Requirements

- **Performance**: <2s load, Lighthouse >90
- **SEO**: Metadata, sitemap, OG images
- **Security**: Rate limiting, RLS, validation
- **Accessibility**: WCAG AA
- **Mobile**: Excellent on Nigerian networks

---

### 10. Acceptance Criteria

- Flight search returns relevant data with caching
- Inquiry form saves to DB and opens WhatsApp correctly
- Dashboard works for non-technical users
- API integration includes proper error handling and disclaimers

---

### 11. Implementation Guidelines for AI Coding Assistants

**Development Order:**
1. Next.js setup + Tailwind + Shadcn + colors
2. Layout, Navbar, Footer
3. Hero + static pages
4. Multi-step Inquiry Form + Supabase
5. **Flight Service module** (AviationStack + AeroDataBox + caching)
6. Flights & Destinations pages
7. Protected Dashboard
8. Polish, responsiveness, SEO
9. Deployment to Vercel

**Key Instructions:**
- Strict TypeScript
- Server Components + caching
- Environment variables for API keys
- Clean, commented code
