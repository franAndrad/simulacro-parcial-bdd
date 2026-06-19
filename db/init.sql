CREATE DATABASE SimulacroDB;
GO

USE SimulacroDB;
GO

-- 1. Tablas Maestras
CREATE TABLE SEGMENTOS (
    Cod INT PRIMARY KEY,
    Descrip VARCHAR(50)
);

CREATE TABLE FORMAS_PAGO (
    Cod INT PRIMARY KEY,
    Descrip VARCHAR(50)
);

CREATE TABLE PROVINCIAS (
    Id INT PRIMARY KEY,
    Nombre VARCHAR(50)
);

CREATE TABLE CIUDADES (
    Id INT PRIMARY KEY,
    Nombre VARCHAR(50),
    Provincia INT,
    FOREIGN KEY (Provincia) REFERENCES PROVINCIAS(Id)
);

CREATE TABLE CARACTERISTICAS (
    Cod INT PRIMARY KEY,
    Nombre VARCHAR(50)
);

CREATE TABLE UNIDADES (
    Cod INT PRIMARY KEY,
    Nombre VARCHAR(50)
);

-- 2. Tablas Principales
CREATE TABLE CLIENTES (
    Tipo_doc VARCHAR(10),
    Nro_doc INT,
    Apellido VARCHAR(50),
    Nombres VARCHAR(50),
    Calle VARCHAR(50),
    Nro_calle INT,
    Ciudad INT,
    PRIMARY KEY (Tipo_doc, Nro_doc),
    FOREIGN KEY (Ciudad) REFERENCES CIUDADES(Id)
);

CREATE TABLE EMPLEADOS (
    Legajo INT PRIMARY KEY,
    Nombre VARCHAR(50),
    Apellido VARCHAR(50),
    Fec_nac DATE,
    Legajo_jefe INT,
    FOREIGN KEY (Legajo_jefe) REFERENCES EMPLEADOS(Legajo)
);

CREATE TABLE MOTOS (
    Modelo VARCHAR(50),
    Marca VARCHAR(50),
    Cod_Segmento INT,
    Precio FLOAT,
    Fecha_Lanzamiento DATETIME,
    PRIMARY KEY (Modelo, Marca),
    FOREIGN KEY (Cod_Segmento) REFERENCES SEGMENTOS(Cod)
);

CREATE TABLE CARACTxMOTO (
    Modelo VARCHAR(50),
    Marca VARCHAR(50),
    Cod_caracteristica INT,
    Cod_unidad INT,
    Valor VARCHAR(50),
    PRIMARY KEY (Modelo, Marca, Cod_caracteristica),
    FOREIGN KEY (Modelo, Marca) REFERENCES MOTOS(Modelo, Marca) ON DELETE CASCADE,
    FOREIGN KEY (Cod_caracteristica) REFERENCES CARACTERISTICAS(Cod),
    FOREIGN KEY (Cod_unidad) REFERENCES UNIDADES(Cod)
);

CREATE TABLE VENTAS (
    Nro_Ticket INT IDENTITY(1,1),
    Modelo VARCHAR(50),
    Marca VARCHAR(50),
    Cod_forma_pago INT,
    Legajo_vend INT,
    Fecha DATETIME,
    Monto FLOAT,
    Tipo_doc_cli VARCHAR(10),
    Nro_doc_cli INT,
    PRIMARY KEY (Nro_Ticket, Modelo, Marca),
    FOREIGN KEY (Modelo, Marca) REFERENCES MOTOS(Modelo, Marca) ON DELETE CASCADE,
    FOREIGN KEY (Cod_forma_pago) REFERENCES FORMAS_PAGO(Cod),
    FOREIGN KEY (Legajo_vend) REFERENCES EMPLEADOS(Legajo),
    FOREIGN KEY (Tipo_doc_cli, Nro_doc_cli) REFERENCES CLIENTES(Tipo_doc, Nro_doc)
);
GO

-- 3. Inserción de Datos Masivos usando T-SQL
SET NOCOUNT ON;

-- Maestras básicas
INSERT INTO SEGMENTOS (Cod, Descrip) VALUES (1, 'Deportiva'), (2, 'Urbana'), (3, 'Off-road'), (4, 'Scooter');
INSERT INTO FORMAS_PAGO (Cod, Descrip) VALUES (1, 'Efectivo'), (2, 'Tarjeta Crédito'), (3, 'Transferencia'), (4, 'Cripto');
INSERT INTO PROVINCIAS (Id, Nombre) VALUES (1, 'Buenos Aires'), (2, 'Córdoba'), (3, 'Santa Fe');

INSERT INTO CIUDADES (Id, Nombre, Provincia) VALUES 
(1, 'La Plata', 1), 
(2, 'Mar del Plata', 1), 
(3, 'Villa Carlos Paz', 2),
(4, 'Rosario', 3),
(5, 'Ciudad de la Furia', 1);

INSERT INTO CARACTERISTICAS (Cod, Nombre) VALUES (1, 'Cilindrada'), (2, 'Peso'), (3, 'Velocidad Max');
INSERT INTO UNIDADES (Cod, Nombre) VALUES (1, 'cc'), (2, 'kg'), (3, 'km/h');

-- Motos
INSERT INTO MOTOS (Modelo, Marca, Cod_Segmento, Precio, Fecha_Lanzamiento) VALUES 
('Sahara', 'Honda', 3, 5000, '2023-01-01'),
('CBR600', 'Honda', 1, 12000, '1999-05-01'),
('Ninja', 'Kawasaki', 1, 11000, '1998-10-15'),
('Z400', 'Kawasaki', 2, 8000, '2020-03-10'),
('MT03', 'Yamaha', 2, 7500, '2021-06-20'),
('R1', 'Yamaha', 1, 18000, '2015-11-01'),
('Wave 110', 'Honda', 2, 1500, '2019-01-01'),
('Smash 110', 'Gilera', 2, 1200, '2018-05-01');

INSERT INTO CARACTxMOTO (Modelo, Marca, Cod_caracteristica, Cod_unidad, Valor) VALUES
('Sahara', 'Honda', 1, 1, '300'),
('Sahara', 'Honda', 2, 2, '150'),
('CBR600', 'Honda', 1, 1, '600'),
('Ninja', 'Kawasaki', 1, 1, '400');

-- Empleados (Vendedores y Jefes)
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (1, 'Carlos', 'Gerente', '1980-01-01', NULL);
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (2, 'Alberto', 'Alvarez', '1995-05-05', 1);
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (3, 'Beatriz', 'Bustos', '1992-10-10', 1);
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (4, 'Ana', 'Belen', '1998-02-14', 1);

-- Generar clientes masivos (para cumplir con el requerimiento de > 300 clientes por ciudad)
DECLARE @i INT = 1;
WHILE @i <= 350
BEGIN
    INSERT INTO CLIENTES (Tipo_doc, Nro_doc, Apellido, Nombres, Calle, Nro_calle, Ciudad)
    VALUES ('DNI', 10000 + @i, 'ClienteA_' + CAST(@i AS VARCHAR), 'Nom_' + CAST(@i AS VARCHAR), 'Calle Falsa', @i, 1);
    SET @i = @i + 1;
END

SET @i = 1;
WHILE @i <= 50
BEGIN
    INSERT INTO CLIENTES (Tipo_doc, Nro_doc, Apellido, Nombres, Calle, Nro_calle, Ciudad)
    VALUES ('DNI', 20000 + @i, 'ClienteB_' + CAST(@i AS VARCHAR), 'Nom_' + CAST(@i AS VARCHAR), 'Calle Verdad', @i, 2);
    SET @i = @i + 1;
END

-- Cliente sin compras para la query "clientes que no compraron"
INSERT INTO CLIENTES (Tipo_doc, Nro_doc, Apellido, Nombres, Calle, Nro_calle, Ciudad)
VALUES ('DNI', 99999, 'Fantasma', 'Gasparin', 'Avenida Siempreviva', 742, 1);

-- Generar ventas
-- Ventas año pasado
SET @i = 1;
WHILE @i <= 100
BEGIN
    INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
    VALUES ('Sahara', 'Honda', 1, 2, '2025-06-15', 5000, 'DNI', 10000 + (@i % 350) + 1);
    SET @i = @i + 1;
END

-- Ventas de Alberto (Legajo 2) vendiendo Sahara a lo loco
SET @i = 1;
WHILE @i <= 50
BEGIN
    INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
    VALUES ('Sahara', 'Honda', 2, 2, GETDATE(), 5200, 'DNI', 10000 + (@i % 100) + 1);
    SET @i = @i + 1;
END

-- Ventas de Beatriz (Legajo 3) vendiendo Sahara, pero menos
SET @i = 1;
WHILE @i <= 30
BEGIN
    INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
    VALUES ('Sahara', 'Honda', 2, 3, GETDATE(), 5200, 'DNI', 10000 + (@i % 50) + 1);
    SET @i = @i + 1;
END

-- Ventas Forma de Pago 4 que no se usó este año, pero sí el anterior
INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
VALUES ('CBR600', 'Honda', 4, 3, DATEADD(YEAR, -1, GETDATE()), 12000, 'DNI', 20001);

-- Algunas ventas de otras motos
INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
VALUES ('Ninja', 'Kawasaki', 3, 4, GETDATE(), 11000, 'DNI', 20005);
INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
VALUES ('MT03', 'Yamaha', 1, 2, GETDATE(), 7500, 'DNI', 20010);

-- MEGA CLIENTE (Compras a 4 vendedores en distintos meses, mayor cantidad de compras)
INSERT INTO CLIENTES (Tipo_doc, Nro_doc, Apellido, Nombres, Calle, Nro_calle, Ciudad)
VALUES ('DNI', 99998, 'MegaCliente', 'Max', 'Avenida', 1, 1);

INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli) VALUES
('Sahara', 'Honda', 1, 1, GETDATE(), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 2, DATEADD(MONTH, -1, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 3, DATEADD(MONTH, -2, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 4, DATEADD(MONTH, -3, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 1, DATEADD(MONTH, -4, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 1, DATEADD(MONTH, -5, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 1, DATEADD(MONTH, -6, GETDATE()), 5000, 'DNI', 99998),
('Sahara', 'Honda', 1, 1, DATEADD(MONTH, -7, GETDATE()), 5000, 'DNI', 99998);

-- VENTA MAS ANTIGUA
INSERT INTO VENTAS (Modelo, Marca, Cod_forma_pago, Legajo_vend, Fecha, Monto, Tipo_doc_cli, Nro_doc_cli)
VALUES ('Ninja', 'Kawasaki', 1, 1, '2005-01-01', 1000, 'DNI', 99998);

-- CASOS BORDE PARA EMPLEADOS (Nombres y Fechas tramposas)
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (5, 'Zulma', 'Zarate', '1995-01-01', 1);
INSERT INTO EMPLEADOS (Legajo, Nombre, Apellido, Fec_nac, Legajo_jefe) VALUES (6, 'Ariel', 'Ayala', '1985-01-01', 1);

GO
