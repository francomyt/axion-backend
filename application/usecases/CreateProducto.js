"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProducto = void 0;
const mock_data_1 = require("../../infrastructure/db/mock-data");
const uuid_1 = require("uuid");
class CreateProducto {
    async execute(data) {
        const nuevoProducto = {
            ...data,
            id: (0, uuid_1.v4)(),
            creadoEn: new Date(),
            actualizadoEn: new Date(),
        };
        mock_data_1.PRODUCTOS_MOCK.push(nuevoProducto);
        return nuevoProducto;
    }
}
exports.CreateProducto = CreateProducto;
//# sourceMappingURL=CreateProducto.js.map