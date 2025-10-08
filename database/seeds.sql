-- Note: Passwords are 'password123' hashed with bcrypt.
-- You will need to generate these hashes in your application logic.
-- For seeding, we'll use placeholder text. In a real app, hash them first.
-- Hashed password for 'password123' is: $2a$10$YourBcryptHashHere...

-- Seed Users (customers and sellers)
INSERT INTO Users (name, email, password, role) VALUES
('Alice Johnson', 'alice@example.com', '$2a$10$E9pP6e8f4K8jN2m5qR7t9u.zXwY3A6B8C.D4E5F6G7H8I9J0K1L2', 'customer'),
('Bob Smith', 'bob@example.com', '$2a$10$E9pP6e8f4K8jN2m5qR7t9u.zXwY3A6B8C.D4E5F6G7H8I9J0K1L2', 'customer'),
('Charlie Brown', 'charlie@seller.com', '$2a$10$E9pP6e8f4K8jN2m5qR7t9u.zXwY3A6B8C.D4E5F6G7H8I9J0K1L2', 'seller');

-- Seed Categories
INSERT INTO Categories (name, parentId) VALUES
('Electronics', NULL),
('Books', NULL),
('Clothing', NULL),
('Smartphones', 1),
('Laptops', 1),
('Science Fiction', 2),
('Men''s T-Shirts', 3);

-- Seed Products
INSERT INTO Products (name, description, price, categoryId, sellerId, stock) VALUES
('Pixel 8 Pro', 'The latest flagship phone from Google.', 999.99, 4, 3, 50),
('MacBook Air M3', 'Apple''s thin and light laptop with the M3 chip.', 1099.00, 5, 3, 30),
('Dune', 'A classic science fiction novel by Frank Herbert.', 15.99, 6, 3, 100),
('Basic Cotton Tee', 'A comfortable and stylish t-shirt.', 25.50, 7, 3, 200);

-- Seed some more products for testing pagination/search
INSERT INTO Products (name, description, price, categoryId, sellerId, stock) VALUES
('Galaxy S24', 'Samsung''s AI-powered smartphone.', 899.00, 4, 3, 45),
('ThinkPad X1', 'Lenovo''s premium business laptop.', 1400.00, 5, 3, 25),
('The Hobbit', 'A fantasy novel by J.R.R. Tolkien.', 12.50, 2, 3, 150),
('V-Neck Shirt', 'A modern V-neck t-shirt for men.', 29.99, 7, 3, 180);

-- Seed Product Images
INSERT INTO ProductImages (productId, imageUrl) VALUES
(1, 'http://example.com/pixel8pro_1.jpg'),
(1, 'http://example.com/pixel8pro_2.jpg'),
(2, 'http://example.com/macbookair_1.jpg');