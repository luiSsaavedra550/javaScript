CREATE DATABASE ecommerce;
USE ecommerce;

CREATE TABLE usuarios (
	-- atributo tipo_dato longitud_dato
	id_usuario INT PRIMARY KEY auto_increment,
    nombre_usuario VARCHAR (30),
    apellidos_usuario varcharacter (20),
    fecha_nacimiento_usuario DATE,
    email VARCHAR (100),
    clave VARCHAR (255)
);
	-- insertar un solo usuario
INSERT INTO usuarios (nombre_usuario, apellidos_usuario, email, clave)
VALUES ("Leonardo","Dicaprio","leonito67@gmail.com","D´caprio123");

-- insertar varios usuarios a la vez
INSERT INTO usuarios (nombre_usuario, apellidos_usuario, email, clave)
VALUES
("Elpo","Jhon","elpo@gmail.com","Elpjhon123"),
("Jh","Delacruz","jh@gmail.com","que bendicion ve"),
("Lola","Mento","lolta69@gmail.com","lola46"),
("Zicks","E.benn","67@gmail.com","67676767"),
("Dj","Mario","marioxd@gmail.com","quien es diego sniper");

select * from usuarios;