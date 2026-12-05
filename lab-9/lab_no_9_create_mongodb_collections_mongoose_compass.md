# Lab No. 9 | Create MongoDB Collections using Mongoose & MongoDB Compass

## Mongoose Introduction

- **Mongoose** is an **ODM (Object Data Modeling)** library for MongoDB and Node.js.
- It provides a structured, schema-based solution to model your application data in MongoDB.
- Instead of writing raw MongoDB shell queries, Mongoose lets you interact with MongoDB collections using JavaScript objects and async/await functions.

## Why Mongoose?

- **Schema Definition:** MongoDB is schemaless by default; Mongoose enforces a clear structure (Schema) for documents so data stays consistent.
- **Built-in Validation:** Automatically validates data types, required fields, and constraints before saving to the database.
- **Simplified Queries:** Provides clean, readable JavaScript methods like `find()`, `create()`, `updateOne()`, and `deleteOne()`.
- **Middleware & Scalability:** Supports pre/post hooks (e.g., hashing passwords before saving) and scales cleanly for large Node.js backends.

## MongoDB Compass Introduction

- **MongoDB Compass** is the official **GUI (Graphical User Interface)** tool for MongoDB.
- It allows you to visually explore databases, collections, and documents without memorizing command-line syntax.

## Why MongoDB Compass?

- **Visual Representation:** Displays databases, collections, and JSON documents in an easy-to-read interface.
- **Point-and-Click Query Builder:** Filter, sort, and inspect data visually without writing manual queries.
- **Data Integrity & Indexing:** Allows you to inspect schemas, manage indexes, and apply validation rules.
- **Real-Time Monitoring:** Helps monitor database performance and verify changes made by your Node.js/Mongoose code immediately.

---

## Project Overview

- **Runtime:** Node.js
- **ODM Library:** Mongoose
- **Database:** MongoDB (Local Instance)
- **GUI Tool:** MongoDB Compass
- **Default Local Connection String:** `mongodb://localhost:27017`
- **Packages Required:**
  - `mongoose`

---

## Project Folder Structure

```text
lab09-mongoose/
├── models/
│   └── Faculty.js      # Defines the Faculty Schema and Model
├── index.js            # Connects to MongoDB and runs Mongoose functions
└── package.json        # Project metadata and dependencies
```

---

## Part 1: Installing & Connecting MongoDB Compass

### System Requirements
- **OS:** Windows 7 (64-bit) or higher, macOS 10.12+, or modern Linux.
- **Hardware:** Minimum 4 GB RAM and 1 GB free disk space.

### Step-by-Step Setup
1. **Download:** Visit `https://www.mongodb.com/try/download/compass` and select your operating system.
2. **Install:** Run the downloaded installer and follow the on-screen instructions.
3. **Launch:** Open MongoDB Compass from your applications menu or desktop shortcut.
4. **Connect:**
   - Click **Add new connection**.
   - Enter the local connection URI:
     ```text
     mongodb://localhost:27017
     ```
   - Click **Connect**.
5. **Verify:** Confirm that default databases (`admin`, `config`, `local`) appear in the left sidebar.

### Creating a Database & Collection in Compass
1. Click the **`+` (Create Database)** button next to **Databases** in the left sidebar.
2. Enter the **Database Name** (e.g., `facultyDB`).
3. Enter the **Collection Name** (e.g., `faculties`).
4. Click **Create Database**.
5. Open the collection and click **ADD DATA → Insert Document** to manually add sample JSON records.

---

## Part 2: Installing Mongoose & Project Setup

### Step 1: Initialize Project & Install Mongoose
Open your terminal inside a new folder (`lab09-mongoose`) and run:

```bash
npm init -y
npm install mongoose
```

Verify that Mongoose is installed:

```bash
npm list mongoose
```

### Step 2: Create the Model (`models/Faculty.js`)
- Create a `models` folder and add `Faculty.js`.
- Define a **Schema** (blueprint) and export a **Model** (interface to the collection).

```javascript
const mongoose = require('mongoose');

// 1. Define Schema
const facultySchema = new mongoose.Schema({
  facultyId: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  email: { type: String, required: true },
  experience: { type: Number, default: 0 }
});

// 2. Create & Export Model
// Note: Mongoose automatically pluralizes 'Faculty' to the 'faculties' collection
module.exports = mongoose.model('Faculty', facultySchema);
```

### Step 3: Connect to MongoDB & Demonstrate Mongoose Functions (`index.js`)
- Use `mongoose.connect()` to connect to your local MongoDB database.
- Use `async/await` to perform CRUD operations cleanly.

```javascript
const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

// Connect to local MongoDB
mongoose.connect('mongodb://localhost:27017/facultyDB')
  .then(() => {
    console.log('Connected to MongoDB successfully');
    runOperations();
  })
  .catch((err) => console.error('MongoDB Connection Error:', err));

async function runOperations() {
  try {
    // 1. CREATE: Insert a new document
    const newFaculty = await Faculty.create({
      facultyId: 101,
      name: 'Dr. Aarav Mehta',
      department: 'Computer Engineering',
      email: 'aarav.mehta@college.edu',
      experience: 8
    });
    console.log('Inserted:', newFaculty);

    // 2. READ: Fetch all documents
    const allFaculty = await Faculty.find();
    console.log('All Faculty:', allFaculty);

    // 3. UPDATE: Update a single document
    const updateRes = await Faculty.updateOne(
      { facultyId: 101 },
      { $set: { experience: 9 } }
    );
    console.log('Updated Count:', updateRes.modifiedCount);

    // 4. DELETE: Remove a single document
    const deleteRes = await Faculty.deleteOne({ facultyId: 101 });
    console.log('Deleted Count:', deleteRes.deletedCount);

  } catch (error) {
    console.error('Operation Error:', error.message);
  } finally {
    // Close the connection when done
    await mongoose.connection.close();
  }
}
```

##### ***Note***: In older tutorials, you may see `{ useNewUrlParser: true, useUnifiedTopology: true }` passed to `mongoose.connect()`. In modern Mongoose (v7/v8+), these options are built-in by default and no longer required.

---

## Important Mongoose Concepts & Methods

### `mongoose.connect(uri)`
- Establishes a connection between your Node.js application and the MongoDB server.
- Returns a Promise that resolves when connected.

### `mongoose.Schema`
- Defines the structure, data types (`String`, `Number`, `Boolean`, `Date`), and validation rules (`required`, `unique`, `default`) for documents in a collection.

### `mongoose.model(name, schema)`
- Compiles a Schema into a Model class.
- Used to create, read, update, and delete documents in the corresponding MongoDB collection.

### `Model.create(doc)`
- Validates and inserts one or more new documents into the collection.

### `Model.find(filter)` / `Model.findOne(filter)`
- `find()` retrieves an array of all documents matching the filter (pass `{}` for all).
- `findOne()` retrieves the first single document matching the filter.

### `Model.updateOne(filter, update)`
- Finds the first matching document and updates the specified fields.

### `Model.deleteOne(filter)`
- Finds the first matching document and removes it from the collection.

---

## How To Run The Project

1. Make sure your **MongoDB Server** service is running in the background.
2. Open the terminal in your project folder and run:
   ```bash
   node index.js
   ```
3. Open **MongoDB Compass**, click **Refresh**, and inspect your database and collection to verify the changes.

---

# Interview or viva questions

1. What is MongoDB?

MongoDB is a NoSQL document-oriented database that stores data in BSON (Binary JSON) format.

2. What is a document?

A document is a single record in MongoDB, represented as key-value pairs.

3. What is a collection?

A collection is a group of MongoDB documents, similar to a table in relational databases.

4. What is the difference between SQL and MongoDB?
SQL	                      |   MongoDB
Database contains tables	|   Database contains collections
Tables contain rows	      |   Collections contain documents
Uses columns	            |   Uses fields
Uses SQL queries	        |   Uses MongoDB queries

5. What is _id in MongoDB?

_id is a unique identifier automatically generated for every document if we do not provide one.

6. What is BSON?

BSON stands for Binary JSON. MongoDB uses BSON to store documents internally.

7. What is the default MongoDB port?

27017.

8. What is the difference between MongoDB and MongoDB Compass?
- MongoDB is the database management system.
- MongoDB Compass is the graphical interface used to interact with MongoDB.



## crud in mongoodb


const mongoose = require("mongoose");

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/college")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Create Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
    course: String
});

// Create Model
const Student = mongoose.model("Student", studentSchema);

async function demo() {
    try {

        // 1. Insert One
        const student = await Student.create({
            name: "Greshi",
            age: 20,
            email: "greshi@gmail.com",
            course: "CSE"
        });

        console.log("Inserted:", student);

        // 2. Find All Documents
        const allStudents = await Student.find();
        console.log("All Students:", allStudents);

        // 3. Find One Document
        const oneStudent = await Student.findOne({
            name: "Greshi"
        });
        console.log("Found Student:", oneStudent);

        // 4. Find By ID
        const studentById = await Student.findById(student._id);
        console.log("Student By ID:", studentById);

        // 5. Update One Document
        const updated = await Student.updateOne(
            { name: "Greshi" },
            { $set: { age: 22 } }
        );
        console.log("Updated:", updated);

        // 6. Delete One Document
        const deleted = await Student.deleteOne({
            name: "Greshi"
        });
        console.log("Deleted:", deleted);

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.disconnect();
    }
}

demo();
 

## Tasks

```text
A   1. Initialize a Node.js project and install the Mongoose library using NPM.
    2. Demonstrate the use of Mongoose functions (connect, create, find, updateOne, deleteOne)
       using a Node.js script.
    3. Create a Database named 'facultyDB' using MongoDB Compass with a 'faculties'
       collection and insert at least 3 sample faculty documents.

B   Create a Database named 'studentDB' using MongoDB Compass with a 'students'
    collection (fields: enrollmentNo, name, semester, branch, cgpa) and insert at least
    5 sample student documents.

C   Create a Database named 'productDB' using MongoDB Compass with a 'products'
    collection (fields: productId, name, category, price, inStock) and insert at least
    5 sample product documents. Then write a Mongoose script to fetch all products
    where inStock is true.
```