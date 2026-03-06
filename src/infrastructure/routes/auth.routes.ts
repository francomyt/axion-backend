import { Router, Request, Response } from 'express'
import { generarToken } from '../middleware/auth.middleware'

export const authRouter = Router()

/**
 * POST /api/auth/login
 * Endpoint para autenticar a un administrador y obtener un token JWT.
 */
authRouter.post('/login', (req: Request, res: Response) => {
    try {
        const { email, password } = req.body

        const adminEmail = process.env.ADMIN_EMAIL || 'admin@admin.com'
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

        if (email === adminEmail && password === adminPassword) {
            const token = generarToken({
                id: 'admin-1',
                email: adminEmail,
                rol: 'admin',
            })

            res.json({
                success: true,
                data: {
                    user: {
                        email: adminEmail,
                        rol: 'admin',
                    },
                    token,
                },
            })
        } else {
            res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
            })
        }
    } catch (error) {
        console.error('Error en /api/auth/login:', error)
        res.status(500).json({ success: false, message: 'Error en el servidor al intentar iniciar sesión' })
    }
})
