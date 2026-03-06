"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProducto = void 0;
const mock_data_1 = require("../../infrastructure/db/mock-data");
class UpdateProducto {
    async execute(id, data) {
        const index = mock_data_1.PRODUCTOS_MOCK.findIndex((p) => p.id === id);
        if (index === -1) {
            return null;
        }
        // Se actualizan los datos preservando el id y creadoEn, y se actualiza la fecha
        const productoActualizado = {
            ...mock_data_1.PRODUCTOS_MOCK[index],
            ...data,
            id: mock_data_1.PRODUCTOS_MOCK[index].id,
            creadoEn: mock_data_1.PRODUCTOS_MOCK[index].creadoEn,
            actualizadoEn: new Date(),
        };
        mock_data_1.PRODUCTOS_MOCK[index] = productoActualizado;
        return productoActualizado;
    }
}
exports.UpdateProducto = UpdateProducto;
//# sourceMappingURL=UpdateProducto.js.map