/**
 * CONFIGURACIÓN GLOBAL
 * Constantes y configuraciones de la aplicación
 */

const APP_CONFIG = {
    // Nombre de la aplicación
    appName: 'NETFLIX',
    
    // Categorías disponibles
    categories: {
        todos: 'Todos',
        Biografia: 'Biografía',
        Decalogos: 'Decálogo',
        Autor: 'Estefany Montiel',
    },
    
    // Configuración de búsqueda
    search: {
        minCharacters: 2, // Mínimo de caracteres para buscar
        debounceTime: 300 // Tiempo de espera en ms antes de buscar
    },
    
    // Configuración de animaciones
    animations: {
        scrollThreshold: 100 // Pixels de scroll para cambiar header
    },
    
    // Placeholder para imágenes
    placeholderImage: 'https://via.placeholder.com/400x600/2a2a2a/888888?text=Sin+Imagen',
    
    // Mensajes
    messages: {
        noResults: 'No se encontraron acontecimientos',
        noVideo: 'Video no disponible',
        error: 'Ocurrió un error. Por favor, intenta de nuevo.'
    }
};

// Exportar configuración (opcional si usas módulos ES6)
// export default APP_CONFIG;