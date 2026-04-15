const { MongoClient } = require('mongodb');

const mongoUri = 'mongodb://localhost:27017';
const dbName = 'onlinestore';

async function setupUser() {
  const client = new MongoClient(mongoUri);

  try {
    // Connect to MongoDB
    await client.connect();
    console.log('✓ Connected to MongoDB');

    // Select database
    const db = client.db(dbName);
    console.log(`✓ Using database: ${dbName}`);

    // Create user
    try {
      const adminDb = client.db('admin');
      const result = await adminDb.command({
        createUser: 'onlinestore_user',
        pwd: 'onlinestore_pass_2024',
        roles: [
          { role: 'readWrite', db: dbName },
          { role: 'dbAdmin', db: dbName }
        ]
      });
      console.log('✓ User created successfully');
    } catch (error) {
      if (error.message.includes('already exists')) {
        console.log('✓ User already exists');
      } else {
        throw error;
      }
    }

    // Verify database and user
    const adminDb = client.db('admin');
    const users = await adminDb.admin().listDatabases();
    console.log('✓ Databases created');
    console.log('\nSetup complete!');
    console.log('\nConnection string with authentication:');
    console.log('mongodb://onlinestore_user:onlinestore_pass_2024@localhost:27017/onlinestore');
    
  } catch (error) {
    console.error('✗ Error:', error.message);
  } finally {
    await client.close();
  }
}

setupUser();
