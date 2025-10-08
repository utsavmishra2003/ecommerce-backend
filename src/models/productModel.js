const db = require('../config/database');

const Product = {
    // Function to get all products with filters, sorting, and pagination
    getAll: (options, callback) => {
        let sql = `
            SELECT 
                p.id, p.name, p.description, p.price, p.stock,
                c.name as categoryName,
                u.name as sellerName
            FROM Products p
            JOIN Categories c ON p.categoryId = c.id
            JOIN Users u ON p.sellerId = u.id
        `;

        const params = [];
        const whereClauses = [];

        // Handle search
        if (options.search) {
            whereClauses.push('(p.name LIKE ? OR p.description LIKE ?)');
            params.push(`%${options.search}%`, `%${options.search}%`);
        }

        // Handle category filter
        if (options.category) {
            whereClauses.push('c.name = ?');
            params.push(options.category);
        }

        // Handle price range
        if (options.minPrice) {
            whereClauses.push('p.price >= ?');
            params.push(options.minPrice);
        }
        if (options.maxPrice) {
            whereClauses.push('p.price <= ?');
            params.push(options.maxPrice);
        }

        if (whereClauses.length > 0) {
            sql += ' WHERE ' + whereClauses.join(' AND ');
        }

        // Handle sorting
        if (options.sortBy) {
            let orderBy = '';
            switch (options.sortBy) {
                case 'price_asc':
                    orderBy = 'p.price ASC';
                    break;
                case 'price_desc':
                    orderBy = 'p.price DESC';
                    break;
                case 'newest':
                    orderBy = 'p.createdAt DESC';
                    break;
                default:
                    orderBy = 'p.id ASC';
            }
            sql += ` ORDER BY ${orderBy}`;
        }

        // Handle pagination
        const limit = parseInt(options.limit) || 10;
        const page = parseInt(options.page) || 1;
        const offset = (page - 1) * limit;
        sql += ' LIMIT ? OFFSET ?';
        params.push(limit, offset);

        db.all(sql, params, callback);
    },

    // Function to get a single product by its ID
    findById: (id, callback) => {
        const sql = `
            SELECT
                p.id, p.name, p.description, p.price, p.stock, p.createdAt,
                c.name as categoryName,
                u.name as sellerName
            FROM Products p
            JOIN Categories c ON p.categoryId = c.id
            JOIN Users u ON p.sellerId = u.id
            WHERE p.id = ?
        `;
        db.get(sql, [id], callback);
    }
};

module.exports = Product;