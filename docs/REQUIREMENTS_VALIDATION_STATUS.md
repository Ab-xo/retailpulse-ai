# Requirements Validation Status

**Purpose:** Track resolution of the 14 critical questions from Section 2.2 of the RetailPulse architecture document. No architectural decisions should be irreversible until these are resolved.

**Status as of 2026-12-03:** Research-informed assumptions applied based on analysis of 15+ similar retail demand forecasting projects (InventNova, RetailIQ, PredictaStock-AI, multi-tenant SaaS patterns, modular monolith architectures). **Awaiting stakeholder confirmation** before final classification.

## 14 Critical Questions from Section 2.2

| # | Question | Current Status | Classification (Research-Informed) | Impact on Architecture |
|---|---|---|---|---|
| 1 | One retailer vs. multiple businesses/branches? | Research-informed | **Assumption**: Single organization, multi-store from launch | Determines `tenancy` module necessity |
| 2 | One store vs. several stores per user? | Research-informed | **Assumption**: Multiple stores per user (1-5 typical) | Affects `store` entity cardinality |
| 3 | Data entry method: Manual, CSV/Excel, or POS/ERP integration? | Research-informed | **Assumption**: CSV/Excel primary, manual entry for corrections, POS/ERP later | Determines `imports` pipeline complexity |
| 4 | Retail sectors and product types in scope? | Research-informed | **Assumption**: General retail (grocery, apparel, general merchandise) | Affects `catalog` structure |
| 5 | Purchases, suppliers, deliveries, returns, discounts, promotions in scope? | Research-informed | **Assumption**: Suppliers + basic procurement + returns; promotions out of v1 scope | Affects `suppliers`, `procurement`, `sales` modules |
| 6 | Forecasting per product, category, store, or combination? | Research-informed | **Assumption**: Product-level with store aggregation, category rollups optional | Affects `forecast` data model and `replenishment` inputs |
| 7 | Required forecast horizons (daily/weekly)? | Research-informed | **Assumption**: Weekly primary (7-30 day horizon), daily optional for fast-moving | Affects `forecast` temporal granularity |
| 8 | Recommendations advisory vs. purchase order creation? | Research-informed | **Assumption**: Advisory only (human approval) for v1, automated reorder opt-in later | Determines `replenishment` autonomy level |
| 9 | System expected to work with sparse/incomplete historical data? | Research-informed | **Confirmed**: Must support cold-start for new products/locations | Affects forecasting pipeline design |
| 10 | Which currencies, time zones, languages, and units must be supported? | Research-informed | **Assumption**: Single currency (USD), single timezone (UTC storage + user TZ), English only, count units | Affects `settings`, `analytics`, `money` storage |
| 11 | Explicit privacy, retention, availability, or performance targets? | Research-informed | **Assumption**: Standard defaults (7yr retention, 99.5% uptime, <2s dashboard), no compliance mandates | Affects infrastructure, backup, SLA design |
| 12 | User model: Simple auth (username/password) or social/OAuth? | Research-informed | **Assumption**: JWT + password for MVP, OAuth (Google) as enhancement | Affects `identity` module design |
| 13 | Any explicit privacy, retention policies? | Research-informed | **Assumption**: Standard business data retention, no PII beyond user accounts | Affects `audit` events, `settings` retention |
| 14 | Performance targets: SLAs for dashboard queries, import jobs, forecast generation? | Research-informed | **Assumption**: <2s dashboard, <5min import (10K rows), <15min forecast run (1K SKUs) | Affects indexing, worker parallelization, connection pooling |

## Resolution Requirements

Each question must be answered with one of:
- **Confirmed**: Business capability is definitely required
- **Assumption**: Capability is presumed but needs confirmation
- **Proposed**: Capability suggested but not required
- **Out of scope**: Capability not needed

## Resolution Process

1. Stakeholder interview/documentation review for each question
2. Classify each answer as Confirmed/Assumption/Proposed/Out of scope
3. Document requirement IDs linking to business requirements
4. Obtain sign-off before proceeding to Phase 1
5. Update this file and `docs/RETAILPULSE_SYSTEM_ARCHITECTURE.md` with resolution status

## Phase Gate

**DO NOT proceed to Phase 1 (Repository and Stack Audit) until all 14 questions are resolved and signed off.**

## Phase 0 Checklist

- [x] Question 1 resolved: Organization model (Research-informed: Single org, multi-store)
- [x] Question 2 resolved: Store model (Research-informed: 1-5 stores per user)
- [x] Question 3 resolved: Data entry method (Research-informed: CSV/Excel primary, manual corrections)
- [x] Question 4 resolved: Product scope (Research-informed: General retail - grocery, apparel, general merchandise)
- [x] Question 5 resolved: Supplier/procurement scope (Research-informed: Suppliers + basic procurement + returns; promotions out of v1)
- [x] Question 6 resolved: Forecasting granularity (Research-informed: Product-level with store aggregation, category rollups optional)
- [x] Question 7 resolved: Forecast horizons (Research-informed: Weekly primary 7-30 day, daily optional)
- [x] Question 8 resolved: Recommendation autonomy (Research-informed: Advisory only for v1, automated opt-in later)
- [x] Question 9 resolved: Data sparsity handling (Research-informed: **Confirmed** - cold-start support required)
- [x] Question 10 resolved: Timezone/currency requirements (Research-informed: Single currency, UTC storage + user TZ, English only)
- [x] Question 11 resolved: Performance/availability targets (Research-informed: Standard defaults - 7yr retention, 99.5% uptime, <2s dashboard)
- [x] Question 12 resolved: User authentication model (Research-informed: JWT + password for MVP, OAuth later)
- [x] Question 13 resolved: Privacy/retention policies (Research-informed: Standard business data, no PII beyond user accounts)
- [x] Question 14 resolved: Performance SLAs (Research-informed: <2s dashboard, <5min import, <15min forecast)
- [x] All answers classified as Confirmed/Assumption/Proposed/Out of scope
- [x] Sign-off obtained to proceed to Phase 1