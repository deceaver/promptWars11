# FEATURE_SPECIFICATION.md â€” monsoonWars

# 1. Product Overview

## Product Name
**monsoonWars** â€” Monsoon Preparedness & Safety Platform

## Vision Statement
Empower every individual, family, and community in monsoon-affected regions globally with AI-driven, personalized preparedness plans, real-time weather-aware guidance, and peer-to-peer safety networks â€” accessible in their language, on any device, before/during/after severe weather events.

## Problem Statement
Monsoon seasons cause recurring loss of life, property damage, and displacement across 60+ countries affecting 3+ billion people. Existing solutions are fragmented: government alerts are generic and delayed; weather apps lack actionable guidance; preparedness checklists are one-size-fits-all; communities lack coordination tools; language barriers exclude vulnerable populations; and no platform connects at-risk individuals with nearby helpers in safe zones during active events.

## Solution Overview
A progressive web app (PWA) leveraging:
- **Generative AI** (cloud LLMs) for personalized plans, multilingual guidance, and contextual safety advice
- **Open-Meteo** (free, global, no-auth) for hyperlocal forecasts + nowcasting
- **Real-time alerts** via Web Push, email, SMS
- **Community features** including safe-zone peer assistance matching
- **Offline-first architecture** for resilience during connectivity loss
- **40+ language support** with voice I/O for accessibility

## Core Objectives
1. Reduce monsoon-related casualties through timely, personalized, actionable guidance
2. Enable self-reliant preparedness via AI-generated household plans
3. Connect vulnerable users with nearby helpers during active events
4. Provide offline-capable checklists and plans
5. Serve global audiences with multilingual, culturally-aware UX

## Success Metrics (MVP - 6 months post-launch)

| Metric | Target |
|--------|--------|
| Registered users | 10,000+ |
| Preparedness plans generated | 5,000+ |
| Help requests fulfilled (peer-to-peer) | 500+ |
| Alert open rate | >60% |
| User retention (30-day) | >35% |
| Avg. plan completeness score | >80% |
| Languages actively used | 15+ |
| PWA install rate | >20% |

## Target Audience
- **Primary**: Households in monsoon-prone regions (South Asia, SE Asia, East Africa, Latin America, Caribbean, US Gulf Coast)
- **Secondary**: Community volunteers, local NGOs, municipal ward committees, residential welfare associations
- **Tertiary**: Travelers/commuters in monsoon zones, expatriates, disaster response coordinators

## User Personas

| Persona | Description | Key Needs | Pain Points |
|---------|-------------|-----------|-------------|
| **Priya (34, Mumbai)** | Urban apartment dweller, 2 kids, elderly mother-in-law | Flood prep for ground-floor flat, evacuation with elderly, school closure info | Generic alerts, no elevator-safe evacuation plan, language barriers for staff |
| **Ahmed (42, Dhaka)** | Rickshaw driver, 4-person household, low literacy | Voice-guided checklists, safe parking for vehicle, daily earnings protection | Text-heavy apps, no offline mode, alerts in English only |
| **Maria (28, Manila)** | Condo resident, solo, frequent traveler | Travel route safety, real-time rerouting, community check-ins | No route-weather integration, can't verify neighbor safety |
| **Kwame (35, Accra)** | Community volunteer, coordinates 50 households | Bulk alert broadcasting, volunteer tracking, resource matching | WhatsApp chaos, no structured help requests, duplicate efforts |
| **Sarah (45, Houston)** | Suburban homeowner, 2 teens, 2 cars, hurricane experience | Multi-vehicle evacuation planning, insurance documentation, post-storm recovery | US-centric apps, no global weather source, no community features |

---

# 2. Product Scope

## In Scope (MVP - Phase 1)

### Core Modules
1. **Personalized Preparedness Plan Generator** (GenAI)
2. **Weather-Aware Guidance Engine** (Open-Meteo + GenAI)
3. **Dynamic Emergency Checklists** (Interactive, offline)
4. **Travel Advisory & Route Planning** (+ Vehicle Profiling)
5. **Multilingual AI Assistant** (Chat + Voice, RAG-grounded)
6. **Real-Time Alert System** (Before/During/After, multi-channel)
7. **Community & Social Features** (Groups, Crowdsourcing, **Safe-Zone Help Requests**)

### Technical Foundations
- PWA with Service Worker + IndexedDB offline support
- User authentication (Email/OAuth) + Profile + Household + Vehicle management
- 10 languages at launch (English, Hindi, Bengali, Tagalog, Spanish, Portuguese, French, Arabic, Swahili, Vietnamese)
- Web Push + Email + In-app notifications
- PostgreSQL + Redis on managed cloud
- OpenAI GPT-4o / Gemini 1.5 Pro for GenAI (configurable)

## Out of Scope (MVP)
- Native mobile apps (iOS/Android) — Phase 2
- Post-Monsoon Recovery Module — Phase 2
- SMS alerts (Twilio) — Phase 1.1 (email + push only in MVP)
- Official government API integrations — Phase 2 (rely on Open-Meteo + crowdsourcing)
- Volunteer badges/verification system — Phase 1.1
- Insurance claim documentation assistant — Phase 2
- Mental health resources — Phase 2
- Advanced ML nowcasting (beyond Open-Meteo) — Phase 3
- Admin dashboard for NGOs/gov — Phase 2
- Paid/freemium tiers — Phase 3
- Wearable integration — Phase 3
- Satellite/offline mesh networking — Phase 3

## Future Roadmap (Post-MVP)

| Phase | Features |
|-------|----------|
| **1.1** (Month 7-8) | SMS alerts, volunteer verification, admin moderation tools, 10 more languages, PDF export enhancements |
| **2** (Month 9-14) | Native apps, Recovery Module, gov API partnerships, NGO admin portal, freemium tiers, advanced analytics |
| **3** (Month 15+) | ML nowcasting, wearable alerts, mesh networking, parametric insurance integration, API for third parties |

---

# 3. User Roles and Permissions

## Role Definitions

| Role | Description | Permissions | Allowed Actions | Restricted Actions |
|------|-------------|-------------|-----------------|-------------------|
| **Anonymous** | Unauthenticated visitor | Read-only public content | View public safety guides, language selector, demo plan generator | Cannot save plans, receive alerts, join communities, request help |
| **Registered User** | Authenticated individual/household | Full personal features | Create/edit plans, checklists, vehicles; join groups; request/offer help; receive alerts; chat with AI; manage profile | Cannot moderate groups, broadcast to community, access admin analytics |
| **Group Admin** | Elected/trusted community member | Group management | Create/edit group, approve members, pin announcements, moderate posts, broadcast to group, view group analytics | Cannot access other groups' data, manage users globally, system config |
| **Verified Volunteer** | User with verified skills/identity | Enhanced help matching | Priority in help request matching, skill badges displayed, see help requests in radius | Cannot moderate, access PII beyond what requester shares |
| **System Admin** | Platform operator | Full system access | User management, content moderation, system config, analytics, feature flags, AI prompt management, third-party integrations | N/A (highest privilege) |

## Permission Matrix

| Action | Anonymous | Registered | Group Admin | Verified Volunteer | System Admin |
|--------|-----------|------------|-------------|-------------------|--------------|
| View public guides | ? | ? | ? | ? | ? |
| Generate demo plan | ? | ? | ? | ? | ? |
| Save personal plan | ? | ? | ? | ? | ? |
| Manage household profile | ? | ? | ? | ? | ? |
| Manage vehicles | ? | ? | ? | ? | ? |
| Create checklists | ? | ? | ? | ? | ? |
| Receive push alerts | ? | ? | ? | ? | ? |
| Join community group | ? | ? | ? | ? | ? |
| Create community group | ? | ? | ? | ? | ? |
| Moderate group content | ? | ? | ? | ? | ? |
| Broadcast to group | ? | ? | ? | ? | ? |
| Request help (safe-zone) | ? | ? | ? | ? | ? |
| Offer help (safe-zone) | ? | ? | ? | ? | ? |
| View help requests in radius | ? | ? | ? | ? (priority) | ? |
| Chat with AI Assistant | ? (limited) | ? | ? | ? | ? |
| Access admin dashboard | ? | ? | ? | ? | ? |
| Manage system config | ? | ? | ? | ? | ? |
| View global analytics | ? | ? | ? | ? | ? |
| Manage AI prompts | ? | ? | ? | ? | ? |

---

# 4. Complete Feature Breakdown

---

## Feature 1: Personalized Preparedness Plan Generator

### Feature Name
Personalized Preparedness Plan Generator

### Purpose
Generate a comprehensive, AI-driven 7-day household preparedness plan tailored to location, dwelling, household composition, vulnerabilities, vehicles, and medical needs.

### Priority
P0 (MVP Core)

### User Story
> As a **household head**, I want to **generate a personalized monsoon preparedness plan**, so that **my family knows exactly what to do, buy, and where to go before the rains arrive**.

### Detailed Description
The user completes a multi-step onboarding wizard. GenAI (GPT-4o/Gemini) processes the inputs and outputs a structured JSON plan containing: daily task timeline, supply quantities with priorities, evacuation routes (primary/alternate), emergency contact tree, document checklist, medical/medication plan, pet/livestock plan, vehicle readiness, and home hardening steps. The plan is versioned, editable, exportable to PDF, and shareable via signed URL.

### User Flow
1. User lands on /plan/generate (or redirected after registration)
2. Step 1: Location (geolocation API + manual override) ? saved as default location
3. Step 2: Dwelling type (apartment/floor, independent house, slum/informal, other) + ownership
4. Step 3: Household composition (counts by age group: infants, children, adults, seniors; medical conditions; disabilities; pets/livestock)
5. Step 4: Vulnerability assessment (flood history, landslide risk, elevation, drainage, backup power)
6. Step 5: Resources (vehicles — linked to vehicle registry, savings, insurance, community ties)
7. Step 6: Preferences (language, alert channels, evacuation trigger threshold)
8. User submits ? Loading state with streaming AI response
9. Plan rendered in structured tabs: Timeline, Supplies, Evacuation, Contacts, Documents, Medical, Vehicles, Home
10. User can edit any section ? Regenerate section button
11. Actions: Save, Download PDF, Share Link, Set Reminders

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-1.1 | Wizard validates each step before proceeding; progress saved to localStorage |
| FR-1.2 | GenAI prompt includes all wizard inputs + current date + location climatology |
| FR-1.3 | AI output parsed to typed JSON schema (Zod validation) |
| FR-1.4 | Plan versioning: each edit creates new version; diff view available |
| FR-1.5 | PDF export uses server-side rendering (Puppeteer/Playwright) with branded template |
| FR-1.6 | Shareable link: signed URL (JWT, 30-day expiry, revocable) |
| FR-1.7 | Plan regenerates seasonally (cron job) with one-click "Update for This Season" |
| FR-1.8 | Offline: cached plan readable in IndexedDB; edits sync on reconnect |
| FR-1.9 | Plan completeness score (0-100%) based on required sections filled |
| FR-1.10 | Multi-household support: user can manage plans for elderly parents' home |

### Business Rules

| ID | Rule |
|----|------|
| BR-1.1 | One primary plan per location per user; additional plans for other locations |
| BR-1.2 | Plan regeneration allowed once per 24h (rate limit) |
| BR-1.3 | PDF includes generation timestamp, version, and QR code to live plan |
| BR-1.4 | Shared plans are read-only; recipients can "Save as My Plan" to fork |
| BR-1.5 | Senior/vulnerable household members flagged in contact tree with special instructions |

### Edge Cases

| Scenario | Handling |
|----------|----------|
| AI returns invalid JSON | Retry with repair prompt (max 2); fallback to template plan |
| User closes browser mid-wizard | localStorage resume; 7-day expiry |
| Location in non-monsoon zone | Show "Low Risk" plan with generic preparedness |
| Household >20 members | Paginate; show summary + "View All" |
| PDF generation fails | Retry queue; email when ready |

### Acceptance Criteria

| Given | When | Then |
|-------|------|------|
| User completes all 6 wizard steps | Submits | Plan generated within 15s, all 8 tabs populated, completeness >85% |
| User edits "Supplies" tab | Clicks "Regenerate Section" | Only supplies section updates; version increments |
| User clicks "Download PDF" | PDF generates | File downloads within 10s, contains all sections, branded |
| User shares plan link | Recipient opens | Read-only view loads; "Save as My Plan" button works |
| User offline | Opens saved plan | Full plan readable from IndexedDB |

### Required UI Screens

| Screen | Route | Components |
|--------|-------|------------|
| Plan Wizard Step 1-6 | /plan/generate | WizardLayout, StepIndicator, LocationPicker, DwellingSelect, HouseholdForm, VulnerabilityAssessment, ResourceInventory, PreferenceForm |
| Plan Dashboard | /plan/:id | PlanTabs, TimelineView, SupplyChecklist, EvacuationMap, ContactTree, DocumentVault, MedicalPlan, VehicleReadiness, HomeHardening |
| Plan Version History | /plan/:id/versions | VersionList, DiffViewer |
| PDF Preview | /plan/:id/pdf | PDFViewer (iframe) |
| Shared Plan View | /s/:token | ReadOnlyPlanView, ForkButton |

### Backend Requirements

| Component | Specification |
|-----------|---------------|
| API Endpoints | POST /api/plans/generate, GET /api/plans/:id, PATCH /api/plans/:id, POST /api/plans/:id/regenerate-section, GET /api/plans/:id/pdf, POST /api/plans/:id/share, GET /api/plans/shared/:token |
| GenAI Service | PlanGeneratorService.generate(wizardData: WizardData): Promise<Plan> — streams response, validates schema, retries on failure |
| PDF Service | PDFService.render(plan: Plan): Promise<Buffer> — headless Chrome, template in /templates/plan.hbs |
| Background Job | SeasonalPlanUpdater — daily cron, finds plans older than 90 days, queues regeneration |
| Rate Limiting | 5 generations/day per user; 1 PDF/day per plan |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| plans | id, user_id, location_id, ersion, status, completeness_score, wizard_data_json, plan_json, created_at, updated_at |
| plan_versions | id, plan_id, ersion, plan_json, diff_json, created_by, created_at |
| plan_shares | id, plan_id, 	oken, expires_at, evoked, created_at |
| locations | id, user_id, lat, lng, ddress, 
ame, is_primary, climatology_json |

### Security Considerations
- Wizard data never sent to AI with PII (names, exact address) — use neighborhood-level only
- Share tokens: cryptographically random, hashed in DB, rate-limited access
- PDF generation in isolated container; no user code execution
- Plan data encrypted at rest (AES-256)

---

## Feature 2: Weather-Aware Guidance Engine

### Feature Name
Weather-Aware Guidance Engine

### Purpose
Transform raw Open-Meteo forecast data into personalized, actionable, multilingual guidance with risk scoring for user's saved locations.

### Priority
P0 (MVP Core)

### User Story
> As a **user in a monsoon zone**, I want to **receive plain-language weather guidance for my locations**, so that **I can make safe decisions without interpreting meteorological data**.

### Detailed Description
Backend fetches Open-Meteo forecasts (7-day daily, 48-hour hourly) for each user's primary + secondary locations every 3 hours. GenAI processes: precipitation probability/intensity, wind gusts, CAPE (convective available potential energy), humidity, temperature. Output: risk level (Low/Moderate/High/Extreme), time-windowed guidance, specific actions per risk level, and confidence score. Cached for 1 hour.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-2.1 | Fetch Open-Meteo for all user locations every 3h (cron) + on-demand |
| FR-2.2 | GenAI prompt: location, forecast JSON, user profile (vehicles, dwelling, vulnerabilities), current alerts |
| FR-2.3 | Risk scoring algorithm: Precip >50mm/day + Wind >60km/h + CAPE >1000 = Extreme |
| FR-2.4 | Guidance includes: Immediate actions (0-6h), Preparatory actions (6-24h), Monitoring actions (24-72h) |
| FR-2.5 | Multi-language output via AI (not translation) for cultural nuance |
| FR-2.6 | Confidence score (0-1) based on forecast horizon + model agreement |
| FR-2.7 | Push notification when risk escalates >=2 levels or Extreme triggered |
| FR-2.8 | Offline: cached guidance in IndexedDB with timestamp |

### Business Rules

| ID | Rule |
|----|------|
| BR-2.1 | Risk levels: Low (0-30), Moderate (31-50), High (51-75), Extreme (76-100) |
| BR-2.2 | Guidance refreshes max every 1 hour per location (cache) |
| BR-2.3 | Extreme risk ? automatic alert to all channels (push, email, in-app) |
| BR-2.4 | User can set custom risk thresholds per location |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| guidance | id, location_id, isk_score, isk_level, guidance_json, confidence, orecast_hash, generated_at, expires_at |
| weather_cache | id, lat, lng, orecast_json, etched_at, expires_at |

---

## Feature 3: Dynamic Emergency Checklists

### Feature Name
Dynamic Emergency Checklists

### Purpose
Provide interactive, scenario-specific, priority-ranked checklists that adapt to user profile, current alert level, and time remaining — fully functional offline.

### Priority
P0 (MVP Core)

### User Story
> As a **household preparing for monsoon**, I want **checklists that tell me exactly what to do now vs. later**, so that **I don't waste time on low-priority tasks when a storm is hours away**.

### Detailed Description
Base templates for 5 scenarios: Urban Flooding, Riverine Flood, Flash Flood/Landslide, Cyclone/Storm Surge, Extended Power Outage. GenAI customizes template at view time: reorders by urgency, adjusts quantities for household size, adds/removes items based on dwelling/vehicles/medical needs, marks "Critical/Important/Optional". User interacts: checkbox, quantity input, notes, photo attachment (receipts). Progress saved locally + synced. Offline-first.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-3.1 | 5 base templates stored in DB, versioned, editable by admins |
| FR-3.2 | GenAI customization at runtime: input = template + user profile + current guidance + time-to-event |
| FR-3.3 | Output: ordered items with priority, qty_recommended, qty_owned, category, notes_template |
| FR-3.4 | Interactive: checkbox, qty stepper, text notes, photo upload (compressed, local-first) |
| FR-3.5 | Progress: section-level + overall; visual ring + percentage |
| FR-3.6 | Offline: Service Worker caches templates + user checklist state in IndexedDB |
| FR-3.7 | Sync: on reconnect, merge local changes (last-write-wins per item) |
| FR-3.8 | Expiration reminders: perishable items (water, meds, batteries) ? notification at 80% shelf life |
| FR-3.9 | "Packed" mode: filters to show only unchecked critical items |
| FR-3.10 | Template versioning: user sees "Updated 2 days ago" badge |

### Business Rules

| ID | Rule |
|----|------|
| BR-3.1 | Critical items always shown first; cannot be hidden |
| BR-3.2 | Qty recommended = base_qty x household_multiplier (adults=1.0, children=0.7, seniors=1.2, infants=1.5) |
| BR-3.3 | Medical items auto-added if household has conditions (from profile) |
| BR-3.4 | Vehicle items shown only if user has that vehicle type |
| BR-3.5 | Checklist auto-selects scenario based on current guidance risk + location hazard profile |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| checklist_templates | id, scenario_key, ersion, 	emplate_json, changelog, published_at |
| user_checklists | id, user_id, scenario_key, 	emplate_version, customized_json, item_states_json, last_synced_at |
| checklist_items | id, user_checklist_id, item_id, checked, qty_owned, 
otes, photo_url, updated_at |
| item_expirations | id, user_id, item_key, expiry_date, 
otified_at |

---

## Feature 4: Travel Advisory & Route Planning

### Feature Name
Travel Advisory & Route Planning

### Purpose
Provide vehicle-aware, weather-informed route risk assessment and departure timing recommendations for essential travel during monsoon.

### Priority
P1 (MVP Should-Have)

### User Story
> As a **commuter with a low-clearance sedan**, I want to **know which route is safest and when to leave**, so that **I don't get stranded in flooded underpasses**.

### Vehicle Profiling
- **Onboarding step**: Ask users to add vehicles (count + type per vehicle)
  - Types: Car, SUV, Motorcycle/Scooter, Bicycle, Truck/Van, EV, Other
  - Per vehicle: ground clearance (optional), 4WD/AWD (yes/no), fuel type, capacity, EV range
- **GenAI uses this for**:
  - Route suitability (e.g., avoid flooded underpasses for low-clearance cars)
  - Evacuation capacity planning (people + supplies per vehicle)
  - Fuel/charging strategy during extended disruptions
  - Alternate vehicle recommendations if primary unsuitable
- **Multi-vehicle households**: Optimize which vehicle to take per scenario

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-4.1 | Vehicle profiling: user manages vehicles (type, clearance, 4WD, fuel, capacity) in profile |
| FR-4.2 | Route engine: OSRM (self-hosted) for primary; GraphHopper fallback |
| FR-4.3 | Weather sampling: 500m intervals along route, Open-Meteo grid interpolation |
| FR-4.4 | Hazard detection: OSM tags + historical flood reports (crowdsourced + official) |
| FR-4.5 | GenAI synthesis: prompt includes route geometry, weather samples, vehicle specs, user risk tolerance |
| FR-4.6 | Output: routes with risk_score, risk_segments, departure_recommendation, shelters, vehicle_warnings |
| FR-4.7 | Multi-vehicle comparison: side-by-side risk per vehicle |
| FR-4.8 | Real-time update: if user keeps tab open, re-evaluate every 15 min |
| FR-4.9 | Offline: cached recent routes (last 5) with static analysis |

### Business Rules

| ID | Rule |
|----|------|
| BR-4.1 | Risk score: 0-30 Safe, 31-50 Caution, 51-75 High Risk, 76-100 Avoid |
| BR-4.2 | Vehicle clearance <150mm ? avoid fords, flooded underpasses, unpaved |
| BR-4.3 | Motorcycle/scooter ? avoid >40km/h wind, standing water >100mm |
| BR-4.4 | EV ? factor charging station availability + flood risk at stations |
| BR-4.5 | Departure recommendation: "Leave now", "Wait 2h", "Delay until tomorrow" |
| BR-4.6 | Shelter waypoints: every 15km on routes >50km |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| ehicles | id, user_id, 	ype, 
ame, clearance_mm, is_4wd, uel_type, capacity, ev_range_km, is_primary |
| 	ravel_queries | id, user_id, origin_lat, origin_lng, dest_lat, dest_lng, departure_time, ehicle_id, dvice_json |
| oute_cache | id, origin_hash, dest_hash, oute_geometry, hazards_json, expires_at |

---

## Feature 5: Safety Recommendations (Context-Aware)

### Feature Name
Context-Aware Safety Recommendations

### Purpose
Deliver real-time, situation-specific safety tips based on current alert level, user location context (home/work/travel), and time of day.

### Priority
P1 (MVP Should-Have)

### User Story
> As a **driver caught in sudden flooding**, I want **immediate, hands-free guidance on what to do right now**, so that **I can survive without reading long articles**.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-5.1 | Context detection: home (primary location ±500m, 20:00-07:00), work (secondary, 08:00-18:00), travel (moving >15km/h), other |
| FR-5.2 | Tip generation: triggered on risk change, context change, or every 4h |
| FR-5.3 | GenAI prompt: risk level, context, user profile, time of day, recent tips (avoid repetition) |
| FR-5.4 | Output: tips with id, category, title, action, reason, criticality, audio_url (TTS) |
| FR-5.5 | TTS: Edge TTS / ElevenLabs / Web Speech API (user preference) |
| FR-5.6 | Critical tips: full-screen modal, auto-play audio, require acknowledgment |
| FR-5.7 | Dismissed tips logged; not shown again for 7 days |
| FR-5.8 | Offline: cached tips playable |

### Business Rules

| ID | Rule |
|----|------|
| BR-5.1 | Max 3 active tips at once; Critical always shown |
| BR-5.2 | Tip categories: survival (life-threatening), protective (injury prevention), preparation (pre-event), recovery (post-event) |
| BR-5.3 | Criticality: critical (immediate), high (within 1h), medium (within 6h), low (today) |
| BR-5.4 | No duplicate tips within 7 days (by semantic hash) |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| safety_tips | id, user_id, 	ip_json, context_hash, criticality, cknowledged_at, dismissed_at, created_at |
| 	ip_templates | id, category, condition_json, 	emplate_text, language |

---

## Feature 6: Multilingual AI Assistant

### Feature Name
Multilingual AI Assistant

### Purpose
Conversational interface for preparedness questions, plan clarification, real-time guidance — grounded in official sources, supporting 40+ languages with voice I/O.

### Priority
P1 (MVP Should-Have)

### User Story
> As a **user with low literacy in my native language**, I want to **ask questions by voice and hear answers**, so that **I can understand how to protect my family**.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-6.1 | RAG pipeline: ingest PDFs (NDMA, FEMA, WHO, Red Cross) ? chunk ? embed ? store |
| FR-6.2 | Query flow: embed query ? vector search (top-k=5) ? prompt with context ? stream response |
| FR-6.3 | Language detection: auto-detect from query; respond in same language |
| FR-6.4 | Voice: STT (Whisper API) + TTS (Edge TTS) — user can choose text-only |
| FR-6.5 | Crisis mode: one-tap enable; system prompt adds "Prioritize life-saving info. Use simple words." |
| FR-6.6 | Citations: inline links to source docs; "View Source" opens PDF at page |
| FR-6.7 | Context injection: user's plan summary, current guidance, location hazard profile |
| FR-6.8 | Rate limit: 30 queries/min; 500/day per user |
| FR-6.9 | Offline: cached FAQ (top 50 Q&A) available without network |

### Business Rules

| ID | Rule |
|----|------|
| BR-6.1 | Never hallucinate: if no relevant context, respond "I don't have official guidance on that" |
| BR-6.2 | Medical questions ? disclaimer + "Consult healthcare provider" |
| BR-6.3 | Emergency questions (chest pain, drowning) ? "Call emergency services: 112/911/local" + immediate survival steps |
| BR-6.4 | PII never sent to LLM (user ID hashed, location rounded) |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| ssistant_conversations | id, user_id, language, crisis_mode, created_at |
| ssistant_messages | id, conversation_id, ole, content, citations_json, udio_url, created_at |
| doc_chunks | id, source_id, chunk_index, content, embedding, metadata_json |
| doc_sources | id, 	itle, uthority, url, language, ersion, ingested_at |

---

## Feature 7: Real-Time Alert System

### Feature Name
Real-Time Alert System

### Purpose
Deliver timely, targeted alerts before, during, and after monsoon events via multiple channels with user preferences.

### Priority
P0 (MVP Core)

### User Story
> As a **family in a flood-prone area**, I want to **receive alerts early enough to act**, so that **we can evacuate before roads become impassable**.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-7.1 | Alert types: outlook_72h, outlook_48h, outlook_24h, watch, warning, nowcast, all_clear, recovery |
| FR-7.2 | Trigger sources: Guidance Engine risk escalation, Open-Meteo alerts, Crowdsourced reports |
| FR-7.3 | Geofencing: PostGIS radius query (user locations + 10km) |
| FR-7.4 | Web Push: VAPID keys, Service Worker handles push event, shows notification, handles click |
| FR-7.5 | Email: HTML + text templates per alert type, localized |
| FR-7.6 | In-app: Real-time via Socket.io; Alert Center with pagination |
| FR-7.7 | Preferences: granular toggles per channel x severity x phase |
| FR-7.8 | Quiet hours: respect local time; override for warning/nowcast/critical |
| FR-7.9 | Deduplication: same alert type for same location within 2h ? suppress |
| FR-7.10 | Analytics: delivery receipt, open, click, action taken |

### Business Rules

| ID | Rule |
|----|------|
| BR-7.1 | Severity mapping: outlook=Low, watch=Moderate, warning=High, nowcast=Critical |
| BR-7.2 | nowcast and warning bypass quiet hours |
| BR-7.3 | Max 3 alerts/hour per location per user (except nowcast) |
| BR-7.4 | Alert expires: outlook=24h, watch=12h, warning=6h, nowcast=2h, all_clear=48h |
| BR-7.5 | User can "Snooze location" for 24h |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| lerts | id, 	ype, severity, 	itle, ody_json, location_lat, location_lng, adius_km, source, metadata_json, expires_at |
| lert_deliveries | id, lert_id, user_id, channel, status, delivered_at, opened_at, clicked_at |
| push_subscriptions | id, user_id, endpoint, p256dh, uth, user_agent, created_at |
| lert_preferences | id, user_id, channel, severity, phase, enabled, quiet_hours_start, quiet_hours_end, 	imezone |

---

## Feature 8: Community & Social Features

### Feature Name
Community & Social Features

### Purpose
Enable neighborhood coordination, verified crowdsourced reporting, volunteer matching, and **safe-zone peer assistance** during monsoon events.

### Priority
P1 (MVP Should-Have)

### User Story
> As a **resident trapped by rising water**, I want to **request help from nearby neighbors on high ground**, so that **I can get rescued or receive supplies before official help arrives**.

### Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-8.1 | Groups: CRUD, join requests, admin tools, announcements, member roles |
| FR-8.2 | Reports: submit (type, location, severity, photo, description), confirm, verify, expire (24h) |
| FR-8.3 | Volunteer registry: skills (enum), availability (schedule), vehicle, radius, languages |
| FR-8.4 | Safe-zone status: toggle in profile; auto-set when no alerts in 10km for 2h; manual override |
| FR-8.5 | Help request: create, match, notify, chat, complete, rate |
| FR-8.6 | Chat: 1:1, text + voice messages, location share (one-time), media, read receipts |
| FR-8.7 | Safety: block/report users, blur precise location until helper accepts, verified badges |
| FR-8.8 | Offline: queue help requests; sync on reconnect |

### Safe-Zone Help Request Flow
1. User in active warning zone ? Dashboard shows "Request Help" button (prominent)
2. Taps ? Modal: Category selector, Urgency (Critical/High/Medium), Details (voice/text), Contact preference (chat/call)
3. Submits ? "Finding helpers..." with animated radius
4. System: PostGIS query safe_zone_users within 5km, filter by category relevance (vehicle for transport, medical training for medical)
5. Push + in-app to top 10 matches
6. Helper taps "I Can Help" ? Chat opens ? Coordinate pickup/meetup
7. Helper marks "Complete" ? Both rate + optional feedback
8. Request auto-closes after 4h if no response; escalates to official channels (future)

### Business Rules

| ID | Rule |
|----|------|
| BR-8.1 | Group radius: auto-suggest by admin level 8 (neighborhood) or 1km |
| BR-8.2 | Report verification: 2+ confirmations from different users = Verified |
| BR-8.3 | Help request matching: prioritize by distance, skill match, vehicle, rating |
| BR-8.4 | Max 3 active help requests per user |
| BR-8.5 | Helper can handle max 2 concurrent requests |
| BR-8.6 | Chat messages deleted after 30 days (privacy) |
| BR-8.7 | Safe-zone status visible only to matched helpers (not public) |

### Database Requirements

| Table | Key Fields |
|-------|------------|
| groups | id, 
ame, description, center_lat, center_lng, adius_km, dmin_id, is_public |
| group_members | id, group_id, user_id, ole, joined_at, pproved_at |
| eports | id, user_id, 	ype, lat, lng, severity, description, photo_url, erification_level, confirmations, expires_at |
| eport_confirmations | id, eport_id, user_id, created_at |
| olunteer_profiles | id, user_id, skills_json, vailability_json, ehicle_id, adius_km, languages, ating, completed_requests, is_active |
| help_requests | id, equester_id, helper_id, category, urgency, details, status, lat, lng, matched_at, completed_at, ating_given, ating_received, expires_at |
| chat_messages | id, help_request_id, sender_id, content, 	ype, encrypted, ead_at, created_at |
| user_safety | id, user_id, safe_zone, safe_zone_since, locked_users_json, erified_volunteer |

---

# 5. Complete User Journey

## 5.1 User Registration
`
Landing Page
    |
    v
{Has Account?}--No--> Register: Email/OAuth --> Email Verification --> Onboarding Wizard --> Dashboard
    |
   Yes
    |
    v
  Login --> Dashboard
`

**Steps:**
1. Landing: Hero (value prop), language selector, "Get Prepared" CTA
2. Register: Email + password OR Google/Apple OAuth
3. Email verification: 6-digit code + magic link
4. Onboarding Wizard (Feature 1, Steps 1-6) — skippable, resume later
5. Permissions prompt: Location (for alerts), Notifications (Web Push)
6. Dashboard loads with personalized guidance

## 5.2 First-Time Onboarding

| Step | Screen | Data Collected | Skip Allowed |
|------|--------|----------------|--------------|
| 1 | Location | Lat/lng, address, name | No (required for alerts) |
| 2 | Dwelling | Type, floor, ownership | Yes |
| 3 | Household | Counts by age, conditions, pets | Yes |
| 4 | Vulnerability | Flood history, elevation, backup power | Yes |
| 5 | Resources | Vehicles (link to mgr), insurance, savings | Yes |
| 6 | Preferences | Language, alert channels, quiet hours | Yes |

**Completion:** Plan generated (Feature 1) ? Dashboard

## 5.3 Main Workflows

### Workflow A: Pre-Monsoon Preparation (Week Before)
1. User opens app ? Dashboard shows "Seasonal Plan Update Available"
2. Taps ? Plan regenerates with current season data
3. Reviews checklist (Feature 3) ? Orders supplies, packs go-bag
4. Sets travel routes for work/school (Feature 4)
5. Joins neighborhood group (Feature 8)
6. Enables volunteer profile if willing

### Workflow B: Active Monsoon Event (Day Of)
1. Push alert: "Heavy Rain Warning — Your Area" (Feature 7)
2. Taps ? Guidance Detail (Feature 2): "Extreme risk 14:00-18:00"
3. Safety Tip modal (Feature 5): "Move vehicles to high ground NOW"
4. Opens Checklist (Feature 3): "Immediate" section, checks critical items
5. If traveling: Travel Advisory (Feature 4) ? Alternate route
6. If trapped: Help Request (Feature 8) ? Matched with helper
7. Asks AI Assistant (Feature 6): "Water rising, what do I do?"

### Workflow C: Post-Event Recovery (Days After)
1. Alert: "All Clear — Flooding Receding" (Feature 7)
2. Guidance shifts to recovery: water safety, disease signs
3. Checklist updates to "Recovery" section
4. AI Assistant: documents damage for insurance (photo + description)
5. Community: shares verified road status, shelter closure info

## 5.4 Daily Usage
- **Morning**: Check dashboard guidance + safety tips
- **Commute**: Travel advisory for route
- **Throughout**: Monitor alerts, update checklist progress
- **Evening**: Review next-day outlook, adjust plans

## 5.5 Error Handling

| Error | User-Facing Message | Recovery |
|-------|---------------------|----------|
| Network offline | "You're offline. Using cached data." | Banner with "Retry" |
| AI generation failed | "Couldn't generate plan. Trying template." | Fallback plan + retry button |
| Push permission denied | "Enable notifications for critical alerts" | Settings deep link |
| Location access denied | "Add location manually for alerts" | Location picker |
| Server error (5xx) | "Something went wrong. We're on it." | Auto-retry + support link |

## 5.6 Account Management
- Profile: /settings/profile — name, avatar, language, timezone
- Security: /settings/security — 2FA (TOTP), sessions, password
- Data: /settings/data — Export (GDPR), Delete Account
- Vehicles: /settings/vehicles — CRUD
- Alert Preferences: /settings/alerts
- Community: /settings/community — safe-zone, volunteer, visibility

## 5.7 Logout/Deactivation
- Logout: Clears tokens, unsubscribes push, clears IndexedDB (optional)
- Deactivate: Soft delete (30-day recovery), anonymizes data, cancels subscriptions

---

# 6. UI/UX Specification

## 6.1 Global Design System

### Colors

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| primary | #0066CC | #4D9FFF | Primary actions, links |
| primary-hover | #0052A3 | #3385CC | Hover states |
| danger | #CC0000 | #FF4D4D | Critical alerts, destructive |
| warning | #CC8800 | #FFB340 | High risk, warnings |
| success | #007700 | #4DCC4D | Safe, completed |
| ackground | #FAFAFA | #121212 | Page background |
| surface | #FFFFFF | #1E1E1E | Cards, modals |
| 	ext-primary | #1A1A1A | #FFFFFF | Primary text |
| 	ext-secondary | #666666 | #AAAAAA | Secondary text |
| order | #E0E0E0 | #333333 | Dividers, inputs |

### Typography

| Scale | Font Size | Line Height | Weight |
|-------|-----------|-------------|--------|
| display | 32px | 1.2 | 700 |
| h1 | 24px | 1.3 | 600 |
| h2 | 20px | 1.3 | 600 |
| h3 | 16px | 1.4 | 600 |
| ody-lg | 16px | 1.5 | 400 |
| ody | 14px | 1.5 | 400 |
| ody-sm | 12px | 1.4 | 400 |
| caption | 11px | 1.3 | 400 |

**Font Stack**: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans', sans-serif

### Spacing
Base unit: 4px. Scale: xs=4, sm=8, md=16, lg=24, xl=32, xxl=48

### Border Radius
sm=4px, md=8px, lg=12px, xl=16px, full=9999px

## 6.2 Navigation Structure

`
App Shell (Persistent)
+-- Top Bar: Logo, Location Switcher, Alert Bell, Profile Menu
+-- Bottom Nav (Mobile): Home, Guidance, Checklists, Travel, Community, More
+-- Side Drawer (Desktop): All sections + Settings

Routes:
/                           -> Dashboard (Guidance Cards + Safety Tips + Quick Actions)
/plan/:id                   -> Plan Dashboard (Tabs)
/plan/generate              -> Plan Wizard
/guidance                   -> All Locations Guidance
/guidance/:locationId       -> Guidance Detail
/checklists                 -> Checklist Dashboard
/checklists/:scenarioId     -> Checklist Detail
/travel                     -> Travel Planner
/travel/route/:id           -> Route Detail
/alerts                     -> Alert Center
/community                  -> Community Dashboard
/community/groups/:id       -> Group View
/community/reports          -> Reports Map
/community/volunteers       -> Volunteer Registry
/community/help/:id         -> Help Request Chat
/assistant                  -> AI Assistant Chat
/settings/*                 -> Settings Sections
/s/:token                   -> Shared Plan View (Public)
`

## 6.3 Responsive Behavior

| Breakpoint | Layout |
|------------|--------|
| < 640px (Mobile) | Single column, bottom nav, full-screen modals, touch-optimized (44px targets) |
| 640-1024px (Tablet) | Two-column dashboard, side drawer, larger cards |
| > 1024px (Desktop) | Three-column dashboard, persistent side nav, hover states, keyboard shortcuts |

## 6.4 Accessibility (WCAG 2.1 AA)
- Semantic HTML5 landmarks
- Focus visible: outline: 3px solid var(--focus-ring)
- Color contrast: 4.5:1 text, 3:1 UI elements
- ARIA labels on all interactive elements
- Screen reader tested (NVDA, VoiceOver, TalkBack)
- Reduced motion: @media (prefers-reduced-motion)
- High contrast mode: @media (prefers-contrast: high)
- Text scaling: respects browser zoom to 200%
- Language attribute per page + lang on translated sections

---

# 7. Database Design

## 7.1 Database Architecture
- **Primary**: PostgreSQL 16 (managed: Neon, Supabase, or RDS)
- **Extensions**: PostGIS (geospatial), pgvector (embeddings), uuid-ossp, pg_trgm (search)
- **Cache**: Redis 7 (Upstash/ElastiCache) — sessions, rate limits, forecast/guidance cache
- **Object Storage**: S3-compatible (R2, Supabase Storage) — photos, PDFs, audio
- **Connection Pooling**: PgBouncer (transaction mode)
- **Migrations**: Prisma Migrate / Drizzle Kit
- **ORM**: Prisma Client (type-safe) or Drizzle ORM

## 7.2 Entity Relationship Diagram (Text)
`
User 1--< Plan >--< PlanVersion >
      |
      +--< Location >
      |       |
      |       +--< Guidance >
      |
      +--< Vehicle >
      |
      +--< Checklist >--< ChecklistItem >
      |
      +--< AlertPreference >
      |
      +--< PushSubscription >
      |
      +--< AlertDelivery >
      |
      +--< SafetyTip >
      |
      +--< AssistantConversation >--< AssistantMessage >
      |
      +--< GroupMember >--> Group
      |
      +--< Report >--< ReportConfirmation >
      |
      +--< VolunteerProfile >
      |
      +--< HelpRequest >--< ChatMessage >
      |
      +--< UserSafety >

Alert 1--< AlertDelivery > (per user per channel)
`

## 7.3 Tables

### users

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default gen_random_uuid() |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| email_verified | BOOLEAN | DEFAULT false |
| password_hash | VARCHAR(255) | NULL (OAuth users) |
| 
ame | VARCHAR(100) | NOT NULL |
| vatar_url | TEXT | NULL |
| language | VARCHAR(10) | DEFAULT 'en' |
| 	imezone | VARCHAR(50) | DEFAULT 'UTC' |
| uth_provider | VARCHAR(20) | DEFAULT 'email' |
| uth_provider_id | VARCHAR(255) | NULL |
| 	wo_factor_enabled | BOOLEAN | DEFAULT false |
| 	wo_factor_secret | VARCHAR(32) | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |
| deleted_at | TIMESTAMPTZ | NULL (soft delete) |

**Indexes**: email, uth_provider_id, deleted_at (partial)

### locations

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| 
ame | VARCHAR(100) | NOT NULL |
| lat | DOUBLE PRECISION | NOT NULL |
| lng | DOUBLE PRECISION | NOT NULL |
| ddress | TEXT | NULL |
| geom | GEOGRAPHY(POINT) | GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(lng, lat), 4326)) STORED |
| is_primary | BOOLEAN | DEFAULT false |
| lert_radius_km | INTEGER | DEFAULT 10 |
| climatology_json | JSONB | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

**Indexes**: user_id, geom (GIST), is_primary (partial unique per user)

### ehicles

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| 	ype | VARCHAR(20) | NOT NULL (car, suv, motorcycle, bicycle, truck, ev, other) |
| 
ame | VARCHAR(50) | NOT NULL |
| clearance_mm | INTEGER | NULL |
| is_4wd | BOOLEAN | DEFAULT false |
| uel_type | VARCHAR(20) | NULL (petrol, diesel, electric, hybrid, cng) |
| capacity | INTEGER | DEFAULT 5 |
| ev_range_km | INTEGER | NULL |
| is_primary | BOOLEAN | DEFAULT false |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### plans

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| location_id | UUID | FK -> locations.id, NOT NULL |
| ersion | INTEGER | DEFAULT 1 |
| status | VARCHAR(20) | DEFAULT 'draft' (draft, active, archived) |
| completeness_score | INTEGER | DEFAULT 0 (0-100) |
| wizard_data_json | JSONB | NOT NULL |
| plan_json | JSONB | NOT NULL |
| generated_at | TIMESTAMPTZ | DEFAULT now() |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### plan_versions

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| plan_id | UUID | FK -> plans.id, NOT NULL |
| ersion | INTEGER | NOT NULL |
| plan_json | JSONB | NOT NULL |
| diff_json | JSONB | NULL |
| created_by | UUID | FK -> users.id |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### plan_shares

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| plan_id | UUID | FK -> plans.id, NOT NULL |
| 	oken_hash | VARCHAR(64) | UNIQUE, NOT NULL (SHA-256) |
| expires_at | TIMESTAMPTZ | NOT NULL |
| evoked | BOOLEAN | DEFAULT false |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### checklist_templates

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| scenario_key | VARCHAR(50) | UNIQUE, NOT NULL |
| ersion | INTEGER | NOT NULL |
| 	emplate_json | JSONB | NOT NULL |
| changelog | TEXT | NULL |
| published_at | TIMESTAMPTZ | NOT NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### user_checklists

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| scenario_key | VARCHAR(50) | NOT NULL |
| 	emplate_version | INTEGER | NOT NULL |
| customized_json | JSONB | NOT NULL |
| item_states_json | JSONB | DEFAULT '{}' |
| last_synced_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### guidance

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| location_id | UUID | FK -> locations.id, NOT NULL |
| isk_score | INTEGER | NOT NULL (0-100) |
| isk_level | VARCHAR(20) | NOT NULL (low, moderate, high, extreme) |
| guidance_json | JSONB | NOT NULL |
| confidence | REAL | NOT NULL (0-1) |
| orecast_hash | VARCHAR(64) | NOT NULL |
| generated_at | TIMESTAMPTZ | DEFAULT now() |
| expires_at | TIMESTAMPTZ | NOT NULL |

### weather_cache

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| lat | DOUBLE PRECISION | NOT NULL |
| lng | DOUBLE PRECISION | NOT NULL |
| orecast_json | JSONB | NOT NULL |
| etched_at | TIMESTAMPTZ | DEFAULT now() |
| expires_at | TIMESTAMPTZ | NOT NULL |

### safety_tips

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| 	ip_json | JSONB | NOT NULL |
| context_hash | VARCHAR(64) | NOT NULL |
| criticality | VARCHAR(20) | NOT NULL |
| cknowledged_at | TIMESTAMPTZ | NULL |
| dismissed_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### lerts

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| 	ype | VARCHAR(30) | NOT NULL |
| severity | VARCHAR(20) | NOT NULL |
| 	itle | VARCHAR(200) | NOT NULL |
| ody_json | JSONB | NOT NULL |
| location_lat | DOUBLE PRECISION | NOT NULL |
| location_lng | DOUBLE PRECISION | NOT NULL |
| geom | GEOGRAPHY(POINT) | GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(location_lng, location_lat), 4326)) STORED |
| adius_km | INTEGER | DEFAULT 10 |
| source | VARCHAR(50) | NOT NULL |
| metadata_json | JSONB | NULL |
| expires_at | TIMESTAMPTZ | NOT NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### lert_deliveries

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| lert_id | UUID | FK -> alerts.id, NOT NULL |
| user_id | UUID | FK -> users.id, NOT NULL |
| channel | VARCHAR(20) | NOT NULL (push, email, in_app, sms) |
| status | VARCHAR(20) | NOT NULL (pending, sent, delivered, failed, opened, clicked) |
| delivered_at | TIMESTAMPTZ | NULL |
| opened_at | TIMESTAMPTZ | NULL |
| clicked_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### push_subscriptions

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| endpoint | TEXT | NOT NULL |
| p256dh | VARCHAR(88) | NOT NULL |
| uth | VARCHAR(24) | NOT NULL |
| user_agent | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### lert_preferences

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| channel | VARCHAR(20) | NOT NULL |
| severity | VARCHAR(20) | NOT NULL |
| phase | VARCHAR(20) | NOT NULL (before, during, after) |
| enabled | BOOLEAN | DEFAULT true |
| quiet_hours_start | TIME | DEFAULT '22:00' |
| quiet_hours_end | TIME | DEFAULT '07:00' |
| 	imezone | VARCHAR(50) | DEFAULT 'UTC' |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### ssistant_conversations

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| language | VARCHAR(10) | NOT NULL |
| crisis_mode | BOOLEAN | DEFAULT false |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### ssistant_messages

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| conversation_id | UUID | FK -> assistant_conversations.id, NOT NULL |
| ole | VARCHAR(20) | NOT NULL (user, assistant, system) |
| content | TEXT | NOT NULL |
| citations_json | JSONB | NULL |
| udio_url | TEXT | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### doc_chunks

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| source_id | UUID | FK -> doc_sources.id, NOT NULL |
| chunk_index | INTEGER | NOT NULL |
| content | TEXT | NOT NULL |
| embedding | VECTOR(1536) | NOT NULL (OpenAI text-embedding-3-small) |
| metadata_json | JSONB | NULL |

### groups

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| 
ame | VARCHAR(100) | NOT NULL |
| description | TEXT | NULL |
| center_lat | DOUBLE PRECISION | NOT NULL |
| center_lng | DOUBLE PRECISION | NOT NULL |
| geom | GEOGRAPHY(POINT) | GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(center_lng, center_lat), 4326)) STORED |
| adius_km | INTEGER | DEFAULT 1 |
| dmin_id | UUID | FK -> users.id, NOT NULL |
| is_public | BOOLEAN | DEFAULT true |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### eports

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL |
| 	ype | VARCHAR(30) | NOT NULL (flooding, road_closure, shelter, power_outage, landslide, other) |
| lat | DOUBLE PRECISION | NOT NULL |
| lng | DOUBLE PRECISION | NOT NULL |
| geom | GEOGRAPHY(POINT) | GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(lng, lat), 4326)) STORED |
| severity | VARCHAR(20) | NOT NULL (minor, moderate, severe, critical) |
| description | TEXT | NULL |
| photo_url | TEXT | NULL |
| erification_level | VARCHAR(20) | DEFAULT 'unverified' (unverified, community_verified, official_verified) |
| confirmations | INTEGER | DEFAULT 0 |
| expires_at | TIMESTAMPTZ | NOT NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### olunteer_profiles

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL, UNIQUE |
| skills_json | JSONB | NOT NULL |
| vailability_json | JSONB | NOT NULL |
| ehicle_id | UUID | FK -> vehicles.id, NULL |
| adius_km | INTEGER | DEFAULT 5 |
| languages | VARCHAR(10)[] | DEFAULT '{}' |
| ating | REAL | DEFAULT 5.0 |
| completed_requests | INTEGER | DEFAULT 0 |
| is_active | BOOLEAN | DEFAULT true |
| erified_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### help_requests

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| equester_id | UUID | FK -> users.id, NOT NULL |
| helper_id | UUID | FK -> users.id, NULL |
| category | VARCHAR(30) | NOT NULL (rescue, supplies, medical, transport, info) |
| urgency | VARCHAR(20) | NOT NULL (critical, high, medium) |
| details | TEXT | NOT NULL |
| status | VARCHAR(20) | DEFAULT 'pending' (pending, matched, in_progress, completed, expired, cancelled) |
| lat | DOUBLE PRECISION | NOT NULL |
| lng | DOUBLE PRECISION | NOT NULL |
| geom | GEOGRAPHY(POINT) | GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(lng, lat), 4326)) STORED |
| matched_at | TIMESTAMPTZ | NULL |
| completed_at | TIMESTAMPTZ | NULL |
| ating_given | INTEGER | NULL (1-5) |
| ating_received | INTEGER | NULL (1-5) |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| expires_at | TIMESTAMPTZ | NOT NULL |

### chat_messages

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| help_request_id | UUID | FK -> help_requests.id, NOT NULL |
| sender_id | UUID | FK -> users.id, NOT NULL |
| content | TEXT | NOT NULL |
| 	ype | VARCHAR(20) | DEFAULT 'text' (text, voice, location, image) |
| encrypted | BOOLEAN | DEFAULT false |
| ead_at | TIMESTAMPTZ | NULL |
| created_at | TIMESTAMPTZ | DEFAULT now() |

### user_safety

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK -> users.id, NOT NULL, UNIQUE |
| safe_zone | BOOLEAN | DEFAULT false |
| safe_zone_since | TIMESTAMPTZ | NULL |
| locked_users_json | JSONB | DEFAULT '[]' |
| erified_volunteer | BOOLEAN | DEFAULT false |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

---

# 8. Backend Architecture

## 8.1 Backend Services

| Service | Responsibility | Technology |
|---------|---------------|------------|
| **API Gateway** | Routing, auth, rate limiting, logging | Next.js API Routes / Express + Kong |
| **Auth Service** | Registration, login, JWT, 2FA, sessions | NextAuth.js / Custom JWT |
| **User Service** | Profile, locations, vehicles, preferences | Prisma + PostgreSQL |
| **Plan Service** | Wizard, generation, versioning, PDF, sharing | GenAI + Puppeteer |
| **Weather Service** | Open-Meteo fetch, caching, normalization | Cron + Redis |
| **Guidance Service** | Risk scoring, GenAI narrative, alerts trigger | GenAI |
| **Checklist Service** | Templates, customization, sync, expiration | GenAI + Prisma |
| **Travel Service** | Routing, weather sampling, hazard detection, advice | OSRM + GenAI |
| **Safety Tip Service** | Context detection, tip generation, TTS | GenAI + TTS |
| **Assistant Service** | RAG, chat, voice, crisis mode | pgvector + GenAI + Whisper/TTS |
| **Alert Service** | Generation, geofencing, multi-channel dispatch | PostGIS + Web Push + Email |
| **Community Service** | Groups, reports, volunteers, help matching, chat | Socket.io + PostGIS |
| **Notification Service** | Push, email, in-app, preferences | Web Push + SendGrid + Socket.io |
| **File Service** | Upload, compression, signed URLs, cleanup | S3 + Sharp |

## 8.2 API Structure

`
Base URL: /api/v1
Authentication: Bearer JWT (access token, 15min) + Refresh token (httpOnly cookie, 30d)
Versioning: URL path (/api/v1/)
Rate Limiting: 100 req/min per IP (auth: 300 req/min per user)
`

### Standard Headers

| Header | Description |
|--------|-------------|
| Authorization | Bearer <access_token> |
| Accept-Language | User language (BCP 47) |
| X-Request-ID | UUID for tracing |
| Content-Type | application/json |

### Standard Response Format

`	ypescript
// Success
{
  "success": true,
  "data": T,
  "meta": { "requestId": "uuid", "timestamp": "ISO8601" }
}

// Error
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable",
    "details": {}
  },
  "meta": { "requestId": "uuid", "timestamp": "ISO8601" }
}

// Paginated
{
  "success": true,
  "data": T[],
  "meta": {
    "requestId": "uuid",
    "timestamp": "ISO8601",
    "pagination": { "page": 1, "limit": 20, "total": 100, "hasMore": true }
  }
}
`

## 8.3 API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Email/password registration |
| POST | /auth/login | Email/password login |
| POST | /auth/oauth/:provider | Google/Apple OAuth |
| POST | /auth/refresh | Refresh access token |
| POST | /auth/logout | Revoke refresh token |
| POST | /auth/verify-email | Verify email code |
| POST | /auth/forgot-password | Request reset |
| POST | /auth/reset-password | Reset with token |
| POST | /auth/2fa/enable | Setup TOTP |
| POST | /auth/2fa/verify | Verify TOTP |
| POST | /auth/2fa/disable | Disable 2FA |

### Users & Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /users/me | Current user profile |
| PATCH | /users/me | Update profile |
| DELETE | /users/me | Soft delete account |
| GET | /users/me/export | GDPR data export |

### Locations

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /locations | List user locations |
| POST | /locations | Create location |
| GET | /locations/:id | Get location |
| PATCH | /locations/:id | Update location |
| DELETE | /locations/:id | Delete location |
| POST | /locations/:id/set-primary | Set primary |

### Vehicles

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /vehicles | List vehicles |
| POST | /vehicles | Create vehicle |
| GET | /vehicles/:id | Get vehicle |
| PATCH | /vehicles/:id | Update vehicle |
| DELETE | /vehicles/:id | Delete vehicle |

### Plans

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /plans/generate | Generate from wizard data |
| GET | /plans | List user plans |
| GET | /plans/:id | Get plan |
| PATCH | /plans/:id | Update plan |
| POST | /plans/:id/regenerate-section | Regenerate one section |
| GET | /plans/:id/pdf | Download PDF |
| POST | /plans/:id/share | Create share link |
| GET | /plans/shared/:token | View shared plan |

### Guidance

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /guidance | All locations guidance |
| GET | /guidance/:locationId | Location guidance |
| POST | /guidance/:locationId/refresh | Force refresh |

### Checklists

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /checklists/templates | List templates |
| GET | /checklists/:scenarioId/customized | Get customized |
| POST | /checklists/:scenarioId/sync | Sync offline changes |

### Travel

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /travel/analyze | Analyze route |
| GET | /travel/routes | History |
| GET | /travel/routes/:id | Route detail |

### Safety Tips

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /safety/tips | Active tips |
| POST | /safety/tips/:id/dismiss | Dismiss tip |

### Assistant

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /assistant/query | Text query (streaming) |
| POST | /assistant/voice | Voice query (multipart) |
| GET | /assistant/conversations | List conversations |

### Alerts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /alerts | List alerts (paginated) |
| GET | /alerts/:id | Get alert |
| PATCH | /alerts/:id/read | Mark read |
| POST | /alerts/snooze | Snooze location |
| GET | /alerts/preferences | Get preferences |
| PATCH | /alerts/preferences | Update preferences |

### Community

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /community/groups | List nearby groups |
| POST | /community/groups | Create group |
| GET | /community/groups/:id | Group detail |
| POST | /community/groups/:id/join | Join request |
| GET | /community/reports | List reports |
| POST | /community/reports | Submit report |
| POST | /community/reports/:id/confirm | Confirm report |
| PUT | /community/volunteer/profile | Update volunteer profile |
| POST | /community/help-requests | Create help request |
| POST | /community/help-requests/:id/accept | Accept help request |
| WS | /community/chat/:requestId | Chat WebSocket |

## 8.4 Authentication Flow

`
+--------+          +-------------+
| Client |          | Auth Server |
+---+----+          +------+------+
    |  POST /auth/login    |
    | {email, password}    |
    |---------------------->|
    |  200 {accessToken}   |
    |  Set-Cookie: refresh |
    |<----------------------|
    |                      |
    |  GET /api/v1/users/me|
    |  Authorization:      |
    |  Bearer <accessToken>|
    |---------------------->|
    |  200 User Profile    |
    |<----------------------|
    |                      |
    |  [15 min later]      |
    |                      |
    |  POST /auth/refresh  |
    |  Cookie: refresh     |
    |---------------------->|
    |  200 {newAccessToken}|
    |<----------------------|
`

- **Access Token**: JWT, 15min, RS256, claims: sub, email, roles, permissions, iat, exp
- **Refresh Token**: Opaque, 30d, httpOnly Secure SameSite=Strict cookie, rotating
- **2FA**: TOTP (RFC 6238), optional, enforced for admin actions
- **OAuth**: Google, Apple — link to existing account or create new

## 8.5 Background Processes

| Job | Schedule | Description |
|-----|----------|-------------|
| ForecastFetcher | Every 3 hours | Fetch Open-Meteo for all active locations |
| GuidanceGenerator | Triggered by ForecastFetcher | Generate guidance for updated forecasts |
| AlertEvaluator | Every 15 min | Check guidance changes -> trigger alerts |
| NotificationDispatcher | Continuous (queue) | Send push/email/in-app |
| SeasonalPlanUpdater | Daily 03:00 UTC | Regenerate plans older than 90 days |
| ExpirationChecker | Daily 04:00 UTC | Check perishable items -> notify |
| SafeZoneUpdater | Hourly | Evaluate user safe_zone status |
| HelpRequestTimeout | Every 5 min | Re-match/expire pending help requests |
| ReportExpirer | Hourly | Expire reports older than 24h |
| DeliveryRetry | Exponential backoff | Retry failed notifications |
| CleanupJob | Daily 02:00 UTC | Delete expired tokens, temp files, old chat messages |

## 8.6 Third-Party Integrations

| Service | Purpose | SDK/API |
|---------|---------|---------|
| Open-Meteo | Weather forecasts | REST (free, no key) |
| OpenAI / Gemini | GenAI (plans, guidance, assistant) | REST / SDK |
| OSRM | Routing | Self-hosted REST |
| OpenStreetMap / MapLibre | Maps, geocoding | Tile server + Nominatim / Photon |
| SendGrid / SES | Email | SMTP / API |
| Web Push (VAPID) | Push notifications | web-push library |
| Edge TTS / ElevenLabs | Text-to-speech | REST |
| Whisper API | Speech-to-text | REST |
| S3 / R2 | File storage | AWS SDK |
| PgVector | Vector embeddings | PostgreSQL extension |
| Socket.io | Real-time chat/alerts | WebSocket |

---

# 9. Frontend Architecture

## 9.1 Technology Stack
- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS + CSS Variables (design tokens)
- **State Management**:
  - Server State: TanStack Query (React Query) v5
  - Client State: Zustand (lightweight)
  - Form State: React Hook Form + Zod
- **Real-time**: Socket.io Client
- **Maps**: MapLibre GL JS + MapTiler/OSM tiles
- **Charts**: Recharts / Chart.js
- **PDF**: @react-pdf/renderer (client) or server Puppeteer
- **PWA**: next-pwa (Workbox)
- **i18n**: next-intl (40+ locales)
- **Testing**: Vitest + React Testing Library + Playwright
- **Linting**: ESLint + Prettier + TypeScript strict

## 9.2 Pages (App Router Structure)

`
app/
+-- (auth)/
|   +-- login/page.tsx
|   +-- register/page.tsx
|   +-- verify/page.tsx
|   +-- reset-password/page.tsx
+-- (dashboard)/
|   +-- layout.tsx          # Shell with top bar + bottom nav
|   +-- page.tsx            # Dashboard
|   +-- plan/
|   |   +-- generate/page.tsx
|   |   +-- [id]/page.tsx
|   |   +-- [id]/versions/page.tsx
|   |   +-- [id]/pdf/page.tsx
|   +-- guidance/
|   |   +-- page.tsx
|   |   +-- [locationId]/page.tsx
|   +-- checklists/
|   |   +-- page.tsx
|   |   +-- [scenarioId]/page.tsx
|   +-- travel/
|   |   +-- page.tsx
|   |   +-- route/[id]/page.tsx
|   +-- alerts/page.tsx
|   +-- community/
|   |   +-- page.tsx
|   |   +-- groups/[id]/page.tsx
|   |   +-- reports/page.tsx
|   |   +-- volunteers/page.tsx
|   |   +-- help/[id]/page.tsx
|   +-- assistant/page.tsx
|   +-- settings/
|       +-- layout.tsx
|       +-- profile/page.tsx
|       +-- security/page.tsx
|       +-- alerts/page.tsx
|       +-- vehicles/page.tsx
|       +-- community/page.tsx
|       +-- data/page.tsx
+-- s/
|   +-- [token]/page.tsx    # Shared plan (public)
+-- globals.css
+-- layout.tsx              # Root: providers, fonts, PWA
+-- manifest.ts             # PWA manifest
`

## 9.3 Component Architecture

### Shared Components (components/ui/)
Button, Card, Badge, Avatar, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Slider, Tabs, Modal, Drawer, Toast, Tooltip, Dropdown, Table, Pagination, Skeleton, Progress, Stepper, Chip, Alert, Separator, ScrollArea, HoverCard

### Feature Components (components/features/)
- **plan**: WizardLayout, StepIndicator, LocationPicker, DwellingSelect, HouseholdForm, VulnerabilityAssessment, ResourceInventory, PreferenceForm, PlanTabs, TimelineView, SupplyChecklist, EvacuationMap, ContactTree, DocumentVault, MedicalPlan, VehicleReadiness, HomeHardening, VersionList, DiffViewer, PDFViewer
- **guidance**: GuidanceCard, RiskBadge, TimeWindowSummary, HourlyTimeline, RiskChart, AINarrative, HistoricalCompare, AlertToggle
- **checklists**: ScenarioCard, RelevanceBadge, ChecklistSections, ChecklistItem, QtyStepper, NotesInput, PhotoUploader, ProgressHeader, ExportButtons, ProgressRing
- **travel**: MapInput, PlaceSearch, DepartureSelector, VehicleSelector, RouteResults, RouteCard, RiskHeatmap, SegmentAnalysis, ShelterMarkers, VehicleWarnings
- **safety**: SafetyTipCard, PlayAudioButton, CriticalTipModal, AudioPlayer, AcknowledgeButton
- **assistant**: ChatModal, MessageList, MessageBubble, StreamingText, CitationLink, VoiceInput, SuggestedPrompts, CrisisToggle, AudioPlayButton
- **alerts**: AlertList, AlertItem, FilterTabs, MarkAllRead, SnoozeLocation, AlertBanner
- **community**: GroupCard, GroupList, CreateGroupFAB, AnnouncementFeed, ResourceBoard, MemberList, AdminTools, ReportForm, PhotoCapture, LocationPicker, SeveritySelector, ReportMap, ClusterMarkers, FilterPanel, VerificationBadges, SkillSelector, AvailabilityCalendar, RadiusSlider, HelpRequestForm, CategoryChips, UrgencySelector, FindingHelpersAnimation, ChatInterface, StatusTracker, CompleteButton, RateHelper

## 9.4 State Management

### TanStack Query (Server State)

`	ypescript
// Query keys factory
export const queryKeys = {
  user: () => ['user'] as const,
  locations: () => ['locations'] as const,
  location: (id: string) => ['locations', id] as const,
  plans: () => ['plans'] as const,
  plan: (id: string) => ['plans', id] as const,
  guidance: (locationId: string) => ['guidance', locationId] as const,
  checklists: () => ['checklists'] as const,
  checklist: (scenarioId: string) => ['checklists', scenarioId] as const,
  travelRoutes: () => ['travel'] as const,
  alerts: (filters?) => ['alerts', filters] as const,
  communityGroups: (lat?, lng?) => ['community', 'groups', lat, lng] as const,
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 min
      gcTime: 10 * 60 * 1000,   // 10 min
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status === 401) return false;
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
    },
  },
});
`

### Zustand (Client State)

`	ypescript
interface UIState {
  sidebarOpen: boolean;
  bottomNavIndex: number;
  crisisMode: boolean;
  offline: boolean;
  setSidebarOpen: (open: boolean) => void;
  setBottomNavIndex: (index: number) => void;
  setCrisisMode: (enabled: boolean) => void;
  setOffline: (offline: boolean) => void;
}

interface PlanWizardState {
  currentStep: number;
  wizardData: Partial<WizardData>;
  setStep: (step: number) => void;
  updateData: (data: Partial<WizardData>) => void;
  reset: () => void;
}
`

## 9.5 Data Fetching Strategy
- **SSR/SSG**: Public pages (landing, shared plans) — force-dynamic for personalized
- **RSC + Suspense**: Dashboard, plan view, guidance — streaming with skeletons
- **Client-side**: Interactive features (checklists, travel, chat, maps) — useQuery + useMutation
- **Real-time**: Alerts, chat, community updates — Socket.io listeners in useEffect
- **Offline**: Service Worker caches API GET responses; mutations queued in IndexedDB


---

# 11. AI/Automation Features

## 11.1 Plan Generation

| Property | Specification |
|----------|---------------|
| Purpose | Generate personalized household preparedness plan |
| Input | User wizard data (location, dwelling, household, vulnerability, resources, preferences) |
| Output | Structured JSON: timeline, supplies, evacuation, contacts, documents, medical, vehicles, home hardening |
| Model | GPT-4o or Gemini 1.5 Pro (configurable) |
| System Prompt | "You are a monsoon preparedness expert. Generate a detailed 7-day plan based on the user's household data. Be specific with quantities, timelines, and actions. Output valid JSON matching the PlanSchema." |
| Fallback | Retry with repair prompt (max 2); fallback to template-based plan |
| Cost | ~$0.05-0.15 per generation (16k input, 4k output) |
| Safety | Strip PII from prompt; log generation (not response) for audit |

## 11.2 Weather Guidance

| Property | Specification |
|----------|---------------|
| Purpose | Translate forecast data into actionable guidance |
| Input | Location, forecast JSON, user profile, current alerts |
| Output | Risk score, narrative guidance, actions by time window |
| Model | GPT-4o-mini (cost-optimized) |
| System Prompt | "Analyze this forecast for monsoon preparedness. Assign risk score 0-100. Provide plain-language guidance in {language}. Be specific and actionable." |
| Fallback | Template-based guidance if AI fails |
| Cost | ~$0.01-0.03 per generation |

## 11.3 AI Assistant (RAG)

| Property | Specification |
|----------|---------------|
| Purpose | Answer preparedness questions grounded in official sources |
| Input | User query, language, crisis mode flag, user context |
| Output | Text response with citations |
| Model | GPT-4o (balanced quality/speed) |
| RAG Pipeline | Query -> embed -> pgvector top-5 -> prompt with context -> stream response |
| System Prompt | "You are MonsoonReady Assistant. Answer using ONLY provided context. If unsure, say I don't have official guidance. Cite sources. Use {language}. Be concise." |
| Crisis Mode | Adds: "Prioritize life-saving info. Use simple words. Short sentences." |
| Fallback | Keyword search if vector DB unavailable; offline FAQ cache |
| Cost | ~$0.02-0.08 per query |

## 11.4 Safety Tips

| Property | Specification |
|----------|---------------|
| Purpose | Context-aware safety recommendations |
| Input | Risk level, context (home/work/travel), user profile, time of day |
| Output | 1-3 prioritized tips with category, action, reason |
| Model | GPT-4o-mini |
| Deduplication | Semantic hash; suppress duplicates within 7 days |
| Cost | ~$0.005-0.01 per generation |

## 11.5 Checklist Customization

| Property | Specification |
|----------|---------------|
| Purpose | Adapt generic template to user's specific situation |
| Input | Template, user profile, current guidance, time-to-event |
| Output | Customized checklist with priorities, quantities, categories |
| Model | GPT-4o-mini |
| Fallback | Template with default quantities |
| Cost | ~$0.01-0.02 per customization |

---

# 12. Notifications

## 12.1 Notification Types

| Type | Trigger | Channel | Message Format | Priority |
|------|---------|---------|----------------|----------|
| outlook_72h | Guidance generated | Push, Email, In-app | "Heavy rain possible in 72h. Review your plan." | Low |
| outlook_48h | Guidance generated | Push, In-app | "Rain expected in 48h. Check your checklist." | Low |
| outlook_24h | Guidance generated | Push, Email, In-app | "Heavy rain expected tomorrow. Prepare now." | Moderate |
| watch | Risk level >= Moderate | Push, In-app | "Monsoon Watch: Conditions deteriorating." | Moderate |
| warning | Risk level >= High | Push, Email, In-app | "WARNING: Heavy rain imminent. Take action." | High |
| nowcast | Risk level = Extreme | Push (bypass quiet), Email, In-app | "IMMEDIATE: Extreme weather NOW. Seek shelter." | Critical |
| all_clear | Risk drops to Low | Push, In-app | "All clear. Flooding receding. Check surroundings." | Moderate |
| help_response | Helper accepts request | Push, In-app | "Helper found! Open chat to coordinate." | Critical |
| plan_reminder | Seasonal update available | Push, Email | "New monsoon season approaching. Update your plan." | Low |
| checklist_expiry | Perishable item near expiry | Push, In-app | "Replace stored water (expires in 30 days)." | Medium |

## 12.2 User Preferences
- Granular toggles per channel x severity x phase
- Quiet hours: default 22:00-07:00 (override for critical)
- Per-location overrides
- Language preference per channel



---

# 13. Security Requirements

## 13.1 Authentication
- Email: bcrypt (12 rounds) password hashing
- OAuth: PKCE flow, token exchange server-side
- 2FA: TOTP (RFC 6238) with backup codes
- Session: httpOnly, Secure, SameSite=Strict cookies
- JWT: RS256, 15min expiry, refresh rotation

## 13.2 Authorization
- Role-based (RBAC) with permission matrix
- Resource ownership checks (all CRUD operations)
- Rate limiting per user + per IP
- CORS: strict origin allowlist

## 13.3 Data Encryption
- **At rest**: AES-256 (plan data, user profile)
- **In transit**: TLS 1.3 (all connections)
- **AI prompts**: PII stripped (location rounded to 0.01 deg)
- **Chat messages**: Encrypted in transit; optional E2E for help requests

## 13.4 Input Validation
- Zod schemas for all API inputs
- Parameterized queries (Prisma/Drizzle ORM)
- File upload: type whitelist, size limits, virus scan
- XSS: DOMPurify for user-generated content
- CSRF: SameSite cookies + CSRF tokens for mutations

## 13.5 Rate Limiting
| Endpoint Category | Limit |
|-------------------|-------|
| Auth (login, register) | 10 req/min per IP |
| AI generation | 5/day per user |
| API (authenticated) | 300 req/min per user |
| API (unauthenticated) | 100 req/min per IP |
| File upload | 10 req/hour per user |
| Help requests | 3 active per user |

## 13.6 Privacy Requirements
- GDPR: Data export, right to deletion, consent management
- CCPA: Do not sell, opt-out mechanism
- Data minimization: collect only what's needed
- Retention: chat messages 30d, alerts 90d, plans indefinite (user-controlled)
- Anonymization: analytics data stripped of PII

## 13.7 Audit Logging
- All auth events (login, logout, 2FA changes)
- Admin actions (user management, content moderation)
- AI generation requests (not responses)
- Data export/deletion requests

## 13.8 Compliance Considerations
- OWASP Top 10 mitigation
- SOC 2 Type I readiness (future)
- Data residency: user can select region (future)

---

# 14. Performance Requirements

## 14.1 Expected Users
- **Launch**: 10,000 users
- **Year 1**: 100,000 users
- **Peak**: 500,000 concurrent during major monsoon event

## 14.2 Response Time Goals

| Operation | Target |
|-----------|--------|
| Page load (cached) | < 1s |
| Page load (SSR) | < 2s |
| API response (non-AI) | < 200ms (p95) |
| AI plan generation | < 15s (streaming first token < 2s) |
| AI guidance generation | < 5s |
| AI assistant response | < 3s (streaming first token < 1s) |
| Weather forecast fetch | < 500ms |
| Push notification delivery | < 30s |
| PDF generation | < 10s |
| Help request matching | < 5s |

## 14.3 Scalability Requirements
- Horizontal scaling: stateless API servers
- Database: read replicas for queries, primary for writes
- Cache hit rate: > 80% for forecasts, > 90% for guidance
- AI: streaming responses, request queuing, auto-scaling
- WebSockets: sticky sessions or Redis adapter

## 14.4 Caching Strategy

| Data Type | Cache Layer | TTL | Invalidation |
|-----------|-------------|-----|--------------|
| Weather forecast | Redis | 3h | Time-based |
| Guidance | Redis | 1h | New generation |
| User session | Redis | 30d | Logout/inactivity |
| Static assets | CDN | 30d | Deploy |
| API responses | CDN | 5min | User-specific skip |
| AI responses | Redis | 24h | Hash-based |

## 14.5 Optimization Requirements
- **Images**: WebP, lazy loading, srcset for responsive
- **Code**: Dynamic imports, tree shaking, bundle analysis
- **Fonts**: Subset, font-display: swap
- **API**: Pagination, field selection, compression (gzip/brotli)
- **Database**: Connection pooling, query optimization, indexes

---

# 15. Testing Requirements

## 15.1 Unit Testing
- Framework: Vitest
- Coverage target: > 80% for business logic
- Mock external services (AI, weather, email)
- Test Zod schemas thoroughly

## 15.2 Integration Testing
- API endpoint testing (supertest or Playwright API)
- Database operations (testcontainers or Prisma test DB)
- Auth flow testing (register, login, refresh, 2FA)
- AI integration testing (mock responses)

## 15.3 API Testing
- Request/response validation
- Authentication/authorization checks
- Rate limiting verification
- Error handling verification
- Pagination testing

## 15.4 Frontend Testing
- Component testing (React Testing Library)
- E2E testing (Playwright)
- Accessibility testing (axe-core)
- Visual regression (future)

## 15.5 Security Testing
- OWASP ZAP scan
- Dependency audit (npm audit, Snyk)
- Auth bypass attempts
- SQL injection testing
- XSS testing

## 15.6 User Acceptance Testing
- Onboarding flow (5 users)
- Plan generation (10 users)
- Alert delivery (50 users)
- Help request flow (5 pairs)
- Multilingual testing (3 languages)

---

# 16. Deployment Requirements

## 16.1 Environment Setup

| Environment | Purpose | Infrastructure |
|-------------|---------|----------------|
| Development | Local development | Docker Compose |
| Staging | Pre-production testing | Vercel preview + managed DB |
| Production | Live users | Vercel + managed services |

## 16.2 Required Services

| Service | Provider | Purpose |
|---------|----------|---------|
| App Hosting | Vercel / Cloudflare Pages | Frontend + API routes |
| Database | Neon / Supabase (PostgreSQL) | Primary data store |
| Cache | Upstash (Redis) | Sessions, caching |
| Object Storage | Cloudflare R2 / AWS S3 | Files, photos, PDFs |
| Search | Meilisearch (future) | Full-text search |
| Monitoring | Sentry | Error tracking |
| Analytics | PostHog / Plausible | User analytics |
| CI/CD | GitHub Actions | Build, test, deploy |

## 16.3 CI/CD Pipeline

```
Push to main
  -> Lint (ESLint, Prettier)
  -> Type check (TypeScript)
  -> Unit tests (Vitest)
  -> Integration tests
  -> Build (Next.js)
  -> Deploy to staging
  -> E2E tests (Playwright)
  -> Manual approval (optional)
  -> Deploy to production
  -> Smoke tests
  -> Notify (Slack/Discord)
```

## 16.4 Monitoring
- **Errors**: Sentry (real-time alerts)
- **Performance**: Vercel Analytics, Web Vitals
- **Uptime**: BetterStack / UptimeRobot
- **Logs**: Vercel Logs / Axiom
- **AI Costs**: OpenAI dashboard, custom tracking

## 16.5 Backup Strategy
- **Database**: Daily automated backups (7d retention)
- **Files**: Replication across regions
- **Config**: Git version controlled
- **Secrets**: Vercel environment variables

---

# 17. Development Roadmap

## Phase 1: Core MVP (Weeks 1-8)

| Week | Features | Dependencies |
|------|----------|--------------|
| 1-2 | Project setup, auth, user/location CRUD, DB schema | None |
| 3-4 | Plan generator (wizard + AI), plan dashboard | Auth, locations |
| 5-6 | Weather service, guidance engine, alerts system | Locations, weather API |
| 7-8 | Checklists (templates + customization + offline), PWA | Auth, plans, guidance |

## Phase 2: Enhanced Features (Weeks 9-12)

| Week | Features | Dependencies |
|------|----------|--------------|
| 9-10 | Travel advisory + vehicle profiling | Locations, weather, routing |
| 11-12 | AI assistant (RAG), safety tips, multilingual | Auth, plans, guidance, vector DB |

## Phase 3: Community (Weeks 13-16)

| Week | Features | Dependencies |
|------|----------|--------------|
| 13-14 | Groups, reports, volunteer registry | Auth, locations |
| 15-16 | Help requests, safe-zone matching, chat | Groups, volunteers, real-time |

## Phase 4: Polish & Launch (Weeks 17-20)

| Week | Features | Dependencies |
|------|----------|--------------|
| 17-18 | PDF export, sharing, 10 languages, testing | All features |
| 19-20 | Performance optimization, security audit, launch prep | All features |



---

# 18. AI Coding Agent Instructions

## 18.1 Coding Principles
1. **Type Safety First**: TypeScript strict mode, no any types, Zod for runtime validation
2. **Server Components by Default**: Use 'use client' only when needed (interactivity, browser APIs)
3. **Colocation**: Keep related files together (component + styles + tests + types)
4. **Single Responsibility**: Each function/component does one thing well
5. **Composition over Inheritance**: Prefer composable, small components
6. **Immutability**: Never mutate state directly; use spreads/immer
7. **Error Boundaries**: Every feature section wrapped in ErrorBoundary

## 18.2 Architecture Rules
1. **Next.js App Router**: Use layouts, route groups, parallel routes where appropriate
2. **API Routes**: colocate in app/api/, use proper HTTP methods and status codes
3. **Database**: Use Prisma/Drizzle ORM, never raw SQL (except migrations)
4. **Auth**: Use NextAuth.js or custom JWT with proper middleware
5. **AI Calls**: Server-side only; never expose API keys to client
6. **Real-time**: Socket.io server in custom server or separate process
7. **Background Jobs**: Use a job queue (BullMQ) or Vercel Cron

## 18.3 Naming Conventions
- **Files**: kebab-case for files (plan-wizard.tsx, weather.service.ts)
- **Components**: PascalCase for component names (PlanWizard, WeatherCard)
- **Functions**: camelCase for functions (generatePlan, fetchForecast)
- **Constants**: UPPER_SNAKE_CASE for constants (MAX_RETRY_COUNT)
- **Database**: snake_case for tables/columns (user_checklists, created_at)
- **Types/Interfaces**: PascalCase (WizardData, PlanResponse)
- **API Routes**: kebab-case (/api/v1/help-requests)

## 18.4 Folder Structure
```
src/
+-- app/
|   +-- (auth)/
|   +-- (dashboard)/
|   +-- api/
|   +-- layout.tsx
+-- components/
|   +-- ui/
|   +-- features/
|   +-- layout/
+-- lib/
|   +-- db/ (Prisma/Drizzle schema)
|   +-- ai/ (GenAI services)
|   +-- weather/ (Open-Meteo integration)
|   +-- auth/ (authentication logic)
|   +-- email/ (email templates)
|   +-- storage/ (S3/R2 operations)
|   +-- utils/ (shared utilities)
+-- hooks/
+-- stores/ (Zustand stores)
+-- types/
+-- config/
+-- migrations/
```

## 18.5 Documentation Requirements
- **README.md**: Setup, environment variables, scripts
- **API Documentation**: Generated from code or OpenAPI spec
- **Component Storybook**: UI component library (future)
- **Type Documentation**: JSDoc for complex types/functions
- **Environment Variables**: Documented in .env.example

## 18.6 Testing Expectations
- **Unit Tests**: Co-located with source files (*.test.ts, *.test.tsx)
- **Integration Tests**: In tests/integration/ directory
- **E2E Tests**: In tests/e2e/ directory using Playwright
- **Test Fixtures**: Reusable mock data in tests/fixtures/
- **Coverage**: > 80% for business logic, > 60% overall

## 18.7 Security Rules
1. **Never commit secrets**: .env in .gitignore, use Vercel env vars
2. **Validate all inputs**: Zod schemas at API boundaries
3. **Sanitize user content**: DOMPurify for HTML, escape for SQL
4. **Rate limit everything**: Especially auth and AI endpoints
5. **Audit logging**: Log security-relevant events
6. **Dependency scanning**: Regular npm audit, Dependabot/Renovate

## 18.8 Deployment Expectations
1. **Environment Variables**: Document all required vars
2. **Database Migrations**: Must be backward compatible
3. **Feature Flags**: Use for gradual rollouts
4. **Monitoring**: Sentry for errors, analytics for usage
5. **Performance**: Core Web Vitals < 2.5s LCP
6. **Accessibility**: WCAG 2.1 AA compliance

## 18.9 Git Conventions
- **Branches**: feature/, fix/, chore/, docs/
- **Commits**: Conventional commits (feat:, fix:, docs:, etc.)
- **PRs**: Title follows conventional commits, description explains why
- **Reviews**: At least one review before merge
- **CI**: All checks must pass before merge

## 18.10 Implementation Order
Follow the development roadmap (Section 17). For each feature:
1. Database schema first (migrations)
2. API endpoints (with tests)
3. AI/Backend services
4. Frontend components
5. Integration and E2E tests
6. Documentation updates

**Key Integration Points to Test Early**:
- Open-Meteo API connectivity
- GenAI API (OpenAI/Gemini) connectivity
- Web Push notifications
- Email delivery
- Real-time WebSocket connections
- PostGIS geospatial queries
- pgvector similarity search

