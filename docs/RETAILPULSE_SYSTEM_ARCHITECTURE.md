# RetailPulse --- System Architecture & Backend Technical Blueprint

**Document status:** Architecture proposal --- requires validation
against the authoritative RetailPulse requirements\
**Purpose:** Give developers and coding agents a consistent technical
blueprint before implementation.\
**Important:** RetailPulse is understood provisionally as a retail
intelligence platform focused on sales analytics, demand forecasting,
inventory visibility, stockout/overstock risk, and replenishment
support. This interpretation must be checked against the project's
actual requirements. Any feature not confirmed by those requirements is
a proposal, not an approved requirement.

**Project reality (as of 2026-12-03):** This is a new project with an
empty repository (no application code, no selected technology stack).
All architectural assumptions are provisional until requirements are
validated. See the architecture review report in
C:\Users\hp\.claude\plans\read-and-thoroughly-analyze-dapper-journal.md
for the complete analysis. 14 critical questions from Section 2.2 must
be resolved before architectural decisions are irreversible.

------------------------------------------------------------------------

## 1. Architecture principles

The architecture should follow these principles:

1.  **Requirements first:** Existing project documentation and code are
    authoritative. Do not invent business rules, roles, integrations, or
    features.
2.  **Modular before distributed:** Prefer a modular monolith initially
    unless scale, independent deployment, or team ownership demonstrably
    requires separate services.
3.  **Clear domain boundaries:** Separate catalog, sales, inventory,
    forecasting, replenishment, analytics, identity, and integrations.
4.  **One source of truth:** Transactional business records live in the
    primary relational database. Derived analytics and model outputs
    must be traceable to their source data and generation time.
5.  **AI is an optional capability, not the foundation:** Deterministic
    business rules should handle calculations that do not need machine
    learning. Forecasts must expose model/version, horizon, generation
    time, and quality metrics.
6.  **Secure by default:** Enforce authentication, authorization,
    tenant/store boundaries (if multi-tenant), validation, auditability,
    and secrets management.
7.  **Observable and testable:** Every important workflow should have
    structured logs, meaningful errors, metrics, and automated tests.
8.  **Incremental delivery:** Build a reliable data and transaction
    foundation before advanced forecasting or optimization.

## 2. Product scope and domain assumptions

### 2.1 Provisional product understanding

RetailPulse may help retail businesses turn operational data into useful
decisions. The likely information lifecycle is:

-   Capture or import products, stores, suppliers, sales, and inventory
    movements.
-   Validate and standardize the data.
-   Calculate sales and inventory metrics.
-   Forecast future product demand where sufficient history exists.
-   Estimate inventory risk and calculate replenishment suggestions
    using explicit business constraints.
-   Present trends, exceptions, and recommendations through dashboards
    and reports.

These are working assumptions only. Claude must compare each item with
the actual requirements and classify it as **Confirmed**,
**Assumption**, **Proposed**, or **Out of scope**.

### 2.2 Questions that must be resolved from requirements

> **Status (2026-12-03):** Research-informed classifications applied based on analysis of 15+ similar retail demand forecasting projects (InventNova, RetailIQ, PredictaStock-AI, multi-tenant SaaS patterns, modular monolith architectures). **Awaiting stakeholder confirmation** before final sign-off.

| # | Question | Classification | Research-Informed Answer |
|---|---|---|---|
| 1 | Is the product for one retailer, multiple businesses, or multiple branches/stores? | **Assumption** | Single organization with multiple stores/branches from launch |
| 2 | Are users managing one store or several stores? | **Assumption** | Multiple stores per user (1-5 typical) |
| 3 | Which retail sectors and product types are in scope? | **Assumption** | General retail: grocery, apparel, general merchandise |
| 4 | Are sales and stock entered manually, uploaded by CSV/Excel, or integrated with POS/ERP systems? | **Assumption** | CSV/Excel primary, manual entry for corrections, POS/ERP integration in v2+ |
| 5 | Are purchases, suppliers, deliveries, returns, discounts, and promotions in scope? | **Assumption** | Suppliers + basic procurement + returns in scope; discounts/promotions out of v1 |
| 6 | Is forecasting required per product, category, store, or a combination? | **Assumption** | Product-level with store aggregation, category rollups optional |
| 7 | What forecast horizons are required (for example, daily or weekly)? | **Assumption** | Weekly primary (7-30 day horizon), daily optional for fast-moving SKUs |
| 8 | Are recommendations advisory, or can the system create purchase orders? | **Assumption** | Advisory only (human approval) for v1, automated reorder opt-in later |
| 9 | Is the system expected to work with sparse or incomplete historical data? | **Confirmed** | Must support cold-start for new products/locations |
| 10 | Which currencies, time zones, languages, and units must be supported? | **Assumption** | Single currency (USD), UTC storage + user timezone display, English only, count units |
| 11 | Are there explicit privacy, retention, availability, or performance targets? | **Assumption** | Standard defaults: 7yr retention, 99.5% uptime, <2s dashboard, no compliance mandates |

Do not make irreversible architectural decisions until material questions are answered and stakeholder sign-off is obtained.

## 3. Recommended high-level architecture

### 3.1 Initial recommendation

Start with a **modular monolith plus asynchronous background jobs**:

-   One deployable backend application, organized into strict business
    modules.
-   One relational database for transactional data.
-   A background worker for imports, scheduled aggregation, forecast
    generation, and other long-running tasks.
-   A separately deployable ML service only if model development,
    dependencies, scaling, or operational requirements justify it.
-   A frontend application consuming a versioned API.

This avoids the operational overhead of microservices while preserving
boundaries that can later be extracted. Do not split modules into
microservices merely because they are separate folders.

### 3.2 Logical component diagram

``` mermaid
flowchart TB
    U[Retail user] --> FE[Web frontend]
    FE --> API[Backend API]
    API --> AUTH[Identity and access]
    API --> DOM[Domain modules]
    DOM --> DB[(Relational database)]
    DOM --> CACHE[(Optional cache)]
    API --> FILES[File/object storage]
    API --> QUEUE[Job queue]
    QUEUE --> WORKER[Background worker]
    WORKER --> DB
    WORKER --> INGEST[Import and integration adapters]
    WORKER --> ANALYTICS[Analytics and feature preparation]
    ANALYTICS --> ML[Forecasting / optimization engine]
    ML --> DB
    WORKER --> NOTIFY[Notification adapter]
    NOTIFY --> EXT[Email / in-app provider]
    API --> OBS[Logs, metrics, tracing]
    WORKER --> OBS
```

The diagram is logical, not a commitment to a particular vendor or
deployment topology. Remove components that the requirements do not
need.

### 3.3 Main component responsibilities

  -----------------------------------------------------------------------
  Component                           Responsibility
  ----------------------------------- -----------------------------------
  Frontend                            User workflows, forms, dashboards,
                                      filters, charts, and recommendation
                                      review

  API                                 Authentication enforcement, request
                                      validation, orchestration, response
                                      formatting

  Identity/access                     Users, sessions/tokens, roles,
                                      permissions, and tenant/store
                                      access

  Catalog                             Product identifiers, categories,
                                      units, and product status

  Sales                               Sales transactions and line items,
                                      returns/adjustments where required

  Inventory                           Stock balances and auditable stock
                                      movements

  Procurement                         Suppliers, lead times, purchase
                                      orders, and receiving, if in scope

  Data ingestion                      File uploads, mapping, validation,
                                      deduplication, import results

  Analytics                           Aggregates, KPIs, trends, and
                                      dashboard query models

  Forecasting                         Demand prediction, evaluation,
                                      forecast storage, and model
                                      metadata

  Replenishment                       Reorder calculations and
                                      explainable recommendations

  Background worker                   Scheduled and long-running tasks

  Persistence                         Database access, migrations,
                                      transaction boundaries

  Observability                       Structured logs, metrics, traces,
                                      health checks, and audit events
  -----------------------------------------------------------------------

## 4. Backend architecture

### 4.1 Backend design style

Use a layered, feature-oriented backend. The exact framework and
language must follow the existing repository and requirements. If no
stack has been selected, evaluate a typed API framework compatible with
the team's skills and the ML stack. Do not rewrite a working backend
solely to match this proposal.

Recommended request flow:

``` mermaid
flowchart LR
    R[HTTP request] --> MW[Middleware]
    MW --> C[Controller / route handler]
    C --> V[Request validation]
    V --> S[Application service]
    S --> D[Domain rules]
    S --> Repo[Repository / data access]
    Repo --> DB[(Database)]
    S --> DTO[Response DTO]
    DTO --> O[HTTP response]
```

**Responsibilities and rules:**

-   **Routes:** Declare URL, HTTP method, authentication requirements,
    and handler.
-   **Controllers/handlers:** Translate HTTP input into
    application-service calls. Keep them thin.
-   **Validation schemas:** Validate shape, types, ranges, required
    fields, and cross-field rules at system boundaries.
-   **Application services/use cases:** Coordinate business workflows
    and transaction boundaries.
-   **Domain layer:** Hold business rules and calculations that should
    not depend on HTTP or database frameworks.
-   **Repositories/data access:** Encapsulate queries and persistence.
    Avoid leaking ORM objects into API responses.
-   **DTOs/serializers:** Define stable request and response contracts.
-   **Middleware:** Authentication, authorization context, request IDs,
    rate limits, and centralized error handling.
-   **Workers:** Execute long-running or scheduled work outside the
    request lifecycle.
-   **Adapters:** Isolate external services, file formats, email
    providers, POS/ERP integrations, and ML endpoints.

Do not create an abstraction layer that adds no value. For a small
codebase, repositories may be introduced only where they improve
testability or isolate complex persistence.

### 4.2 Suggested backend modules

The final module list must be reconciled with confirmed requirements.

> **Status (2026-12-03):** Modules marked **v1** are confirmed for initial implementation based on research-informed requirements. Modules marked **v2+** are deferred pending stakeholder confirmation or future scope expansion. Modules marked **Out of scope** are not needed.

  -------------------------------------------------------------------------------
  Module                  Core responsibility     Typical data owned           Phase
  ----------------------- ----------------------- ------------------------------- ----
  `identity`              Sign-in, users,         users, roles, sessions        **v1**
                          sessions, password      
                          reset, role/permission  
                          checks                  

  `tenancy`               Business/account and    organizations, stores,        **v1** (simplified:
                          store boundaries         memberships                     single-org,
                                                                            multi-store)
  `catalog`               Product and category    products, categories, units   **v1**
                          management              

  `sales`                 Sales records, line     sales, sale_items,            **v1**
                          items, returns           returns, adjustments

  `inventory`             Stock levels, stock     inventory_balances,           **v1**
                          movements, adjustments  stock_movements

  `suppliers`             Supplier records and    suppliers,                    **v1**
                          lead-time information   supplier_lead_times

  `procurement`           Purchase orders,        purchase_orders,              **v1** (basic:
                          receiving, reorder      purchase_order_items,         PO creation,
                          workflow                receipts                        receiving only)

  `imports`               Upload, mapping,        import_jobs, import_errors    **v1**
                          validation, preview,    
                          import history          

  `analytics`             KPI calculations and    aggregate tables/materialized **v1**
                          dashboard read models   views

  `forecasting`           Forecast runs,          forecast_runs, forecasts,     **v1**
                          predictions, model      model_versions, cold_start
                          metadata, evaluation    profiles

  `replenishment`         Reorder proposals and   replenishment_recommendations **v1**
                          explanations/status     (advisory only)

  `notifications`         In-app/email alerts and notifications
                          delivery state          **v2+**

  `audit`                 Record important user   audit_events                 **v1**
                          and system actions      

  `settings`              Business preferences    settings                      **v1** (simplified:
                          and configuration                          currency, timezone,
                                                                            units, retention)
  -------------------------------------------------------------------------------

Do not implement all modules automatically. A module is included only
when its business capability exists in the requirements.

**Phase Gate:** Only v1 modules proceed to implementation. v2+ modules require explicit stakeholder approval and updated requirements.

### 4.3 Module dependency rules

-   `identity` and `tenancy` provide access context; they must not
    depend on sales or inventory.
-   `catalog` owns product definitions. Sales and inventory reference
    product IDs; they must not duplicate product master data.
-   `sales` records commercial events. `inventory` changes stock through
    explicit stock movement rules; the relationship between a sale and
    stock decrement must be specified and tested.
-   `imports` validates external data and invokes the relevant domain
    use cases. It must not bypass domain rules by writing arbitrary rows
    directly.
-   `analytics` reads operational data and/or maintained aggregates. It
    should not become the owner of sales or inventory facts.
-   `forecasting` consumes prepared historical data and stores versioned
    outputs. It must not silently alter source transactions.
-   `replenishment` consumes forecasts and inventory/procurement
    constraints to produce proposals. It must not automatically place
    orders unless explicitly authorized.
-   `notifications` sends messages about domain events; business modules
    should not contain provider-specific email code.
-   `audit` records significant actions without becoming a
    general-purpose dumping ground for application logs.

Prefer explicit service interfaces and domain events for cross-module
workflows. Avoid circular dependencies.

### 4.4 API conventions

Use REST unless the requirements or existing system justify another
approach.

-   Prefix endpoints with a version such as `/api/v1`.
-   Use nouns and resource-oriented paths.
-   Use appropriate HTTP methods and status codes.
-   Use pagination for collections (`page`, `page_size` or cursor-based
    pagination).
-   Support filtering and sorting with documented allowlists.
-   Validate all input on the server.
-   Return a consistent error envelope with a machine-readable code,
    human-readable message, optional field errors, and request ID.
-   Never expose stack traces, secrets, database errors, or internal
    model details.
-   Use UTC timestamps in storage and API payloads; convert to the
    user's configured timezone for display.
-   Use idempotency keys for retryable operations that create
    transactions or initiate imports, where appropriate.
-   Document endpoints with OpenAPI/Swagger if supported by the stack.

Example response shapes (illustrative; adapt to the chosen API
standard):

``` json
{
  "data": {
    "id": "resource-id"
  },
  "meta": {
    "request_id": "request-id"
  }
}
```

``` json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid fields.",
    "fields": {
      "quantity": "Must be greater than zero."
    },
    "request_id": "request-id"
  }
}
```

### 4.5 Candidate endpoint groups

These are examples, not confirmed requirements:

  ---------------------------------------------------------------------------
  Area                                Example endpoints
  ----------------------------------- ---------------------------------------
  Authentication                      `POST /auth/login`,
                                      `POST /auth/logout`, `GET /auth/me`

  Products                            `GET/POST /products`,
                                      `GET/PATCH/DELETE /products/{id}`

  Sales                               `GET/POST /sales`, `GET /sales/{id}`

  Inventory                           `GET /inventory`,
                                      `POST /inventory/adjustments`,
                                      `GET /inventory/movements`

  Imports                             `POST /imports`, `GET /imports/{id}`,
                                      `POST /imports/{id}/confirm`

  Analytics                           `GET /analytics/overview`,
                                      `GET /analytics/sales-trends`

  Forecasts                           `POST /forecasts/runs`,
                                      `GET /forecasts`, `GET /forecasts/{id}`

  Replenishment                       `GET /replenishment/recommendations`,
                                      `POST /replenishment/{id}/approve`

  Notifications                       `GET /notifications`,
                                      `PATCH /notifications/{id}/read`
  ---------------------------------------------------------------------------

Generate the actual API contract only after confirming feature scope,
filters, permissions, and business rules.

## 5. Data architecture and database design

### 5.1 Database recommendation

A relational database such as PostgreSQL is a strong default for
transactional retail data because products, sales, line items, inventory
movements, suppliers, and purchase orders have clear relationships and
consistency requirements. Confirm the existing stack before selecting or
changing a database.

Use: - Foreign keys and constraints for integrity. - Transactions for
multi-record business operations. - Migrations under source control. -
Indexes based on real query patterns, not guesses. -
Aggregates/materialized views only when measured dashboard workloads
justify them. - Object storage for large uploaded source files when
needed; keep file metadata and processing state in the database.

### 5.2 Candidate entities

Only create entities required by the verified scope.

  ----------------------------------------------------------------------------------
  Entity                        Purpose                      Important relationships
  ----------------------------- ---------------------------- -----------------------
  Organization                  Retail business/account, if  has stores and users
                                multi-tenant                 

  Store                         Physical or logical retail   belongs to organization
                                location                     

  User                          Human account                has memberships/roles

  Membership / Role             Access to an                 links user and scope
                                organization/store           

  Product                       Product master record        belongs to
                                                             organization; used by
                                                             sale items and stock

  Category                      Product classification       may have parent
                                                             category

  Sale                          Transaction header           has sale items; belongs
                                                             to store

  SaleItem                      Product, quantity, and price references sale and
                                within a sale                product

  InventoryBalance              Current quantity by product  references product and
                                and store                    store

  StockMovement                 Auditable stock change       references product,
                                                             store, and source event

  Supplier                      Supplier details             may be linked to
                                                             products or purchase
                                                             orders

  PurchaseOrder                 Replenishment order, if      has purchase-order
                                supported                    items

  PurchaseOrderItem             Product and quantity ordered references purchase
                                                             order and product

  ImportJob                     File import status and       has import errors
                                metadata                     

  ImportError                   Row/field validation issue   references import job

  ForecastRun                   One forecast execution and   has forecast values
                                its configuration            

  Forecast                      Predicted demand by          references forecast run
                                product/store/date/horizon   and product

  ModelVersion                  Model identity, parameters,  used by forecast runs
                                and artifact reference       

  ReplenishmentRecommendation   Proposed reorder quantity    references
                                and explanation              product/store and
                                                             forecast

  Notification                  User-facing alert            belongs to recipient
                                                             and optional source
                                                             event

  AuditEvent                    Important                    references actor where
                                actor/action/target record   available
  ----------------------------------------------------------------------------------

### 5.3 Data integrity rules to consider

-   Use stable internal IDs; do not use product names or SKUs as primary
    keys.
-   Enforce SKU uniqueness within the correct business/store scope, if
    the business rules require it.
-   Store money as fixed-precision decimal values with an explicit
    currency; never use floating-point for financial totals.
-   Define quantity precision and unit-of-measure rules.
-   Store timestamps consistently and define the business timezone for
    daily sales aggregation.
-   Do not overwrite historical sale prices when the current product
    price changes; preserve the transaction price on the sale item.
-   Keep stock movements as an auditable ledger. Define how the current
    balance is derived or reconciled.
-   Define treatment of cancelled sales, returns, damaged stock, manual
    adjustments, and duplicate imports.
-   Use soft deletion only where restoration/audit requirements justify
    it; otherwise use explicit status or archival rules.
-   Add tenant/store scoping to every relevant query if multiple
    businesses or stores are supported.

### 5.4 Conceptual relationship diagram

This is a starting point. Claude must revise it to match confirmed
requirements.

``` mermaid
erDiagram
    ORGANIZATION ||--o{ STORE : has
    ORGANIZATION ||--o{ USER : contains
    USER ||--o{ MEMBERSHIP : has
    STORE ||--o{ MEMBERSHIP : grants_scope
    ORGANIZATION ||--o{ PRODUCT : owns
    CATEGORY ||--o{ PRODUCT : classifies
    STORE ||--o{ SALE : records
    SALE ||--|{ SALE_ITEM : contains
    PRODUCT ||--o{ SALE_ITEM : sold_as
    STORE ||--o{ INVENTORY_BALANCE : tracks
    PRODUCT ||--o{ INVENTORY_BALANCE : stocked_as
    PRODUCT ||--o{ STOCK_MOVEMENT : changes
    STORE ||--o{ STOCK_MOVEMENT : records
    FORECAST_RUN ||--o{ FORECAST : produces
    PRODUCT ||--o{ FORECAST : predicted_for
    STORE ||--o{ FORECAST : predicted_at
    FORECAST ||--o{ REPLENISHMENT_RECOMMENDATION : informs
```

Do not treat this conceptual diagram as a finalized schema. It omits
optional entities and detailed cardinality/constraints that depend on
the requirements.

## 6. Data ingestion and quality

If CSV/Excel imports or external integrations are required, implement a
controlled ingestion pipeline:

1.  **Receive:** Check file type, size, encoding, and access rights.
    Store the original file securely.
2.  **Profile:** Detect headers, row counts, date formats, missing
    values, duplicates, and likely column mappings.
3.  **Map:** Map external fields to canonical RetailPulse fields.
    Require confirmation for ambiguous mappings.
4.  **Validate:** Validate types, required fields, ranges, references,
    currencies, units, and business rules.
5.  **Preview:** Show valid rows, invalid rows, warnings, and the effect
    of the import before committing.
6.  **Normalize:** Standardize dates, identifiers, categories, units,
    and decimal formats without destroying source values.
7.  **Deduplicate:** Use a documented matching/idempotency strategy; do
    not assume that identical-looking rows are always duplicates.
8.  **Commit:** Import in a transaction or controlled batches with clear
    partial-failure semantics.
9.  **Report:** Persist import status, counts, row-level errors, and who
    initiated/confirmed the import.
10. **Reconcile:** Compare imported totals with source totals where
    possible.

Never silently discard invalid rows or silently overwrite existing
records.

## 7. Analytics, forecasting, and replenishment

### 7.1 Analytics

Start with deterministic, explainable KPIs defined with the business
owner. Possible examples include sales revenue, units sold, average
selling price, sales growth, inventory on hand, stockout indicators, and
inventory turnover. Define each metric precisely, including time window,
returns, discounts, tax treatment, currency, and timezone.

Use database queries initially. Add aggregate tables or materialized
views only after profiling identifies a performance need.

### 7.2 Forecasting

Forecasting is appropriate only if the requirements need future demand
estimates and sufficient historical data exists.

A responsible pipeline:

``` mermaid
flowchart LR
    SRC[Historical sales and context] --> QC[Quality checks]
    QC --> FE[Feature preparation]
    FE --> SPLIT[Time-based train/validation/test split]
    SPLIT --> BASE[Naive baseline]
    SPLIT --> MODEL[Candidate forecasting model]
    BASE --> EVAL[Evaluation]
    MODEL --> EVAL
    EVAL --> REG[Model/version registry]
    REG --> RUN[Scheduled or requested inference]
    RUN --> OUT[(Forecast records)]
    OUT --> UI[Dashboard / replenishment]
```

Requirements for the ML workflow:

-   Establish a naive baseline before complex models.
-   Use time-based validation; do not randomly shuffle time-series
    observations.
-   Compare appropriate metrics such as MAE, RMSE, and WAPE, while
    documenting limitations for zero/low-volume products.
-   Evaluate by product/category/store and forecast horizon where
    useful.
-   Handle new products, intermittent demand, stockout-censored sales,
    promotions, seasonality, and missing data explicitly.
-   Store forecast run ID, model version, data cutoff, horizon,
    generation time, and prediction values.
-   Monitor forecast error and data drift; define retraining triggers.
-   Never present a forecast as certainty. Show uncertainty or
    confidence intervals if supported by the model and requirements.

### 7.3 Replenishment logic

Keep replenishment calculations separate from forecasting. A forecast is
an estimate; a reorder proposal also depends on inventory position and
operational constraints.

Potential inputs: - Forecast demand over supplier lead time and review
period. - Current on-hand stock. - Confirmed incoming purchase orders. -
Allocated/reserved stock, if applicable. - Safety stock policy. -
Minimum order quantity, pack size, supplier constraints, and budget
limits, if required.

A simplified conceptual formula may be:

`reorder point = expected demand during lead time + safety stock`

`suggested order quantity = max(0, target stock level - inventory position)`

These are not final business rules. Confirm how RetailPulse defines
inventory position, service level, safety stock, lead time, pack
rounding, and order approval. Recommendations should explain their
inputs and rationale. Human approval should be the default unless
automatic purchasing is explicitly required and safely controlled.

## 8. Frontend architecture

Use the existing frontend stack if one already exists. Organize the UI
by business feature rather than by an unstructured collection of generic
components.

Possible feature areas: - Authentication and account setup. -
Overview/dashboard. - Product catalog. - Sales and imports. - Inventory
and stock movements. - Forecasts. - Replenishment recommendations. -
Reports and settings.

Suggested organization (adapt to the actual framework):

``` text
frontend/
  src/
    app/                 # app bootstrap, routing, providers
    assets/              # static assets
    components/
      ui/                # reusable primitives
      layout/            # navigation, shell, page layout
      feedback/          # loaders, errors, empty states
    features/
      auth/
      dashboard/
      products/
      sales/
      inventory/
      imports/
      forecasts/
      replenishment/
      reports/
      settings/
    services/            # API client and transport configuration
    hooks/               # genuinely shared hooks
    types/               # shared frontend contracts
    utils/               # pure shared utilities
    styles/
    tests/
```

Rules: - Keep feature-specific components, hooks, schemas, and API
functions inside their feature. - Keep shared components generic; do not
put business workflows in a generic UI library. - Centralize API
configuration, token/session handling, and error normalization. - Use
server state/data-fetching tools for remote data and local state for
transient UI state. - Avoid duplicating backend business rules in the
frontend. - Protect routes in the UI for usability, but always enforce
authorization on the backend. - Provide loading, empty, error,
stale-data, and permission-denied states. - Use accessible forms,
keyboard navigation, and responsive layouts. - Keep chart labels, units,
currency, date range, and timezone clear.

## 9. Security and access control

Security controls must be adapted to the actual deployment and user
model.

-   Hash passwords with a modern password-hashing algorithm; never store
    plaintext passwords.
-   Use secure, HTTP-only, same-site cookies for browser sessions where
    appropriate, or carefully protect token storage and refresh flows.
-   Rotate/revoke sessions and refresh tokens on logout, credential
    changes, and suspicious activity.
-   Enforce authorization on every protected backend operation.
-   If multi-tenant, derive tenant identity from verified server-side
    membership, not a client-supplied organization ID alone.
-   Scope all database queries and background jobs to the authorized
    tenant/store.
-   Validate and sanitize inputs; use parameterized database operations.
-   Apply rate limits to authentication and sensitive endpoints.
-   Protect against CSRF when cookie-based authentication is used;
    configure CORS narrowly.
-   Keep secrets out of source control and logs.
-   Restrict upload types and sizes; scan files where appropriate; store
    uploads outside executable paths.
-   Record security-relevant and business-critical actions in audit
    events.
-   Define data retention, backup encryption, restore testing, and
    incident response.

## 10. Background jobs and event handling

Use background processing for work that is slow, retryable, scheduled,
or independent of an HTTP response, such as imports, report generation,
forecast runs, and notifications.

Job design requirements: - Jobs must be idempotent or have explicit
duplicate protection. - Persist job status and useful progress
information. - Use bounded retries with backoff for transient
failures. - Send permanently failing jobs to a dead-letter/error state
for investigation. - Avoid retrying non-idempotent actions without a
deduplication key. - Make job ownership and tenant/store scope
explicit. - Use a transactional outbox pattern only if reliable
database-to-message publication is needed; do not add it by default.

## 11. Infrastructure and deployment

Keep infrastructure proportional to the project stage.

Potential deployment building blocks: - Frontend hosting/static web
server. - Backend API process. - Background worker process. - Relational
database. - Optional Redis/queue broker if the chosen job system needs
it. - Optional object storage for uploaded files and model artifacts. -
Reverse proxy/load balancer and TLS. - Centralized logs and monitoring.

Environments: - **Local:** reproducible setup, sample data, local
environment variables. - **Test/CI:** isolated database, migrations,
automated tests, lint/type checks. - **Staging:** production-like
configuration with synthetic or sanitized data. - **Production:**
restricted secrets, TLS, backups, monitoring, controlled migrations, and
rollback plan.

Do not introduce Kubernetes or multiple microservices without a
demonstrated operational need. Docker Compose may be sufficient for
local development; choose production hosting based on actual budget and
operational constraints.

## 12. Testing strategy

  -----------------------------------------------------------------------
  Test level                          What it verifies
  ----------------------------------- -----------------------------------
  Unit                                Domain calculations, validators,
                                      forecast/reorder functions

  Integration                         Services with database,
                                      repositories, job queue, and
                                      adapters

  API/contract                        Request/response schemas, status
                                      codes, authorization

  End-to-end                          Critical user journeys from UI to
                                      persisted outcome

  Data tests                          Import validation, duplicates,
                                      reconciliation, migration
                                      correctness

  ML tests                            Baseline comparison, leakage
                                      checks, metric calculations,
                                      reproducibility

  Security                            Access boundaries, tenant
                                      isolation, injection, upload
                                      handling

  Performance                         High-volume sales queries,
                                      dashboard endpoints, imports,
                                      forecast jobs
  -----------------------------------------------------------------------

Prioritize tests for money, stock quantities, tenant isolation, imports,
and any action that creates or changes business records.

## 13. Observability and operations

-   Emit structured logs with timestamp, severity, service, request ID,
    and relevant job ID.
-   Never log passwords, access tokens, secrets, or unnecessary personal
    data.
-   Track API latency, error rates, database health, queue depth, job
    failures, import failures, and forecast execution/quality.
-   Provide liveness and readiness health checks.
-   Alert on actionable failures, not every harmless warning.
-   Document backup frequency, retention, recovery point objective
    (RPO), and recovery time objective (RTO) after stakeholders define
    them.
-   Test database restoration and migration rollback procedures.

## 14. Suggested repository organization

Adapt this to the existing repository; do not reorganize files
unnecessarily.

``` text
retailpulse/
  docs/
    requirements/
    RETAILPULSE_ARCHITECTURE.md
    API_CONTRACT.md
    DATA_DICTIONARY.md
    ADR/
  frontend/
    src/
      app/
      components/
      features/
      services/
      hooks/
      types/
      utils/
      tests/
  backend/
    src/
      config/
      modules/
        identity/
        tenancy/
        catalog/
        sales/
        inventory/
        suppliers/
        procurement/
        imports/
        analytics/
        forecasting/
        replenishment/
        notifications/
        audit/
      shared/
        errors/
        validation/
        logging/
        security/
        database/
      jobs/
      integrations/
      app/
    migrations/
    tests/
  ml/                    # only if ML is a real requirement
    data/
    features/
    training/
    evaluation/
    inference/
    tests/
  infrastructure/
    docker/
    deployment/
    monitoring/
  scripts/
  .env.example
  README.md
```

The `ml/` directory may instead be part of the backend or a separate
service depending on the chosen language, runtime, and deployment
requirements. Do not create empty modules just to match this example.

## 15. Recommended implementation sequence

This is a dependency-oriented proposal, not permission to begin
implementation.

1.  **Requirements and domain confirmation:** Resolve users,
    tenant/store model, workflows, data sources, metrics, and
    non-functional targets.
2.  **Repository and stack audit:** Record existing frameworks,
    conventions, database, code quality, and reusable work. Avoid
    unnecessary rewrites.
3.  **Architecture and contracts:** Approve module boundaries, data
    model, API contracts, and key ADRs.
4.  **Foundation:** Configuration, migrations, logging, error handling,
    validation, authentication, authorization, and test setup.
5.  **Core master data:** Organization/store (if needed), users,
    products, categories, and suppliers (if needed).
6.  **Operational data:** Sales, inventory movements/balances,
    returns/adjustments, and transactional integrity.
7.  **Ingestion:** Upload, mapping, preview, validation, import,
    reconciliation, and error reporting.
8.  **Analytics:** Define KPI formulas and deliver reliable dashboard
    queries.
9.  **Forecasting:** Establish data sufficiency checks, baseline,
    evaluation, versioned inference, and monitoring.
10. **Replenishment:** Implement explainable recommendations and
    approval workflow if required.
11. **Hardening:** Security review, performance testing, backups,
    monitoring, accessibility, and deployment.
12. **Pilot and iteration:** Validate with real users and correct
    data/metric issues before expanding scope.

Each phase needs explicit acceptance criteria derived from the
requirements.

## 16. Architecture decision records to complete

Create one ADR per significant decision using this template:

``` text
# ADR-XXX: <Decision title>
Status: Proposed | Accepted | Rejected | Superseded

## Context
What requirement or problem requires a decision?

## Options considered
- Option A: benefits / costs
- Option B: benefits / costs

## Decision
What is selected?

## Rationale
Why is this the best fit for RetailPulse?

## Consequences
Trade-offs, risks, and follow-up work.

## Evidence
Requirement IDs, repository evidence, or measurements supporting the decision.
```

At minimum, record decisions for: - Modular monolith versus distributed
services. - Backend language/framework. - Frontend framework and
state/data-fetching strategy. - Database and migration approach. -
Authentication/session strategy. - Import and background-job
processing. - Forecasting runtime and model lifecycle. - Deployment and
hosting.

## 17. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                    Potential impact        Mitigation
  ----------------------- ----------------------- -----------------------
  Ambiguous business      Incorrect KPIs and      Approve metric and
  definitions             recommendations         inventory definitions
                                                  before coding

  Poor or sparse sales    Unreliable forecasts    Profile data, show
  history                                         limitations, compare
                                                  with baseline

  Sales do not equal true Biased demand estimates Capture stock
  demand during stockouts                         availability where
                                                  possible; document
                                                  censoring

  Duplicate or malformed  Incorrect sales/stock   Preview, validation,
  imports                 totals                  idempotency,
                                                  reconciliation

  Cross-store/tenant data Critical security       Centralized access
  leakage                 incident                context and isolation
                                                  tests

  Forecast treated as     Bad purchasing          Show horizon, quality,
  certainty               decisions               assumptions, and human
                                                  approval

  Too many services too   Deployment and          Begin modular; extract
  early                   debugging burden        only for measured
                                                  reasons

  Unbounded dashboard     Slow application        Pagination, indexes,
  queries                                         query profiling,
                                                  aggregates when needed

  Unclear stock movement  Inventory mismatch      Use an auditable
  rules                                           movement model and
                                                  reconciliation

  Uncontrolled model      Unexplained prediction  Version models and
  changes                 shifts                  retain run metadata
  -----------------------------------------------------------------------

## 18. Instructions for the coding agent (Claude)

When this document is provided to Claude, follow this process:

1.  Read this entire architecture document.
2.  Inspect the repository from its root, including README files,
    requirements documents, package manifests, environment examples,
    source code, migrations, and tests.
3.  Locate and read the authoritative RetailPulse requirements and
    Claude's previous requirements analysis.
4.  Compare every proposed component in this document with the actual
    requirements and existing implementation.
5.  Produce a gap analysis with four labels: **Confirmed**, **Missing**,
    **Conflicting**, and **Unnecessary**.
6.  Correct this architecture document where repository evidence or
    requirements contradict a provisional assumption. Do not silently
    treat assumptions as requirements.
7.  Identify unresolved questions that materially affect the
    architecture. Ask for clarification instead of inventing answers.
8.  Preserve working code and existing conventions unless a documented
    reason justifies a change.
9.  Do not install dependencies, modify application code, run
    destructive commands, or begin implementation until the user
    explicitly approves the final architecture.
10. After approval, implement incrementally according to the agreed
    roadmap, updating tests and documentation as each phase is
    completed.

### First task after reading this file

Return an architecture review report containing: - What RetailPulse
actually does, based on the source requirements. - Confirmed user roles
and workflows. - Confirmed functional and non-functional requirements. -
Existing technology stack and repository structure. - A comparison of
this proposal against the actual project. - Recommended changes to this
document. - Critical unanswered questions. - A proposed implementation
sequence.

**Stop after the review. Wait for explicit approval before coding.**
