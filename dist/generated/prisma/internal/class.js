import * as runtime from "@prisma/client/runtime/client";
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "postgresql",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum UserStatus {\n  ACTIVE\n  SUSPENDED\n}\n\nmodel User {\n  id                String     @id @default(uuid()) @db.Uuid\n  mobileNumber      String?    @unique @map(\"mobile_number\") @db.VarChar(16)\n  googleSubject     String?    @unique @map(\"google_subject\") @db.VarChar(255)\n  fullName          String?    @map(\"full_name\") @db.VarChar(120)\n  preferredLanguage String     @default(\"en\") @map(\"preferred_language\") @db.VarChar(16)\n  status            UserStatus @default(ACTIVE)\n  createdAt         DateTime   @default(now()) @map(\"created_at\") @db.Timestamptz(6)\n  updatedAt         DateTime   @updatedAt @map(\"updated_at\") @db.Timestamptz(6)\n\n  @@map(\"users\")\n}\n",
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
config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"mobileNumber\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"mobile_number\"},{\"name\":\"googleSubject\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"google_subject\"},{\"name\":\"fullName\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"full_name\"},{\"name\":\"preferredLanguage\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"preferred_language\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"UserStatus\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"updated_at\"}],\"dbName\":\"users\",\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"User.findUnique\",\"User.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"User.findFirst\",\"User.findFirstOrThrow\",\"User.findMany\",\"data\",\"User.createOne\",\"User.createMany\",\"User.createManyAndReturn\",\"User.updateOne\",\"User.updateMany\",\"User.updateManyAndReturn\",\"create\",\"update\",\"User.upsertOne\",\"User.deleteOne\",\"User.deleteMany\",\"having\",\"_count\",\"_min\",\"_max\",\"User.groupBy\",\"User.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"mobileNumber\",\"googleSubject\",\"fullName\",\"preferredLanguage\",\"UserStatus\",\"status\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"set\"]"),
    graph: "OQkQCxoAACsAMBsAAAQAEBwAACsAMB0BAAAAAR4BAAAAAR8BAAAAASABAC0AISEBAC4AISMAAC8jIiRAADAAISVAADAAIQEAAAABACABAAAAAQAgCxoAACsAMBsAAAQAEBwAACsAMB0BACwAIR4BAC0AIR8BAC0AISABAC0AISEBAC4AISMAAC8jIiRAADAAISVAADAAIQMeAAAyACAfAAAyACAgAAAyACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAIHQEAAAABHgEAAAABHwEAAAABIAEAAAABIQEAAAABIwAAACMCJEAAAAABJUAAAAABAQgAAAkAIAgdAQAAAAEeAQAAAAEfAQAAAAEgAQAAAAEhAQAAAAEjAAAAIwIkQAAAAAElQAAAAAEBCAAACwAwAQgAAAsAMAgdAQA2ACEeAQA3ACEfAQA3ACEgAQA3ACEhAQA2ACEjAAA4IyIkQAA5ACElQAA5ACECAAAAAQAgCAAADgAgCB0BADYAIR4BADcAIR8BADcAISABADcAISEBADYAISMAADgjIiRAADkAISVAADkAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBhUAADMAIBYAADUAIBcAADQAIB4AADIAIB8AADIAICAAADIAIAsaAAAaADAbAAAXABAcAAAaADAdAQAbACEeAQAcACEfAQAcACEgAQAcACEhAQAdACEjAAAeIyIkQAAfACElQAAfACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAsaAAAaADAbAAAXABAcAAAaADAdAQAbACEeAQAcACEfAQAcACEgAQAcACEhAQAdACEjAAAeIyIkQAAfACElQAAfACELFQAAIQAgFgAAJgAgFwAAJgAgJgEAAAABJwEAAAAEKAEAAAAEKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAKgAhDhUAACgAIBYAACkAIBcAACkAICYBAAAAAScBAAAABSgBAAAABSkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BACcAIS4BAAAAAS8BAAAAATABAAAAAQ4VAAAhACAWAAAmACAXAAAmACAmAQAAAAEnAQAAAAQoAQAAAAQpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAlACEuAQAAAAEvAQAAAAEwAQAAAAEHFQAAIQAgFgAAJAAgFwAAJAAgJgAAACMCJwAAACMIKAAAACMILQAAIyMiCxUAACEAIBYAACIAIBcAACIAICZAAAAAASdAAAAABChAAAAABClAAAAAASpAAAAAAStAAAAAASxAAAAAAS1AACAAIQsVAAAhACAWAAAiACAXAAAiACAmQAAAAAEnQAAAAAQoQAAAAAQpQAAAAAEqQAAAAAErQAAAAAEsQAAAAAEtQAAgACEIJgIAAAABJwIAAAAEKAIAAAAEKQIAAAABKgIAAAABKwIAAAABLAIAAAABLQIAIQAhCCZAAAAAASdAAAAABChAAAAABClAAAAAASpAAAAAAStAAAAAASxAAAAAAS1AACIAIQcVAAAhACAWAAAkACAXAAAkACAmAAAAIwInAAAAIwgoAAAAIwgtAAAjIyIEJgAAACMCJwAAACMIKAAAACMILQAAJCMiDhUAACEAIBYAACYAIBcAACYAICYBAAAAAScBAAAABCgBAAAABCkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BACUAIS4BAAAAAS8BAAAAATABAAAAAQsmAQAAAAEnAQAAAAQoAQAAAAQpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAmACEuAQAAAAEvAQAAAAEwAQAAAAEOFQAAKAAgFgAAKQAgFwAAKQAgJgEAAAABJwEAAAAFKAEAAAAFKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAJwAhLgEAAAABLwEAAAABMAEAAAABCCYCAAAAAScCAAAABSgCAAAABSkCAAAAASoCAAAAASsCAAAAASwCAAAAAS0CACgAIQsmAQAAAAEnAQAAAAUoAQAAAAUpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQApACEuAQAAAAEvAQAAAAEwAQAAAAELFQAAIQAgFgAAJgAgFwAAJgAgJgEAAAABJwEAAAAEKAEAAAAEKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAKgAhCxoAACsAMBsAAAQAEBwAACsAMB0BACwAIR4BAC0AIR8BAC0AISABAC0AISEBAC4AISMAAC8jIiRAADAAISVAADAAIQgmAQAAAAEnAQAAAAQoAQAAAAQpAQAAAAEqAQAAAAErAQAAAAEsAQAAAAEtAQAxACELJgEAAAABJwEAAAAFKAEAAAAFKQEAAAABKgEAAAABKwEAAAABLAEAAAABLQEAKQAhLgEAAAABLwEAAAABMAEAAAABCyYBAAAAAScBAAAABCgBAAAABCkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BACYAIS4BAAAAAS8BAAAAATABAAAAAQQmAAAAIwInAAAAIwgoAAAAIwgtAAAkIyIIJkAAAAABJ0AAAAAEKEAAAAAEKUAAAAABKkAAAAABK0AAAAABLEAAAAABLUAAIgAhCCYBAAAAAScBAAAABCgBAAAABCkBAAAAASoBAAAAASsBAAAAASwBAAAAAS0BADEAIQAAAAABMQEAAAABATEBAAAAAQExAAAAIwIBMUAAAAABAAAAAAMVAAYWAAcXAAgAAAADFQAGFgAHFwAIAQIBAgMBBQYBBgcBBwgBCQoBCgwCCw0DDA8BDRECDhIEERMBEhQBExUCGBgFGRkJ"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
export function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map