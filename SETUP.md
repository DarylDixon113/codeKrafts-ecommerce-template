# Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Database

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL, then:
createdb ecommerce
```

**Option B: Supabase (Free Cloud PostgreSQL)**
1. Go to [supabase.com](https://supabase.com)
2. Create account and new project
3. Copy connection string from Settings > Database

### 3. Environment Variables

Create `.env` file:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run: openssl rand -base64 32"
```

### 4. Initialize Database
```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Run Development Server
```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

## 👤 Default Credentials

### Admin Account
- Email: `admin@luxestore.com`
- Password: `admin123`

### User Account  
- Email: `user@example.com`
- Password: `user123`

## 🎨 Key Features to Test

1. **Theme Toggle** - Click moon/sun icon in header
2. **Shopping Cart** - Add products and manage quantities
3. **Admin Dashboard** - Login as admin and visit `/admin`
4. **Product Details** - Click any product for detailed view
5. **Checkout Flow** - Add items to cart and proceed to checkout

## 🛠️ Common Issues

### "Module not found" errors
```bash
npm install
npx prisma generate
```

### Database connection errors
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`
- Try: `npx prisma studio` to test connection

### Theme not working
- Clear browser cache
- Check browser console for errors

## 📚 Next Steps

1. Customize colors in `app/globals.css`
2. Update brand name in components
3. Add your own product images
4. Configure Stripe for payments
5. Deploy to Vercel

## 🔗 Useful Commands

```bash
# Database
npx prisma studio          # Database GUI
npx prisma migrate dev     # Create migration
npx prisma db seed         # Seed database

# Development
npm run dev                # Start dev server
npm run build              # Production build
npm run start              # Start production server

# Prisma
npx prisma generate        # Generate client
npx prisma format          # Format schema
```

## 💡 Tips

- Use Prisma Studio (`npx prisma studio`) to view/edit database
- Check `.env.example` for all environment variables
- Enable Stripe test mode for development
- Use the seed script to reset demo data

## 📞 Need Help?

Check the main README.md for detailed documentation.

