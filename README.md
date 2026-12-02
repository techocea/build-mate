# 🛠️ Build-Mate

**Build-Mate** is an all-in-one mobile POS, inventory, and contractor credit management application built for local hardware stores. Designed for high-visibility counter usage, fractional measurement units, and rapid checkout.

---

## ✨ Key Features

- **Hardware-First Inventory:** Track stock across fractional units (`kg`, `ft`, `m`, `liter`, `bag`, `pcs`), wholesale vs. retail pricing, and automated low-stock alerts.
- **Fast Counter POS:** Barcode scanning, quick item search, instant cart calculation, and receipt generation.
- **Contractor Credit Ledger (Khata):** Track ongoing contractor tabs, partial payments, and overdue balances.
- **Store Analytics:** Daily sales summaries, profit margin tracking, and top-moving hardware items.
- **Daylight-Ready UI Kit:** High-contrast palette, tabular-aligned pricing numbers, and 50px one-handed touch targets.

---

## 🧱 Tech Stack

- **Framework:** [Expo](https://expo.dev) (React Native + TypeScript)
- **Routing:** [Expo Router](https://expo.dev) (File-based navigation)
- **Typography:** Inter & JetBrains Mono (`@expo-google-fonts`)
- **Icons:** `@expo/vector-icons` (Ionicons)
- **Architecture:** Feature-Driven Architecture (`src/features/*`)

---

## 📁 Project Structure

```text
build-mate/
├── app/                        # Expo Router screens & layouts (thin route wrappers)
│   ├── _layout.tsx             # Root layout & font loading
│   └── index.tsx               # Entry / UI Kit Showcase
├── src/
│   ├── features/               # Self-contained business modules
│   │   ├── auth/               # Store owner & staff login
│   │   ├── inventory/          # Products, stock levels, fractional units
│   │   ├── pos/                # Checkout cart, barcode scanner, receipts
│   │   ├── credit-ledger/      # Contractor accounts & debt tracking
│   │   └── analytics/          # Daily revenue & profit reports
│   ├── shared/
│   │   └── components/         # Reusable UI Kit primitives
│   │       ├── app-button.tsx
│   │       ├── app-card.tsx
│   │       ├── app-input.tsx
│   │       ├── app-text.tsx
│   │       ├── screen-wrapper.tsx
│   │       └── stock-badge.tsx
│   └── theme/                  # Centralized design tokens
│       ├── colors.ts
│       ├── typography.ts
│       ├── spacing.ts
│       └── index.ts
└── assets/                     # App icons, splash screens, static images
```

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org) (LTS version)
- [Expo Go](https://expo.devgo) installed on your iOS or Android device

### 2. Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd build-mate

# Install dependencies
npm install
```

### 3. Run the App
```bash
npx expo start
```
Scan the QR code in your terminal using **Expo Go** (Android) or the **Camera app** (iOS).

---

## 🎨 UI Kit & Design Rules

All screens must follow the centralized theme tokens in `src/theme/`:
- **No hardcoded hex codes or font sizes:** Always import from `@/src/theme`.
- **Use UI Primitives:** Build all screens using `ScreenWrapper`, `AppText`, `AppCard`, `AppInput`, `AppButton`, and `StatusBadge`.
- **Tabular Numbers:** Always use `priceLarge` or `priceMedium` text variants when displaying currency (`Rs.`) or stock quantities.

---

## 🗺️ Build Roadmap

- [x] **Phase 0:** Foundation, Theme System & Core UI Kit
- [ ] **Phase 1:** Inventory Management (CRUD, Fractional Units, Low-Stock Alerts)
- [ ] **Phase 2:** Point of Sale (POS) & Fast Checkout
- [ ] **Phase 3:** Contractor Credit Ledger (Khata)
- [ ] **Phase 4:** Business Analytics & Daily Reports
- [ ] **Phase 5:** Receipt Printing & Cloud Backup
