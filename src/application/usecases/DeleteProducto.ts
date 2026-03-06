import { PRODUCTOS_MOCK } from '../../infrastructure/db/mock-data'

export class DeleteProducto {
    async execute(id: string): Promise<boolean> {
        const index = PRODUCTOS_MOCK.findIndex((p) => p.id === id)

        if (index === -1) {
            return false
        }

        PRODUCTOS_MOCK.splice(index, 1)

        return true
    }
}
