import { Producto } from '../../domain/entities'
import { FiltrosProducto } from '../../domain/repositories/IProductoRepository'
import { PRODUCTOS_MOCK } from '../../infrastructure/db/mock-data'

/**
 * Caso de Uso: Obtener lista de productos
 * Aplica filtros de búsqueda, categoría y paginación.
 *
 * En producción: reemplazar el import de mock-data con
 * una inyección de IProductoRepository real (PostgreSQL, etc.)
 */
export class GetProductos {
    async execute(filtros?: FiltrosProducto): Promise<{
        data: Producto[]
        total: number
        pagina: number
        limite: number
    }> {
        let productos = PRODUCTOS_MOCK.filter((p) => p.activo)

        // Filtro por tipoProducto
        if (filtros?.tipoProducto) {
            productos = productos.filter((p) =>
                p.tipoProducto === filtros.tipoProducto
            )
        }

        // Filtro por categoría
        if (filtros?.categoria) {
            productos = productos.filter((p) =>
                p.categoria.toLowerCase() === filtros.categoria!.toLowerCase()
            )
        }

        // Filtro por búsqueda de texto
        if (filtros?.busqueda) {
            const busq = filtros.busqueda.toLowerCase()
            productos = productos.filter(
                (p) =>
                    p.nombre.toLowerCase().includes(busq) ||
                    p.descripcionCorta.toLowerCase().includes(busq) ||
                    p.categoria.toLowerCase().includes(busq)
            )
        }

        // Ordenamiento
        switch (filtros?.ordenarPor) {
            case 'precio_asc':
                productos.sort((a, b) => a.precio - b.precio)
                break
            case 'precio_desc':
                productos.sort((a, b) => b.precio - a.precio)
                break
            case 'rating':
                productos.sort((a, b) => b.rating - a.rating)
                break
            case 'reciente':
                productos.sort(
                    (a, b) =>
                        new Date(b.creadoEn).getTime() - new Date(a.creadoEn).getTime()
                )
                break
        }

        const total = productos.length
        const pagina = filtros?.pagina ?? 1
        const limite = filtros?.limite ?? 20
        const inicio = (pagina - 1) * limite
        const datos = productos.slice(inicio, inicio + limite)

        return { data: datos, total, pagina, limite }
    }
}

/**
 * Caso de Uso: Obtener un producto por ID
 */
export class GetProductoById {
    async execute(id: string): Promise<Producto | null> {
        return PRODUCTOS_MOCK.find((p) => p.id === id && p.activo) ?? null
    }
}
