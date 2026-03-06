import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

export const agendaRouter = Router()

// Almacenamiento en memoria (reemplazar con repositorio de DB en producción)
const turnosStore: any[] = []

const HORARIOS_MAP = {
    manana: '9:00 – 12:00 hs',
    mediodia: '12:00 – 15:00 hs',
    tarde: '15:00 – 18:00 hs',
}

/**
 * POST /api/agenda
 * Recibe solicitud de turno para diagnóstico de local.
 * Valida disponibilidad básica y guarda el turno.
 */
agendaRouter.post('/', async (req: Request, res: Response) => {
    try {
        const {
            nombreLocal,
            tipoNegocio,
            empleados,
            problemaPrincipal,
            nombre,
            email,
            telefono,
            localidad,
            fechaPreferida,
            horaPreferida,
        } = req.body

        // Validaciones básicas
        if (!nombreLocal || !nombre || !email || !telefono || !fechaPreferida || !horaPreferida) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos',
                campos: ['nombreLocal', 'nombre', 'email', 'telefono', 'fechaPreferida', 'horaPreferida'],
            })
        }

        // Validar que la fecha sea en el futuro
        const fechaSolicitada = new Date(fechaPreferida)
        const hoy = new Date()
        hoy.setHours(0, 0, 0, 0)
        if (fechaSolicitada <= hoy) {
            return res.status(400).json({
                success: false,
                message: 'La fecha del turno debe ser en el futuro',
            })
        }

        // Verificar disponibilidad (stub: en producción consultar calendarios reales)
        const conflicto = turnosStore.some(
            (t) =>
                t.fechaPreferida === fechaPreferida &&
                t.horaPreferida === horaPreferida &&
                t.estado !== 'cancelado'
        )

        if (conflicto) {
            return res.status(409).json({
                success: false,
                message: `El horario ${HORARIOS_MAP[horaPreferida as keyof typeof HORARIOS_MAP]} del ${fechaPreferida} ya está reservado. Por favor elegí otro horario.`,
            })
        }

        const nuevoTurno = {
            id: uuidv4(),
            nombreLocal,
            tipoNegocio,
            empleados,
            problemaPrincipal,
            nombre,
            email,
            telefono,
            localidad,
            fechaPreferida,
            horaPreferida,
            horarioLegible: HORARIOS_MAP[horaPreferida as keyof typeof HORARIOS_MAP],
            estado: 'pendiente',
            creadoEn: new Date().toISOString(),
        }

        turnosStore.push(nuevoTurno)

        // TODO en producción:
        // - Guardar en PostgreSQL
        // - Enviar email de confirmación al cliente
        // - Notificar al equipo técnico
        // - Integrar con Google Calendar

        console.log(`📅 Nuevo turno de diagnóstico: ${nombre} (${nombreLocal}) - ${fechaPreferida} ${HORARIOS_MAP[horaPreferida as keyof typeof HORARIOS_MAP]}`)

        res.status(201).json({
            success: true,
            message: 'Turno solicitado correctamente. Confirmamos por email en las próximas horas.',
            id: nuevoTurno.id,
            turno: {
                fecha: fechaPreferida,
                horario: nuevoTurno.horarioLegible,
            },
        })
    } catch (error) {
        console.error('Error al guardar turno:', error)
        res.status(500).json({ success: false, message: 'Error al procesar la solicitud' })
    }
})

/**
 * GET /api/agenda (protegida — solo admin)
 */
agendaRouter.get('/', (_req: Request, res: Response) => {
    res.json({ success: true, data: turnosStore, total: turnosStore.length })
})
