# BuildMate Lite — v1 Product & Engineering Plan

BuildMate Lite is a staff-facing mobile app for one hardware store.

It helps counter staff create contractor quotations, check product stock, and manage material deliveries. The first version is offline-first: staff can work without internet, and created data syncs to Supabase when connectivity returns.

This is not a customer e-commerce app.

## Product promise

> BuildMate Lite helps a hardware store create accurate quotations, check stock, and manage contractor deliveries from the counter or job site.

## v1 users

### Store owner

- Views daily sales, quotations, deliveries, and stock alerts.
- Approves quotations or discounts.
- Monitors customer credit.
- Reviews low-stock items.

### Counter staff

- Searches products.
- Checks available stock.
- Creates quotations.
- Shares quotation details.
- Creates deliveries from approved quotations.

### Delivery driver

- Views assigned deliveries.
- Updates delivery status.
- Captures proof of delivery.

## v1 scope

BuildMate Lite v1 includes:

- Supabase email/password authentication.
- Local product catalogue.
- Offline product search.
- Quotation creation.
- Quotation item management.
- Quotation totals.
- Offline quotation saving.
- Outbox-based sync to Supabase.
- Quotation status tracking.
- Basic stock visibility.
- Delivery creation from approved quotations.
- Delivery status updates.
- Proof-of-delivery capture.
- Basic owner dashboard.
- Basic notifications.

## v1 exclusions

Do not build these in v1:

- Multi-store / multi-organization support.
- Customer-facing e-commerce.
- Online payments.
- Accounting or payroll.
- Barcode hardware integration.
- AI document extraction.
- AI chat.
- Supplier marketplace.
- Purchase orders.
- Advanced reporting.
- Push notifications.
- WhatsApp integration.
- PDF generation.
- Route optimization.
- Offline conflict resolution beyond simple server-wins rules.

These can be added after the core workflow is proven.

## Core workflow

1. Staff signs in.
2. Staff searches for a product.
3. Staff checks stock and price.
4. Staff adds products to a quotation.
5. Staff sets quantity, discount, delivery charge, and tax.
6. Staff saves the quotation locally.
7. If offline, the quotation remains pending sync.
8. When online, the app syncs the quotation to Supabase.
9. Staff marks the quotation as sent or approved.
10. Staff converts an approved quotation into a delivery.
11. Driver updates delivery status and captures proof of delivery.
12. Store sees the completed delivery.

## Architecture

BuildMate Lite uses an offline-first architecture.

```text
Expo React Native app
        |
        v
UI screens
        |
        v
Feature hooks and repositories
        |
        v
Expo SQLite local database
        |
        v
Sync outbox queue
        |
        | internet available
        v
Supabase PostgreSQL
```

### Data ownership

| Data | Offline source | Cloud source |
|---|---|---|
| Products | SQLite | Supabase PostgreSQL |
| Customers | SQLite | Supabase PostgreSQL |
| Quotations | SQLite | Supabase PostgreSQL |
| Quotation items | SQLite | Supabase PostgreSQL |
| Sync events | SQLite | Supabase PostgreSQL |
| Auth session | Supabase SDK storage | Supabase Auth |

While offline, SQLite is the source of truth for local work.

After a record is successfully synced, Supabase becomes the shared source of truth.

### Sync rule

A record must never be deleted or marked synced before Supabase confirms it.

Every locally created business record has:

- `id`: local SQLite primary key.
- `client_id`: client-generated UUID used for idempotent cloud sync.

If a sync request retries, Supabase uses `client_id` to prevent duplicate records.

## Database entities

### profiles

Links a Supabase Auth user to app-specific data.

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| auth_user_id | uuid | Supabase Auth user ID |
| full_name | text | User display name |
| role | text | `owner` or `staff` |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Last update time |

### products

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| name | text | Product name |
| sku | text | Stock keeping unit |
| barcode | text | Optional barcode |
| category | text | Product category |
| unit | text | Piece, bag, metre, kg, litre, box |
| selling_price | numeric | Current selling price |
| cost_price | numeric | Optional cost price |
| stock_quantity | integer | Available quantity |
| reserved_quantity | integer | Quantity reserved for quotations |
| reorder_level | integer | Low-stock threshold |
| image_url | text | Optional product image |
| is_active | boolean | Whether product is active |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Last update time |

### customers

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| name | text | Customer name |
| phone | text | Optional phone |
| address | text | Optional address |
| customer_type | text | `walk_in`, `contractor`, or `regular` |
| credit_limit | numeric | Optional credit limit |
| outstanding_balance | numeric | Current outstanding balance |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Last update time |

### quotations

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| created_by_id | uuid | Profile ID |
| customer_id | uuid | Optional customer ID |
| quotation_number | text | Human-readable quotation number |
| status | text | `draft`, `sent`, `approved`, `expired`, `cancelled` |
| sync_status | text | `local`, `pending_sync`, `syncing`, `synced`, `failed` |
| subtotal | numeric | Sum before discount, delivery, and tax |
| discount | numeric | Discount amount |
| delivery_charge | numeric | Delivery charge |
| tax_rate | numeric | Tax percentage |
| tax_amount | numeric | Calculated tax |
| total | numeric | Final total |
| notes | text | Optional notes |
| valid_until | date | Quotation expiry date |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Last update time |
| synced_at | timestamptz | Successful sync time |

### quotation_items

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| quotation_id | uuid | Parent quotation |
| product_id | uuid | Product reference |
| product_name | text | Snapshot of product name |
| product_sku | text | Snapshot of product SKU |
| quantity | numeric | Ordered quantity |
| unit | text | Snapshot of unit |
| unit_price | numeric | Snapshot of unit price |
| discount | numeric | Line discount |
| line_total | numeric | Quantity × unit price − discount |
| created_at | timestamptz | Creation time |

Quotation items store product snapshots so old quotations remain accurate if product details change later.

### deliveries

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| quotation_id | uuid | Source quotation |
| driver_id | uuid | Assigned driver profile |
| status | text | `scheduled`, `loaded`, `in_progress`, `delivered`, `completed`, `returned`, `cancelled` |
| sync_status | text | Same sync states as quotations |
| scheduled_date | date | Planned delivery date |
| address | text | Delivery address |
| notes | text | Delivery instructions |
| proof_image_url | text | Uploaded proof image |
| signature_data | text | Optional signature data |
| delivered_at | timestamptz | Delivery completion time |
| created_at | timestamptz | Creation time |
| updated_at | timestamptz | Last update time |

### delivery_items

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| delivery_id | uuid | Parent delivery |
| quotation_item_id | uuid | Source quotation item |
| product_id | uuid | Product reference |
| product_name | text | Snapshot of product name |
| quantity_requested | numeric | Quantity requested |
| quantity_delivered | numeric | Quantity delivered |
| quantity_returned | numeric | Quantity returned |
| created_at | timestamptz | Creation time |

### sync_outbox_events

| Field | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| client_id | uuid | Idempotency key |
| entity_type | text | `quotation`, `delivery`, etc. |
| entity_id | uuid | Local entity ID |
| entity_client_id | uuid | Entity client ID |
| operation | text | `CREATE`, `UPDATE`, `DELETE` |
| payload | jsonb/text | Data sent to Supabase |
| status | text | `queued`, `sending`, `accepted`, `failed` |
| attempts | integer | Retry count |
| max_attempts | integer | Maximum retry count |
| next_retry_at | timestamptz | Next retry time |
| last_error | text | Last failure message |
| created_at | timestamptz | Creation time |
| processed_at | timestamptz | Completion time |

## Status rules

### Quotation status

| Status | Meaning |
|---|---|
| draft | Created but not sent |
| sent | Shared with customer |
| approved | Customer approved the quotation |
| expired | Quotation validity ended |
| cancelled | Quotation was cancelled |

### Sync status

| Status | Meaning |
|---|---|
| local | Saved only on device |
| pending_sync | Waiting for internet |
| syncing | Upload in progress |
| synced | Confirmed by Supabase |
| failed | Upload failed; retry required |

### Delivery status

| Status | Meaning |
|---|---|
| scheduled | Delivery created |
| loaded | Items loaded for delivery |
| in_progress | Driver started delivery |
| delivered | Items delivered |
| completed | Delivery finalized |
| returned | Items returned to store |
| cancelled | Delivery cancelled |

## Money rule

For v1, use numeric values in Supabase and numbers in SQLite.

Before production use, migrate money to integer minor units:

```text
LKR 2,350.00 = 235000 cents
```

This avoids floating-point rounding problems.

## Authentication

Use Supabase Auth with email and password.

Authentication requires internet because Supabase must verify credentials and issue a session.

After sign-in:

- The app can open.
- SQLite data remains available.
- Quotations can be created offline.
- Sync events queue until internet returns.

### Roles

v1 uses only:

| Role | Access |
|---|---|
| owner | Full access to dashboard, products, customers, quotations, deliveries, and reports |
| staff | Product search, quotation creation, delivery creation |

## Screens

### Authentication

| Screen | Purpose |
|---|---|
| Auth Gate | Checks Supabase session and routes user |
| Sign In | Email/password login |
| Sign Up | Create a new account |
| Forgot Password | Request password reset |

### Staff workflow

| Screen | Purpose |
|---|---|
| Home | Quick actions and recent work |
| Item Search | Search and select products |
| Item Details | View product information |
| New Quotation | Build a quotation |
| Quotation List | View quotations |
| Quotation Details | View quotation items and totals |

### Delivery workflow

| Screen | Purpose |
|---|---|
| Delivery List | View deliveries |
| Delivery Details | View delivery information |
| Proof of Delivery | Capture delivery proof |

### Owner workflow

| Screen | Purpose |
|---|---|
| Dashboard | Business overview |
| Stock Management | View and adjust stock |
| Customer Profile | View customer history |
| Reports | Basic business reports |

## Build order

Build one vertical slice at a time.

### Slice 1: authentication

Goal:

> A user can sign in with Supabase, land on Home, remain signed in after restarting the app, and sign out.

Build:

- Supabase client.
- Auth Gate.
- Sign In screen.
- Sign Up screen.
- Forgot Password screen.
- `useAuth` hook.
- Protected Home route.
- Sign out action.

Test:

- Sign up.
- Confirm email if required.
- Sign in.
- Restart app.
- User remains signed in.
- Sign out.
- User returns to Sign In.
- Turn off internet and attempt sign-in.
- Show a clear network error.

### Slice 2: offline products

Goal:

> A signed-in user can search products from SQLite while offline.

Build:

- SQLite database.
- Products table.
- Product seed data.
- Product repository.
- `useProducts` hook.
- Item Search screen.
- Product Details screen.

Test:

- Turn off internet.
- Search products.
- Open product details.
- Kill and reopen app.
- Products remain available.

### Slice 3: offline quotation

Goal:

> A user can create a quotation with products while offline and view it after restarting the app.

Build:

- Quotation tables.
- Quotation repository.
- Quotation calculation utility.
- New Quotation screen.
- Quotation List screen.
- Quotation Details screen.

Test:

- Add products.
- Change quantities.
- Apply discount and delivery charge.
- Save quotation.
- Kill and reopen app.
- Quotation and items remain available.

### Slice 4: quotation sync

Goal:

> A quotation created offline syncs to Supabase once internet returns, without duplication.

Build:

- Sync outbox table.
- Outbox repository.
- Sync engine.
- Supabase quotation insert.
- Network listener.
- Retry logic.
- Sync status UI.

Test:

- Create quotation offline.
- Confirm outbox event exists.
- Turn internet on.
- Confirm Supabase receives quotation.
- Confirm local quotation becomes synced.
- Retry after simulated failure.
- Confirm no duplicate quotation.

### Slice 5: delivery workflow

Goal:

> An approved quotation can become a delivery, and a driver can complete it with proof.

Build:

- Delivery tables.
- Delivery repository.
- Delivery List screen.
- Delivery Details screen.
- Proof of Delivery screen.
- Delivery sync.

Test:

- Convert approved quotation to delivery.
- Assign driver.
- Update delivery status.
- Capture proof.
- Complete delivery.
- Confirm sync.

## Development rules

- Build vertical slices, not isolated screens.
- Each slice must be testable on a real phone.
- SQLite is the offline source of truth.
- Supabase is the shared cloud source of truth.
- Screens do not directly query SQLite or Supabase.
- Screens use feature hooks and repositories.
- Use existing shared components wherever possible.
- Keep all design values in `src/theme`.
- Do not add a feature until the previous slice works offline and online.

## Current design system

The app uses the following color system:

```ts
export const colors = {
  primary: "#EA580C",
  primaryDark: "#C2410C",
  primaryLight: "#FFEDD5",

  secondary: "#1E293B",

  background: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceAlt: "#F1F5F9",

  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#94A3B8",
  textInverse: "#FFFFFF",

  success: "#16A34A",
  successBg: "#DCFCE7",
  warning: "#D97706",
  warningBg: "#FEF3C7",
  danger: "#DC2626",
  dangerBg: "#FEE2E2",

  border: "#E2E8F0",
  borderFocus: "#EA580C",
};
```

## Today’s target

Build and test Slice 1:

```text
Supabase authentication → Auth Gate → Sign In → Home → Sign Out
```

Do not build products, quotations, deliveries, or sync today until authentication works.