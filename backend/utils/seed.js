const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { connectDB, disconnectDB } = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Rental = require('../models/Rental');
const MaintenanceRequest = require('../models/MaintenanceRequest');
const Cart = require('../models/Cart');
const { categoriesData, productsData } = require('./seedData');

dotenv.config();

const seedDatabase = async (silent = false) => {
  try {
    if (!silent) console.log('Clearing old collections...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
      Rental.deleteMany({}),
      MaintenanceRequest.deleteMany({}),
      Cart.deleteMany({})
    ]);

    if (!silent) console.log('Seeding Users...');
    const adminUser = await User.create({
      name: 'RentEase Admin',
      email: 'admin@rentease.com',
      password: 'AdminPassword123!',
      phone: '+91 98765 43210',
      role: 'admin',
      address: {
        street: 'Suite 404, Tech Park',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560100',
        country: 'India'
      }
    });

    const customerUser = await User.create({
      name: 'John Doe',
      email: 'john.doe@example.com',
      password: 'CustomerPass123!',
      phone: '+91 98111 22334',
      role: 'customer',
      address: {
        street: 'Flat 302, Green Glen Layout, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560103',
        country: 'India'
      }
    });

    const customerUser2 = await User.create({
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      password: 'CustomerPass123!',
      phone: '+91 98222 33445',
      role: 'customer',
      address: {
        street: 'B-14, Indiranagar 100ft Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560038',
        country: 'India'
      }
    });

    if (!silent) console.log('Seeding Categories...');
    const createdCategories = await Category.insertMany(categoriesData);
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.slug] = cat._id;
    });

    if (!silent) console.log('Seeding Products...');
    const productsToInsert = productsData.map(prod => {
      const { categorySlug, ...rest } = prod;
      return {
        ...rest,
        category: categoryMap[categorySlug]
      };
    });
    const createdProducts = await Product.insertMany(productsToInsert);

    if (!silent) console.log('Seeding Initial Orders & Rentals for Demo Analytics...');
    // Create an initial completed order for customerUser
    const sampleProduct1 = createdProducts[0]; // Queen Bed
    const sampleProduct2 = createdProducts[2]; // 3-Seater Sofa
    const sampleProduct3 = createdProducts[9]; // Samsung Refrigerator

    const orderDate1 = new Date();
    orderDate1.setDate(orderDate1.getDate() - 45); // 45 days ago

    const sampleOrder1 = await Order.create({
      orderNumber: 'RE-2026-1001',
      user: customerUser._id,
      items: [
        {
          product: sampleProduct1._id,
          productName: sampleProduct1.name,
          productImage: sampleProduct1.images[0],
          monthlyRent: sampleProduct1.durationPricing[6],
          securityDeposit: sampleProduct1.securityDeposit,
          duration: 6,
          quantity: 1
        },
        {
          product: sampleProduct2._id,
          productName: sampleProduct2.name,
          productImage: sampleProduct2.images[0],
          monthlyRent: sampleProduct2.durationPricing[6],
          securityDeposit: sampleProduct2.securityDeposit,
          duration: 6,
          quantity: 1
        }
      ],
      shippingAddress: {
        fullName: customerUser.name,
        phone: customerUser.phone,
        streetAddress: customerUser.address.street,
        city: customerUser.address.city,
        state: customerUser.address.state,
        postalCode: customerUser.address.postalCode,
        deliveryDate: new Date(orderDate1.getTime() + 2 * 86400000)
      },
      totalMonthlyRent: sampleProduct1.durationPricing[6] + sampleProduct2.durationPricing[6],
      totalSecurityDeposit: sampleProduct1.securityDeposit + sampleProduct2.securityDeposit,
      totalPayableAmount: (sampleProduct1.durationPricing[6] + sampleProduct2.durationPricing[6]) + (sampleProduct1.securityDeposit + sampleProduct2.securityDeposit),
      paymentMethod: 'pay_on_delivery',
      paymentStatus: 'paid',
      orderStatus: 'delivered',
      createdAt: orderDate1
    });

    // Create 2 Active Rentals from sampleOrder1
    const rentalEndDate1 = new Date(orderDate1);
    rentalEndDate1.setMonth(rentalEndDate1.getMonth() + 6);

    const rental1 = await Rental.create({
      order: sampleOrder1._id,
      user: customerUser._id,
      product: sampleProduct1._id,
      productName: sampleProduct1.name,
      productImage: sampleProduct1.images[0],
      duration: 6,
      monthlyRent: sampleProduct1.durationPricing[6],
      securityDeposit: sampleProduct1.securityDeposit,
      startDate: orderDate1,
      endDate: rentalEndDate1,
      status: 'active',
      nextBillingDate: new Date(Date.now() + 15 * 86400000)
    });

    const rental2 = await Rental.create({
      order: sampleOrder1._id,
      user: customerUser._id,
      product: sampleProduct2._id,
      productName: sampleProduct2.name,
      productImage: sampleProduct2.images[0],
      duration: 6,
      monthlyRent: sampleProduct2.durationPricing[6],
      securityDeposit: sampleProduct2.securityDeposit,
      startDate: orderDate1,
      endDate: rentalEndDate1,
      status: 'active',
      nextBillingDate: new Date(Date.now() + 15 * 86400000)
    });

    // Create an order for customer 2
    const orderDate2 = new Date();
    orderDate2.setDate(orderDate2.getDate() - 10);
    const sampleOrder2 = await Order.create({
      orderNumber: 'RE-2026-1002',
      user: customerUser2._id,
      items: [
        {
          product: sampleProduct3._id,
          productName: sampleProduct3.name,
          productImage: sampleProduct3.images[0],
          monthlyRent: sampleProduct3.durationPricing[12],
          securityDeposit: sampleProduct3.securityDeposit,
          duration: 12,
          quantity: 1
        }
      ],
      shippingAddress: {
        fullName: customerUser2.name,
        phone: customerUser2.phone,
        streetAddress: customerUser2.address.street,
        city: customerUser2.address.city,
        state: customerUser2.address.state,
        postalCode: customerUser2.address.postalCode,
        deliveryDate: new Date(orderDate2.getTime() + 2 * 86400000)
      },
      totalMonthlyRent: sampleProduct3.durationPricing[12],
      totalSecurityDeposit: sampleProduct3.securityDeposit,
      totalPayableAmount: sampleProduct3.durationPricing[12] + sampleProduct3.securityDeposit,
      paymentMethod: 'online_card_test',
      paymentStatus: 'paid',
      orderStatus: 'delivered',
      createdAt: orderDate2
    });

    const rentalEndDate2 = new Date(orderDate2);
    rentalEndDate2.setMonth(rentalEndDate2.getMonth() + 12);

    const rental3 = await Rental.create({
      order: sampleOrder2._id,
      user: customerUser2._id,
      product: sampleProduct3._id,
      productName: sampleProduct3.name,
      productImage: sampleProduct3.images[0],
      duration: 12,
      monthlyRent: sampleProduct3.durationPricing[12],
      securityDeposit: sampleProduct3.securityDeposit,
      startDate: orderDate2,
      endDate: rentalEndDate2,
      status: 'active',
      nextBillingDate: new Date(Date.now() + 20 * 86400000)
    });

    // Create a maintenance request on rental 1
    await MaintenanceRequest.create({
      rental: rental1._id,
      user: customerUser._id,
      product: sampleProduct1._id,
      issueType: 'inspection',
      description: 'Scheduled complimentary 3-month bed frame inspection & tightening checkup.',
      urgency: 'low',
      preferredSlot: 'Saturday morning 11:00 AM',
      status: 'open',
      resolutionNotes: 'Technician assigned for routine quarterly check.'
    });

    if (!silent) {
      console.log('Database seeded successfully!');
      console.log('--------------------------------------------------');
      console.log('Admin Account:    admin@rentease.com / AdminPassword123!');
      console.log('Customer Account: john.doe@example.com / CustomerPass123!');
      console.log('Customer Account: priya.sharma@example.com / CustomerPass123!');
      console.log(`Categories:       ${createdCategories.length}`);
      console.log(`Products:         ${createdProducts.length}`);
      console.log('--------------------------------------------------');
    }

    return { adminUser, customerUser, createdCategories, createdProducts };
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

// If run directly from CLI
if (require.main === module) {
  (async () => {
    await connectDB();
    await seedDatabase();
    await disconnectDB();
    process.exit(0);
  })();
}

module.exports = seedDatabase;
