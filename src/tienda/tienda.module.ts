import { Module } from '@nestjs/common';
import { TiendaService } from './tienda.service';
import { TiendaController } from './tienda.controller';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule], 
  controllers: [TiendaController],
  providers: [TiendaService],
})
export class TiendaModule {}
