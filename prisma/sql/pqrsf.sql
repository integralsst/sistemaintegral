-- SIS - Tabla de PQRSF (MySQL 8 / MariaDB)
-- Ejecutar SOLO si se aplica manualmente en phpMyAdmin en lugar de npx prisma db push.
-- No elimina ni modifica tablas existentes.
CREATE TABLE IF NOT EXISTS `Pqrsf` (
  `id` VARCHAR(191) NOT NULL,
  `radicado` VARCHAR(32) NOT NULL,
  `tipoDocumento` ENUM('CC','CE','PEP','TI','NIT') NOT NULL,
  `numeroDocumento` VARCHAR(40) NOT NULL,
  `nombres` VARCHAR(120) NOT NULL,
  `apellidos` VARCHAR(120) NOT NULL,
  `correoElectronico` VARCHAR(190) NOT NULL,
  `telefonoPrincipal` VARCHAR(30) NOT NULL,
  `telefonoAdicional` VARCHAR(30) NULL,
  `objeto` ENUM('PETICION','QUEJA','RECLAMO','SUGERENCIA','FELICITACION') NOT NULL,
  `descripcion` TEXT NOT NULL,
  `autorizacionDatos` BOOLEAN NOT NULL DEFAULT true,
  `autorizacionComercial` BOOLEAN NOT NULL DEFAULT false,
  `autorizacionFecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `formularioOrigen` VARCHAR(80) NOT NULL DEFAULT '/pqr',
  `politicaVersion` VARCHAR(32) NOT NULL DEFAULT 'Versión 2.0',
  `estado` ENUM('PENDIENTE','EN_PROCESO','RESUELTA','RECHAZADA') NOT NULL DEFAULT 'PENDIENTE',
  `ipHash` CHAR(64) NULL,
  `creadoEn` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `actualizadoEn` DATETIME(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `Pqrsf_radicado_key` (`radicado`),
  INDEX `Pqrsf_estado_creadoEn_idx` (`estado`, `creadoEn`),
  INDEX `Pqrsf_objeto_creadoEn_idx` (`objeto`, `creadoEn`),
  INDEX `Pqrsf_correoElectronico_creadoEn_idx` (`correoElectronico`, `creadoEn`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Si ya habías creado la tabla Pqrsf antes de esta actualización, ejecuta este ALTER TABLE:
-- ALTER TABLE `Pqrsf`
--   ADD COLUMN `autorizacionComercial` BOOLEAN NOT NULL DEFAULT false AFTER `autorizacionDatos`,
--   ADD COLUMN `autorizacionFecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) AFTER `autorizacionComercial`,
--   ADD COLUMN `formularioOrigen` VARCHAR(80) NOT NULL DEFAULT '/pqr' AFTER `autorizacionFecha`,
--   ADD COLUMN `politicaVersion` VARCHAR(32) NOT NULL DEFAULT 'Versión 2.0' AFTER `formularioOrigen`;
