/**
 * Entidad de Dominio: Producto
 * Define la estructura central de un producto de software.
 */
export interface Producto {
    id: string
    tipoProducto: 'software' | 'gaming' | 'servicio'
    nombre: string
    descripcion: string
    descripcionCorta: string
    categoria: CategoriaProducto
    precio: number
    moneda: 'USD' | 'ARS'
    tipoLicencia?: TipoLicencia
    rating: number
    totalResenas: number
    tag?: string | null
    funcionalidades: string[]
    imagenUrl?: string
    // --- Campos específicos de Gaming ---
    framework?: string[]
    icono?: string
    colorAcento?: string
    // -------------------------------------
    activo: boolean
    creadoEn: Date
    actualizadoEn: Date
}

export type CategoriaProducto =
    | 'Gestión Empresarial'
    | 'Control de Inventario'
    | 'E-Commerce'
    | 'Gestión de Turnos'
    | 'Marketing'
    | 'Scripts RP'
    | 'Mapeos MLO'
    | 'Sistemas'
    | 'HUDs & UI'
    | 'Packs'
    | 'Mapas Fortnite'

export type TipoLicencia = 'Perpetua' | 'Anual' | 'Mensual'

/**
 * Entidad de Dominio: Presupuesto
 */
export interface Presupuesto {
    id: string
    tipoProyecto: string
    funcionalidades: string[]
    paginasEstimadas: string
    plazo: string
    presupuesto: string
    nombre: string
    empresa?: string
    email: string
    telefono: string
    descripcion: string
    estado: 'pendiente' | 'en_revision' | 'enviado' | 'cerrado'
    creadoEn: Date
}

/**
 * Entidad de Dominio: Turno de Diagnóstico
 */
export interface TurnoDiagnostico {
    id: string
    nombreLocal: string
    tipoNegocio: string
    empleados: string
    problemaPrincipal: string
    nombre: string
    email: string
    telefono: string
    localidad: string
    fechaPreferida: string
    horaPreferida: 'manana' | 'mediodia' | 'tarde'
    estado: 'pendiente' | 'confirmado' | 'realizado' | 'cancelado'
    creadoEn: Date
}
