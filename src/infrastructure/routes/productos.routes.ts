import { Router, Request, Response } from 'express'
import { GetProductos, GetProductoById } from '../../application/usecases/GetProductos'
import { CreateProducto } from '../../application/usecases/CreateProducto'
import { UpdateProducto } from '../../application/usecases/UpdateProducto'
import { DeleteProducto } from '../../application/usecases/DeleteProducto'
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth.middleware'

export const productosRouter = Router()

const getProductos = new GetProductos()
const getProductoById = new GetProductoById()
const createProducto = new CreateProducto()
const updateProducto = new UpdateProducto()
const deleteProducto = new DeleteProducto()

/**
 * GET /api/productos
 * Lista de productos con filtros opcionales via query params:
 * - categoria: string
 * - busqueda: string
 * - ordenarPor: 'precio_asc' | 'precio_desc' | 'rating' | 'reciente'
 * - pagina: number (default 1)
 * - limite: number (default 20)
 */
productosRouter.get('/', async (req: Request, res: Response) => {
    try {
        const { categoria, tipoProducto, busqueda, ordenarPor, pagina, limite } = req.query

        const resultado = await getProductos.execute({
            categoria: categoria as string | undefined,
            tipoProducto: tipoProducto as string | undefined,
            busqueda: busqueda as string | undefined,
            ordenarPor: ordenarPor as 'precio_asc' | 'precio_desc' | 'rating' | 'reciente' | undefined,
            pagina: pagina ? parseInt(pagina as string) : 1,
            limite: limite ? parseInt(limite as string) : 20,
        })

        res.json({
            success: true,
            ...resultado,
        })
    } catch (error) {
        console.error('Error al obtener productos:', error)
        res.status(500).json({ success: false, message: 'Error al obtener productos' })
    }
})

/**
 * GET /api/productos/:id
 * Detalle de un producto específico
 */
productosRouter.get('/:id', async (req: Request, res: Response) => {
    try {
        const producto = await getProductoById.execute(req.params.id)

        if (!producto) {
            return res.status(404).json({
                success: false,
                message: `Producto "${req.params.id}" no encontrado`,
            })
        }

        res.json({ success: true, data: producto })
    } catch (error) {
        console.error('Error al obtener producto:', error)
        res.status(500).json({ success: false, message: 'Error al obtener el producto' })
    }
})

/**
 * POST /api/productos
 * Crear un nuevo producto (Solo Admin)
 */
productosRouter.post('/', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const nuevoProducto = await createProducto.execute(req.body)
        res.status(201).json({ success: true, data: nuevoProducto })
    } catch (error) {
        console.error('Error al crear producto:', error)
        res.status(500).json({ success: false, message: 'Error al crear producto' })
    }
})

/**
 * PUT /api/productos/:id
 * Actualizar un producto existente (Solo Admin)
 */
productosRouter.put('/:id', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const productoActualizado = await updateProducto.execute(req.params.id, req.body)
        if (!productoActualizado) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' })
        }
        res.json({ success: true, data: productoActualizado })
    } catch (error) {
        console.error('Error al actualizar producto:', error)
        res.status(500).json({ success: false, message: 'Error al actualizar producto' })
    }
})

/**
 * DELETE /api/productos/:id
 * Eliminar un producto (Solo Admin)
 */
productosRouter.delete('/:id', authMiddleware, adminMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const eliminado = await deleteProducto.execute(req.params.id)
        if (!eliminado) {
            return res.status(404).json({ success: false, message: 'Producto no encontrado' })
        }
        res.json({ success: true, message: 'Producto eliminado' })
    } catch (error) {
        console.error('Error al eliminar producto:', error)
        res.status(500).json({ success: false, message: 'Error al eliminar producto' })
    }
})
