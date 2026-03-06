"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const productos_routes_1 = require("./infrastructure/routes/productos.routes");
const presupuestos_routes_1 = require("./infrastructure/routes/presupuestos.routes");
const agenda_routes_1 = require("./infrastructure/routes/agenda.routes");
const auth_routes_1 = require("./infrastructure/routes/auth.routes");
const postulaciones_routes_1 = require("./infrastructure/routes/postulaciones.routes");
const settings_routes_1 = require("./infrastructure/routes/settings.routes");
// ─── Configuración ──────────────────────────────────────────────────────────
const app = (0, express_1.default)();
const PORT = process.env.PORT ?? 3001;
const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:3000';
// ─── Middleware global ──────────────────────────────────────────────────────
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: corsOrigin, credentials: true }));
app.use(express_1.default.json({ limit: '1mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
// Logging solo en desarrollo
if (process.env.NODE_ENV !== 'production') {
    app.use((0, morgan_1.default)('dev'));
}
// ─── Rutas ──────────────────────────────────────────────────────────────────
app.use('/api/auth', auth_routes_1.authRouter);
app.use('/api/productos', productos_routes_1.productosRouter);
app.use('/api/presupuestos', presupuestos_routes_1.presupuestosRouter);
app.use('/api/agenda', agenda_routes_1.agendaRouter);
app.use('/api/postulaciones', postulaciones_routes_1.postulacionesRouter);
app.use('/api/settings', settings_routes_1.settingsRouter);
// Health check
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
    });
});
// ─── 404 handler ────────────────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Ruta no encontrada' });
});
// ─── Error handler global ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
    console.error('Error no controlado:', err.message);
    res.status(500).json({
        success: false,
        message: process.env.NODE_ENV === 'production'
            ? 'Error interno del servidor'
            : err.message,
    });
});
// ─── Inicio ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
    console.log(`🌐 CORS habilitado para: ${corsOrigin}`);
    console.log(`📦 Ambiente: ${process.env.NODE_ENV}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map