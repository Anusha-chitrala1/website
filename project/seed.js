import connectDB from './lib/mongodb/connection.js';
import Category from './models/Category.js';
import Product from './models/Product.js';

async function seedData() {
  try {
    await connectDB();
    
    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Sarees',
        slug: 'sarees',
        description: 'Traditional Indian sarees',
        isActive: true,
        displayOrder: 1
      },
      {
        name: 'Jewellery',
        slug: 'jewellery',
        description: 'Exquisite Indian jewellery',
        isActive: true,
        displayOrder: 2
      }
    ]);

    // Create products
    await Product.insertMany([
      {
        categoryId: categories[0]._id,
        name: 'Silk Saree',
        slug: 'silk-saree-1',
        description: 'Beautiful silk saree',
        basePrice: 5000,
        discountPercentage: 10,
        finalPrice: 4500,
        gstPercentage: 5,
        totalStock: 10,
        isActive: true,
        images: []
      },
      {
        categoryId: categories[1]._id,
        name: 'Gold Necklace',
        slug: 'gold-necklace-1',
        description: 'Traditional gold necklace',
        basePrice: 15000,
        discountPercentage: 5,
        finalPrice: 14250,
        gstPercentage: 3,
        totalStock: 5,
        isActive: true,
        images: []
      }
    ]);

    console.log('Seed data created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();