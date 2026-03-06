import { Router, Request, Response } from 'express'
import { appSettingsStore } from '../db/settings'
import { authMiddleware, adminMiddleware, AuthRequest } from '../middleware/auth.middleware'

export const settingsRouter = Router()

/**
 * GET /api/settings
 * Obtiene las configuraciones globales públicas.
 */
settingsRouter.get('/', (req: Request, res: Response) => {
    res.json({
        success: true,
        data: appSettingsStore
    })
})

/**
 * PUT /api/settings/unete
 * Actualiza el anuncio de "Trabaja con nosotros" (Solo Admin)
 */
settingsRouter.put('/unete', authMiddleware, adminMiddleware, (req: AuthRequest, res: Response) => {
    try {
        const { active, isHot, roleTitle, roleValue, description } = req.body

        if (active !== undefined) appSettingsStore.uneteAnnouncement.active = active
        if (isHot !== undefined) appSettingsStore.uneteAnnouncement.isHot = isHot
        if (roleTitle !== undefined) appSettingsStore.uneteAnnouncement.roleTitle = roleTitle
        if (roleValue !== undefined) appSettingsStore.uneteAnnouncement.roleValue = roleValue
        if (description !== undefined) appSettingsStore.uneteAnnouncement.description = description

        res.json({
            success: true,
            message: 'Configuración actualizada correctamente',
            data: appSettingsStore.uneteAnnouncement
        })
    } catch (error) {
        console.error('Error al actualizar configuración:', error)
        res.status(500).json({ success: false, message: 'Error interno del servidor' })
    }
})
