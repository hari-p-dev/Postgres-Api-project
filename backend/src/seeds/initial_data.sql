-- Initial seed data
INSERT INTO users (username, email, password_hash, first_name, last_name, role)
VALUES ('admin', 'admin@example.com', '$2a$10$abcdefghijklmnopqrstuv', 'Admin', 'User', 'admin');

INSERT INTO products (name, description, price, stock_quantity, category)
VALUES 
('Laptop Pro', 'High performance laptop for developers', 1299.99, 50, 'Electronics'),
('Wireless Mouse', 'Ergonomic wireless mouse', 29.99, 200, 'Accessories'),
('Mechanical Keyboard', 'RGB Mechanical Keyboard', 89.99, 100, 'Accessories');
