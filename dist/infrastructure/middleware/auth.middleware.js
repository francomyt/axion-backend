"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
exports.adminMiddleware = adminMiddleware;
exports.generarToken = generarToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
/**
 * Middleware de autenticación JWT.
 * Verifica el token Bearer en el header Authorization.
 *
 * Uso en rutas protegidas:
 *   router.get('/ruta-protegida', authMiddleware, (req, res) => {...})
 */
function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({
            success: false,
            message: 'Token de autenticación no proporcionado',
        });
        return;
    }
    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        console.error('JWT_SECRET no configurado en variables de entorno');
        res.status(500).json({ success: false, message: 'Error de configuración del servidor' });
        return;
    }
    try {
        const payload = jsonwebtoken_1.default.verify(token, secret);
        req.user = payload;
        next();
    }
    catch (err) {
        if (err instanceof jsonwebtoken_1.default.TokenExpiredError) {
            res.status(401).json({ success: false, message: 'Token expirado. Volvé a iniciar sesión.' });
        }
        else {
            res.status(401).json({ success: false, message: 'Token inválido' });
        }
    }
}
/**
 * Middleware que verifica que el usuario autenticado sea administrador.
 * Debe aplicarse DESPUÉS de authMiddleware.
 */
function adminMiddleware(req, res, next) {
    if (req.user?.rol !== 'admin') {
        res.status(403).json({
            success: false,
            message: 'Acceso denegado. Se requieren permisos de administrador.',
        });
        return;
    }
    next();
}
/**
 * Función auxiliar para generar tokens JWT.
 * Usar en el endpoint de login/registro.
 */
function generarToken(payload) {
    const secret = process.env.JWT_SECRET;
    return jsonwebtoken_1.default.sign(payload, secret, { expiresIn: '7d' });
}
//# sourceMappingURL=auth.middleware.js.map