"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postulacionesRouter = void 0;
const express_1 = require("express");
const uuid_1 = require("uuid");
const discord_service_1 = require("../services/discord.service");
exports.postulacionesRouter = (0, express_1.Router)();
// Almacenamiento en memoria (reemplazar con DB en producción)
const postulacionesStore = [];
/**
 * POST /api/postulaciones
 * Recibe el formulario de "Trabaja con nosotros".
 */
exports.postulacionesRouter.post('/', async (req, res) => {
    try {
        const { nombre, email, telefono, puesto, enlaceCv, mensaje, } = req.body;
        // Validaciones básicas
        if (!nombre || !email || !telefono || !puesto) {
            return res.status(400).json({
                success: false,
                message: 'Faltan campos requeridos mínimos (nombre, email, telefono, puesto)',
            });
        }
        const nuevaPostulacion = {
            id: (0, uuid_1.v4)(),
            nombre,
            email,
            telefono,
            puesto,
            enlaceCv: enlaceCv ?? null,
            mensaje: mensaje ?? null,
            estado: 'revision',
            creadoEn: new Date().toISOString(),
        };
        postulacionesStore.push(nuevaPostulacion);
        // Enviar notificación a Discord usanso el servicio
        await discord_service_1.discordService.enviarNotificacionPostulacion(nuevaPostulacion);
        console.log(`👤 Nueva postulación recibida de: ${nombre} <${email}> para el puesto de ${puesto}`);
        res.status(201).json({
            success: true,
            message: 'Postulación recibida correctamente. Nuestro equipo se pondrá en contacto pronto.',
            id: nuevaPostulacion.id,
        });
    }
    catch (error) {
        console.error('Error al guardar postulación:', error);
        res.status(500).json({ success: false, message: 'Error al procesar la solicitud' });
    }
});
/**
 * GET /api/postulaciones (protegida — solo admin)
 */
exports.postulacionesRouter.get('/', (req, res) => {
    // TODO: agregar middleware de authAdmin aquí
    res.json({ success: true, data: postulacionesStore, total: postulacionesStore.length });
});
//# sourceMappingURL=postulaciones.routes.js.map