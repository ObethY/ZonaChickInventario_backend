import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class RolService {
    constructor(private readonly db: DatabaseService) {}

    async read() {
        const result = await this.db.query('SELECT * FROM Rol');
        return result.rows;
    }

    async create(nombreRol: string, descripcion: string) {
        await this.db.query(
            'INSERT INTO Rol (nombreRol, descripcion) VALUES (?, ?)',
            [nombreRol, descripcion],
        );
    return { mensaje: 'Rol Creada creado correctamente' };
  }

}
