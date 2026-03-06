import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

/**
 * Interfaz para extender el tipo Request de Express con el payload del usuario.
 */
export interface AuthRequest extends Request {
    user?: {
        id: string
        email: string
        rol: 'cliente' | 'admin'
    }
}

/**
 * Middleware de autenticación JWT.
 * Verifica el token Bearer en el header Authorization.
 *
 * Uso en rutas protegidas:
 *   router.get('/ruta-protegida', authMiddleware, (req, res) => {...})
 */
export function authMiddleware(
    req: AuthRequest,
    res: Response,
    next: NextFunction
): void {
    const authHeader = req.headers['authorization']

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            success: false,
            message: 'Token de autenticación no proporcionado',
        })
        return
    }

    const token = authHeader.split(' ')[1]
    const secret = process.env.JWT_SECRET

    if (!secret) {
        console.error('JWT_SECRET no configurado en variables de entorno')
        res.status(500).json({ success: false, message: 'Error de configuración del servidor' })
        return
    }

    try {
        const payload = jwt.verify(token, secret) as {
            id: string
            email: string
            rol: 'cliente' | 'admin'
        }
        req.user = payload
        next()
    } catch (err) {
        if (err instanceof jwt.TokenExpiredError) {
            res.status(401).json({ success: false, message: 'Token expirado. Volvé a iniciar sesión.' })
        } else {
            res.status(401).json({ success: false, message: 'Token inválido' })
        }
    }
}

/**
 * Middleware que verifica que el usuario autenticado sea administrador.
 * Debe aplicarse DESPUÉS de authMiddleware.
 */
export function adminMiddleware(
    req: AuthRequest,
    res: Response,
    next: NextFunction
): void {
    if (req.user?.rol !== 'admin') {
        res.status(403).json({
            success: false,
            message: 'Acceso denegado. Se requieren permisos de administrador.',
        })
        return
    }
    next()
}

/**
 * Función auxiliar para generar tokens JWT.
 * Usar en el endpoint de login/registro.
 */
export function generarToken(payload: { id: string; email: string; rol: 'cliente' | 'admin' }): string {
    const secret = process.env.JWT_SECRET!
    return jwt.sign(payload, secret, { expiresIn: '7d' })
}
