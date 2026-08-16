import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriasModule } from './categorias/categorias.module';
import { TransaccionesModule } from './transacciones/transacciones.module';

@Module({
  imports: [PrismaModule, CategoriasModule, TransaccionesModule],
})
export class AppModule {}