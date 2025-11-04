import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';

@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @Get()
  async read() {
    return this.usuarioService.read();
  }

  @Post()
  async crear(@Body() body: CrearUsuarioDto) {
    return this.usuarioService.create(body);
  }
}
