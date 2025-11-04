import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class TiendaService {
    constructor(private readonly db: DatabaseService) {}

    async obtenerTodos() {
        const result = await this.db.query('SELECT * FROM Tienda');
        return result.rows;
    }

    async crear(nombreTienda: string, ubicacion: string) {
        await this.db.query(
            'INSERT INTO Tienda (nombreTienda, ubicacion) VALUES (?, ?)',
            [nombreTienda, ubicacion],
        );
    return { mensaje: 'Tienda Creada creado correctamente' };
  }

}
