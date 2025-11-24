const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';

async function seed() {
  console.log('🌱 Seeding Amazon Clone Platform...\n');

  try {
    // Register admin user
    console.log('1. Creating admin user...');
    const adminResponse = await axios.post(`${API_BASE}/auth/register`, {
      email: 'admin@amazon.com',
      password: 'admin123',
      roles: ['ADMIN'],
    });
    console.log('✅ Admin user created:', adminResponse.data.user.email);

    // Register customer user
    console.log('\n2. Creating customer user...');
    const customerResponse = await axios.post(`${API_BASE}/auth/register`, {
      email: 'customer@amazon.com',
      password: 'customer123',
      roles: ['CUSTOMER'],
    });
    console.log('✅ Customer user created:', customerResponse.data.user.email);

    // Login as admin
    console.log('\n3. Logging in as admin...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@amazon.com',
      password: 'admin123',
    });
    const token = loginResponse.data.token;
    console.log('✅ Logged in successfully');

    // Create products
    console.log('\n4. Creating products...');
    const products = [
      {
        name: 'Laptop Pro 15',
        description: 'High-performance laptop with 16GB RAM and 512GB SSD',
        price: 1299.99,
        category: 'Electronics',
        tags: ['laptop', 'computer', 'tech'],
        stock: 50,
        sku: 'LAP-001',
      },
      {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with long battery life',
        price: 29.99,
        category: 'Electronics',
        tags: ['mouse', 'accessories'],
        stock: 200,
        sku: 'MOU-001',
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical keyboard with Cherry MX switches',
        price: 149.99,
        category: 'Electronics',
        tags: ['keyboard', 'gaming'],
        stock: 75,
        sku: 'KEY-001',
      },
    ];

    for (const product of products) {
      try {
        await axios.post(`${API_BASE}/products`, product, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log(`✅ Created product: ${product.name}`);
      } catch (error) {
        console.log(`⚠️  Failed to create product ${product.name}:`, error.message);
      }
    }

    console.log('\n✅ Seeding completed!');
    console.log('\n📋 Test Credentials:');
    console.log('  Admin: admin@amazon.com / admin123');
    console.log('  Customer: customer@amazon.com / customer123');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

// Wait for services to be ready
setTimeout(() => {
  seed();
}, 10000);

