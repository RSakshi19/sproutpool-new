#!/usr/bin/env node

const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb://localhost:27017';
const DB_NAME = 'sproutpool-db';

async function checkMongoDBConnection() {
  console.log('\n========================================');
  console.log('SproutPool - MongoDB Connection Check');
  console.log('========================================\n');

  try {
    const client = new MongoClient(MONGODB_URI, { 
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });

    console.log('Attempting to connect to MongoDB...');
    console.log(`URI: ${MONGODB_URI}`);
    console.log(`Database: ${DB_NAME}\n`);

    await client.connect();
    console.log('✓ Successfully connected to MongoDB!\n');

    // Check if database exists
    const admin = client.db('admin');
    const { databases } = await admin.admin().listDatabases();
    const dbExists = databases.some(db => db.name === DB_NAME);

    if (dbExists) {
      console.log(`✓ Database "${DB_NAME}" already exists\n`);
    } else {
      console.log(`ℹ Database "${DB_NAME}" will be created when you register the first student\n`);
    }

    // List all collections in sproutpool-db
    const db = client.db(DB_NAME);
    const collections = await db.listCollections().toArray();
    
    if (collections.length > 0) {
      console.log('Collections in database:');
      collections.forEach(col => {
        console.log(`  - ${col.name}`);
      });
      console.log();
    }

    console.log('✓ MongoDB is ready for use!\n');
    console.log('You can now run: npm run dev\n');

    await client.close();
    process.exit(0);
  } catch (error) {
    console.error('\n✗ MongoDB Connection Failed!\n');
    console.error('Error:', error.message);
    console.error('\nPlease ensure MongoDB is running:');
    console.error('  1. Install MongoDB Community Server from:');
    console.error('     https://www.mongodb.com/try/download/community');
    console.error('  2. Start MongoDB service');
    console.error('  3. Run this check again\n');
    process.exit(1);
  }
}

checkMongoDBConnection();
