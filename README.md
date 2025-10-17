# README.md

# E-Commerce Store

A modern, responsive e-commerce product catalog built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Features

- ✅ **Homepage with Product Listing** - Browse 6+ products with responsive grid layout
- ✅ **Client-Side Filtering** - Filter products by category without page reload
- ✅ **Product Detail Pages** - Dynamic routing with product information and images
- ✅ **Shopping Cart** - Add/remove items, update quantities, animated cart badge
- ✅ **Responsive Design** - 3-column desktop, 2-column tablet, 1-column mobile
- ✅ **Image Optimization** - Next.js Image component for performance
- ✅ **Cart Context** - Global state management using React Context
- ✅ **Smooth Animations** - Hover effects, transitions, and button animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository:**

```bash
git clone <your-repo-url>
cd ecommerce
```

2. **Install dependencies:**

```bash
npm install
# or
yarn install
```

3. **Add product images:**
   Create the `public/images/` directory and add product images:

- handbag1.jpg, handbag2.jpg
- backpack1.jpg, backpack2.jpg
- sunglasses1.jpg, sunglasses2.jpg
- scarf1.jpg, scarf2.jpg
- shoes1.jpg, shoes2.jpg
- boots1.jpg, boots2.jpg

4. **Run the development server:**

```bash
npm run dev
# or
yarn dev
```

5. **Open in browser:**
   Navigate to http://localhost:3000

## 📋 Usage

### Homepage (/)

- Browse all products or filter by category
- Click on any product card to view details
- Observe responsive grid layout

### Product Detail Page (/products/[id])

- View product images and full details
- Click "Add to Cart" button to add item to cart
- See animated confirmation

### Shopping Cart

- Click the floating cart button (bottom-right)
- View all cart items with quantities
- Adjust quantities or remove items
- See total price calculation

## 🛠 Available Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```
