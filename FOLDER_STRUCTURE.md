# Project Folder Structure

This document explains the feature-based folder structure and how to organize code in this project.

## Philosophy

This project follows a **feature-based architecture** where each feature is self-contained with its own components, hooks, stores, and utilities. This approach provides:

- **Scalability**: Easy to add new features without affecting existing ones
- **Maintainability**: Code is organized by business domain, not technical layer
- **Team Collaboration**: Multiple developers can work on different features simultaneously
- **Code Discovery**: Easy to find code related to a specific feature

## Root Structure

```
src/
├── features/              # Feature modules (business domains)
├── components/            # Reusable UI components
├── layouts/               # Page layouts
├── services/              # API and external services
├── stores/                # Global state (Zustand stores)
├── hooks/                 # Reusable custom hooks
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
├── config/                # Configuration files
├── i18n/                  # Internationalization
└── assets/                # Static assets
```

## Features Directory (`src/features/`)

Each feature is a self-contained module representing a business domain.

### Structure of a Feature

```
features/
└── products/
    ├── components/        # Feature-specific components
    │   ├── ProductCard.tsx
    │   ├── ProductList.tsx
    │   ├── ProductFilters.tsx
    │   └── ProductDetail.tsx
    │
    ├── hooks/             # Feature-specific hooks
    │   ├── useProducts.ts
    │   ├── useProductDetail.ts
    │   └── useProductFilters.ts
    │
    ├── stores/            # Feature-specific stores
    │   └── productStore.ts
    │
    ├── services/          # Feature-specific API calls
    │   └── productService.ts
    │
    ├── types/             # Feature-specific types
    │   └── product.types.ts
    │
    ├── utils/             # Feature-specific utilities
    │   └── productHelpers.ts
    │
    ├── pages/             # Feature pages
    │   ├── ProductListPage.tsx
    │   └── ProductDetailPage.tsx
    │
    └── index.ts           # Public API of the feature
```

### Feature Guidelines

1. **Keep features independent**: A feature should not directly import from another feature
2. **Use the `index.ts` file**: Export only what other features need to consume
3. **Shared code goes to root**: If multiple features need the same code, move it to the root level

### Example Features

#### `features/auth/`
Handles user authentication and authorization.

**Responsibilities:**
- Login/Register pages
- Auth forms and validation
- Auth state management
- Token management
- Protected route logic

**Key Files:**
```
auth/
├── components/
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   └── ForgotPasswordForm.tsx
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   └── ForgotPasswordPage.tsx
├── stores/
│   └── authStore.ts
├── services/
│   └── authService.ts
└── index.ts
```

#### `features/products/`
Manages product catalog and display.

**Responsibilities:**
- Product listing with filters
- Product search
- Product detail view
- Product categories

**Key Files:**
```
products/
├── components/
│   ├── ProductCard.tsx
│   ├── ProductList.tsx
│   ├── ProductFilters.tsx
│   └── ProductSearch.tsx
├── pages/
│   ├── ProductsPage.tsx
│   └── ProductDetailPage.tsx
├── hooks/
│   ├── useProducts.ts
│   └── useProductFilters.ts
├── stores/
│   └── productsStore.ts
└── index.ts
```

#### `features/cart/`
Shopping cart functionality.

**Responsibilities:**
- Add/remove items from cart
- Update quantities
- Cart persistence
- Cart calculations

**Key Files:**
```
cart/
├── components/
│   ├── CartDrawer.tsx
│   ├── CartItem.tsx
│   └── CartSummary.tsx
├── pages/
│   └── CartPage.tsx
├── stores/
│   └── cartStore.ts
├── services/
│   └── cartService.ts
└── index.ts
```

#### `features/checkout/`
Checkout process.

**Responsibilities:**
- Multi-step checkout flow
- Address management
- Payment method selection
- Order placement
- Order confirmation

**Key Files:**
```
checkout/
├── components/
│   ├── CheckoutSteps.tsx
│   ├── ShippingForm.tsx
│   ├── PaymentForm.tsx
│   └── OrderSummary.tsx
├── pages/
│   ├── CheckoutPage.tsx
│   └── OrderConfirmationPage.tsx
├── stores/
│   └── checkoutStore.ts
└── index.ts
```

#### `features/admin-dashboard/`
Admin functionality (protected).

**Responsibilities:**
- Dashboard analytics
- Product management (CRUD)
- Order management
- User management

**Key Files:**
```
admin-dashboard/
├── components/
│   ├── DashboardStats.tsx
│   ├── ProductTable.tsx
│   └── OrderTable.tsx
├── pages/
│   ├── DashboardPage.tsx
│   ├── ManageProductsPage.tsx
│   └── ManageOrdersPage.tsx
└── index.ts
```

## Components Directory (`src/components/`)

Reusable components shared across features.

### `components/ui/`
Generic UI components (design system).

```
ui/
├── Button.tsx
├── Input.tsx
├── Select.tsx
├── Modal.tsx
├── Card.tsx
├── Badge.tsx
├── Spinner.tsx
└── index.ts
```

### `components/shared/`
Shared business components.

```
shared/
├── Header.tsx
├── Footer.tsx
├── LanguageSwitcher.tsx
├── SearchBar.tsx
└── index.ts
```

## Services Directory (`src/services/`)

API and external service integrations.

```
services/
├── api.service.ts        # Base Axios instance
├── storage.service.ts    # localStorage/sessionStorage wrapper
└── analytics.service.ts  # Analytics integration
```

## Stores Directory (`src/stores/`)

Global state management with Zustand.

```
stores/
├── authStore.ts          # Global auth state
├── cartStore.ts          # Global cart state
├── uiStore.ts            # UI state (modals, drawers)
└── index.ts              # Export all stores
```

## Hooks Directory (`src/hooks/`)

Reusable custom React hooks.

```
hooks/
├── useAuth.ts            # Auth helper hook
├── useLocalStorage.ts    # localStorage hook
├── useDebounce.ts        # Debounce hook
├── useMediaQuery.ts      # Responsive hook
└── index.ts
```

## Types Directory (`src/types/`)

Global TypeScript type definitions.

```
types/
├── index.ts              # Main types (Product, Order, User, etc.)
├── api.types.ts          # API request/response types
└── common.types.ts       # Common utility types
```

## Utils Directory (`src/utils/`)

Utility and helper functions.

```
utils/
├── formatters.ts         # Format dates, currency, etc.
├── validators.ts         # Validation functions
├── constants.ts          # App-wide constants
└── helpers.ts            # General helpers
```

## Config Directory (`src/config/`)

Configuration files.

```
config/
├── api.config.ts         # API endpoints
├── theme.config.ts       # Theme configuration
└── routes.config.ts      # Route paths
```

## i18n Directory (`src/i18n/`)

Internationalization setup.

```
i18n/
├── config.ts             # i18next configuration
└── locales/
    ├── en/
    │   └── translation.json
    └── ar/
        └── translation.json
```

## Best Practices

### 1. Feature Independence
```typescript
// ❌ Bad - Direct import from another feature
import { ProductCard } from '../products/components/ProductCard';

// ✅ Good - Import from feature's public API
import { ProductCard } from '@/features/products';
```

### 2. Naming Conventions
- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useProducts.ts`)
- **Stores**: camelCase with `Store` suffix (e.g., `cartStore.ts`)
- **Services**: camelCase with `Service` suffix (e.g., `api.service.ts`)
- **Types**: PascalCase for interfaces/types (e.g., `Product`, `OrderStatus`)

### 3. File Organization
- One component per file
- Co-locate related files (component + styles + tests)
- Use `index.ts` for barrel exports

### 4. Import Aliases
Use path aliases for cleaner imports:

```typescript
// Instead of: import { Button } from '../../../components/ui/Button'
import { Button } from '@/components/ui/Button';
```

Configure in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

## Adding a New Feature

1. Create feature directory: `src/features/[feature-name]/`
2. Add subdirectories as needed: `components/`, `hooks/`, `stores/`, etc.
3. Create `index.ts` to export public API
4. Add routes to `App.tsx`
5. Update navigation in `Header.tsx`

## Conclusion

This structure provides a solid foundation for a scalable e-commerce application. As the project grows, maintain the separation of concerns and keep features independent.
