"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productosRouter = void 0;
const express_1 = require("express");
const GetProductos_1 = require("../../application/usecases/GetProductos");
const CreateProducto_1 = require("../../application/usecases/CreateProducto");
const UpdateProducto_1 = require("../../application/usecases/UpdateProducto");
const DeleteProducto_1 = require("../../application/usecases/DeleteProducto");
const auth_middleware_1 = require("../middleware/auth.middleware");
exports.productosRouter = (0, express_1.Router)();
const getProductos = new GetProductos_1.GetProductos();
const getProductoById = new GetProductos_1.GetProductoById();
const createProducto = new CreateProducto_1.CreateProducto();
const updateProducto = new UpdateProducto_1.UpdateProducto();
const deleteProducto = new DeleteProducto_1.DeleteProducto();
/**
 * GET /api/productos
 * Lista de productos con filtros opcionales via query params:
 * - categoria: string
 * - busqueda: string
 * - ordenarPor: 'precio_asc' | 'precio_desc' | 'rating' | 'reciente'
 * - pagina: number (default 1)
 * - limite: number (default 20)
 */
exports.productosRouter.get('/', async (req, res) => {
    try {
        const { categoria, tipoProducto, busqueda, ordenarPor, pagina, limite } = req.query;
        const resultado = await getProductos.execute({
            categoria: categoria,
            tipoProducto: tipoProducto,
            busqueda: busqueda,
            ordenarPor: ordenarPor,
            pagina: pagina ? parseInt(pagina) : 1,
            limite: limite ? parseInt(limite) : 20,
        });
        res.json({
            success: true,
            ...resultado,
        });
    }
    catch (error) {
        console.error('Error al obtener productos:', error);
        res.status(500).json({ success: false, message: 'Error al obtener productos' });
    }
});
/**
 * GET /api/productos/:id
 * Detalle de un producto específico
 */
exports.productosRouter.get('/:id', async (req, res) => {
    try {
        const producto = await getProductoById.execute(req.params.id);
        if (!producto) {
            return res.status(404).json({
                success: false,
                message: `Producto "${req.params.id}" no encontrado`,
            });
        }
        res.json({ success: true, data: producto });
    }
    catch (error) {
        console.error('Error al obtener producto:', error);
        res.status(500).json({ success: false, message: 'Error al obtener el producto' });
    }
});
/**
 * POST /api/productos
 * Crear un nuevo producto (Solo Admin)
 */
exports.productosRouter.post('/', auth_middleware_1.authMiddleware, auth_middleware_1.adminMiddleware, async (req, res) => {
    try {
        const nuevoProducto = await createProducto.execute(req.body);
        res.status(201).json({ success: true, data: nuevoProducto });
    }
    catch (error) {
        console.error('Error al crear producto:', error);
        res.status(500).json({ success: false, message: 'Error al crear producto' });
    }
});
/**
 * PUT /api/productos/:id
 * Actualizar un producto existente (Solo Admin)
 */
exports.productosRouter.put('/:id', auth_middleware_1.authMiddleware, auth_middleware_1.adminMiddleware, async (req, res) => {
    try {
        const productoActualizado = await updateProducto.execute(req.params.id, req.body);
        if (!productoActualizado) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }
        res.json({ success: true, data: productoActualizado });
    }
    catch (error) {
        console.error('Error al actualizar producto:', error);
        res.status(500).json({ success: false, message: 'Error al actualizar producto' });
    }
});
/**
 * DELETE /api/productos/:id
 * Eliminar un producto (Solo Admin)
 */
exports.productosRouter.delete('/:id', auth_middleware_1.authMiddleware, auth_middleware_1.adminMiddleware, async (req, res) => {
    try {
        const eliminado = await deleteProducto.execute(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' });
        }
        res.json({ success: true, message: 'Producto eliminado' });
    }
    catch (error) {
        console.error('Error al eliminar producto:', error);
        res.status(500).json({ success: false, message: 'Error al eliminar producto' });
    }
});
//# sourceMappingURL=productos.routes.js.map