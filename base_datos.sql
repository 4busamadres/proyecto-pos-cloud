-- 1. Crear la base de datos y usarla
CREATE DATABASE IF NOT EXISTS pos_db;
USE pos_db;

-- 2. Crear la tabla de productos
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio INT NOT NULL,
    stock INT NOT NULL
);

-- 3. Insertar productos de prueba para la Pyme
INSERT INTO productos (nombre, precio, stock) VALUES
('Hamburguesa Simple', 4500, 50),
('Papas Fritas', 2000, 100),
('Bebida en Lata', 1500, 80);
