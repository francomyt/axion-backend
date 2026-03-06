import { Producto } from '../../domain/entities';
export declare class CreateProducto {
    execute(data: Omit<Producto, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<Producto>;
}
//# sourceMappingURL=CreateProducto.d.ts.map