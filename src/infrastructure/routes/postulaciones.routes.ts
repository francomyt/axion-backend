import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { discordService } from '../services/discord.service'

export const postulacionesRouter = Router()

// Almacenamiento en memoria (reemplazar con DB en producción)
const postulacionesStore: any[] = []

/**
 * POST /api/postulaciones
 * Recibe el formulario de "Trabaja con nosotros".
 */
postulacionesRouter.post('/', async (req: Request, res: Response) => {
    try {
        const {
            nombre,
            email,
            telefono,
            puesto,
            enlaceCv,
            mensaje,
        } = req.body

        // Validaciones básicas
        if (!nombre || !email || !telefono || !puesto) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos mínimos (nombre, email, telefono, puesto)',
            })
        }

        const nuevaPostulacion = {
            id: uuidv4(),
            nombre,
            email,
            telefono,
            puesto,
            enlaceCv: enlaceCv ?? null,
            mensaje: mensaje ?? null,
            estado: 'revision',
            creadoEn: new Date().toISOString(),
        }

        postulacionesStore.push(nuevaPostulacion)

        // Enviar notificación a Discord usanso el servicio
        await discordService.enviarNotificacionPostulacion(nuevaPostulacion)

        console.log(`👤 Nueva postulación recibida de: ${nombre} <${email}> para el puesto de ${puesto}`)

        res.status(201).json({
            success: true,
            message: 'Postulación recibida correctamente. Nuestro equipo se pondrá en contacto pronto.',
            id: nuevaPostulacion.id,
        })
    } catch (error) {
        console.error('Error al guardar postulación:', error)
        res.status(500).json({ success: false, message: 'Error al procesar la solicitud' })
    }
})

/**
 * GET /api/postulaciones (protegida — solo admin)
 */
postulacionesRouter.get('/', (req: Request, res: Response) => {
    // TODO: agregar middleware de authAdmin aquí
    res.json({ success: true, data: postulacionesStore, total: postulacionesStore.length })
})
