/**
 * Servicio para enviar notificaciones a un canal de Discord usando Webhooks.
 */
export declare class DiscordService {
    private webhookUrl;
    constructor();
    /**
     * Envía un mensaje embebido a Discord con los detalles del nuevo presupuesto.
     */
    enviarNotificacionPresupuesto(data: any): Promise<void>;
    /**
     * Envía un mensaje embebido a Discord con los detalles de una postulación de trabajo.
     */
    enviarNotificacionPostulacion(data: any): Promise<void>;
}
export declare const discordService: DiscordService;
//# sourceMappingURL=discord.service.d.ts.map