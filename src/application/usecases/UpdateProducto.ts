import { Producto } from '../../domain/entities'
import { PRODUCTOS_MOCK } from '../../infrastructure/db/mock-data'

export class UpdateProducto {
    async execute(id: string, data: Partial<Producto>): Promise<Producto | null> {
        const index = PRODUCTOS_MOCK.findIndex((p) => p.id === id)

        if (index === -1) {
            return null
        }

        // Se actualizan los datos preservando el id y creadoEn, y se actualiza la fecha
        const productoActualizado: Producto = {
            ...PRODUCTOS_MOCK[index],
            ...data,
            id: PRODUCTOS_MOCK[index].id,
            creadoEn: PRODUCTOS_MOCK[index].creadoEn,
            actualizadoEn: new Date(),
        }

        PRODUCTOS_MOCK[index] = productoActualizado

        return productoActualizado
    }
}
