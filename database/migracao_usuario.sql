-- Execute no banco petconecta existente pelo phpMyAdmin.
USE petconecta;

CREATE TABLE IF NOT EXISTS usuario (
 id_usuario INT AUTO_INCREMENT PRIMARY KEY,
 nome VARCHAR(150) NOT NULL,
 email VARCHAR(100) NOT NULL UNIQUE,
 senha_hash VARCHAR(255) NOT NULL
);
