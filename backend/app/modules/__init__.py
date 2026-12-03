"""RetailPulse Modules Package.

Module dependency rules (from architecture):
- identity, tenancy: No dependencies on other modules
- catalog, suppliers: Depend on tenancy
- sales, inventory: Depend on catalog, tenancy
- procurement: Depends on suppliers, inventory, tenancy
- imports: Depends on catalog, sales, inventory, tenancy
- analytics: Depends on sales, inventory, catalog
- forecasting: Depends on sales, catalog, inventory
- replenishment: Depends on forecasting, inventory, suppliers, procurement
- audit, settings: No dependencies (cross-cutting)
"""