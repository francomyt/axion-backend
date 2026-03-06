import { Request, Response, NextFunction } from 'express';
/**
 * Interfaz para extender el tipo Request de Express con el payload del usuario.
 */
export interface AuthRequest extends Request {
    user?: {
        id: string;
        email: string;
        rol: 'cliente' | 'admin';
    };
}
/**
 * Middleware de autenticación JWT.
 * Verifica el token Bearer en el header Authorization.
 *
 * Uso en rutas protegidas:
 *   router.get('/ruta-protegida', authMiddleware, (req, res) => {...})
 */
export declare function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void;
/**
 * Middleware que verifica que el usuario autenticado sea administrador.
 * Debe aplicarse DESPUÉS de authMiddleware.
 */
export declare function adminMiddleware(req: AuthRequest, res: Response, next: NextFunction): void;
/**
 * Función auxiliar para generar tokens JWT.
 * Usar en el endpoint de login/registro.
 */
export declare function generarToken(payload: {
    id: string;
    email: string;
    rol: 'cliente' | 'admin';
}): string;
//# sourceMappingURL=auth.middleware.d.ts.map