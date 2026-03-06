import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

import { productosRouter } from './infrastructure/routes/productos.routes'
import { presupuestosRouter } from './infrastructure/routes/presupuestos.routes'
import { agendaRouter } from './infrastructure/routes/agenda.routes'
import { authRouter } from './infrastructure/routes/auth.routes'
import { postulacionesRouter } from './infrastructure/routes/postulaciones.routes'
import { settingsRouter } from './infrastructure/routes/settings.routes'

// ─── Configuración ──────────────────────────────────────────────────────────
const app = express()
const PORT = process.env.PORT ?? 3001
const corsOrigin = process.env.CORS_ORIGIN ?? 'http://localhost:3000'

// ─── Middleware global ──────────────────────────────────────────────────────
app.use(helmet())
app.use(cors({ origin: corsOrigin, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))

// Logging solo en desarrollo
if (process.env.NODE_ENV !== 'production') {
    app.use(morgan('dev'))
}

// ─── Rutas ──────────────────────────────────────────────────────────────────
app.use('/api/auth', authRouter)
app.use('/api/productos', productosRouter)
app.use('/api/presupuestos', presupuestosRouter)
app.use('/api/agenda', agendaRouter)
app.use('/api/postulaciones', postulacionesRouter)
app.use('/api/settings', settingsRouter)

// Health check
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV,
    })
})

// ─── 404 handler ────────────────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Ruta no encontrada' })
})

// ─── Error handler global ────────────────────────────────────────────────────
app.use(
    (
        err: Error,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction
    ) => {
        console.error('Error no controlado:', err.message)
        res.status(500).json({
            success: false,
            message:
                process.env.NODE_ENV === 'production'
                    ? 'Error interno del servidor'
                    : err.message,
        })
    }
)

// ─── Inicio ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`✅ Backend corriendo en http://localhost:${PORT}`)
    console.log(`🌐 CORS habilitado para: ${corsOrigin}`)
    console.log(`📦 Ambiente: ${process.env.NODE_ENV}`)
})

export default app
