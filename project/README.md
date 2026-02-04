# Anuvarnika - Production-Ready E-Commerce Platform

A complete, scalable e-commerce website built with Next.js and Supabase for selling authentic Indian sarees and jewellery.

## Features

### Customer Features
- User authentication (signup, login, password reset)
- Browse products by category with search and filters
- Product detail pages with variants and reviews
- Shopping cart with real-time updates
- Wishlist management
- Multiple delivery address management
- Secure checkout with Razorpay and COD options
- Order tracking and history
- User profile management
- Contact and support system

### Admin Features
- Admin dashboard with analytics
- View all orders, users, and revenue
- Product and order management via Supabase Dashboard
- Support ticket management

### Technical Features
- Server-side rendering with Next.js 13 App Router
- PostgreSQL database with Supabase
- Row Level Security (RLS) for data protection
- JWT-based authentication
- Razorpay payment integration
- Real-time cart updates
- Responsive mobile-first design
- SEO optimized
- Production-ready architecture

## Tech Stack

- **Frontend**: Next.js 13, React 18, Tailwind CSS, shadcn/ui
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Payments**: Razorpay
- **Deployment**: Vercel/Netlify ready

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Database schema is pre-configured in migrations
4. Get your project URL and anon key from Settings > API

### 3. Configure Environment

Copy `.env.local` and add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### 4. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

### 5. Add Sample Data

See `SETUP_GUIDE.md` for SQL commands to add:
- Categories (Sarees, Jewellery)
- Sample products
- Banners

### 6. Create Admin User

1. Sign up through the website
2. Go to Supabase Dashboard > Table Editor > profiles
3. Change your role from 'USER' to 'ADMIN'

## Project Structure

```
├── app/                    # Next.js 13 App Router pages
│   ├── auth/              # Authentication pages
│   ├── products/          # Product listing and details
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── orders/            # Order management
│   ├── profile/           # User profile
│   ├── wishlist/          # Wishlist
│   ├── admin/             # Admin dashboard
│   └── contact/           # Contact page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── Navbar.js         # Navigation
│   └── Footer.js         # Footer
├── contexts/              # React contexts
│   ├── AuthContext.js    # Authentication state
│   └── CartContext.js    # Cart state
├── lib/                   # Utility functions
│   └── supabase/         # Supabase client
└── public/               # Static assets
```

## Database Schema

### Main Tables
- **profiles** - User profiles with role management
- **categories** - Product categories
- **products** - Product catalog with pricing
- **product_variants** - Size, color, fabric, weight variants
- **carts** - Shopping cart items
- **wishlists** - User wishlists
- **addresses** - Delivery addresses
- **orders** - Order records
- **order_items** - Order line items
- **payments** - Payment transactions
- **reviews** - Product reviews
- **banners** - Homepage banners
- **support_tickets** - Customer support

All tables include Row Level Security policies for data protection.

## Payment Integration

### Razorpay Setup
1. Create account at [razorpay.com](https://razorpay.com)
2. Get API keys from Dashboard > Settings > API Keys
3. Add keys to environment variables
4. Test with test cards before going live

### Supported Payment Methods
- Credit/Debit Cards
- UPI
- Net Banking
- Wallets
- Cash on Delivery

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Add environment variables in Vercel dashboard.

### Netlify

```bash
netlify deploy --prod
```

Configuration is already set in `netlify.toml`.

## Security

- Row Level Security on all database tables
- Secure password hashing via Supabase Auth
- JWT token-based authentication
- Razorpay signature verification
- HTTPS only in production
- Input validation and sanitization
- Protection against SQL injection, XSS, CSRF

## Documentation

See `SETUP_GUIDE.md` for detailed setup instructions including:
- Complete installation steps
- Database configuration
- Sample data insertion
- Admin user creation
- Payment setup
- Deployment guide
- Troubleshooting

## Support

For questions or issues:
- Email: support@anuvarnika.com
- Read the SETUP_GUIDE.md for detailed instructions

## License

Proprietary - Built for production use

---

**Made with ❤️ in India**
