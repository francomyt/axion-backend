/**
 * Servicio para enviar notificaciones a un canal de Discord usando Webhooks.
 */
export class DiscordService {
    private webhookUrl: string | undefined

    constructor() {
        this.webhookUrl = process.env.DISCORD_WEBHOOK_URL
    }

    /**
     * Envía un mensaje embebido a Discord con los detalles del nuevo presupuesto.
     */
    async enviarNotificacionPresupuesto(data: any): Promise<void> {
        if (!this.webhookUrl) {
            console.warn('⚠️ No se ha configurado DISCORD_WEBHOOK_URL en las variables de entorno. Omita enviar el mensaje a Discord.')
            return
        }

        try {
            const embed = {
                title: '✨ NUEVA SOLICITUD DE PRESUPUESTO',
                description: 'Se ha recibido un nuevo lead desde la web de Axion Studio. Aquí están los detalles del requerimiento:',
                color: 0x00e5ff, // Neon Cyan
                thumbnail: {
                    url: 'https://i.imgur.com/8QO9yY2.png' // Optional icon
                },
                author: {
                    name: 'Axion Studio | Lead Generator',
                    icon_url: 'https://i.imgur.com/8QO9yY2.png'
                },
                fields: [
                    {
                        name: '� Datos del Cliente',
                        value: `**Nombre:** ${data.nombre}\n**Email:** [${data.email}](mailto:${data.email})\n**Teléfono:** ${data.telefono}\n**Empresa:** ${data.empresa || '*No especificada*'}`,
                        inline: false
                    },
                    {
                        name: '� Detalles del Proyecto',
                        value: `**Tipo:** ${data.tipoProyecto.toUpperCase().replace(/_/g, ' ')}\n**Páginas:** ${data.paginasEstimadas || '*No especificadas*'}\n**Plazo:** ${data.plazo || '*No especificado*'}`,
                        inline: true
                    },
                    {
                        name: '💰 Inversión',
                        value: `**Rango:**\n\`${data.presupuesto ? data.presupuesto.replace(/_/g, ' a ').toUpperCase() : 'No especificado'}\``,
                        inline: true
                    },
                    {
                        name: '✨ Funcionalidades Requeridas',
                        value: data.funcionalidades?.length > 0 ? `\`\`\`\n${data.funcionalidades.join('\n')}\n\`\`\`` : '*Ninguna*',
                        inline: false
                    },
                    {
                        name: '📝 Mensaje / Descripción',
                        value: `> ${data.descripcion || '*Sin descripción*'}`,
                        inline: false
                    }
                ],
                footer: {
                    text: `Axion System • ID: ${data.id}`,
                    icon_url: 'https://cdn-icons-png.flaticon.com/512/8280/8280922.png'
                },
                timestamp: new Date().toISOString()
            }

            const response = await fetch(this.webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: 'Axion Core',
                    avatar_url: 'https://i.imgur.com/8QO9yY2.png',
                    embeds: [embed]
                })
            })

            if (!response.ok) {
                throw new Error(`Discord API responded with status: ${response.status}`)
            }

            console.log('✅ Notificación enviada exitosamente a Discord')
        } catch (error) {
            console.error('❌ Error al enviar la notificación a Discord:', error)
        }
    }

    /**
     * Envía un mensaje embebido a Discord con los detalles de una postulación de trabajo.
     */
    async enviarNotificacionPostulacion(data: any): Promise<void> {
        if (!this.webhookUrl) {
            console.warn('⚠️ No se ha configurado DISCORD_WEBHOOK_URL. Omita enviar la postulación a Discord.')
            return
        }

        try {
            const embed = {
                title: '💼 NUEVA POSTULACIÓN (CV RECIBIDO)',
                description: 'Un talento quiere unirse al equipo de Axion Studio. Detalles de la postulación:',
                color: 0x8b5cf6, // Vibrant Purple
                thumbnail: {
                    url: 'https://i.imgur.com/8QO9yY2.png'
                },
                author: {
                    name: 'Axion Studio | HR System',
                    icon_url: 'https://i.imgur.com/8QO9yY2.png'
                },
                fields: [
                    {
                        name: '👤 Datos del Candidato',
                        value: `**Nombre:** ${data.nombre}\n**Email:** [${data.email}](mailto:${data.email})\n**Teléfono:** ${data.telefono}`,
                        inline: false
                    },
                    {
                        name: '🎯 Puesto de Interés',
                        value: `\`${data.puesto.toUpperCase()}\``,
                        inline: true
                    },
                    {
                        name: '🔗 Enlaces / Portfolio',
                        value: data.enlaceCv ? `[Ver Portfolio / LinkedIn / CV](${data.enlaceCv})` : '*No proporcionado*',
                        inline: true
                    },
                    {
                        name: '📝 Mensaje / Carta de Presentación',
                        value: `> ${data.mensaje || '*Sin mensaje*'}`,
                        inline: false
                    }
                ],
                footer: {
                    text: `Axion System • ID: ${data.id}`,
                    icon_url: 'https://cdn-icons-png.flaticon.com/512/8280/8280922.png'
                },
                timestamp: new Date().toISOString()
            }

            const response = await fetch(this.webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: 'Axion Recruitment',
                    avatar_url: 'https://i.imgur.com/8QO9yY2.png',
                    embeds: [embed]
                })
            })

            if (!response.ok) {
                throw new Error(`Discord API responded with status: ${response.status}`)
            }

            console.log('✅ Postulación enviada exitosamente a Discord')
        } catch (error) {
            console.error('❌ Error al enviar la postulación a Discord:', error)
        }
    }
}

export const discordService = new DiscordService()
