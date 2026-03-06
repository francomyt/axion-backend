import { Producto } from '../../domain/entities'
import { PRODUCTOS_MOCK } from '../../infrastructure/db/mock-data'
import { v4 as uuidv4 } from 'uuid'

export class CreateProducto {
    async execute(data: Omit<Producto, 'id' | 'creadoEn' | 'actualizadoEn'>): Promise<Producto> {
        const nuevoProducto: Producto = {
            ...data,
            id: uuidv4(),
            creadoEn: new Date(),
            actualizadoEn: new Date(),
        }

        PRODUCTOS_MOCK.push(nuevoProducto)

        return nuevoProducto
    }
}
