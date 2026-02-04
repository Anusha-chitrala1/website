const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/anuvarnika';

// Simple schemas for seeding
const categorySchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  isActive: { type: Boolean, default: true },
  displayOrder: { type: Number, default: 0 }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  categoryId: String,
  name: String,
  slug: String,
  description: String,
  basePrice: Number,
  discountPercentage: { type: Number, default: 0 },
  finalPrice: Number,
  gstPercentage: { type: Number, default: 0 },
  totalStock: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  images: [String]
}, { timestamps: true });

const Category = mongoose.model('Category', categorySchema);
const Product = mongoose.model('Product', productSchema);

async function seedDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Sarees',
        slug: 'sarees',
        description: 'Traditional Indian sarees in various fabrics and designs',
        isActive: true,
        displayOrder: 1
      },
      {
        name: 'Jewellery',
        slug: 'jewellery',
        description: 'Exquisite traditional and contemporary jewellery',
        isActive: true,
        displayOrder: 2
      }
    ]);

    console.log('✅ Categories created:', categories.length);

    // Create sample products
    const products = await Product.insertMany([
      {
        categoryId: categories[0]._id.toString(),
        name: 'Silk Banarasi Saree',
        slug: 'silk-banarasi-saree',
        description: 'Beautiful handwoven Banarasi silk saree with intricate gold work',
        basePrice: 5999,
        discountPercentage: 10,
        finalPrice: 5399,
        gstPercentage: 5,
        totalStock: 25,
        isActive: true,
        images: []
      },
      {
        categoryId: categories[0]._id.toString(),
        name: 'Cotton Handloom Saree',
        slug: 'cotton-handloom-saree',
        description: 'Comfortable cotton handloom saree perfect for daily wear',
        basePrice: 2999,
        discountPercentage: 5,
        finalPrice: 2849,
        gstPercentage: 5,
        totalStock: 40,
        isActive: true,
        images: []
      },
      {
        categoryId: categories[1]._id.toString(),
        name: 'Gold Plated Necklace Set',
        slug: 'gold-plated-necklace-set',
        description: 'Elegant gold plated necklace with matching earrings',
        basePrice: 2999,
        discountPercentage: 15,
        finalPrice: 2549,
        gstPercentage: 3,
        totalStock: 15,
        isActive: true,
        images: []
      },
      {
        categoryId: categories[1]._id.toString(),
        name: 'Silver Temple Jewelry',
        slug: 'silver-temple-jewelry',
        description: 'Traditional silver temple jewelry set with intricate designs',
        basePrice: 4999,
        discountPercentage: 20,
        finalPrice: 3999,
        gstPercentage: 3,
        totalStock: 10,
        isActive: true,
        images: []
      }
    ]);

    console.log('✅ Products created:', products.length);

    await mongoose.disconnect();
    console.log('🎉 Database seeded successfully!');
    console.log('📊 Summary:');
    console.log(`   - Categories: ${categories.length}`);
    console.log(`   - Products: ${products.length}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();