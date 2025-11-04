import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { TiendaModule } from './tienda/tienda.module';
import { UsuarioModule } from './usuario/usuario.module';
import { RolService } from './rol/rol.service';
import { RolController } from './rol/rol.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    TiendaModule,
    UsuarioModule,
  ],
  providers: [RolService],
  controllers: [RolController],
})
export class AppModule {}
