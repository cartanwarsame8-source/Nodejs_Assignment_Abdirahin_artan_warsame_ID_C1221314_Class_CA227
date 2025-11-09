const { MongoClient, ObjectId } = require('mongodb');

// 1. MongoDB URI & Client
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

// 2. Database & Collection
const dbName = 'students';
const collectionName = 'students_data';

async function runCRUD() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    // ==========================
    // CREATE
    // ==========================
    // Insert one student
    const student1 = { name: 'Abdirahin Artan Warsame', studentId: 'C1221314', age: 22, course: 'Node.js' };
    const insertOneResult = await collection.insertOne(student1);
    console.log('Inserted One:', insertOneResult.insertedId);

    // Insert many students
    const studentsArray = [
      { name: 'Ahmed Ali', studentId: 'C1221315', age: 23, course: 'MongoDB' },
      { name: 'Fatima Mohamed', studentId: 'C1221316', age: 21, course: 'Express.js' }
    ];
    const insertManyResult = await collection.insertMany(studentsArray);
    console.log('Inserted Many IDs:', insertManyResult.insertedIds);

    // ==========================
    // READ
    // ==========================
    const allStudents = await collection.find({}).toArray();
    console.log('All Students:', allStudents);

    // Find one student by studentId
    const student = await collection.findOne({ studentId: 'C1221314' });
    console.log('Found Student:', student);

    // ==========================
    // UPDATE
    // ==========================
    const updateResult = await collection.updateOne(
      { studentId: 'C1221314' },
      { $set: { age: 23 } }
    );
    console.log('Updated Count:', updateResult.modifiedCount);

    // ==========================
    // DELETE
    // ==========================
    const deleteResult = await collection.deleteOne({ studentId: 'C1221316' });
    console.log('Deleted Count:', deleteResult.deletedCount);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

// Run the CRUD operations
runCRUD();
