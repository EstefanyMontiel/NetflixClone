/**
 * MAIN.JS - PUNTO DE ENTRADA DE LA APLICACIÓN
 * Inicializa todas las funcionalidades cuando el DOM está listo
 */

/**
 * Función de inicialización principal
 * Se ejecuta cuando el DOM está completamente cargado
 */
function initApp() {
    console.log('🎬 Iniciando aplicación MiVida...');
    
    try {
        // 1. Inicializar referencias al DOM
        DOM.init();
        console.log('✅ DOM inicializado');
        
        // 2. Renderizar contenido inicial
        renderContent(acontecimientos);
        console.log(`✅ ${acontecimientos.length} acontecimientos cargados`);
        
        // 3. Configurar navegación
        setupNavigation();
        console.log('✅ Navegación configurada');
        
        // 4. Configurar búsqueda
        setupSearch();
        console.log('✅ Búsqueda configurada');
        
        // 5. Eventos adicionales
        setupAdditionalEvents();
        console.log('✅ Eventos adicionales configurados');
        
        console.log('🎉 Aplicación inicializada correctamente');
        
    } catch (error) {
        console.error('❌ Error al inicializar la aplicación:', error);
        showErrorMessage();
    }
}

/**
 * Configura eventos adicionales de la aplicación
 */
function setupAdditionalEvents() {
    // Click fuera del modal para cerrar
    DOM.modal.addEventListener('click', (e) => {
        if (e.target === DOM.modal) {
            closeModal();
        }
    });
    
    // Prevenir cierre del modal al hacer click en el contenido
    const modalContainer = document.querySelector('.modal__container');
    if (modalContainer) {
        modalContainer.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/**
 * Muestra un mensaje de error en caso de fallo
 */
function showErrorMessage() {
    DOM.contentContainer.innerHTML = `
        <div class="error-message" style="text-align: center; padding: 50px; color: #e50914;">
            <h2>⚠️ Error</h2>
            <p>${APP_CONFIG.messages.error}</p>
            <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; background: #e50914; color: white; border: none; border-radius: 4px; cursor: pointer;">
                Recargar página
            </button>
        </div>
    `;
}

/**
 * Función helper para logging (desarrollo)
 */
function logAppStats() {
    console.group('📊 Estadísticas de la Aplicación');
    console.log('Total de acontecimientos:', acontecimientos.length);
    
    const stats = {};
    acontecimientos.forEach(evento => {
        stats[evento.categoria] = (stats[evento.categoria] || 0) + 1;
    });
    
    console.table(stats);
    console.groupEnd();
}

// ========================================
// EJECUCIÓN AL CARGAR EL DOM
// ========================================

// Esperar a que el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    // DOM ya está listo
    initApp();
}

// Log de estadísticas en consola (solo desarrollo)
window.addEventListener('load', () => {
    logAppStats();
});

// ========================================
// MANEJO DE ERRORES GLOBALES
// ========================================

window.addEventListener('error', (e) => {
    console.error('Error global capturado:', e.error);
    // Aquí podrías enviar el error a un servicio de tracking
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Promise rechazada no manejada:', e.reason);
});