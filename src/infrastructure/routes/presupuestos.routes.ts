import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { discordService } from '../services/discord.service'

export const presupuestosRouter = Router()

// Almacenamiento en memoria (reemplazar con repositorio de DB en producción)
const presupuestosStore: any[] = []

/**
 * POST /api/presupuestos
 * Recibe el formulario multi-paso de presupuesto de web a medida.
 * Guarda el lead y (en producción) envía notificación por email.
 */
presupuestosRouter.post('/', async (req: Request, res: Response) => {
    try {
        const {
            tipoProyecto,
            funcionalidades,
            paginasEstimadas,
            plazo,
            presupuesto,
            nombre,
            empresa,
            email,
            telefono,
            descripcion,
        } = req.body

        // Validaciones básicas
        if (!tipoProyecto || !nombre || !email || !telefono || !descripcion) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos',
                campos: ['tipoProyecto', 'nombre', 'email', 'telefono', 'descripcion'],
            })
        }

        const nuevoPresupuesto = {
            id: uuidv4(),
            tipoProyecto,
            funcionalidades: funcionalidades ?? [],
            paginasEstimadas,
            plazo,
            presupuesto,
            nombre,
            empresa: empresa ?? null,
            email,
            telefono,
            descripcion,
            estado: 'pendiente',
            creadoEn: new Date().toISOString(),
        }

        presupuestosStore.push(nuevoPresupuesto)

        // Enviar notificación a Discord usando el servicio
        await discordService.enviarNotificacionPresupuesto(nuevoPresupuesto)

        // TODO en producción:
        // - Guardar en PostgreSQL via repositorio
        // - Enviar email de notificación al equipo
        // - Enviar email de confirmación al cliente
        // - Integrar con CRM (si corresponde)

        console.log(`📄 Nuevo presupuesto recibido de: ${nombre} <${email}>`)

        res.status(201).json({
            success: true,
            message: 'Presupuesto recibido correctamente. Nos contactamos en menos de 24hs.',
            id: nuevoPresupuesto.id,
        })
    } catch (error) {
        console.error('Error al guardar presupuesto:', error)
        res.status(500).json({ success: false, message: 'Error al procesar la solicitud' })
    }
})

/**
 * GET /api/presupuestos (protegida — solo admin)
 * Lista todos los presupuestos. Requiere middleware de auth.
 */
presupuestosRouter.get('/', (req: Request, res: Response) => {
    // TODO: agregar middleware de authAdmin aquí
    res.json({ success: true, data: presupuestosStore, total: presupuestosStore.length })
})
