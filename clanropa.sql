-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 26-10-2025 a las 05:25:56
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `clanropa`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` bigint(20) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `categorias`
--

INSERT INTO `categorias` (`id`, `nombre`) VALUES
(6, 'Accesorios'),
(9, 'Buzos'),
(2, 'Casacas'),
(1, 'Conjuntos'),
(7, 'Gorras'),
(8, 'Mochilas'),
(4, 'Polos'),
(5, 'Shorts'),
(3, 'Sudaderas');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `metodos_pago`
--

CREATE TABLE `metodos_pago` (
  `id` bigint(20) NOT NULL,
  `tipo_tarjeta` varchar(255) DEFAULT NULL,
  `ultimos_cuatro` varchar(255) DEFAULT NULL,
  `fecha_expiracion` varchar(255) DEFAULT NULL,
  `nombre_titular` varchar(255) NOT NULL,
  `usuario_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `metodos_pago`
--

INSERT INTO `metodos_pago` (`id`, `tipo_tarjeta`, `ultimos_cuatro`, `fecha_expiracion`, `nombre_titular`, `usuario_id`) VALUES
(5, 'Visa', '8804', '0130', 'Gandhi Johannes Belesbia Dominguez', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` bigint(20) NOT NULL,
  `fecha_pedido` timestamp NOT NULL DEFAULT current_timestamp(),
  `estado` varchar(255) DEFAULT NULL,
  `subtotal` decimal(38,2) DEFAULT NULL,
  `costo_envio` decimal(38,2) DEFAULT NULL,
  `total` decimal(38,2) DEFAULT NULL,
  `metodo_entrega` varchar(255) DEFAULT NULL,
  `tienda_recojo` varchar(255) DEFAULT NULL,
  `nombre_completo_envio` varchar(255) DEFAULT NULL,
  `direccion_envio` varchar(255) DEFAULT NULL,
  `ciudad_envio` varchar(255) DEFAULT NULL,
  `email_contacto` varchar(255) DEFAULT NULL,
  `usuario_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `fecha_pedido`, `estado`, `subtotal`, `costo_envio`, `total`, `metodo_entrega`, `tienda_recojo`, `nombre_completo_envio`, `direccion_envio`, `ciudad_envio`, `email_contacto`, `usuario_id`) VALUES
(1, '2025-10-24 20:44:34', 'Pendiente', 139.00, 0.00, 139.00, 'recojo', 'Tienda San Isidro', NULL, NULL, NULL, 'jhajaryGMD@gmail.com', 2),
(2, '2025-10-24 20:48:02', 'Pendiente', 139.00, 13.00, 152.00, 'envio', NULL, 'Gandhi', 'Jr. Andrés Guzmán 166 Zona C', 'Lurín, Lima', 'jhajaryGMD@gmail.com', 2),
(3, '2025-10-24 20:49:29', 'Pendiente', 139.00, 13.00, 152.00, 'envio', NULL, 'Gandhi', 'Jr. Andrés Guzmán 166 Zona C', 'Lurín, Lima', 'jhajaryGMD@gmail.com', 2),
(4, '2025-10-25 21:38:54', 'Pendiente', 139.00, 0.00, 139.00, 'recojo', 'Tienda Miraflores', NULL, NULL, NULL, 'jhajaryGMD@gmail.com', 2),
(5, '2025-10-25 21:51:47', 'Pendiente', 139.00, 13.00, 152.00, 'envio', NULL, 'Gandhi', 'Jr. Andrés Guzmán 166 Zona C', 'Lurín, Lima', 'jhajaryGMD@gmail.com', 2),
(6, '2025-10-26 03:12:23', 'Pendiente', 139.00, 13.00, 152.00, 'envio', NULL, 'Gandhi', 'Jr. Andrés Guzmán 166 Zona C', 'Lurín, Lima', 'jhajaryGMD@gmail.com', 2),
(7, '2025-10-26 04:04:07', 'Pendiente', 79.00, 13.00, 92.00, 'envio', NULL, 'Gandhi', 'Jr. Andrés Guzmán 166 Zona C', 'Lurín, Lima', 'jhajaryGMD@gmail.com', 2);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido_items`
--

CREATE TABLE `pedido_items` (
  `id` bigint(20) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(38,2) DEFAULT NULL,
  `pedido_id` bigint(20) DEFAULT NULL,
  `variante_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedido_items`
--

INSERT INTO `pedido_items` (`id`, `cantidad`, `precio_unitario`, `pedido_id`, `variante_id`) VALUES
(1, 1, 139.00, 1, 2),
(2, 1, 139.00, 2, 2),
(3, 1, 139.00, 3, 2),
(4, 1, 139.00, 4, 1),
(5, 1, 139.00, 5, 1),
(6, 1, 139.00, 6, 3),
(7, 1, 79.00, 7, 13);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` bigint(20) NOT NULL,
  `codigo` varchar(255) DEFAULT NULL,
  `nombre` varchar(255) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `diseno` varchar(255) DEFAULT NULL,
  `estado` varchar(255) DEFAULT NULL,
  `categoria_id` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `codigo`, `nombre`, `descripcion`, `diseno`, `estado`, `categoria_id`) VALUES
(1, '100001805', 'Back Clan Strong Black', 'Mochila urbana de alta resistencia, color negro.', 'Clan Strong', 'Activo', 8),
(2, '1000001364', 'BackClan Flow Bear', 'Mochila urbana de alta resistencia, color Gris Claro.', 'BackClan Flow Bear', 'Activo', 8),
(3, '1000001806', 'Back Clan Flow Gray', 'Mochila urbana de alta resistencia, color Gris Oscuro.', 'BackClan Flow Gray', 'Activo', 8),
(4, '1000000183', 'TeamClan', 'Mochila urbana de alta resistencia, color Oscuro.', 'TEAM CLAN', 'Activo', 8),
(5, '1000001771', 'Polo - Canserbero', 'Polo Homenaje a Canserbero', 'Polo - Canserbero', 'Activo', 4),
(6, '1000001627', 'Polo - Flow Clan Beige', 'Polo Beige Flow', 'Polo - Flow Clan Beige', 'Activo', 4),
(7, '1000001781', 'Polo - Public Enemy', 'Polo Public Enemy', 'Polo - Public Enemy', 'Activo', 4),
(8, '1000001749', 'polo-Boca Represent', 'Polo Boca', 'polo-Boca Represent', 'Activo', 4),
(9, '1000001700', 'Cortaviento BLESED BRAN CLAN', 'Corta Vientos', 'BLESSED BRAND', 'Activo', 2),
(10, '1000000967', 'Clan FMS Peru', 'Sudadera Clan FMS', 'Clan FMS Peru', 'Activo', 3),
(11, '1000000737', 'Brand', 'ChestClan', 'Coral', 'Activo', 6);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` bigint(20) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `nombre_completo` varchar(255) DEFAULT NULL,
  `dni` varchar(255) DEFAULT NULL,
  `direccion` varchar(255) DEFAULT NULL,
  `departamento` varchar(255) DEFAULT NULL,
  `provincia` varchar(255) DEFAULT NULL,
  `distrito` varchar(255) DEFAULT NULL,
  `verification_token` varchar(255) DEFAULT NULL,
  `enabled` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `username`, `password`, `email`, `nombre_completo`, `dni`, `direccion`, `departamento`, `provincia`, `distrito`, `verification_token`, `enabled`) VALUES
(2, 'admin', '$2a$10$oAlhS3sPswzvptKVbBRImuxxwGI2Na7EHxRuDKdiykQizvMbf.WYu', 'jhajaryGMD@gmail.com', 'Gandhi', '72525478', 'Jr. Andrés Guzmán 166 Zona C', 'Lima', 'Lima', 'Lurín', NULL, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `variantes_producto`
--

CREATE TABLE `variantes_producto` (
  `id` bigint(20) NOT NULL,
  `producto_id` bigint(20) NOT NULL,
  `talla` varchar(255) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `stock` int(11) NOT NULL,
  `precio` decimal(38,2) DEFAULT NULL,
  `imagen_url` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `variantes_producto`
--

INSERT INTO `variantes_producto` (`id`, `producto_id`, `talla`, `color`, `stock`, `precio`, `imagen_url`) VALUES
(1, 1, 'S/T', 'NEGRO/BLANCO', 8, 139.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760235824/umpvp3so8fpkxrd7xsyx.jpg'),
(2, 2, 'S/T', 'SILVER/BLANCO', 4, 139.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761334539/Back_Clan_Flow_Bear_m8gng6.jpg'),
(3, 3, 'S/T', 'GRAY', 9, 139.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761429361/Back_Clan_Flow_Gray_a83o95.jpg'),
(4, 4, 'S/T', 'BLACK', 10, 139.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761429516/TeamClan_fbqtui.jpg'),
(5, 5, 'S', 'NEGRO', 10, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761429703/Polo_-_Canserbero_qwoxag.jpg'),
(6, 5, 'M', 'NEGRO', 10, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761429703/Polo_-_Canserbero_qwoxag.jpg'),
(7, 5, 'L', 'NEGRO', 10, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761429703/Polo_-_Canserbero_qwoxag.jpg'),
(8, 6, 'XL', 'BEIGE', 5, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761430835/Polo_-_Flow_Clan_Beige_ki00dr.jpg'),
(9, 7, 'M', 'NEGRO', 1, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761431185/Polo_-_Public_Enemy_mdq0d6.jpg'),
(10, 8, 'S', 'NEGRO', 7, 75.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761431320/polo-Boca_Represent_zdpk0c.jpg'),
(11, 9, 'L', 'BLANCO/VERDE', 2, 159.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761431606/Cortaviento_BLESED_BRAN_CLAN_hifyfu.jpg'),
(12, 10, 'XL', 'ROJO/BLANCO', 2, 120.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761431825/Clan_FMS_Peru_dsnoom.jpg'),
(13, 11, 'S/T', 'NEGRO', 1, 79.00, 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761432117/Brand_f3mbca.jpg');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`),
  ADD KEY `variante_id` (`variante_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo` (`codigo`),
  ADD KEY `categoria_id` (`categoria_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `variantes_producto`
--
ALTER TABLE `variantes_producto`
  ADD PRIMARY KEY (`id`),
  ADD KEY `producto_id` (`producto_id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `variantes_producto`
--
ALTER TABLE `variantes_producto`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `metodos_pago`
--
ALTER TABLE `metodos_pago`
  ADD CONSTRAINT `metodos_pago_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);

--
-- Filtros para la tabla `pedido_items`
--
ALTER TABLE `pedido_items`
  ADD CONSTRAINT `pedido_items_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`),
  ADD CONSTRAINT `pedido_items_ibfk_2` FOREIGN KEY (`variante_id`) REFERENCES `variantes_producto` (`id`);

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`);

--
-- Filtros para la tabla `variantes_producto`
--
ALTER TABLE `variantes_producto`
  ADD CONSTRAINT `variantes_producto_ibfk_1` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
