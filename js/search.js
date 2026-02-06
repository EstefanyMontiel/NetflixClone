/**
 * SEARCH.JS - FUNCIONALIDAD DE BÚSQUEDA
 * Maneja la búsqueda y filtrado de acontecimientos
 */

// Variable para almacenar el timeout del debounce
let searchTimeout = null;

/**
 * Función principal de búsqueda
 * Busca en títulos, descripciones y tags
 */
function searchMovies() {
    const searchTerm = DOM.searchInput.value.trim().toLowerCase();
    
    // Si está vacío, mostrar todo
    if (searchTerm === '') {
        renderContent(acontecimientos);
        return;
    }
    
    // Si es muy corto, no buscar
    if (searchTerm.length < APP_CONFIG.search.minCharacters) {
        return;
    }
    
    // Filtrar acontecimientos
    const resultados = acontecimientos.filter(evento => {
        // Buscar en título
        const enTitulo = evento.titulo.toLowerCase().includes(searchTerm);
        
        // Buscar en descripción
        const enDescripcion = evento.descripcion.toLowerCase().includes(searchTerm);
        
        // Buscar en tags
        const enTags = evento.tags && evento.tags.some(tag => 
            tag.toLowerCase().includes(searchTerm)
        );
        
        // Buscar en fecha
        const enFecha = evento.fecha.toLowerCase().includes(searchTerm);
        
        // Buscar en categoría
        const enCategoria = APP_CONFIG.categories[evento.categoria].toLowerCase().includes(searchTerm);
        
        return enTitulo || enDescripcion || enTags || enFecha || enCategoria;
    });
    
    // Renderizar resultados
    renderContent(resultados);
    
    // Log para debugging
    console.log(`Búsqueda: "${searchTerm}" - Resultados: ${resultados.length}`);
}

/**
 * Búsqueda con debounce (retraso)
 * Evita hacer búsquedas en cada tecla presionada
 */
function searchWithDebounce() {
    // Cancelar búsqueda anterior
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }
    
    // Programar nueva búsqueda
    searchTimeout = setTimeout(() => {
        searchMovies();
    }, APP_CONFIG.search.debounceTime);
}

/**
 * Configurar eventos del buscador
 */
function setupSearch() {
    // Búsqueda mientras se escribe (con debounce)
    DOM.searchInput.addEventListener('input', searchWithDebounce);
    
    // Búsqueda al presionar Enter
    DOM.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchMovies();
        }
    });
    
    // Limpiar búsqueda al hacer focus si está vacío
    DOM.searchInput.addEventListener('focus', function() {
        this.select(); // Selecciona todo el texto
    });
}

/**
 * Resalta el término de búsqueda en el texto
 * @param {string} texto - Texto original
 * @param {string} termino - Término a resaltar
 * @returns {string} Texto con HTML para resaltar
 */
function highlightSearchTerm(texto, termino) {
    if (!termino) return texto;
    
    const regex = new RegExp(`(${termino})`, 'gi');
    return texto.replace(regex, '<mark>$1</mark>');
}