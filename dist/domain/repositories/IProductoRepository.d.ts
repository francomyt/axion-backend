import { Producto } from '../entities';
/**
 * Puerto (interfaz) del repositorio de productos.
 * Implementar en la capa de infraestructura (DB, mock, etc.)
 */
export interface IProductoRepository {
    findAll(filtros?: FiltrosProducto): Promise<Producto[]>;
    findById(id: string): Promise<Producto | null>;
    findByCategoria(categoria: string): Promise<Producto[]>;
    create(producto: Omit<Producto, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<Producto>;
    update(id: string, data: Partial<Producto>): Promise<Producto | null>;
    delete(id: string): Promise<boolean>;
}
export interface FiltrosProducto {
    categoria?: string;
    tipoProducto?: string;
    busqueda?: string;
    activo?: boolean;
    ordenarPor?: 'precio_asc' | 'precio_desc' | 'rating' | 'reciente';
    pagina?: number;
    limite?: number;
}
//# sourceMappingURL=IProductoRepository.d.ts.map