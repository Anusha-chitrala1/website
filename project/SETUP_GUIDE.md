# Anuvarnika E-Commerce Website - Setup Guide

## Overview

Anuvarnika is a production-ready e-commerce website built with Next.js and Supabase, featuring:
- User authentication (signup, login, password reset)
- Product catalog with categories, search, and filters
- Shopping cart and wishlist
- Secure checkout with Razorpay/COD
- Order management and tracking
- User profiles and addresses
- Admin dashboard
- Contact and support system

## Tech Stack

**Frontend:**
- Next.js 13 (App Router)
- React 18
- Tailwind CSS
- shadcn/ui Components
- Lucide Icons

**Backend:**
- Supabase (PostgreSQL database)
- Supabase Auth (Email/Phone authentication)
- Row Level Security (RLS)
- Edge Functions (for payment processing)

**Payments:**
- Razorpay (Online payments)
- Cash on Delivery (COD)

## Prerequisites

1. Node.js 18+ installed
2. npm or yarn package manager
3. Supabase account (free tier works)
4. Razorpay account (for payments)

## Installation Steps

### 1. Clone and Install Dependencies

```bash
cd /tmp/cc-agent/61986291/project
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. The database schema is already applied via migration
3. Get your project credentials:
   - Go to Project Settings > API
   - Copy the `Project URL` and `anon/public` API key

### 3. Configure Environment Variables

Update `.env.local` with your credentials:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Razorpay Configuration
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Site Configuration
NEXT_PUBLIC_BRAND_NAME=Anuvarnika
NEXT_PUBLIC_SUPPORT_EMAIL=support@anuvarnika.com
NEXT_PUBLIC_SUPPORT_PHONE=+91-XXXXXXXXXX
```

### 4. Set Up Razorpay

1. Sign up at [razorpay.com](https://razorpay.com)
2. Go to Settings > API Keys
3. Generate Test/Live API keys
4. Add keys to `.env.local`

### 5. Create Admin User

1. Sign up through the website
2. Go to Supabase Dashboard > Table Editor > profiles
3. Find your user record and change `role` from 'USER' to 'ADMIN'

### 6. Add Initial Data

#### Categories

Go to Supabase Dashboard > Table Editor > categories, add:

```sql
INSERT INTO categories (name, slug, description, is_active, display_order) VALUES
('Sarees', 'sarees', 'Authentic Indian sarees', true, 1),
('Jewellery', 'jewellery', 'Exquisite traditional jewellery', true, 2);
```

#### Sample Products

```sql
-- Insert a sample saree
INSERT INTO products (
  category_id,
  name,
  slug,
  description,
  base_price,
  discount_percentage,
  final_price,
  gst_percentage,
  total_stock,
  is_active
) VALUES (
  (SELECT id FROM categories WHERE slug = 'sarees'),
  'Banarasi Silk Saree',
  'banarasi-silk-saree',
  'Beautiful handwoven Banarasi silk saree with intricate gold zari work',
  8999.00,
  10,
  8099.10,
  18,
  15,
  true
);

-- Insert a sample jewellery item
INSERT INTO products (
  category_id,
  name,
  slug,
  description,
  base_price,
  discount_percentage,
  final_price,
  gst_percentage,
  total_stock,
  is_active
) VALUES (
  (SELECT id FROM categories WHERE slug = 'jewellery'),
  'Gold Plated Necklace Set',
  'gold-plated-necklace-set',
  'Elegant gold-plated necklace with matching earrings',
  2499.00,
  15,
  2124.15,
  3,
  25,
  true
);
```

#### Sample Banners

```sql
INSERT INTO banners (title, image_url, link_url, display_order, is_active) VALUES
('New Arrivals', 'https://images.pexels.com/photos/example.jpg', '/products', 1, true),
('Special Offer', 'https://images.pexels.com/photos/example.jpg', '/products?category=sarees', 2, true);
```

## Running the Application

### Development Mode

```bash
npm run dev
```

Visit: `http://localhost:3000`

### Production Build

```bash
npm run build
npm run start
```

## Database Schema

The application uses the following main tables:

- **profiles** - Extended user information
- **categories** - Product categories (Sarees, Jewellery)
- **products** - Product catalog
- **product_variants** - Product variations (size, color, fabric, weight)
- **carts** - Shopping cart items
- **wishlists** - User wishlists
- **addresses** - Delivery addresses
- **orders** - Customer orders
- **order_items** - Order line items
- **payments** - Payment transactions
- **reviews** - Product reviews
- **banners** - Homepage banners
- **support_tickets** - Customer support queries

All tables have Row Level Security (RLS) enabled for data protection.

## Key Features

### User Features
- ✅ Email/password authentication
- ✅ Profile management
- ✅ Browse products by category
- ✅ Search and filter products
- ✅ Add to cart and wishlist
- ✅ Manage multiple addresses
- ✅ Secure checkout (Razorpay/COD)
- ✅ Order tracking
- ✅ Product reviews
- ✅ Contact support

### Admin Features
- ✅ Dashboard with analytics
- ✅ View all orders and users
- ✅ Manage products via Supabase Dashboard
- ✅ Manage categories via Supabase Dashboard
- ✅ View support tickets

## Security Features

1. **Row Level Security (RLS)** - All database tables are protected
2. **Password Hashing** - Supabase handles secure password storage
3. **JWT Tokens** - Automatic session management
4. **Payment Verification** - Razorpay signature verification
5. **Input Validation** - Client and server-side validation
6. **HTTPS Only** - Secure connections in production

## Payment Integration

### Razorpay Setup

1. Test Mode:
   - Use test API keys during development
   - Use test cards for payment testing
   - Test Card: 4111 1111 1111 1111

2. Live Mode:
   - Complete KYC verification
   - Switch to live API keys
   - Configure webhooks for payment confirmations

### Cash on Delivery

- Available for all orders
- No payment gateway fees
- Order confirmation sent immediately

## Email Configuration

Supabase handles authentication emails automatically:
- Email verification
- Password reset
- Email confirmation

To customize email templates:
1. Go to Supabase Dashboard > Authentication > Email Templates
2. Customize templates with your branding

## Deployment

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

### Option 2: Netlify

```bash
# netlify.toml is already configured
netlify deploy --prod
```

### Option 3: Self-hosted

```bash
# Build the application
npm run build

# Start production server
npm run start
```

## Environment-Specific Configuration

### Development
- Use test Razorpay keys
- Use Supabase test project
- Enable detailed error logging

### Production
- Use live Razorpay keys
- Use production Supabase project
- Disable debug logs
- Set up monitoring (Sentry, LogRocket)
- Configure CDN for images
- Enable caching

## Troubleshooting

### Common Issues

1. **Build Errors**
   ```bash
   # Clear cache and reinstall
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **Database Connection Issues**
   - Verify Supabase URL and keys
   - Check RLS policies
   - Ensure migrations are applied

3. **Payment Failures**
   - Verify Razorpay keys
   - Check webhook configuration
   - Test with test cards first

4. **Authentication Issues**
   - Confirm email settings in Supabase
   - Check redirect URLs
   - Verify JWT secret

## Support and Maintenance

### Regular Tasks
- Monitor order flow
- Check payment reconciliation
- Review customer support tickets
- Update product inventory
- Backup database regularly

### Monitoring
- Set up Supabase alerts
- Monitor Razorpay dashboard
- Track user analytics
- Review error logs

## Next Steps

1. **Add Product Images**
   - Use Supabase Storage or CloudinaryUpload product images
   - Update product records with image URLs

2. **Customize Design**
   - Update colors in `tailwind.config.ts`
   - Modify components as needed
   - Add your brand logo

3. **Enhanced Admin Panel**
   - Build full CRUD for products
   - Add order management UI
   - Implement analytics dashboard

4. **Marketing Features**
   - Add promotional codes/coupons
   - Implement referral system
   - Create email campaigns

5. **Advanced Features**
   - Product recommendations
   - Advanced search with filters
   - Social media integration
   - Mobile app

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Razorpay Documentation](https://razorpay.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

This project is built for production use. Customize as needed for your business requirements.

## Contact

For technical support or questions:
- Email: support@anuvarnika.com
- Website: https://anuvarnika.com

---

**Built with ❤️ in India**
