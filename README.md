# 🛍️ LuxeStore - Premium E-Commerce Platform

A stunning, modern e-commerce application built with Next.js 15, TypeScript, Tailwind CSS, and cutting-edge technologies. Features beautiful animations, dark/light theme support, role-based authentication, and integrated payment processing.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## ✨ Features

### 🎨 Beautiful UI/UX
- **Stunning Design**: Modern, responsive design with smooth animations using Framer Motion
- **Dark/Light Theme**: Fully functional theme switcher with persistent preferences
- **Glass Morphism**: Beautiful glass effects and gradient backgrounds
- **Micro-interactions**: Hover effects, transitions, and delightful user interactions

### 🔐 Authentication & Authorization
- **NextAuth Integration**: Secure authentication with credentials provider
- **Role-based Access**: User and Admin roles with protected routes
- **Session Management**: Persistent sessions with JWT tokens

### 🛒 Shopping Experience
- **Product Catalog**: Beautiful product cards with images, pricing, and stock status
- **Product Details**: Comprehensive product pages with image galleries and specifications
- **Shopping Cart**: Real-time cart updates with quantity management
- **Wishlist**: Save favorite products for later

### 💳 Payment Integration
- **Stripe Integration**: Secure payment processing (ready for integration)
- **Checkout Flow**: Multi-step checkout with shipping information
- **Order Management**: Track order status and history

### 👨‍💼 Admin Dashboard
- **Dashboard Analytics**: Revenue, orders, products, and user statistics
- **Product Management**: CRUD operations for products
- **Order Management**: View and update order statuses
- **User Management**: Manage customers and administrators

### 🚀 Technical Features
- **Server Components**: Optimized performance with React Server Components
- **API Routes**: RESTful API endpoints for all operations
- **Database**: PostgreSQL with Prisma ORM
- **State Management**: Zustand for client-side state
- **Type Safety**: Full TypeScript coverage
- **Responsive**: Mobile-first design that works on all devices

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Payment**: Stripe
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-commerce-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

   # NextAuth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   # Generate with: openssl rand -base64 32

   # Stripe (Optional - for payment processing)
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Run migrations
   npx prisma migrate dev --name init

   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

### PostgreSQL Setup (Local)

1. Install PostgreSQL
2. Create a new database:
   ```sql
   CREATE DATABASE ecommerce;
   ```
3. Update the `DATABASE_URL` in your `.env` file

### Alternative: Use Supabase (Free PostgreSQL)

1. Sign up at [supabase.com](https://supabase.com)
2. Create a new project
3. Get your connection string from Settings > Database
4. Update `DATABASE_URL` in `.env`

## 🔑 Creating Admin User

After running migrations, create an admin user manually in your database:

```sql
INSERT INTO "User" (id, name, email, password, role)
VALUES (
  'admin-id',
  'Admin',
  'admin@luxestore.com',
  '$2a$10$hashedPasswordHere', -- Use bcrypt to hash 'admin123'
  'ADMIN'
);
```

Or use Prisma Studio:
```bash
npx prisma studio
```

## 📁 Project Structure

```
e-commerce-template/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   ├── products/          # Product CRUD
│   │   └── orders/            # Order management
│   ├── components/            # React components
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Layout components
│   │   └── home/             # Home page components
│   ├── context/              # React contexts
│   ├── lib/                  # Utilities & configurations
│   ├── types/                # TypeScript types
│   ├── products/             # Product pages
│   ├── cart/                 # Shopping cart
│   ├── checkout/             # Checkout flow
│   ├── admin/                # Admin dashboard
│   └── login/                # Authentication pages
├── prisma/
│   └── schema.prisma         # Database schema
└── public/                   # Static assets
```

## 🎨 Customization

### Theme Colors

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96.1%;
  /* ... more colors */
}
```

### Branding

Update the brand name in:
- `app/components/layout/Header.tsx`
- `app/components/layout/Footer.tsx`
- `app/layout.tsx` (metadata)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean
- AWS

## 📝 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

## 🎯 Roadmap

- [ ] Email notifications
- [ ] Advanced search & filters
- [ ] Product reviews & ratings
- [ ] Inventory management
- [ ] Analytics dashboard
- [ ] Multi-currency support
- [ ] Social authentication (Google, GitHub)
- [ ] PWA support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 💖 Acknowledgments

- Design inspiration from modern e-commerce platforms
- Icons by [Lucide](https://lucide.dev)
- Images from [Unsplash](https://unsplash.com)

---

Built with ❤️ using Next.js and TypeScript
