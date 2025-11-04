import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuarioService {
  constructor(private readonly db: DatabaseService) {}

  async read() {
    const result = await this.db.query(`
      SELECT U.idUsuario, U.nombreUsuario, U.estado, R.nombreRol, T.nombreTienda
      FROM Usuario U
      JOIN Rol R ON U.idRol = R.idRol
      JOIN Tienda T ON U.idTienda = T.idTienda
    `);
    return result.rows;
  }

  async create(data: CrearUsuarioDto) {
    // Validar existencia de Rol
    const rol = await this.db.query('SELECT * FROM Rol WHERE idRol = ?', [data.idRol]);
    if (rol.rows.length === 0) {
      throw new NotFoundException(`El rol con id ${data.idRol} no existe`);
    }

    // Validar existencia de Tienda
    const tienda = await this.db.query('SELECT * FROM Tienda WHERE idTienda = ?', [data.idTienda]);
    if (tienda.rows.length === 0) {
      throw new NotFoundException(`La tienda con id ${data.idTienda} no existe`);
    }

    // Validar que el nombreUsuario no esté duplicado
    const existente = await this.db.query('SELECT * FROM Usuario WHERE nombreUsuario = ?', [data.nombreUsuario]);
    if (existente.rows.length > 0) {
      throw new BadRequestException('El nombre de usuario ya existe');
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(data.contrasenia, 10);

    await this.db.query(
      `INSERT INTO Usuario (nombres, apellidos, fechaNacimiento, idRol, 
      idTienda,nombreUsuario, contrasenia, estado)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.nombres, data.apellidos, data.fechaNacimiento, data.idRol, data.idTienda,data.nombreUsuario,
      hash, data.estado],
    );

    return { mensaje: 'Usuario creado correctamente' };
  }

  async eliminar(id: number) {
    const result = await this.db.query('DELETE FROM Usuario WHERE idUsuario = ?', [id]);
    if (result.rowsAffected === 0) {
      throw new NotFoundException('El usuario no existe');
    }
    return { mensaje: 'Usuario eliminado correctamente' };
  }
}
