import { TransaccionesService } from './transacciones.service';
import { CrearTransaccionDto } from './dto/crear-transaccion.dto';
import { ActualizarTransaccionDto } from './dto/actualizar-transaccion.dto';
export declare class TransaccionesController {
    private readonly transaccionesService;
    constructor(transaccionesService: TransaccionesService);
    crear(dto: CrearTransaccionDto): import("../generated/prisma/models").Prisma__TransaccionClient<{
        categoria: {
            nombre: string;
            creadoEn: Date;
            id: number;
        };
    } & {
        id: number;
        descripcion: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tipo: import("../generated/prisma/enums").TipoTransaccion;
        categoriaId: number;
        fecha: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    obtenerTodas(): import("../generated/prisma/internal/prismaNamespace").PrismaPromise<({
        categoria: {
            nombre: string;
            creadoEn: Date;
            id: number;
        };
    } & {
        id: number;
        descripcion: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tipo: import("../generated/prisma/enums").TipoTransaccion;
        categoriaId: number;
        fecha: Date;
    })[]>;
    obtenerUna(id: number): import("../generated/prisma/models").Prisma__TransaccionClient<{
        categoria: {
            nombre: string;
            creadoEn: Date;
            id: number;
        };
    } & {
        id: number;
        descripcion: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tipo: import("../generated/prisma/enums").TipoTransaccion;
        categoriaId: number;
        fecha: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    actualizar(id: number, dto: ActualizarTransaccionDto): import("../generated/prisma/models").Prisma__TransaccionClient<{
        categoria: {
            nombre: string;
            creadoEn: Date;
            id: number;
        };
    } & {
        id: number;
        descripcion: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tipo: import("../generated/prisma/enums").TipoTransaccion;
        categoriaId: number;
        fecha: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    eliminar(id: number): import("../generated/prisma/models").Prisma__TransaccionClient<{
        id: number;
        descripcion: string;
        monto: import("@prisma/client-runtime-utils").Decimal;
        tipo: import("../generated/prisma/enums").TipoTransaccion;
        categoriaId: number;
        fecha: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
}
