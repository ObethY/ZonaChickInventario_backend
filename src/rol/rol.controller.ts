import { Controller, Get, Post, Body } from '@nestjs/common';
import { RolService } from './rol.service';

@Controller('rol')
export class RolController {

    constructor(private readonly RolService: RolService) {}
    
    @Get()
    async read() {
        return this.RolService.read();
    }
    
    @Post()
    async crear(@Body() body: { nombreRol: string; descripcion: string }) {
        return this.RolService.create(body.nombreRol, body.descripcion);
    }
}
