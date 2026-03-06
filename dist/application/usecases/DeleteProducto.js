"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteProducto = void 0;
const mock_data_1 = require("../../infrastructure/db/mock-data");
class DeleteProducto {
    async execute(id) {
        const index = mock_data_1.PRODUCTOS_MOCK.findIndex((p) => p.id === id);
        if (index === -1) {
            return false;
        }
        mock_data_1.PRODUCTOS_MOCK.splice(index, 1);
        return true;
    }
}
exports.DeleteProducto = DeleteProducto;
//# sourceMappingURL=DeleteProducto.js.map