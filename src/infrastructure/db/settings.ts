export interface AppSettings {
    uneteAnnouncement: {
        active: boolean;
        isHot: boolean;
        roleTitle: string;
        roleValue: string;
        description: string;
    }
}

// Configuración por defecto (almacenamiento en memoria temporal)
export const appSettingsStore: AppSettings = {
    uneteAnnouncement: {
        active: true,
        isHot: true,
        roleTitle: 'Closer de Ventas',
        roleValue: 'closer_ventas',
        description: 'Actualmente estamos en búsqueda activa de un **Closer de Ventas** (Setter / Closer) para sumar a nuestro equipo comercial de inmediato. ¡Postúlate ahora!',
    }
}
