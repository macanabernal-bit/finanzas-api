import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CrearTransaccionDto } from './dto/crear-transaccion.dto';
import { ActualizarTransaccionDto } from './dto/actualizar-transaccion.dto';

@Injectable()
export class TransaccionesService {
  constructor(private readonly prisma: PrismaService) {}

  crear(dto: CrearTransaccionDto) {
    return this.prisma.transaccion.create({
      data: dto,
      include: { categoria: true },
    });
  }

  obtenerTodas() {
    return this.prisma.transaccion.findMany({
      include: { categoria: true },
      orderBy: { id: 'asc' },
    });
  }

  obtenerUna(id: number) {
    return this.prisma.transaccion.findUniqueOrThrow({
      where: { id },
      include: { categoria: true },
    });
  }

  actualizar(id: number, dto: ActualizarTransaccionDto) {
    return this.prisma.transaccion.update({
      where: { id },
      data: dto,
      include: { categoria: true },
    });
  }

  eliminar(id: number) {
    return this.prisma.transaccion.delete({ where: { id } });
  }
}