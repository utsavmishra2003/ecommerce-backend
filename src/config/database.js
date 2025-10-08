const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, '../../database/ecommerce.db');
const schemaPath = path.resolve(__dirname, '../../database/schema.sql');
const seedsPath = path.resolve(__dirname, '../../database/seeds.sql');

// Create a new database connection
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Error opening database", err.message);
    } else {
        console.log("Connected to the SQLite database.");
        initializeDatabase();
    }
});

function initializeDatabase() {
    db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='Users'", (err, table) => {
        if (err) {
            console.error("Error checking for tables", err.message);
            return;
        }
        // If the Users table doesn't exist, it means the DB is new.
        // So, we run the schema and seeds.
        if (!table) {
            console.log("No tables found, initializing database schema and seeds...");
            const schema = fs.readFileSync(schemaPath, 'utf8');
            const seeds = fs.readFileSync(seedsPath, 'utf8');
            db.exec(schema, (err) => {
                if (err) {
                    console.error("Error executing schema", err.message);
                } else {
                    console.log("Schema created successfully.");
                    // Now run the seeds after schema is created
                    db.exec(seeds, (err) => {
                        if (err) {
                            console.error("Error executing seeds", err.message);
                        } else {
                            console.log("Database seeded successfully.");
                        }
                    });
                }
            });
        }
    });
}

module.exports = db;