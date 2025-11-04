import { Controller, Get, Post, Body } from '@nestjs/common';
import { TiendaService } from './tienda.service';

@Controller('tienda')
export class TiendaController {
  constructor(private readonly tiendaService: TiendaService) {}

  @Get()
  async obtenerTodos() {
    return this.tiendaService.obtenerTodos();
  }

  @Post()
  async crear(@Body() body: { nombreTienda: string; ubicacion: string }) {
    return this.tiendaService.crear(body.nombreTienda, body.ubicacion);
  }
}
