# Build-Mate — Solo Build Architecture & Execution Blueprint

> **Purpose of this Document:** This file acts as the single source of truth for building **Build-Mate** (an all-in-one shop management mobile app for local hardware stores) using **Expo (React Native)** and AI coding assistants (Cursor, Claude, Windsurf, GitHub Copilot). Feed this document directly to your AI tools so every feature follows the exact same architecture, naming conventions, and vertical-slice workflow.

---

## 1. Recommended Architecture: Feature-Driven Architecture (Vertical Slices)

For a solo developer shipping fast with AI, **Feature-Driven Architecture** (paired with Expo Router) is the optimal choice:

1. **AI Context Isolation:** When building or debugging a feature (e.g., `inventory` or `pos-billing`), your AI assistant only needs to read files inside `src/features/<feature-name>/` instead of hunting across global `components/`, `hooks/`, `services/`, and `types/` folders.
2. **Zero Spaghetti Code:** Deleting, refactoring, or upgrading a module (like adding supplier credit tracking later) won't accidentally break unrelated screens.
3. **Vertical Slice Execution:** You build **Frontend UI $
   ightarrow$ Backend/Database $
   ightarrow$ End-to-End Test** one complete feature at a time before touching the next feature.

---

## 2. Recommended Tech Stack (Fastest Solo-Dev Setup)

* **Framework:** Expo SDK (Latest) + Expo Router (file-based navigation) + TypeScript
* **Styling:** NativeWind (Tailwind CSS for React Native) or your custom theme tokens (`src/theme/`)
* **Local-First / Offline Database (Crucial for Hardware Stores):**
    * **Option A (Cloud + Offline Sync — Recommended):** **Supabase** (PostgreSQL + Auth + Storage) + **TanStack Query** (caching & optimistic updates) + **MMKV** (fast local storage).
    * **Option B (100% Offline-First):** **Expo SQLite** + **Drizzle ORM** (ideal if shops have unstable internet, with optional cloud backup later).
* **State Management:** Zustand (lightweight global state for active cart/POS session) + TanStack Query (server/DB state).
* **Validation:** Zod (form validation & API schema safety).
* **Testing:** Jest + React Native Testing Library (unit/logic) + Maestro (fast visual E2E flows on simulator/device).

---

## 3. Folder Structure (`build-mate`)

```text
build-mate/
├── app/                          # Expo Router (Thin routing layer ONLY — no business logic)
│   ├── _layout.tsx               # Root providers (QueryClient, Theme, Auth guard)
│   ├── (auth)/                   # Unauthenticated routes
│   │   ├── login.tsx
│   │   └── setup-shop.tsx
│   └── (tabs)/                   # Main authenticated bottom-tab navigation
│       ├── _layout.tsx           # Tab bar configuration (POS, Inventory, Ledger, Reports)
│       ├── index.tsx             # Dashboard / Quick Overview
│       ├── pos.tsx               # Point of Sale & Quick Billing
│       ├── inventory.tsx         # Stock & Hardware Items
│       ├── credit-book.tsx       # Customer Credit (Udhar/Khata) & Suppliers
│       └── more.tsx              # Expenses, Staff, Settings
│
├── src/
│   ├── theme/                    # Your predefined UI tokens & brand colors
│   │   ├── colors.ts             # Primary, secondary, status (low-stock, paid, due)
│   │   ├── typography.ts         # Font sizes, weights, spacing
│   │   └── index.ts
│   │
│   ├── shared/                   # Reusable across 2+ features
│   │   ├── components/           # Button, Input, Card, Badge, EmptyState, Modal
│   │   ├── hooks/                # useDebounce, useNetworkStatus, usePrinter
│   │   ├── utils/                # formatCurrency (LKR/USD), formatDate, generateInvoiceNo
│   │   └── lib/                  # supabase.ts / db.ts, mmkv.ts, queryClient.ts
│   │
│   └── features/                 # FEATURE-DRIVEN MODULES (Core of the app)
│       ├── auth/
│       │   ├── components/       # PinPad, ShopProfileForm
│       │   ├── hooks/            # useAuth, useShopProfile
│       │   ├── services/         # authService.ts
│       │   └── types.ts
│       │
│       ├── inventory/            # Hardware items (cement, pipes, nails, paint, units)
│       │   ├── components/       # ProductCard, StockBadge, UnitSelector, BarcodeScanner
│       │   ├── hooks/            # useProducts, useLowStockAlert, useProductMutations
│       │   ├── services/         # inventoryService.ts
│       │   ├── schemas.ts        # Zod validation (buyingPrice, sellingPrice, unitType)
│       │   └── types.ts
│       │
│       ├── pos/                  # Fast Counter Billing & Receipt Generation
│       │   ├── components/       # CartItemRow, QuickItemGrid, CheckoutModal, ReceiptPreview
│       │   ├── store/            # useCartStore.ts (Zustand active bill state)
│       │   ├── hooks/            # useCreateSale
│       │   ├── services/         # posService.ts (deducts stock + records sale atomically)
│       │   └── types.ts
│       │
│       ├── credit-ledger/        # Contractor / Regular Customer Credit & Supplier Bills
│       │   ├── components/       # CustomerBalanceCard, PaymentEntryModal, LedgerTimeline
│       │   ├── hooks/            # useCustomers, useLedgerTransactions
│       │   ├── services/         # ledgerService.ts
│       │   └── types.ts
│       │
│       └── analytics/            # Daily Cash Drawer, Profit Margin, Top Moving Items
│           ├── components/       # DailySummaryCard, LowStockList, ProfitChart
│           ├── hooks/            # useDailyReport
│           ├── services/         # analyticsService.ts
│           └── types.ts
│
├── tests/                        # Automated tests
│   ├── unit/                     # Price/tax/stock math & store tests
│   └── e2e/                      # Maestro YAML flows
│
├── doc.md                        # This architecture & execution guide
├── app.json
├── package.json
└── tsconfig.json
```

### Golden Rules for AI Prompts
1. **Route files (`app/`) must stay under 30 lines:** They only import and render the main screen component from `src/features/<feature>/`.
2. **Never import across features directly:** `pos` should not reach into `inventory/components`. If something is needed by both, move it to `src/shared/`.
3. **Always apply `src/theme/colors.ts`:** Never hardcode hex codes inside feature components.

---

## 4. Database Schema Blueprint (Hardware Store Domain)

Hardware stores have unique needs compared to regular retail (e.g., selling items by **piece, kg, meter, foot, bag, or liter**, wholesale vs. retail pricing, and contractor credit accounts).

```sql
-- 1. Shops (Multi-tenant ready)
shops (id, name, address, phone, currency, created_at)

-- 2. Products / Hardware Stock
products (
  id, shop_id, name, sku, barcode, category,
  unit_type,          -- 'pcs' | 'kg' | 'ft' | 'm' | 'bag' | 'liter' | 'box'
  cost_price,         -- Buying price (hidden from cashier if needed)
  selling_price,      -- Standard retail price
  wholesale_price,    -- Optional contractor/bulk price
  stock_qty,          -- Numeric/Decimal (supports 2.5 kg or 15.5 ft)
  low_stock_threshold,
  updated_at
)

-- 3. Customers / Contractors (For Credit/Account Sales)
customers (
  id, shop_id, name, phone, company_name,
  credit_limit, current_balance, created_at
)

-- 4. Sales / Invoices
sales (
  id, shop_id, invoice_number, customer_id (nullable),
  subtotal, discount, total_amount,
  payment_method,     -- 'cash' | 'card' | 'transfer' | 'credit' | 'split'
  amount_paid, balance_due, created_at
)

-- 5. Sale Line Items
sale_items (
  id, sale_id, product_id, product_name,
  qty, unit_price, cost_price_at_sale, line_total
)

-- 6. Credit Ledger & Shop Expenses
ledger_entries (
  id, shop_id, customer_id (nullable),
  type,               -- 'credit_sale' | 'payment_received' | 'shop_expense'
  amount, note, created_at
)
```

---

## 5. Vertical Slice Build Order (Frontend $
ightarrow$ Backend $
ightarrow$ Test)

Do **not** build all screens first and wire the backend later. Complete each slice end-to-end before moving to the next:

### Phase 0: Foundation & UI Kit (Day 1)
* **Build:** Initialize Expo + TypeScript, configure `src/theme/colors.ts`, and build core primitives in `src/shared/components/` (`AppButton`, `AppInput`, `AppCard`, `ScreenWrapper`, `StatusBadge`).
* **Test:** Render a single `ComponentShowcase` screen on your phone via **Expo Go / Development Build** to verify all colors, typography, and touch targets look clean on mobile.

---

### Slice 1: Shop Auth & Onboarding (`features/auth`)
* **Frontend:** Login screen + "Create Hardware Shop" setup screen (Shop Name, Currency, Phone).
* **Backend:** Connect Auth + create row in `shops` table; persist active `shop_id` locally.
* **Test Checkpoint:**
    * [ ] Sign up with a new account and create a shop.
    * [ ] Force-close the app and reopen $
      ightarrow$ user stays logged in and `shop_id` loads automatically.
    * [ ] Validation blocks empty shop names.

---

### Slice 2: Inventory & Stock Management (`features/inventory`)
* **Frontend:** Inventory list with search & category filters + "Add/Edit Hardware Item" modal (supporting fractional units like `kg`/`ft`, buying price, selling price, low-stock alert level).
* **Backend:** CRUD queries in `inventoryService.ts` + TanStack Query hooks (`useProducts`, `useCreateProduct`, `useUpdateStock`).
* **Test Checkpoint:**
    * [ ] Add 5 realistic hardware items (e.g., *Portland Cement 50kg*, *PVC Pipe 1-inch (ft)*, *2-inch Steel Nails (kg)*, *Emulsion Paint 4L*).
    * [ ] Edit stock quantity and verify low-stock badge turns red when `stock_qty <= low_stock_threshold`.
    * [ ] Test search bar response time with instant filtering.

---

### Slice 3: POS Counter Billing & Stock Deduction (`features/pos`)
* **Frontend:** Split/tabbed POS screen: quick product search/tap to add to cart, adjust decimal quantities (e.g., `1.5 kg`), apply discount, choose payment method (`Cash` or `Credit`), and display a clean digital receipt.
* **Backend:** Zustand `useCartStore` for active cart + atomic `createSale` backend transaction that **saves the invoice AND deducts `stock_qty` from `products` simultaneously**.
* **Test Checkpoint:**
    * [ ] Add 3 items to cart, change quantity, verify subtotal and total math.
    * [ ] Complete a Cash sale $
      ightarrow$ verify invoice is created AND inventory stock decreased by exact sold quantities.
    * [ ] Attempt to sell more stock than available $
      ightarrow$ verify warning/guardrail triggers.
    * [ ] Run unit test on cart calculation logic (`jest`).

---

### Slice 4: Customer Credit Book / Contractor Ledger (`features/credit-ledger`)
* **Frontend:** Customer/Contractor directory showing total owed (`current_balance`), individual customer ledger timeline, and a "Record Payment Received" modal.
* **Backend:** Link `Credit` sales from Slice 3 to `customers.current_balance`; create `recordPayment` mutation that reduces balance and adds a ledger entry.
* **Test Checkpoint:**
    * [ ] Create a contractor profile (*"Kamal Constructions"*).
    * [ ] Make a POS sale of `15,000` marked as **Credit** $
      ightarrow$ verify Kamal's balance jumps to `15,000`.
    * [ ] Record a partial payment of `10,000` $
      ightarrow$ verify balance updates to `5,000` and timeline shows both entries chronologically.

---

### Slice 5: Daily Dashboard, Expenses & Profit Summary (`features/analytics`)
* **Frontend:** Home Dashboard (`app/(tabs)/index.tsx`) showing Today's Total Sales, Cash in Hand, Credit Given Today, Net Profit (`selling_price - cost_price`), Quick Expense entry, and Low-Stock Alerts list.
* **Backend:** Aggregation queries filtering `sales` and `ledger_entries` by today's date range.
* **Test Checkpoint:**
    * [ ] Cross-check dashboard totals manually against the test sales and expenses created in Slices 3 & 4.
    * [ ] Verify net profit calculates accurately using `cost_price_at_sale` (so future supplier price hikes don't corrupt past profit reports).

---

## 6. How to Test Effectively as a Solo Developer

Use a 3-layer testing strategy that takes minimal time while catching real-world bugs:

1. **Layer 1: Unit Tests for Money & Stock Math (`tests/unit/`)**
    * *What to test:* Cart totals, discounts, fractional unit pricing (`0.75 kg * price`), and stock deduction math. Never test UI styling with Jest.
    * *Command:* `npx jest`
2. **Layer 2: Manual Real-Device Smoke Checklist (After Every Slice)**
    * Run on a physical Android/iOS phone using **Expo Dev Client** (not just web browser).
    * Test **Airplane Mode / Poor Signal**: Turn off Wi-Fi mid-operation to ensure the app shows clear offline feedback and doesn't crash or duplicate bills.
    * Test **Keyboard Avoidance**: Ensure inputs inside modals (like entering payment amounts) aren't covered by the mobile keyboard.
3. **Layer 3: Automated E2E Flows with Maestro (`tests/e2e/`)**
    * Write simple YAML scripts that simulate a cashier tapping buttons on your simulator before every release:
    * Example (`tests/e2e/cash_sale.yaml`):
      ```yaml
      appId: com.yourname.buildmate
      ---
      - launchApp
      - tapOn: "POS"
      - tapOn: "Portland Cement"
      - tapOn: "Checkout"
      - tapOn: "Confirm Cash Sale"
      - assertVisible: "Receipt Saved"
      ```

---

## 7. What You Will Learn Through This Build

By following this vertical-slice workflow, you will master practical production engineering skills:
* **Domain Modeling:** Handling fractional inventory units, atomic transactions, and historical cost snapshots.
* **Clean Architecture:** Keeping UI components decoupled from database queries using service layers and custom hooks.
* **Optimistic UI & Caching:** Making mobile apps feel instantaneous using TanStack Query.
* **AI-Assisted Engineering:** Writing scoped prompts (`"Implement Slice 2 inside src/features/inventory following doc.md"`) that produce clean, predictable code without hallucinations.

---

## 8. Copy-Paste Prompt to Give Your AI Assistant

Whenever you start a new feature in Cursor/Claude/Copilot, paste this prompt:

> *"Read `doc.md`. We are building **[Slice Name, e.g., Slice 2: Inventory]**. Follow the exact folder structure under `src/features/[feature-name]/`, use our color tokens from `src/theme/colors.ts`, keep route files in `app/` thin, and build the Frontend UI, Service/Hooks layer, and TypeScript types cleanly. Do not touch other features."*
