"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.presupuestosRouter = void 0;
const express_1 = require("express");
const uuid_1 = require("uuid");
const discord_service_1 = require("../services/discord.service");
exports.presupuestosRouter = (0, express_1.Router)();
// Almacenamiento en memoria (reemplazar con repositorio de DB en producción)
const presupuestosStore = [];
/**
 * POST /api/presupuestos
 * Recibe el formulario multi-paso de presupuesto de web a medida.
 * Guarda el lead y (en producción) envía notificación por email.
 */
exports.presupuestosRouter.post('/', async (req, res) => {
    try {
        const { tipoProyecto, funcionalidades, paginasEstimadas, plazo, presupuesto, nombre, empresa, email, telefono, descripcion, } = req.body;
        // Validaciones básicas
        if (!tipoProyecto || !nombre || !email || !telefono || !descripcion) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos',
                campos: ['tipoProyecto', 'nombre', 'email', 'telefono', 'descripcion'],
            });
        }
        const nuevoPresupuesto = {
            id: (0, uuid_1.v4)(),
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
        };
        presupuestosStore.push(nuevoPresupuesto);
        // Enviar notificación a Discord usando el servicio
        await discord_service_1.discordService.enviarNotificacionPresupuesto(nuevoPresupuesto);
        // TODO en producción:
        // - Guardar en PostgreSQL via repositorio
        // - Enviar email de notificación al equipo
        // - Enviar email de confirmación al cliente
        // - Integrar con CRM (si corresponde)
        console.log(`📄 Nuevo presupuesto recibido de: ${nombre} <${email}>`);
        res.status(201).json({
            success: true,
            message: 'Presupuesto recibido correctamente. Nos contactamos en menos de 24hs.',
            id: nuevoPresupuesto.id,
        });
    }
    catch (error) {
        console.error('Error al guardar presupuesto:', error);
        res.status(500).json({ success: false, message: 'Error al procesar la solicitud' });
    }
});
/**
 * GET /api/presupuestos (protegida — solo admin)
 * Lista todos los presupuestos. Requiere middleware de auth.
 */
exports.presupuestosRouter.get('/', (req, res) => {
    // TODO: agregar middleware de authAdmin aquí
    res.json({ success: true, data: presupuestosStore, total: presupuestosStore.length });
});
//# sourceMappingURL=presupuestos.routes.js.map