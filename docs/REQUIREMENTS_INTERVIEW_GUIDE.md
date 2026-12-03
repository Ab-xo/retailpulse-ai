# Requirements Interview Guide - Phase 0

**Purpose:** Structured questions to resolve the 14 critical assumptions from Section 2.2 of the RetailPulse architecture document.

## Interview Purpose
Resolve whether each item is: **Confirmed** (definitely required), **Assumption** (presumed but needs confirmation), **Proposed** (suggested but not required), or **Out of scope** (not needed).

---

## Question 1: Organization Model

**Question:** Is the product for one retailer, multiple businesses, or multiple branches/stores?

**Follow-ups:**
- How many distinct businesses/branches need to be supported from launch?
- Is this a single-brand platform that may expand to multi-brand later?
- Are there regulatory or data-privacy reasons to keep data separate per organization?
- What does the business plan say about expansion timeline?

**Classification options:**
- **Confirmed**: Multiple organizations/branches required from launch
- **Assumption**: Likely multiple, but not confirmed for v1
- **Proposed**: Single organization is sufficient for now
- **Out of scope**: Not relevant to this project

---

## Question 2: Store Model

**Question:** Are users managing one store or several stores?

**Follow-ups:**
- Does each user typically operate one store, or multiple?
- Are stores differentiated by geography, format, or brand?
- Can a single user be assigned to manage stores they don't operate?
- How are store permissions currently envisioned?

**Classification options:**
- **Confirmed**: Multiple stores per user required
- **Assumption**: Multiple stores possible, need to confirm
- **Proposed**: One store per user for v1
- **Out of scope**: Not relevant

---

## Question 3: Data Entry Method

**Question:** Are sales and stock entered manually, uploaded by CSV/Excel, or integrated with POS/ERP systems?

**Follow-ups:**
- What proportion of data will be manual entry vs. import vs. integration?
- Which POS/ERP systems need integration (if any)?
- What is the expected monthly volume of transactions?
- Is real-time data synchronization required, or can batch imports suffice?

**Classification options:**
- **Confirmed**: POS/ERP integration required from launch
- **Assumption**: CSV/Excel imports will be primary method initially
- **Proposed**: Manual entry acceptable for MVP
- **Out of scope**: Not relevant

---

## Question 4: Retail Sectors and Product Types

**Question:** Which retail sectors and product types are in scope?

**Follow-ups:**
- Specific product categories (grocery, apparel, electronics, etc.)?
- Are there product types that must be excluded?
- Do different sectors have different data requirements?
- Are there seasonal or time-sensitive product categories?

**Classification options:**
- **Confirmed**: Specific sectors/products required
- **Assumption**: Broad retail applicable, need to confirm boundaries
- **Proposed**: General retail, exclude highly specialized sectors
- **Out of scope**: Not relevant

---

## Question 5: Supplier and Procurement Scope

**Question:** Are purchases, suppliers, deliveries, returns, discounts, and promotions in scope?

**Follow-ups:**
- Do you need to track suppliers and lead times?
- Are purchase orders/replenishment orders part of the scope?
- Are customer-facing promotions and discounts required?
- Are returns and refunds a significant enough flow to track?
- Is drop-shipping or third-party fulfillment involved?

**Classification options:**
- **Confirmed**: Full procurement/supplier flow required
- **Assumption**: Basic supplier tracking needed, orders optional for v1
- **Proposed**: No supplier tracking needed initially
- **Out of scope**: Not relevant

---

## Question 6: Forecasting Granularity

**Question:** Is forecasting required per product, category, store, or a combination?

**Follow-ups:**
- Are forecasts needed at product level only, or also by category?
- Must forecasts be store-specific, or can they be aggregate?
- Is there a need for multi-level granularity (product + store + category)?
- What drives the forecast granularity decision?

**Classification options:**
- **Confirmed**: Multi-level granularity required
- **Assumption**: Product level with optional store aggregation
- **Proposed**: Product-only forecasts for MVP
- **Out of scope**: Not relevant

---

## Question 7: Forecast Horizons

**Question:** What forecast horizons are required (daily, weekly, or other)?

**Follow-ups:**
- Daily forecasts needed? Weekly? Monthly?
- Different horizons for different product types?
- How far ahead must forecasts extend (e.g., 30 days, 90 days)?
- Does horizon selection depend on product category?

**Classification options:**
- **Confirmed**: Multiple horizons required
- **Assumption**: Weekly is primary, daily may be added later
- **Proposed**: Weekly forecasts sufficient for MVP
- **Out of scope**: Not relevant

---

## Question 8: Recommendation Autonomy

**Question:** Are recommendations advisory, or can the system create purchase orders?

**Follow-ups:**
- Must every recommendation be manually approved before action?
- Are there scenarios where automatic ordering is safe/desired?
- What are the risk tolerance thresholds for automatic actions?
- Are there compliance or audit requirements that mandate human approval?

**Classification options:**
- **Confirmed**: System can create purchase orders automatically
- **Assumption**: Advisory only, human approval always required
- **Proposed**: Advisory with optional automatic reorder below threshold
- **Out of scope**: Not relevant

---

## Question 9: Data Sparsity

**Question:** Is the system expected to work with sparse or incomplete historical data?

**Follow-ups:**
- What is the minimum viable amount of history for forecasts to be useful?
- How should the system handle new products with no sales history?
- Are there products with inherently intermittent demand?
- Is there a strategy for cold-start forecasting?

**Classification options:**
- **Confirmed**: Must support very sparse data from launch
- **Assumption**: reasonably complete history expected, sparsity handling optional
- **Proposed**: Assume decent history, add sparsity handling later
- **Out of scope**: Not relevant

---

## Question 10: Timezone, Currency, Languages, Units

**Question:** Which currencies, time zones, languages, and units must be supported?

**Follow-ups:**
- Which currencies need to be supported (single vs. multiple)?
- What time zones must be handled for sales aggregation?
- Is multi-language support required for the UI?
- What units of measure (weight, volume, count) are needed?

**Classification options:**
- **Confirmed**: Multiple currencies, time zones, and units required
- **Assumption**: Single currency and timezone, others may be added later
- **Proposed**: Single currency/timezone for MVP
- **Out of scope**: Not relevant

---

## Question 11: Privacy, Retention, Availability, Performance Targets

**Question:** Are there explicit privacy, retention, availability, or performance targets?

**Follow-ups:**
- Data retention policy (how long to keep historical data)?
- Backup frequency and recovery requirements (RPO/RTO)?
- Dashboard query performance expectations (response time targets)?
- Import job completion time expectations?
- Any compliance requirements (GDPR, CCPA, etc.)?

**Classification options:**
- **Confirmed**: Explicit targets defined and binding
- **Assumption**: Standard defaults acceptable, specifics later
- **Proposed**: No explicit targets for MVP
- **Out of scope**: Not relevant

---

## Question 12: User Authentication Model

**Question:** User model: Simple auth (username/password) or social/OAuth?

**Follow-ups:**
- What authentication methods are expected at launch?
- Is enterprise SSO (SAML, OAuth2) required?
- Are there social login requirements (Google, GitHub, etc.)?
- What is the expected user growth and scaling model?

**Classification options:**
- **Confirmed**: Social/OAuth or enterprise SSO required
- **Assumption**: Username/password sufficient for MVP
- **Proposed**: Add OAuth later, start with password auth
- **Out of scope**: Not relevant

---

## Question 13: Privacy and Data Retention Policies

**Question:** Any explicit privacy requirements, data retention policies?

**Follow-ups:**
- Is any PII (personally identifiable information) collected and stored?
- What data retention period is required for sales, inventory, user data?
- Are there deletion/right-to-be-forgotten requirements?
- Must audit events be retained, and for how long?

**Classification options:**
- **Confirmed**: Specific privacy/retention policies defined
- **Assumption**: Standard retention applies, review later
- **Proposed**: No specific retention policies for MVP
- **Out of scope**: Not relevant

---

## Question 14: Performance SLAs

**Question:** Any performance targets for dashboard queries, import jobs, forecast generation?

**Follow-ups:**
- Maximum acceptable response time for dashboard queries?
- Import job completion time expectations (e.g., CSV of X rows in Y minutes)?
- Forecast generation schedule (how frequently, how long should it take)?
- Concurrent user load expectations?
- Database query performance requirements?

**Classification options:**
- **Confirmed**: Explicit SLAs defined and measurable
- **Assumption**: Reasonable defaults, optimize if complaints arise
- **Proposed**: No explicit SLAs for MVP, monitor and adjust
- **Out of scope**: Not relevant

---

## Interview Process

1. **Schedule** stakeholder interviews (product owner, engineering lead, etc.)
2. **Ask each question** and record the answer
3. **Classify** each answer as Confirmed/Assumption/Proposed/Out of scope
4. **Document** any requirement IDs, referenced business rules, or supporting evidence
5. **Repeat** for all 14 questions
6. **Compile** results into `docs/REQUIREMENTS_VALIDATION_STATUS.md`
7. **Obtain sign-off** from product/stakeholders before proceeding to Phase 1

## Expected Output

After completing all 14 interviews, `docs/REQUIREMENTS_VALIDATION_STATUS.md` should show:
- Each question classified as Confirmed/Assumption/Proposed/Out of scope
- Requirement IDs or business evidence for each classification
- Clear "sign-off obtained" status or note what's pending
- Decision to proceed or continue with validation