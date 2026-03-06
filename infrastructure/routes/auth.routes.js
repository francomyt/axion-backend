"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_middleware_1 = require("../middleware/auth.middleware");
exports.authRouter = (0, express_1.Router)();
/**
 * POST /api/auth/login
 * Endpoint para autenticar a un administrador y obtener un token JWT.
 */
exports.authRouter.post('/login', (req, res) => {
    try {
        const { email, password } = req.body;
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@admin.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
        if (email === adminEmail && password === adminPassword) {
            const token = (0, auth_middleware_1.generarToken)({
                id: 'admin-1',
                email: adminEmail,
                rol: 'admin',
            });
            res.json({
                success: true,
                data: {
                    user: {
                        email: adminEmail,
                        rol: 'admin',
                    },
                    token,
                },
            });
        }
        else {
            res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
            });
        }
    }
    catch (error) {
        console.error('Error en /api/auth/login:', error);
        res.status(500).json({ success: false, message: 'Error en el servidor al intentar iniciar sesión' });
    }
});
//# sourceMappingURL=auth.routes.js.map