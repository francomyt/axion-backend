import { Producto } from '../../domain/entities';
import { FiltrosProducto } from '../../domain/repositories/IProductoRepository';
/**
 * Caso de Uso: Obtener lista de productos
 * Aplica filtros de búsqueda, categoría y paginación.
 *
 * En producción: reemplazar el import de mock-data con
 * una inyección de IProductoRepository real (PostgreSQL, etc.)
 */
export declare class GetProductos {
    execute(filtros?: FiltrosProducto): Promise<{
        data: Producto[];
        total: number;
        pagina: number;
        limite: number;
    }>;
}
/**
 * Caso de Uso: Obtener un producto por ID
 */
export declare class GetProductoById {
    execute(id: string): Promise<Producto | null>;
}
//# sourceMappingURL=GetProductos.d.ts.map