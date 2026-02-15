# Modest Fashion E-Commerce Platform

A professional, scalable e-commerce frontend for a modest fashion brand built with modern technologies.

## 🚀 Tech Stack

- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Internationalization**: i18next (AR/EN with RTL/LTR support)
- **HTTP Client**: Axios
- **Routing**: React Router DOM

## 📁 Folder Structure

```
src/
├── features/              # Feature-based modules
│   ├── auth/             # Authentication feature
│   ├── products/         # Products feature
│   ├── cart/             # Shopping cart feature
│   ├── checkout/         # Checkout process feature
│   └── admin-dashboard/  # Admin dashboard feature
│
├── components/           # Reusable components
│   ├── ui/              # UI components (buttons, inputs, etc.)
│   └── shared/          # Shared components (Header, Footer, etc.)
│
├── layouts/             # Layout components
│   └── MainLayout.tsx   # Main layout with RTL/LTR support
│
├── services/            # API services
│   └── api.service.ts   # Base API service with Axios
│
├── stores/              # Zustand stores (global state)
│
├── hooks/               # Custom React hooks
│
├── types/               # TypeScript type definitions
│   └── index.ts         # Product, Order, and other interfaces
│
├── utils/               # Utility functions
│
├── config/              # Configuration files
│   └── api.config.ts    # API endpoints configuration
│
├── i18n/                # Internationalization
│   ├── config.ts        # i18next configuration
│   └── locales/         # Translation files
│       ├── en/          # English translations
│       └── ar/          # Arabic translations
│
├── assets/              # Static assets
│   ├── images/          # Images
│   └── fonts/           # Fonts
│
├── App.tsx              # Main App component
├── main.tsx             # Entry point
└── index.css            # Global styles with Tailwind
```

## 🎨 Design Theme

The application features a professional soft nude/pastel color palette specifically designed for a modest fashion brand:

- **Primary Colors**: Soft nude tones (#bfa094, #d2bab0, etc.)
- **Secondary Colors**: Gentle rose/mauve shades
- **Accent Colors**: Warm peachy tones
- **Neutral Colors**: Clean grays for text and backgrounds

## 🌍 Internationalization

The app supports both English and Arabic with automatic RTL/LTR layout switching:

- **English (LTR)**: Left-to-right layout
- **Arabic (RTL)**: Right-to-left layout with Arabic fonts (Cairo, Tajawal, Amiri)

The layout automatically adjusts when the user switches languages.

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### API Service

The base API service is pre-configured with:
- Automatic authentication token handling
- Request/response interceptors
- Token refresh mechanism
- Language header injection
- Comprehensive error handling

## 📦 TypeScript Interfaces

Comprehensive type definitions are available in `src/types/index.ts`:

- **Product**: Full product information with bilingual support
- **Order**: Complete order structure with payment and shipping details
- **User**: User profile and authentication
- **Cart**: Shopping cart items
- And more...

## 🏗️ Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🎯 Next Steps

### Feature Development

1. **Authentication Feature** (`features/auth/`)
   - Login page
   - Registration page
   - Password reset
   - Auth store (Zustand)

2. **Products Feature** (`features/products/`)
   - Product listing page
   - Product detail page
   - Product filters
   - Product search
   - Products store

3. **Cart Feature** (`features/cart/`)
   - Cart page
   - Cart drawer/modal
   - Cart store

4. **Checkout Feature** (`features/checkout/`)
   - Checkout steps
   - Address form
   - Payment selection
   - Order confirmation

5. **Admin Dashboard** (`features/admin-dashboard/`)
   - Dashboard overview
   - Manage products
   - Manage orders
   - Manage users

### State Management with Zustand

Example cart store (`src/stores/cartStore.ts`):

```typescript
import { create } from 'zustand';
import { CartItem } from '../types';

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ 
    items: [...state.items, item] 
  })),
  removeItem: (id) => set((state) => ({ 
    items: state.items.filter(item => item.id !== id) 
  })),
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map(item => 
      item.id === id ? { ...item, quantity } : item
    )
  })),
  clearCart: () => set({ items: [] }),
}));
```

### API Integration Example

```typescript
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api.service';
import { API_CONFIG } from '../config/api.config';
import { Product } from '../types';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await apiService.get<Product[]>(
        API_CONFIG.ENDPOINTS.PRODUCTS
      );
      return response.data;
    },
  });
};
```

## 🎨 Tailwind Customization

Custom classes are available:
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-outline`
- `.input`
- `.card`, `.card-hover`
- `.text-gradient`

## 📱 Responsive Design

The application is fully responsive with Tailwind's mobile-first approach.

## ♿ Accessibility

- Semantic HTML
- ARIA labels
- Keyboard navigation support
- Focus visible indicators

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ for Modest Fashion**
