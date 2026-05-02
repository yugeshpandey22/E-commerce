-- Database Schema for NeoStore
CREATE DATABASE IF NOT EXISTS neostore_db;
USE neostore_db;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100),
    brand VARCHAR(100),
    image VARCHAR(500),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Initial Mock Data
INSERT INTO products (name, price, category, brand, image, description) VALUES 
('Premium Wireless Headphones', 299.99, 'Tech', 'Sony', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 'High-quality sound with noise cancellation technology.'),
('Minimalist Leather Watch', 159.00, 'Accessories', 'Fossil', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', 'Elegant timepiece with a genuine leather strap.'),
('Smart Fitness Tracker', 89.50, 'Tech', 'Fitbit', 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&q=80', 'Track your steps, heart rate, and sleep quality.'),
('Canvas Travel Backpack', 75.00, 'Gear', 'North Face', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', 'Durable and spacious backpack for your daily adventures.'),
('Organic Cotton T-Shirt', 35.00, 'Fashion', 'Levi''s', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80', 'Soft and breathable t-shirt made from 100% organic cotton.'),
('Portable Bluetooth Speaker', 49.99, 'Tech', 'JBL', 'https://images.unsplash.com/photo-1608156639585-34a070a0440f?w=500&q=80', 'Compact speaker with powerful bass and long battery life.'),
('Ultra-Light Running Shoes', 129.99, 'Fashion', 'Nike', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', 'Breathable and cushioned shoes for your daily run.'),
('Professional DSLR Camera', 1200.00, 'Tech', 'Canon', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80', 'Capture stunning photos and 4K videos with ease.'),
('Insulated Water Bottle', 25.00, 'Gear', 'Hydro Flask', 'https://images.unsplash.com/photo-1602143307185-811c5d466ad9?w=500&q=80', 'Keeps your drinks cold for 24 hours or hot for 12 hours.'),
('Vintage Sunglasses', 45.00, 'Accessories', 'Ray-Ban', 'https://images.unsplash.com/photo-1511499767390-a7335958648c?w=500&q=80', 'Classic style with 100% UV protection.');
