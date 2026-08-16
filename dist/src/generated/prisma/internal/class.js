"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientClass = getPrismaClientClass;
const runtime = __importStar(require("@prisma/client/runtime/client"));
const config = {
    "previewFeatures": [],
    "clientVersion": "7.9.1",
    "engineVersion": "e922089b7d7502aff4249d5da3420f6fa55fc6ad",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider     = \"prisma-client\"\n  output       = \"../src/generated/prisma\"\n  moduleFormat = \"cjs\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum TipoTransaccion {\n  INGRESO\n  GASTO\n}\n\nmodel Categoria {\n  id            Int           @id @default(autoincrement())\n  nombre        String        @unique\n  creadoEn      DateTime      @default(now())\n  transacciones Transaccion[]\n\n  @@map(\"categorias\")\n}\n\nmodel Transaccion {\n  id          Int             @id @default(autoincrement())\n  descripcion String\n  monto       Decimal         @db.Decimal(12, 2)\n  tipo        TipoTransaccion\n  fecha       DateTime        @default(now())\n  categoriaId Int\n  categoria   Categoria       @relation(fields: [categoriaId], references: [id])\n\n  @@index([categoriaId])\n  @@map(\"transacciones\")\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Categoria\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nombre\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"creadoEn\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"transacciones\",\"kind\":\"object\",\"type\":\"Transaccion\",\"relationName\":\"CategoriaToTransaccion\"}],\"dbName\":\"categorias\"},\"Transaccion\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"descripcion\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"monto\",\"kind\":\"scalar\",\"type\":\"Decimal\"},{\"name\":\"tipo\",\"kind\":\"enum\",\"type\":\"TipoTransaccion\"},{\"name\":\"fecha\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"categoriaId\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"categoria\",\"kind\":\"object\",\"type\":\"Categoria\",\"relationName\":\"CategoriaToTransaccion\"}],\"dbName\":\"transacciones\"}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"categoria\",\"transacciones\",\"_count\",\"Categoria.findUnique\",\"Categoria.findUniqueOrThrow\",\"Categoria.findFirst\",\"Categoria.findFirstOrThrow\",\"Categoria.findMany\",\"data\",\"Categoria.createOne\",\"Categoria.createMany\",\"Categoria.createManyAndReturn\",\"Categoria.updateOne\",\"Categoria.updateMany\",\"Categoria.updateManyAndReturn\",\"create\",\"update\",\"Categoria.upsertOne\",\"Categoria.deleteOne\",\"Categoria.deleteMany\",\"having\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Categoria.groupBy\",\"Categoria.aggregate\",\"Transaccion.findUnique\",\"Transaccion.findUniqueOrThrow\",\"Transaccion.findFirst\",\"Transaccion.findFirstOrThrow\",\"Transaccion.findMany\",\"Transaccion.createOne\",\"Transaccion.createMany\",\"Transaccion.createManyAndReturn\",\"Transaccion.updateOne\",\"Transaccion.updateMany\",\"Transaccion.updateManyAndReturn\",\"Transaccion.upsertOne\",\"Transaccion.deleteOne\",\"Transaccion.deleteMany\",\"Transaccion.groupBy\",\"Transaccion.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"descripcion\",\"monto\",\"TipoTransaccion\",\"tipo\",\"fecha\",\"categoriaId\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"nombre\",\"creadoEn\",\"every\",\"some\",\"none\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"createMany\",\"set\",\"disconnect\",\"delete\",\"connect\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "dhYgBwQAAEsAIC4AAEcAMC8AAAkAEDAAAEcAMDECAAAAAUMBAAAAAURAAEoAIQEAAAABACAKAwAATwAgLgAATAAwLwAAAwAQMAAATAAwMQIASAAhMgEASQAhMxAATQAhNQAATjUiNkAASgAhNwIASAAhAQMAAHAAIAoDAABPACAuAABMADAvAAADABAwAABMADAxAgAAAAEyAQBJACEzEABNACE1AABONSI2QABKACE3AgBIACEDAAAAAwAgAQAABAAwAgAABQAgAQAAAAMAIAEAAAABACAHBAAASwAgLgAARwAwLwAACQAQMAAARwAwMQIASAAhQwEASQAhREAASgAhAQQAAG8AIAMAAAAJACABAAAKADACAAABACADAAAACQAgAQAACgAwAgAAAQAgAwAAAAkAIAEAAAoAMAIAAAEAIAQEAABuACAxAgAAAAFDAQAAAAFEQAAAAAEBCwAADgAgAzECAAAAAUMBAAAAAURAAAAAAQELAAAQADABCwAAEAAwBAQAAGEAIDECAFkAIUMBAFUAIURAAFgAIQIAAAABACALAAATACADMQIAWQAhQwEAVQAhREAAWAAhAgAAAAkAIAsAABUAIAIAAAAJACALAAAVACADAAAAAQAgEgAADgAgEwAAEwAgAQAAAAEAIAEAAAAJACAFBQAAXAAgGAAAXQAgGQAAYAAgGgAAXwAgGwAAXgAgBi4AAEYAMC8AABwAEDAAAEYAMDECADYAIUMBADcAIURAADoAIQMAAAAJACABAAAbADAXAAAcACADAAAACQAgAQAACgAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAHAwAAWwAgMQIAAAABMgEAAAABMxAAAAABNQAAADUCNkAAAAABNwIAAAABAQsAACQAIAYxAgAAAAEyAQAAAAEzEAAAAAE1AAAANQI2QAAAAAE3AgAAAAEBCwAAJgAwAQsAACYAMAcDAABaACAxAgBZACEyAQBVACEzEABWACE1AABXNSI2QABYACE3AgBZACECAAAABQAgCwAAKQAgBjECAFkAITIBAFUAITMQAFYAITUAAFc1IjZAAFgAITcCAFkAIQIAAAADACALAAArACACAAAAAwAgCwAAKwAgAwAAAAUAIBIAACQAIBMAACkAIAEAAAAFACABAAAAAwAgBQUAAFAAIBgAAFEAIBkAAFQAIBoAAFMAIBsAAFIAIAkuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzEAA4ACE1AAA5NSI2QAA6ACE3AgA2ACEDAAAAAwAgAQAAMQAwFwAAMgAgAwAAAAMAIAEAAAQAMAIAAAUAIAkuAAA1ADAvAAAyABAwAAA1ADAxAgA2ACEyAQA3ACEzEAA4ACE1AAA5NSI2QAA6ACE3AgA2ACENBQAAPAAgGAAARQAgGQAAPAAgGgAAPAAgGwAAPAAgOAIAAAABOQIAAAAEOgIAAAAEOwIAAAABPAIAAAABPQIAAAABPgIAAAABPwIARAAhDgUAADwAIBoAAEMAIBsAAEMAIDgBAAAAATkBAAAABDoBAAAABDsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAEIAIUABAAAAAUEBAAAAAUIBAAAAAQ0FAAA8ACAYAABBACAZAABBACAaAABBACAbAABBACA4EAAAAAE5EAAAAAQ6EAAAAAQ7EAAAAAE8EAAAAAE9EAAAAAE-EAAAAAE_EABAACEHBQAAPAAgGgAAPwAgGwAAPwAgOAAAADUCOQAAADUIOgAAADUIPwAAPjUiCwUAADwAIBoAAD0AIBsAAD0AIDhAAAAAATlAAAAABDpAAAAABDtAAAAAATxAAAAAAT1AAAAAAT5AAAAAAT9AADsAIQsFAAA8ACAaAAA9ACAbAAA9ACA4QAAAAAE5QAAAAAQ6QAAAAAQ7QAAAAAE8QAAAAAE9QAAAAAE-QAAAAAE_QAA7ACEIOAIAAAABOQIAAAAEOgIAAAAEOwIAAAABPAIAAAABPQIAAAABPgIAAAABPwIAPAAhCDhAAAAAATlAAAAABDpAAAAABDtAAAAAATxAAAAAAT1AAAAAAT5AAAAAAT9AAD0AIQcFAAA8ACAaAAA_ACAbAAA_ACA4AAAANQI5AAAANQg6AAAANQg_AAA-NSIEOAAAADUCOQAAADUIOgAAADUIPwAAPzUiDQUAADwAIBgAAEEAIBkAAEEAIBoAAEEAIBsAAEEAIDgQAAAAATkQAAAABDoQAAAABDsQAAAAATwQAAAAAT0QAAAAAT4QAAAAAT8QAEAAIQg4EAAAAAE5EAAAAAQ6EAAAAAQ7EAAAAAE8EAAAAAE9EAAAAAE-EAAAAAE_EABBACEOBQAAPAAgGgAAQwAgGwAAQwAgOAEAAAABOQEAAAAEOgEAAAAEOwEAAAABPAEAAAABPQEAAAABPgEAAAABPwEAQgAhQAEAAAABQQEAAAABQgEAAAABCzgBAAAAATkBAAAABDoBAAAABDsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAEMAIUABAAAAAUEBAAAAAUIBAAAAAQ0FAAA8ACAYAABFACAZAAA8ACAaAAA8ACAbAAA8ACA4AgAAAAE5AgAAAAQ6AgAAAAQ7AgAAAAE8AgAAAAE9AgAAAAE-AgAAAAE_AgBEACEIOAgAAAABOQgAAAAEOggAAAAEOwgAAAABPAgAAAABPQgAAAABPggAAAABPwgARQAhBi4AAEYAMC8AABwAEDAAAEYAMDECADYAIUMBADcAIURAADoAIQcEAABLACAuAABHADAvAAAJABAwAABHADAxAgBIACFDAQBJACFEQABKACEIOAIAAAABOQIAAAAEOgIAAAAEOwIAAAABPAIAAAABPQIAAAABPgIAAAABPwIAPAAhCzgBAAAAATkBAAAABDoBAAAABDsBAAAAATwBAAAAAT0BAAAAAT4BAAAAAT8BAEMAIUABAAAAAUEBAAAAAUIBAAAAAQg4QAAAAAE5QAAAAAQ6QAAAAAQ7QAAAAAE8QAAAAAE9QAAAAAE-QAAAAAE_QAA9ACEDRQAAAwAgRgAAAwAgRwAAAwAgCgMAAE8AIC4AAEwAMC8AAAMAEDAAAEwAMDECAEgAITIBAEkAITMQAE0AITUAAE41IjZAAEoAITcCAEgAIQg4EAAAAAE5EAAAAAQ6EAAAAAQ7EAAAAAE8EAAAAAE9EAAAAAE-EAAAAAE_EABBACEEOAAAADUCOQAAADUIOgAAADUIPwAAPzUiCQQAAEsAIC4AAEcAMC8AAAkAEDAAAEcAMDECAEgAIUMBAEkAIURAAEoAIUgAAAkAIEkAAAkAIAAAAAAAAU0BAAAAAQVNEAAAAAFTEAAAAAFUEAAAAAFVEAAAAAFWEAAAAAEBTQAAADUCAU1AAAAAAQVNAgAAAAFTAgAAAAFUAgAAAAFVAgAAAAFWAgAAAAEFEgAAcgAgEwAAdQAgSgAAcwAgSwAAdAAgUAAAAQAgAxIAAHIAIEoAAHMAIFAAAAEAIAAAAAAACxIAAGIAMBMAAGcAMEoAAGMAMEsAAGQAMEwAAGUAIE0AAGYAME4AAGYAME8AAGYAMFAAAGYAMFEAAGgAMFIAAGkAMAUxAgAAAAEyAQAAAAEzEAAAAAE1AAAANQI2QAAAAAECAAAABQAgEgAAbQAgAwAAAAUAIBIAAG0AIBMAAGwAIAELAABxADAKAwAATwAgLgAATAAwLwAAAwAQMAAATAAwMQIAAAABMgEASQAhMxAATQAhNQAATjUiNkAASgAhNwIASAAhAgAAAAUAIAsAAGwAIAIAAABqACALAABrACAJLgAAaQAwLwAAagAQMAAAaQAwMQIASAAhMgEASQAhMxAATQAhNQAATjUiNkAASgAhNwIASAAhCS4AAGkAMC8AAGoAEDAAAGkAMDECAEgAITIBAEkAITMQAE0AITUAAE41IjZAAEoAITcCAEgAIQUxAgBZACEyAQBVACEzEABWACE1AABXNSI2QABYACEFMQIAWQAhMgEAVQAhMxAAVgAhNQAAVzUiNkAAWAAhBTECAAAAATIBAAAAATMQAAAAATUAAAA1AjZAAAAAAQQSAABiADBKAABjADBMAABlACBQAABmADAAAQQAAG8AIAUxAgAAAAEyAQAAAAEzEAAAAAE1AAAANQI2QAAAAAEDMQIAAAABQwEAAAABREAAAAABAgAAAAEAIBIAAHIAIAMAAAAJACASAAByACATAAB2ACAFAAAACQAgCwAAdgAgMQIAWQAhQwEAVQAhREAAWAAhAzECAFkAIUMBAFUAIURAAFgAIQIEBgIFAAMBAwABAQQHAAAAAAUFAAgYAAkZAAoaAAsbAAwAAAAAAAUFAAgYAAkZAAoaAAsbAAwBAwABAQMAAQUFABEYABIZABMaABQbABUAAAAAAAUFABEYABIZABMaABQbABUGAgEHCAEICwEJDAEKDQEMDwENEQQOEgUPFAEQFgQRFwYUGAEVGQEWGgQcHQcdHg0eHwIfIAIgIQIhIgIiIwIjJQIkJwQlKA4mKgInLAQoLQ8pLgIqLwIrMAQsMxAtNBY"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.js"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.js");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map