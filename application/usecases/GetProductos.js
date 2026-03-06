"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProductoById = exports.GetProductos = void 0;
const mock_data_1 = require("../../infrastructure/db/mock-data");
/**
 * Caso de Uso: Obtener lista de productos
 * Aplica filtros de búsqueda, categoría y paginación.
 *
 * En producción: reemplazar el import de mock-data con
 * una inyección de IProductoRepository real (PostgreSQL, etc.)
 */
class GetProductos {
    async execute(filtros) {
        let productos = mock_data_1.PRODUCTOS_MOCK.filter((p) => p.activo);
        // Filtro por tipoProducto
        if (filtros?.tipoProducto) {
            productos = productos.filter((p) => p.tipoProducto === filtros.tipoProducto);
        }
        // Filtro por categoría
        if (filtros?.categoria) {
            productos = productos.filter((p) => p.categoria.toLowerCase() === filtros.categoria.toLowerCase());
        }
        // Filtro por búsqueda de texto
        if (filtros?.busqueda) {
            const busq = filtros.busqueda.toLowerCase();
            productos = productos.filter((p) => p.nombre.toLowerCase().includes(busq) ||
                p.descripcionCorta.toLowerCase().includes(busq) ||
                p.categoria.toLowerCase().includes(busq));
        }
        // Ordenamiento
        switch (filtros?.ordenarPor) {
            case 'precio_asc':
                productos.sort((a, b) => a.precio - b.precio);
                break;
            case 'precio_desc':
                productos.sort((a, b) => b.precio - a.precio);
                break;
            case 'rating':
                productos.sort((a, b) => b.rating - a.rating);
                break;
            case 'reciente':
                productos.sort((a, b) => new Date(b.creadoEn).getTime() - new Date(a.creadoEn).getTime());
                break;
        }
        const total = productos.length;
        const pagina = filtros?.pagina ?? 1;
        const limite = filtros?.limite ?? 20;
        const inicio = (pagina - 1) * limite;
        const datos = productos.slice(inicio, inicio + limite);
        return { data: datos, total, pagina, limite };
    }
}
exports.GetProductos = GetProductos;
/**
 * Caso de Uso: Obtener un producto por ID
 */
class GetProductoById {
    async execute(id) {
        return mock_data_1.PRODUCTOS_MOCK.find((p) => p.id === id && p.activo) ?? null;
    }
}
exports.GetProductoById = GetProductoById;
//# sourceMappingURL=GetProductos.js.map