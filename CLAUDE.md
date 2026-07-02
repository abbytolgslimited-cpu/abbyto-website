# CLAUDE.md — AI Coding Assistant Guidance
## ABBYTO Logistic & Global Services — Aviation Booking Agent Website

> This file contains structured guidance for AI coding assistants (Claude, Antigravity, etc.)
> to understand the project architecture, conventions, and how to continue development.

---

## 1. Project Overview

**Company**: ABBYTO Logistic & Global Services  
**Type**: Travel agency lead-generation website — **no payments or direct bookings**  
**Business Model**: WhatsApp-first concierge. Every CTA funnels into WhatsApp at `+2348037275490`  
**Tech Stack**: Next.js 15 (App Router) · TypeScript (strict) · Tailwind CSS v4 · Framer Motion · Lucide React  
**Run locally**: `npm run dev` (Turbopack)  
**Build check**: `npm run build`

---

## 2. Architecture

```
src/
├── app/
│   ├── (main)/              # Public pages with Navbar + Footer
│   │   ├── page.tsx         # Home page — Hero, TrustBar, WhyChooseUs, PopularRoutes, InquiryForm, Testimonials, AirlinePartners
│   │   ├── about/           # About page
│   │   ├── contact/         # Contact page
│   │   ├── destinations/    # Destinations grid (interactive filter)
│   │   └── flights/         # Flight search page
│   ├── dashboard/           # Agent-only pages (password protected)
│   │   ├── login/           # Login page
│   │   ├── leads/           # Full leads table with status/notes editing
│   │   └── page.tsx         # Dashboard overview with live metrics
│   ├── api/
│   │   ├── flights/route.ts # GET /api/flights?from=&to=&date=&class=
│   │   └── inquiries/route.ts # GET + POST /api/inquiries
│   ├── actions/
│   │   └── inquiries.ts     # Server Actions: getInquiries, saveInquiry, updateInquiryStatus, updateInquiryNotes, verifyAgentPassword
│   ├── globals.css          # Tailwind + design tokens
│   └── layout.tsx           # Root layout with Inter + Montserrat fonts
├── components/
│   ├── layout/              # Navbar, Footer, WhatsAppFAB
│   ├── home/                # HeroSection, TrustBar, WhyChooseUs, PopularRoutes, InquiryForm, Testimonials, AirlinePartners
│   ├── destinations/        # DestinationsGrid (client component with region filter)
│   ├── flights/             # FlightSearch, FlightCard
│   ├── dashboard/           # Sidebar, Topbar, AuthGuard
│   └── ui/                  # Button, Card, Input, SectionHeading, StatusChip
├── lib/
│   ├── utils.ts             # cn() helper
│   └── flightService.ts     # Airport resolver, mock generator, AviationStack API, cache
└── data/                    # Auto-created at runtime (gitignored)
    ├── inquiries.json       # Local JSON database for leads
    └── flight_cache.json    # 1-hour flight result cache
```

---

## 3. Design System

### Color Tokens (defined in `globals.css`)
| Token | Value | Use |
|-------|-------|-----|
| `text-primary` / `bg-primary` | `#003087` | Deep aviation blue — primary actions, headings |
| `text-accent` / `bg-accent` | `#E30613` | Logo red — urgent CTAs, error states, "Popular" badges |
| `text-secondary` / `bg-secondary` | `#00AEEF` | Sky blue — highlights, hero accents |
| `text-success` | `#10B981` | Confirmed status |
| `text-warning` | `#F59E0B` | Warning states |

### Fonts
- **Headings**: Montserrat (`font-heading`) — bold, strong
- **Body**: Inter (`font-sans`) — clean, readable

### Component Variants

**Button**: `variant="primary" | "secondary" | "urgent" | "ghost" | "outline"`  
**Size**: `size="sm" | "md" | "lg" | "icon"`

### Dark Hero Sections
All page hero sections use `bg-[#002537]` with `text-white`. Use `bg-secondary/20 border-secondary/30` for badge chips in heroes.

---

## 4. Data Flow & Key Patterns

### A. Inquiry Submission Flow
1. User fills `InquiryForm` (homepage) OR selects a flight from `/flights` page
2. Flight selection redirects to `/?from=...&to=...&flightNumber=...#quote` — form auto-prefills and jumps to Step 3
3. On submit: POST `/api/inquiries` → saves to `src/data/inquiries.json`
4. WhatsApp opens with pre-filled rich message including flight details

### B. Flight Search Flow
1. User enters route in `/flights` → `FlightSearch` calls `onSearch()`
2. Page fetches `GET /api/flights?from=LOS&to=LHR&date=2026-07-01&class=Economy`
3. `flightService.ts` → resolves airport codes → checks 1-hour cache → tries AviationStack API → falls back to `generateMockFlights()`
4. Results shown with sorting/filtering; clicking "Select Flight" redirects to homepage form

### C. Dashboard Auth
- Simple password stored in `process.env.AGENT_PASSWORD` (default: `abbyto2024`)
- `verifyAgentPassword()` Server Action is called on login
- Session stored in `sessionStorage` (tab-scoped); `AuthGuard` component redirects to `/dashboard/login` if not found
- **Not production-ready auth** — future upgrade: Supabase Auth

### D. Local JSON Database
- File: `src/data/inquiries.json` (auto-created with seed data on first run)
- Server Actions in `src/app/actions/inquiries.ts` handle all CRUD
- Updates go through Server Actions (not directly to the JSON file from client)
- **In production**: replace with Supabase client

---

## 5. API Routes

### `GET /api/flights`
**Params**: `from`, `to`, `date`, `class`  
**Returns**: `Flight[]` (see `FlightData` interface in `FlightCard.tsx`)  
**Caching**: 1-hour local file cache in `src/data/flight_cache.json`

### `GET /api/inquiries`
**Returns**: `Inquiry[]` from local JSON file

### `POST /api/inquiries`
**Body**: `{ fullName, email, phone, tripType, from, to, departureDate, returnDate, passengers, flightClass, specialRequests, selectedFlightData }`  
**Returns**: Created `Inquiry` object with generated `id` and `createdAt`

---

## 6. Environment Variables (`.env.local`)

```bash
AGENT_PASSWORD=abbyto2024              # Dashboard login password
JWT_SECRET=...                          # Reserved for future auth
AVIATIONSTACK_API_KEY=                  # Optional — leave blank to use mock flights
AERODATA_API_KEY=                       # Reserved for secondary API integration
```

**Important**: If `AVIATIONSTACK_API_KEY` is blank, `flightService.ts` automatically uses `generateMockFlights()` — the app is fully functional without any API keys.

---

## 7. Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/actions/inquiries.ts` | All Server Actions for CRUD + password check |
| `src/lib/flightService.ts` | Airport resolution, API call, cache, mock generation |
| `src/components/home/InquiryForm.tsx` | Multi-step form + URL prefill + API submit |
| `src/app/(main)/flights/page.tsx` | Flight search page with sort/filter/select |
| `src/components/destinations/DestinationsGrid.tsx` | Client-side region filter with Framer Motion |
| `src/app/dashboard/leads/page.tsx` | Full leads table with expandable rows, notes, status |
| `src/app/dashboard/page.tsx` | Server Component computing real metrics from JSON |

---

## 8. TypeScript Conventions

- **Strict mode** — no `any` types. Use typed interfaces or `unknown` + type narrowing
- Catch blocks: use bare `catch` or `catch (err) { if (err instanceof Error) ... }`
- All API response shapes defined as interfaces (e.g. `AVFlight` in `flightService.ts`)
- Server Components fetch data directly (no `useEffect`); Client Components use `useEffect` + `fetch`

---

## 9. Remaining Work (What's Left)

### Fully Implemented ✅
- [x] Full homepage with all sections
- [x] Destinations page with interactive region filter + Framer Motion
- [x] Flights page with search, sort, filter, and flight selection redirect
- [x] Multi-step inquiry form with URL prefill and WhatsApp submission
- [x] Local JSON database (no Supabase needed)
- [x] `/api/flights` and `/api/inquiries` endpoints
- [x] Flight search service with caching and mock fallback
- [x] Agent dashboard with real metrics
- [x] Leads table with status update, notes editing, expandable rows, CSV export
- [x] Password-protected dashboard via Server Action

### Future Enhancements (PRD Items Pending)
- [ ] **Supabase Integration**: Replace `src/data/inquiries.json` with Supabase Postgres. Add `@supabase/supabase-js` and update `getInquiries`, `saveInquiry`, etc.
- [ ] **Supabase Auth**: Replace session-storage password with Supabase email/password auth + RLS
- [ ] **AeroDataBox integration**: Add as secondary flight data source in `flightService.ts`
- [ ] **Vercel Analytics + Google Analytics**: Add `<Analytics />` component to root layout
- [ ] **SEO sitemap**: Add `src/app/sitemap.ts` for Next.js auto-generated sitemap
- [ ] **OG Images**: Add `opengraph-image.tsx` per route for rich link previews
- [ ] **HeroSection logo**: Replace `<PlaneTakeoff>` icon with actual ABBYTO logo SVG/PNG
- [ ] **Navbar logo**: Same as above
- [ ] **Testimonials Carousel**: Currently static; make auto-scrolling with Embla or Framer Motion
- [ ] **Popular Routes Section**: Add "Search this route" links pointing to `/flights?from=LOS&to=LHR`
- [ ] **Destinations "Inquire" CTA**: Add deep-link to flights search page in addition to WhatsApp

---

## 10. WhatsApp Integration

All user-facing CTAs eventually open:
```
https://wa.me/2348037275490?text=<URL-encoded-message>
```

The floating `WhatsAppFAB` appears after 100px scroll. Message format for inquiry submissions:
```
*New Flight Inquiry (Selected Flight)*

*Name:* John Doe
*Phone:* +234 800 000 0000
...flight details...
```

---

## 11. Deployment (Vercel)

1. Push to GitHub
2. Connect repo to Vercel
3. Set environment variables in Vercel dashboard (same keys as `.env.local`)
4. **For production**: `src/data/` won't persist on Vercel (ephemeral filesystem) — migrate to Supabase before going live
5. Domain: point custom domain and update any hardcoded references if needed

---

## 12. Common Commands

```bash
npm run dev        # Start development server (Turbopack)
npm run build      # Production build + type-check + lint
npm run lint       # ESLint only
```

---

*Last updated: June 2026 — Implementation Phase 1 complete.*
