"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settingsRouter = void 0;
const express_1 = require("express");
const settings_1 = require("../db/settings");
const auth_middleware_1 = require("../middleware/auth.middleware");
exports.settingsRouter = (0, express_1.Router)();
/**
 * GET /api/settings
 * Obtiene las configuraciones globales públicas.
 */
exports.settingsRouter.get('/', (req, res) => {
    res.json({
        success: true,
        data: settings_1.appSettingsStore
    });
});
/**
 * PUT /api/settings/unete
 * Actualiza el anuncio de "Trabaja con nosotros" (Solo Admin)
 */
exports.settingsRouter.put('/unete', auth_middleware_1.authMiddleware, auth_middleware_1.adminMiddleware, (req, res) => {
    try {
        const { active, isHot, roleTitle, roleValue, description } = req.body;
        if (active !== undefined)
            settings_1.appSettingsStore.uneteAnnouncement.active = active;
        if (isHot !== undefined)
            settings_1.appSettingsStore.uneteAnnouncement.isHot = isHot;
        if (roleTitle !== undefined)
            settings_1.appSettingsStore.uneteAnnouncement.roleTitle = roleTitle;
        if (roleValue !== undefined)
            settings_1.appSettingsStore.uneteAnnouncement.roleValue = roleValue;
        if (description !== undefined)
            settings_1.appSettingsStore.uneteAnnouncement.description = description;
        res.json({
            success: true,
            message: 'Configuración actualizada correctamente',
            data: settings_1.appSettingsStore.uneteAnnouncement
        });
    }
    catch (error) {
        console.error('Error al actualizar configuración:', error);
        res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
});
//# sourceMappingURL=settings.routes.js.map